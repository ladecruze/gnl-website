import { mountLoops, speak } from './loop.js'
import { hero } from './hero.js'
import { explorer, day } from './house.js'
import { shop, estimate, planner, count, onList } from './enquiry.js'
import { studio } from './studio.js'
import { tabs } from './tabs.js'
import { doors } from './doors.js'
import { energy } from './energy.js'

const $ = (s, r = document) => r.querySelector(s), all = (s, r = document) => [...r.querySelectorAll(s)]
const body = document.body, bar = $('.bar'), burger = $('.burger'), main = $('#main')

// The shell stays on screen between pages, so its addresses must not depend on the current one.
all('.bar a, .foot a, link[rel*=icon], link[rel=manifest]').forEach((a) => (a.href = a.href))
all('.bar img, .foot img').forEach((i) => (i.src = i.src))

let clean = []
function mount() {
  clean.forEach((f) => f()); clean = []
  // Fix the full address of pictures that load later: the page address may have changed by then.
  all('img[loading=lazy]').forEach((i) => { if (!i.complete || !i.naturalWidth) i.src = i.src })
  mountLoops(document)
  const use = (sel, f) => all(sel, main).forEach((el) => { const c = f(el); if (typeof c === 'function') clean.push(c) })
  use('[data-hero]', hero); use('[data-house]', explorer); use('[data-day]', day); use('[data-doors]', doors); use('[data-energy]', energy); use('[data-shop]', shop); use('[data-estimate]', estimate)
  use('[data-planner]', planner); use('[data-studio]', studio); use('[data-tabs]', (el) => { tabs(el, (b) => all('[role=tabpanel]', el).forEach((p) => (p.hidden = p.id !== b.getAttribute('aria-controls')))) })
  use('[data-quotes]', (el) => { const go = (n) => el.scrollBy({ left: n * el.firstElementChild.offsetWidth, behavior: 'smooth' }); $('[data-prev]', main).onclick = () => go(-1); $('[data-next]', main).onclick = () => go(1) })
  // details[name] exclusivity for browsers that do not support it yet
  all('details[name]', main).forEach((d) => d.addEventListener('toggle', () => d.open && all(`details[name="${d.name || d.getAttribute('name')}"]`, main).forEach((o) => o !== d && (o.open = false))))
  if (matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) use('.model', (el) => {
    const im = $('img', el)
    el.onpointermove = (e) => { const r = im.getBoundingClientRect(); im.style.transform = `perspective(900px) rotateY(${((e.clientX - r.left) / r.width - .5) * 12}deg) rotateX(${((e.clientY - r.top) / r.height - .5) * -10}deg)` }
    el.onpointerleave = () => (im.style.transform = '')
  })
  use('.cta', (el) => { const io = new IntersectionObserver(([e]) => e.isIntersecting && speak(el, 1400), { threshold: .5 }); io.observe(el); return () => io.disconnect() })
  use('.voice-hero', (el) => { const id = setInterval(() => speak(el, 1800), 4200); speak(el, 1800); return () => clearInterval(id) })
}

// Page changes: fetch the next page once, swap the DOM, keep a real address for sharing and search.
const cache = new Map()
const key = (u) => u.origin + u.pathname
function load(u) {
  const k = key(u)
  if (!cache.has(k)) cache.set(k, fetch(k).then((r) => { if (!r.ok) throw r.status; return r.text() }).then((t) => new DOMParser().parseFromString(t, 'text/html')).catch((e) => { cache.delete(k); throw e }))
  return cache.get(k)
}
let turn = 0
async function go(u, { push = true, y = 0 } = {}) {
  const mine = ++turn
  let doc
  try { doc = await load(u) } catch { location.href = u.href; return }
  if (mine !== turn) return
  if (push) { history.replaceState({ y: scrollY }, ''); history.pushState({ y: 0 }, '', u.href) }
  const swap = () => {
    menu(false)
    document.title = doc.title
    for (const s of ['meta[name=description]', 'meta[property="og:title"]', 'meta[property="og:description"]', 'meta[property="og:url"]']) $(s)?.setAttribute('content', $(s, doc).content)
    const can = $('link[rel=canonical]'); if (can) can.href = $('link[rel=canonical]', doc)?.href || u.href
    $('script[type="application/ld+json"]').textContent = $('script[type="application/ld+json"]', doc).textContent
    body.dataset.tone = doc.body.dataset.tone
    main.replaceChildren(...[...$('#main', doc).childNodes].map((n) => document.importNode(n, true)))
    current(); mount(); stick()
    const target = u.hash && $(u.hash)
    target ? target.scrollIntoView() : scrollTo({ top: y, behavior: 'instant' })
    main.focus({ preventScroll: true })
  }
  if (document.startViewTransition && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    // A quick second click skips the running transition. The page still changes, so that is not an error.
    const t = document.startViewTransition(swap); t.ready.catch(() => {}); t.finished.catch(() => {})
  }
  else swap()
}
const current = () => all('.bar nav a, .foot nav a').forEach((a) => a.pathname === location.pathname ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'))
const internal = (a) => a && a.origin === location.origin && !a.target && !a.hasAttribute('download') && /\/$/.test(a.pathname)
document.addEventListener('click', (e) => {
  const a = e.target.closest('a')
  if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !internal(a)) return
  const u = new URL(a.href)
  if (key(u) === key(location) && u.hash) return
  e.preventDefault()
  if (u.href === location.href) { menu(false); scrollTo({ top: 0, behavior: 'smooth' }); return }
  go(u)
})
const warm = (e) => { const a = e.target.closest?.('a'); if (internal(a) && a.pathname !== location.pathname) load(new URL(a.href)).catch(() => {}) }
document.addEventListener('pointerover', warm, { passive: true }); document.addEventListener('focusin', warm)
history.scrollRestoration = 'manual'
let here = key(location)
addEventListener('popstate', (e) => { if (key(location) !== here || !location.hash) go(new URL(location.href), { push: false, y: e.state?.y || 0 }) })
addEventListener('scroll', () => { here = key(location) }, { passive: true })

function menu(open) {
  document.documentElement.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Menu')
  main.inert = open
}
burger.onclick = () => menu(burger.getAttribute('aria-expanded') !== 'true')
addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.documentElement.classList.contains('open')) { menu(false); burger.focus() } })
matchMedia('(min-width:1081px)').addEventListener('change', () => menu(false))
const wa = $('.wa')
const stick = () => { bar.classList.toggle('stuck', scrollY > 20); wa.classList.toggle('away', scrollY < innerHeight * .6 || $('.foot').getBoundingClientRect().top < innerHeight - 60 || !!$('.planner,.studio-stage', main)) }
addEventListener('scroll', stick, { passive: true })
const badge = () => { const b = $('[data-count]'), n = count(); b.hidden = !n; b.textContent = n; b.setAttribute('aria-label', n + ' items in your enquiry') }
onList(badge)
current(); mount(); stick(); badge()
if (location.hash) $(location.hash)?.scrollIntoView()
