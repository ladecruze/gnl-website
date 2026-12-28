import { tabs } from './tabs.js'
// Home or business: the switch wipes between two pictures, and each picture has spots that explain one product.
export function places(el) {
  const panels = [...el.querySelectorAll('[role=tabpanel]')], spots = [...el.querySelectorAll('.spot button')]
  tabs(el, (b) => panels.forEach((p) => { const on = p.id === b.getAttribute('aria-controls'); p.classList.toggle('on', on); p.inert = !on }))
  // The second picture waits until the section is close, so the first wipe never shows an empty frame.
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.querySelectorAll('img').forEach((i) => (i.loading = 'eager')); io.disconnect() } }, { rootMargin: '600px' })
  io.observe(el)
  spots.forEach((s) => (s.onclick = () => {
    const open = s.getAttribute('aria-expanded') !== 'true', here = s.closest('.view')
    spots.forEach((x) => here.contains(x) && x.setAttribute('aria-expanded', x === s && open))
  }))
  return () => io.disconnect()
}
