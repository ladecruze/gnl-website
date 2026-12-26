import { speak } from './loop.js'
const small = matchMedia('(max-width:760px)')
export function explorer(el) {
  const $ = (s) => el.querySelector(s), cam = $('.cam'), btns = [...el.querySelectorAll('[data-svc]')], devs = [...el.querySelectorAll('[data-dev]')], chips = [...el.querySelectorAll('[data-scene]')]
  // keep the frame on the house: never mostly soil below it or empty sky above it
  const look = (x, y, z) => { if (z > 1) y = Math.max(110 + 340 / z, Math.min(y, 710 - 340 / z)); cam.style.transform = `translate(${600 - x * z}px,${436 - y * z}px) scale(${z})` }
  const tell = (a, b) => { $('[data-said]').textContent = a; $('[data-reply]').textContent = b; speak(el, 1500) }
  const light = (ids) => devs.forEach((d) => d.classList.toggle('on', ids === true || ids.includes(d.dataset.dev)))
  const close = () => btns.forEach((b) => { b.setAttribute('aria-expanded', false); b.nextElementSibling.hidden = true })
  const press = (c) => chips.forEach((x) => x.setAttribute('aria-pressed', x === c))
  function open(b, talk = true) {
    const was = b.getAttribute('aria-expanded') === 'true'
    close(); press()
    if (was) { light([]); look(600, 436, 1); return }
    const top = b.getBoundingClientRect().top
    b.setAttribute('aria-expanded', true); b.nextElementSibling.hidden = false; light([b.dataset.svc])
    const [x, y, z] = b.dataset.at.split(',').map(Number); look(x, y, small.matches ? z * 1.12 : z)
    if (talk) tell(b.dataset.say, b.dataset.reply)
    // keep the tapped row where the finger is when another row above it closes
    const shift = b.getBoundingClientRect().top - top; if (shift && talk) scrollBy({ top: shift, behavior: 'instant' })
  }
  btns.forEach((b) => (b.onclick = () => open(b)))
  const scenes = {
    morning: ['Good morning', 'Curtains open, water is hot, coffee is on.', ['geyser', 'music', 'garden', 'kitchen', 'wifi']],
    leaving: ['I’m leaving', 'Everything is off, locked and watched.', ['lock', 'camera', 'alarm', 'garage', 'vacuum', 'gas', 'wifi']],
    night: ['Good night', 'Doors locked, gas checked, AC set for sleep.', ['lock', 'curtains', 'ac', 'gas', 'camera', 'alarm', 'garage', 'presence']],
    all: ['Show me everything', `All ${btns.length} services at once.`, true],
  }
  chips.forEach((c) => (c.onclick = () => { const s = scenes[c.dataset.scene]; close(); press(c); light(s[2]); look(600, 436, 1); tell(s[0], s[1]) }))
  press(); light(['lights', 'tv', 'wifi']); look(600, 436, 1)
}
export function day(el) {
  const pic = el.querySelector('.day-pic'), clock = el.querySelector('[data-clock]'), steps = [...el.querySelectorAll('article')]
  const show = (a) => { steps.forEach((s) => s.classList.toggle('on', s === a)); pic.dataset.filter = a.dataset.filter; clock.textContent = a.dataset.time; pic.querySelectorAll('img').forEach((i) => i.classList.toggle('on', i.dataset.room === a.dataset.room)) }
  // The step nearest the reading line is on, however fast the page was scrolled.
  let now
  const pick = () => { const line = innerHeight * (small.matches ? .8 : .58), a = steps.filter((s) => s.getBoundingClientRect().top < line).pop() || steps[0]; if (a !== now) show(now = a) }
  addEventListener('scroll', pick, { passive: true }); addEventListener('resize', pick); pick()
  return () => { removeEventListener('scroll', pick); removeEventListener('resize', pick) }
}
