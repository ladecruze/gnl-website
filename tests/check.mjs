// The release checks. Run all with `npm test`, or some with `npm test -- links spelling`.
// Needs Google Chrome. Set CHROME to its path if it is not found.
import { chromium } from 'playwright-core'
import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import nspell from 'nspell'
import dictionary from 'dictionary-en-gb'
import { serve } from './serve.mjs'
import { site } from '../src/data.mjs'

const PORT = +process.env.PORT || 4300, BASE = `http://localhost:${PORT}/gnl-website/`
const PAGES = ['', 'homes/', 'voice/', 'business/', 'products/', 'studio/', 'contact/']
const DESKTOP = { viewport: { width: 1440, height: 900 } }
const PHONE = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' }
const SIZES = [[320, 640], [360, 740], [390, 844], [430, 932], [820, 1180], [1024, 768], [1280, 720], [1440, 900], [1920, 1080]]

const executablePath = [process.env.CHROME, '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find((p) => p && existsSync(p))
const browser = await chromium.launch({ executablePath, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
const server = await serve(PORT)

async function open(t, options, path = '') {
  const context = await browser.newContext(options), page = await context.newPage()
  page.on('pageerror', (e) => t.fail(`script error on ${page.url()}: ${e.message}`))
  page.on('response', (r) => { if (r.status() >= 400 && r.url().startsWith(BASE) && !r.url().includes('missing-page')) t.fail(`${r.status()} ${r.url()}`) })
  await page.goto(BASE + path); await page.waitForSelector('.bar')
  return page
}
const snap = async (page, box) => (await page.screenshot({ clip: box, type: 'png' })).toString('base64')

const checks = {
  async spelling(t) {
    const spell = nspell(dictionary)
    const names = (await readFile(new URL('./words.txt', import.meta.url), 'utf8')).split('\n').map((w) => w.trim()).filter(Boolean)
    names.forEach((w) => spell.add(w))
    const page = await open(t, DESKTOP)
    for (const p of [...PAGES, 'missing-page/']) {
      await page.goto(BASE + p)
      const text = await page.evaluate(() => [document.title, document.querySelector('meta[name=description]').content, ...(() => { const w = document.createTreeWalker(document.body, 4, (n) => /SCRIPT|STYLE/.test(n.parentNode.nodeName) ? 2 : 1), out = []; while (w.nextNode()) out.push(w.currentNode.data); return out })(), ...[...document.querySelectorAll('[alt],[aria-label],[placeholder],[data-text]')].flatMap((n) => [n.alt, n.getAttribute('aria-label'), n.placeholder])].join(' '))
      const words = new Set(text.replace(/[\w.]+@[\w.]+|https?:\S+/g, ' ').replace(/’/g, "'").match(/[A-Za-z][A-Za-z']+/g))
      const bad = [...words].map((w) => w.replace(/'s$|'$/, '')).filter((w) => w.length > 1 && !spell.correct(w) && !spell.correct(w.toLowerCase()))
      t.ok(!bad.length, `${p || 'home'}: unknown words ${bad.join(', ')}`)
    }
  },

  async clicks(t) {
    await Promise.all([DESKTOP, PHONE].map(async (size) => {
      const page = await open(t, size)
      for (const p of PAGES) {
        await page.goto(BASE + p); await page.waitForTimeout(150)
        const n = await page.locator('main button, main summary').count()
        for (let i = 0; i < n; i++) {
          const b = page.locator('main button, main summary').nth(i)
          if (!await b.isVisible() || await b.isDisabled() || await b.getAttribute('data-mic') !== null || await b.getAttribute('type') === 'submit' || await b.getAttribute('name') === 'via') continue
          const label = (await b.getAttribute('aria-label') || await b.textContent()).trim().slice(0, 40)
          const selected = await b.evaluate((e) => ['aria-pressed', 'aria-selected'].some((a) => e.getAttribute(a) === 'true'))
          await page.evaluate(() => { window.__n = 0; window.__o?.disconnect(); window.__o = new MutationObserver((m) => (window.__n += m.length)); __o.observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true }); addEventListener('scroll', () => window.__n++, { capture: true, once: true }) })
          try { await b.click({ timeout: 3000 }) } catch (e) { t.fail(`${p || 'home'} ${size.viewport.width}: cannot click "${label}": ${e.message.split('\n')[0]}`); continue }
          await page.waitForTimeout(90)
          if (!page.url().startsWith(BASE + p) || (p === '' && page.url() !== BASE)) { await page.goto(BASE + p); t.count++; continue }
          t.ok(selected || await page.evaluate(() => window.__n), `${p || 'home'} ${size.viewport.width}: "${label}" does nothing`)
        }
      }
      // search, filter and enquiry list
      await page.goto(BASE + 'products/')
      await page.fill('[data-q]', 'lock'); t.ok(await page.locator('.shelf>li:visible').count() > 0, 'search for "lock" finds products')
      await page.fill('[data-q]', 'zzzz'); t.ok(await page.locator('[data-none]').isVisible(), 'empty search explains itself')
      await page.fill('[data-q]', '')
      for (const c of await page.locator('.shop-bar .chips button').all()) { await c.click(); t.ok(await page.locator('.shelf>li:visible').count() > 0, 'each category has products') }
    }))
  },

  async navigation(t) {
    const page = await open(t, DESKTOP)
    await page.evaluate(() => (window.__same = true))
    const nav = await page.$$eval('.bar nav a', (a) => a.map((x) => x.href))
    for (const href of nav) {
      await page.locator(`.bar nav a[href="${href}"]`).first().click(); await page.waitForURL(href)
      await page.waitForTimeout(500)
      t.ok(await page.evaluate(() => window.__same), `${href} swaps the page without a reload`)
      t.ok(await page.locator('main h1').count() === 1, `${href} has one main heading`)
      t.ok(await page.evaluate(() => scrollY) === 0, `${href} starts at the top`)
      const title = await page.title(), h1 = await page.locator('h1').textContent()
      const direct = await page.context().newPage(); await direct.goto(href)
      t.ok(await direct.title() === title && await direct.locator('h1').textContent() === h1, `${href} opens directly with the same content`); await direct.close()
    }
    for (const want of nav.slice(0, -1).reverse()) { await page.goBack(); await page.waitForFunction(() => document.querySelector('.bar nav [aria-current]')?.href === location.href, null, { timeout: 5000 }).catch(() => {}); t.ok(page.url() === want && await page.evaluate(() => new URL(document.querySelector('.bar nav [aria-current]')?.href || location.href).href === location.href), `back to ${want}`) }
    await page.goForward(); await page.waitForTimeout(400); t.ok(page.url() === nav[1], 'forward works')
    await page.locator('.bar .logo').click(); await page.waitForTimeout(400); t.ok(page.url() === BASE, 'logo goes home')
    const r = await page.goto(BASE + 'missing-page/'); t.ok(r.status() === 404 && await page.locator('main a').first().isVisible(), 'a wrong address shows a helpful page')
    await page.locator('main a').first().click(); await page.waitForTimeout(500); t.ok(page.url().startsWith(BASE) && !page.url().includes('missing'), 'the wrong-address page leads back')

    const phone = await open(t, PHONE)
    for (const href of nav) {
      await phone.locator('.burger').click(); await phone.waitForTimeout(450)
      await phone.locator(`.bar nav a[href="${href}"]`).first().click(); await phone.waitForURL(href); await phone.waitForTimeout(350)
      t.ok(await phone.locator('.burger').getAttribute('aria-expanded') === 'false', `phone menu closes on ${href}`)
    }
  },

  async panel(t) {
    // The house panel must stay clear of the menu bar while any service in the list is being read.
    await Promise.all([[1280, 680], [1440, 800], [1024, 768], [2560, 1360]].map(async ([width, height]) => {
      const page = await open(t, { viewport: { width, height } }); await page.goto(BASE + 'homes/')
      const gaps = await page.evaluate(async () => {
        const out = []
        for (const b of document.querySelectorAll('.ex-list button')) {
          b.scrollIntoView({ block: 'center', behavior: 'instant' }); await new Promise(requestAnimationFrame)
          out.push(document.querySelector('.ex-view').getBoundingClientRect().top - document.querySelector('.bar').getBoundingClientRect().bottom)
        }
        return out
      })
      t.ok(Math.min(...gaps) >= 40, `house panel keeps its space under the menu at ${width} wide (smallest gap ${Math.round(Math.min(...gaps))})`)
    }))
    for (const width of [1081, 1180, 1280]) {
      const page = await open(t, { viewport: { width, height: 700 } })
      t.ok(await page.evaluate(() => { const l = document.querySelector('.bar .logo').getBoundingClientRect(), n = document.querySelector('.bar nav').getBoundingClientRect(); return n.left - l.right >= 16 && n.right <= innerWidth && document.documentElement.scrollWidth <= innerWidth }), `menu fits at ${width} wide`)
    }
  },

  async doors(t) {
    // The home picture slides apart on scroll. Each half of the story is readable, clickable and inside the frame.
    await Promise.all([[1440, 900], [390, 844], [360, 640], [820, 1100], [2560, 1300], [1100, 700], [844, 390], ['still', 900]].map(async ([w, height]) => {
      const still = w === 'still' || height < 520, width = w === 'still' ? 1280 : w
      const page = await open(t, { viewport: { width, height }, reducedMotion: w === 'still' ? 'reduce' : 'no-preference' })
      for (const [at, to] of [[0, 'homes/'], [1, 'business/'], [0, 'homes/']]) {
        await page.evaluate(([at, still]) => { const e = document.querySelector('.doors'), p = e.firstElementChild; if (still) e.querySelectorAll('.doors-text')[at].scrollIntoView({ block: 'center', behavior: 'instant' }); else scrollTo({ top: e.getBoundingClientRect().top + scrollY + (e.offsetHeight - p.offsetHeight) * (at ? .92 : .03), behavior: 'instant' }) }, [at, still]); await page.waitForTimeout(1100)
        const r = await page.evaluate((at) => {
          const s = document.querySelector('.doors-stage').getBoundingClientRect(), d = document.querySelectorAll('.doors-text')[at], b = d.getBoundingClientRect(), a = d.querySelector('a'), l = a.getBoundingClientRect(), bar = document.querySelector('.bar').getBoundingClientRect()
          return { seen: +getComputedStyle(d).opacity >= .99, fits: b.top >= s.top - 1 && b.bottom <= s.bottom + 1 && b.right <= s.right + 1, top: document.elementFromPoint(l.x + 20, l.y + l.height / 2) === a, edges: Math.max(Math.abs(s.left), Math.abs(innerWidth - s.right), Math.abs(document.querySelector('.hero').getBoundingClientRect().bottom - document.querySelector('.doors').getBoundingClientRect().top), Math.abs(document.querySelector('.doors').getBoundingClientRect().bottom - document.querySelector('.solutions').getBoundingClientRect().top)), under: b.top - bar.bottom, href: a.href, pics: [...document.querySelectorAll('.doors-stage img')].every((i) => i.naturalWidth > 0) }
        }, at)
        const n = `${at ? 'business' : 'home'} at ${width}x${height}${still ? ' still' : ''}`
        t.ok(r.seen, `${n}: text is not shown`); t.ok(r.fits, `${n}: text leaves the picture`); t.ok(r.top, `${n}: button is covered`); t.ok(r.pics, `${n}: a picture is missing`); t.ok(r.href === BASE + to, `${n}: links to ${r.href}`)
        t.ok(r.edges < 1.5, `${n}: white space around the picture (${r.edges})`); if (!still) t.ok(r.under >= 8, `${n}: text is under the menu bar (${r.under})`)
      }
      if (still) return
      await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
      await page.keyboard.press('Tab') // so that focus counts as keyboard focus
      await page.locator('.doors-text a').nth(1).focus(); await page.waitForTimeout(1300)
      t.ok(await page.evaluate(() => +getComputedStyle(document.querySelectorAll('.doors-text')[1]).opacity >= .99), `keyboard reaches the business link at ${width}`)
    }))
  },

  async solutions(t) {
    // Each of the six links opens the right 3D model, or the enquiry form with its topic ticked.
    const page = await open(t, DESKTOP), links = await page.$$eval('.solutions li a', (l) => l.map((a) => a.href))
    t.ok(links.length === 6, `${links.length} solutions`)
    for (let i = 0; i < links.length; i++) {
      await page.goto(BASE); await page.locator('.solutions li a').nth(i).click(); await page.waitForURL(links[i]); await page.waitForTimeout(500)
      const q = new URL(links[i]).searchParams
      if (q.get('tab')) t.ok(await page.locator(`[role=tab][data-model=${q.get('tab')}]`).getAttribute('aria-selected') === 'true', `${links[i]} opens its model`)
      else t.ok(await page.$$eval('[name=topic]:checked', (l) => l.map((x) => x.value).join()) === q.get('topic'), `${links[i]} ticks its topic`)
    }
  },

  async energy(t) {
    // The saving counts up from 0 to 30 when it is seen, and the button starts an energy audit enquiry.
    await Promise.all([[1440, 900], [390, 844], [820, 1100]].map(async ([width, height]) => {
      const page = await open(t, { viewport: { width, height } }), read = () => page.locator('[data-count-to]').textContent()
      t.ok(await read() === '0', `waits at 0 at ${width}`)
      await page.locator('.meter').evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' })); await page.waitForTimeout(700)
      const mid = +await read(); t.ok(mid > 0 && mid < 30, `is counting at ${width}: ${mid}`)
      await page.waitForTimeout(2400); t.ok(await read() === '30', `ends at 30 at ${width}`)
      const share = await page.evaluate(() => document.querySelector('.meter-track div').offsetWidth / document.querySelector('.meter-track').offsetWidth); t.ok(Math.abs(share - .7) < .02, `bar fills at ${width}: ${share}`)
      await page.click('.energy-btn'); await page.waitForURL(/contact/); await page.waitForTimeout(500); t.ok((await page.locator('[name=note]').inputValue()).includes('an energy audit'), 'the enquiry mentions the energy audit')
    }))
    const still = await open(t, { ...DESKTOP, reducedMotion: 'reduce' }); t.ok(await still.locator('[data-count-to]').textContent() === '30', 'shows 30 at once without motion')
  },

  async reviews(t) {
    // Both arrows move the reviews, all five can be read, and nothing covers the arrows or the review.
    await Promise.all([[1440, 900], [390, 844], [360, 640], [820, 1100], [2560, 1300]].map(async ([width, height]) => {
      const page = await open(t, { viewport: { width, height }, hasTouch: width < 900 }), seen = new Set(), front = page.locator('.rv [data-at="0"]')
      await page.locator('.rv').evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }))
      for (const [arrow, times] of [['next', 5], ['prev', 2]]) for (let k = 0; k < times; k++) {
        await page.locator(`.rv [data-${arrow}]`).click(); await page.waitForTimeout(720); seen.add(await front.locator('strong').textContent())
        const r = await front.evaluate((f) => { const b = f.getBoundingClientRect(), q = f.querySelector('blockquote'); return { wide: b.left < 0 || b.right > innerWidth, cut: q.scrollHeight > q.clientHeight + 8 } })
        t.ok(!r.wide && !r.cut, `review fits at ${width}`)
      }
      t.ok(seen.size === 5, `${seen.size} of 5 reviews seen at ${width}`); t.ok((await page.locator('.rv-count').textContent()) === '4 of 5', `count is right at ${width}`)
      const ends = await page.evaluate(() => ['prev', 'next'].map((k) => { const b = document.querySelector(`.rv [data-${k}]`).getBoundingClientRect(), w = document.querySelector('.rv').getBoundingClientRect(); return Math.round(k === 'prev' ? b.left - w.left : w.right - b.right) })); t.ok(ends.every((e) => e === 0), `arrows at both ends at ${width}: ${ends}`)
      await page.keyboard.press('ArrowRight'); t.ok((await page.locator('.rv-count').textContent()) === '5 of 5', `arrow keys work at ${width}`)
    }))
  },

  async business(t) {
    // Each of the five buildings opens, one at a time, with all its text inside the picture.
    await Promise.all([[1440, 900], [390, 844], [360, 640], [820, 1100], [1100, 700], [2560, 1300]].map(async ([width, height]) => {
      const page = await open(t, { viewport: { width, height } }); await page.goto(BASE + 'business/'); const bays = page.locator('.bay'); t.ok(await bays.count() === 5, 'five buildings')
      for (const i of [1, 2, 3, 4, 0]) {
        await bays.nth(i).locator('button').click(); await page.waitForFunction((i) => +getComputedStyle(document.querySelectorAll('.bay-text')[i]).opacity > .99, i, { timeout: 8000 }).catch(() => {}); await page.waitForTimeout(1100)
        const r = await page.evaluate((i) => {
          const all = [...document.querySelectorAll('.bay')], b = all[i], o = b.getBoundingClientRect(), h = b.querySelector('button').getBoundingClientRect(), x = b.querySelector('.bay-text'), q = x.getBoundingClientRect(), img = b.querySelector('img')
          return { one: all.filter((e) => e.classList.contains('open') && e.querySelector('button').ariaExpanded === 'true').length === 1 && b.classList.contains('open'), seen: +getComputedStyle(x).opacity > .99, fits: h.top >= o.top + 8 && h.bottom <= q.top + 1 && q.right <= o.right + 1 && q.bottom <= o.bottom + 1, pic: img.naturalWidth > 0, under: o.top < 60 }
        }, i)
        t.ok(r.one, `building ${i} opens alone at ${width}`); t.ok(r.seen && r.fits, `building ${i} text fits at ${width}: ${JSON.stringify(r)}`); t.ok(r.pic, `building ${i} picture at ${width}`); if (width < 761) t.ok(!r.under, `building ${i} stays below the menu at ${width}`)
      }
    }))
  },

  async images(t) {
    await Promise.all([DESKTOP, PHONE].map(async (size) => {
      const page = await open(t, size)
      for (const p of PAGES) {
        await page.goto(BASE + p)
        await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += innerHeight * .7) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)) } })
        await page.evaluate(() => document.querySelectorAll('img').forEach((i) => (i.loading = 'eager'))); await page.waitForTimeout(2200)
        const list = await page.$$eval('img', (l) => l.filter((i) => i.currentSrc || i.src).map((i) => { const b = i.getBoundingClientRect(), cover = getComputedStyle(i).objectFit === 'cover'; return { src: (i.currentSrc || i.src).split('/').pop(), ok: i.complete && i.naturalWidth > 0, alt: i.hasAttribute('alt'), stretch: b.width ? (cover ? Math.max(b.width / i.naturalWidth, b.height / i.naturalHeight) : b.width / i.naturalWidth) : 0 } }))
        for (const i of list) { t.ok(i.ok, `${p}: ${i.src} did not load`); t.ok(i.alt, `${p}: ${i.src} has no alt`); t.ok(i.stretch <= 1.35, `${p} ${size.viewport.width}: ${i.src} is stretched ${i.stretch.toFixed(2)}x`) }
        await page.evaluate(() => scrollTo(0, 0))
        for (const c of await page.locator('main canvas:visible').all()) {
          await c.scrollIntoViewIfNeeded(); const a = await c.evaluate((e) => e.toDataURL()); await page.waitForTimeout(300); const b = await c.evaluate((e) => e.toDataURL())
          t.ok(a !== b, `${p} ${size.viewport.width}: loop animation is moving`)
        }
      }
      await page.goto(BASE); await page.click('[data-cmd=movie]'); await page.waitForTimeout(2600)
      t.ok(await page.evaluate(() => { const e = document.querySelector('[data-room=movie]'); return +getComputedStyle(e).opacity > .95 && e.querySelector('img').naturalWidth > 0 && document.querySelector('[data-r=curtains]').textContent === 'Closed' }), 'movie command changes the room')
      for (const n of ['morning', 'night', 'evening']) { await page.click(`[data-cmd=${n}]`); await page.waitForTimeout(2500); t.ok(await page.evaluate((n) => { const e = document.querySelector(`.rooms-bg [data-room=${n}]`); return +getComputedStyle(e).opacity > .95 && e.querySelector('img').currentSrc.includes(`living-${n}`) }, n), `${n} command shows its own picture`) }
      const sizes = await page.$$eval('.rooms-bg img', (l) => l.map((i) => i.naturalWidth + 'x' + i.naturalHeight + getComputedStyle(i).objectPosition)); t.ok(new Set(sizes).size === 1, `room pictures share one frame: ${sizes}`)
      await page.goto(BASE + 'homes/')
      const total = await page.locator('[data-svc]').count()
      for (let i = 0; i < total; i++) { const b = page.locator('[data-svc]').nth(i), id = await b.getAttribute('data-svc'); await b.click(); t.ok(await page.locator('[data-dev].on').count() > 0, `${id} lights up in the house`) }
    }))
    const calm = await open(t, { ...DESKTOP, reducedMotion: 'reduce' }); await calm.click('[data-cmd=night]'); t.ok(await calm.locator('[data-r=lights]').textContent() === 'Off', 'works with reduced motion')
    // while scrolling, nothing pinned in one section may cover the text of another
    await Promise.all([[390, 844], [820, 1180], [1440, 900], [2560, 1440]].map(async ([width, height]) => {
      const page = await open(t, { viewport: { width, height }, reducedMotion: 'reduce' })
      for (const p of PAGES) {
        await page.goto(BASE + p)
        const hits = await page.evaluate(async () => {
          const bad = new Set(), text = [...document.querySelectorAll('main :is(h1,h2,h3,p,li,td,th,dt,dd,summary,figcaption,blockquote)')]
          for (let y = 0; y < document.documentElement.scrollHeight - innerHeight + 200; y += innerHeight * .4) {
            scrollTo(0, y); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
            for (const e of text) if (e.checkVisibility()) for (const r of [...e.getClientRects()].slice(0, 1)) for (const f of [.1, .9]) {
              const px = r.left + r.width * f, py = r.top + r.height / 2
              if (!r.width || py < 100 || py > innerHeight - 5 || px < 0 || px >= innerWidth) continue
              const top = document.elementFromPoint(px, py), own = e.closest('main > *'), other = top?.closest('main > *')
              if (other && other !== own) bad.add(`"${e.textContent.trim().slice(0, 40)}" is covered by .${other.className.split(' ')[0]}`)
            }
          }
          return [...bad]
        })
        t.count++; hits.slice(0, 3).forEach((h) => t.fail(`${p || 'home'} ${width}: ${h}`))
      }
    }))
    // nothing may be wider than the screen, on any size
    const page = await open(t, DESKTOP)
    for (const [width, height] of SIZES) { await page.setViewportSize({ width, height }); for (const p of PAGES) { await page.goto(BASE + p); const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth); t.ok(over <= 0, `${p || 'home'} at ${width} is ${over}px too wide`) } }
  },

  async studio(t) {
    await Promise.all([DESKTOP, PHONE].map(async (size) => {
      const page = await open(t, size, 'studio/')
      for (const id of ['switches', 'curtains', 'infrared']) {
        const at = `${id} ${size.viewport.width}`
        await page.click(`[data-model=${id}]`)
        const handle = await page.waitForSelector(`iframe[title$="${id}"]`), f = await handle.contentFrame()
        await f.waitForSelector('canvas', { timeout: 20000 }); await page.waitForTimeout(2500)
        t.ok(!await f.locator('#fallback').isVisible().catch(() => false), `${at}: 3D is running`)
        const box = await f.locator('canvas').first().boundingBox()
        const clip = { x: Math.max(0, box.x), y: Math.max(0, box.y), width: Math.min(box.width, size.viewport.width - Math.max(0, box.x)), height: Math.min(box.height, size.viewport.height - Math.max(0, box.y)) }
        const a = await snap(page, clip); t.ok(a.length > 12000, `${at}: model is drawn`)
        const cx = clip.x + clip.width / 2, cy = clip.y + clip.height * .45
        await page.mouse.move(cx, cy); await page.mouse.down(); await page.mouse.move(cx + 90, cy + 10, { steps: 6 }); await page.mouse.up(); await page.waitForTimeout(600)
        t.ok(a !== await snap(page, clip), `${at}: dragging turns the model`)
        const buttons = await f.locator('button').count(); let used = 0
        for (let i = 0; i < buttons; i++) { const b = f.locator('button').nth(i); const bid = await b.getAttribute('id'); if (bid === 'expand' || bid === 'consult' || !await b.isVisible() || await b.isDisabled()) continue; try { await b.click({ timeout: 2500 }); used++ } catch (e) { t.fail(`${at}: control "${bid || (await b.textContent()).trim()}" cannot be used: ${e.message.split('\n').slice(0, 1)}`) } await f.evaluate(() => document.querySelector('dialog[open]')?.close()) }
        t.ok(used > 3, `${at}: ${used} controls work`)
      }
      await page.click('[data-studio-add]'); t.ok(await page.locator('[data-count]').textContent() === '1', 'the model can be added to the enquiry')
      if (await page.locator('.studio-stage iframe').count() !== 3) t.fail('three models expected')
    }))
  },

  async links(t) {
    const page = await open(t, DESKTOP), all = new Map()
    for (const p of [...PAGES, 'missing-page/']) { await page.goto(BASE + p); for (const l of await page.$$eval('a[href]', (a) => a.map((x) => [x.href, x.target, x.rel, (x.textContent.trim() || x.getAttribute('aria-label') || x.querySelector('img')?.alt || '')]))) { t.ok(l[3], `${p}: a link has no name: ${l[0]}`); if (l[1] === '_blank') t.ok(l[2].includes('noopener'), `${l[0]} noopener`); all.set(l[0], p) } }
    for (const [href, from] of all) {
      if (href.startsWith(BASE + 'missing-page/#')) t.ok(true)
      else if (href.startsWith(BASE)) {
        const u = new URL(href), r = await page.request.get(u.origin + u.pathname + u.search); t.ok(r.ok(), `${from}: ${href} gives ${r.status()}`)
        if (u.hash) { const html = await r.text(); t.ok(html.includes(`id="${u.hash.slice(1)}"`), `${from}: ${href} has no target`) }
      } else if (href.startsWith('https://www.instagram.com/')) t.ok(/^https:\/\/www\.instagram\.com\/(reel\/[\w-]{11}\/|[\w.]+\/?)$/.test(href), `Instagram address ${href}`)
      else t.ok(/^(tel:|mailto:|https:\/\/wa\.me\/)/.test(href), `${from}: unexpected link ${href}`)
    }
    t.note = `${all.size} different links`
  },

  async contact(t) {
    const phone = site.phone.replace(/\D/g, '')
    const page = await open(t, PHONE)
    for (const p of PAGES) {
      await page.goto(BASE + p)
      for (const h of await page.$$eval('a[href*="wa.me"]', (a) => a.map((x) => x.href))) { const u = new URL(h); t.ok(u.pathname === '/' + phone && u.searchParams.get('text')?.startsWith('Hello GNL'), `${p}: WhatsApp link ${h}`) }
      for (const h of await page.$$eval('a[href^="mailto:"]', (a) => a.map((x) => x.href))) t.ok(h.startsWith('mailto:' + site.email), `${p}: email link ${h}`)
      for (const h of await page.$$eval('a[href^="tel:"]', (a) => a.map((x) => x.href))) t.ok(h === 'tel:' + site.phone, `${p}: phone link ${h}`)
    }
    // Every WhatsApp button must really ask the browser for WhatsApp.
    const context = page.context(); let asked = ''
    await context.route('https://wa.me/**', (r) => { asked = r.request().url(); r.fulfill({ body: 'ok' }) })
    await page.goto(BASE + 'contact/'); await page.locator('.ways a[href*="wa.me"]').click(); await page.waitForTimeout(500); t.ok(asked.includes(phone), 'WhatsApp link opens WhatsApp')
    await page.bringToFront()
    // home enquiry
    await page.click('[name=via][value=whatsapp]'); t.ok(await page.locator('#e-name').isVisible(), 'asks for a name first')
    await page.locator('label:has([value=Villa])').click(); await page.locator('label:has([value="Voice control"])').click()
    await page.fill('[name=name]', 'Test & Co'); await page.fill('[name=area]', 'Adyar'); await page.fill('[name=note]', 'Two floors, 100% new wiring')
    asked = ''; await page.click('[name=via][value=whatsapp]'); await page.waitForTimeout(600)
    let text = asked && new URL(asked).searchParams.get('text') || ''; t.ok(asked.includes('/' + phone) && ['Test & Co', 'Adyar', 'Villa', 'Voice control', '100% new wiring'].every((w) => text.includes(w)), `home form opens WhatsApp with every answer: ${text}`)
    // business enquiry with a list, by email
    await page.bringToFront(); await page.goto(BASE + 'business/'); await page.locator('[data-use]').click(); await page.waitForURL(/for=business/); await page.waitForTimeout(500)
    t.ok(await page.locator('[data-basket] li').count() > 0, 'quantities carry over to the enquiry')
    await page.locator('label:has([value=Hotel])').click(); await page.fill('[name=name]', 'Asha'); await page.fill('[name=company]', 'Test Hotel')
    const cdp = await context.newCDPSession(page); let mail = ''; await cdp.send('Page.enable'); cdp.on('Page.frameRequestedNavigation', (e) => (mail = e.url)); cdp.on('Page.navigatedWithinDocument', () => {})
    await page.click('[name=via][value=email]'); await page.waitForTimeout(600)
    const q = new URLSearchParams(mail.split('?')[1]); t.ok(mail.startsWith('mailto:' + site.email) && q.get('subject') === 'Business quote request' && ['Asha', 'Test Hotel', 'Hotel', 'Smart switch panels'].every((w) => q.get('body')?.includes(w)), `business form opens an email with every answer: ${mail.slice(0, 200)}`)
  },
}

const chosen = process.argv.slice(2), names = chosen.length ? chosen : Object.keys(checks)
let failed = 0
await Promise.all(names.map(async (name) => {
  const t = { count: 0, bad: new Set(), fail(m) { this.bad.add(m) }, ok(v, m) { this.count++; if (!v) this.bad.add(m) } }, from = Date.now()
  try { await checks[name](t) } catch (e) { t.fail('stopped: ' + e.message.split('\n').slice(0, 3).join(' ')) }
  failed += t.bad.size
  console.log(`${t.bad.size ? 'FAIL' : 'pass'}  ${name}: ${t.count} checks${t.note ? ', ' + t.note : ''}, ${((Date.now() - from) / 1000).toFixed(0)} s${[...t.bad].slice(0, 25).map((b) => '\n      ' + b).join('')}`)
}))
await browser.close(); server.close(); process.exit(failed ? 1 : 0)
