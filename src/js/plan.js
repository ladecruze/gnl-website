// "What are you planning?": pointing at, tapping or focusing a name shows its picture and its link.
export function plan(el) {
  const names = [...el.querySelectorAll('[data-plan-for]')], pics = [...el.querySelectorAll('[data-pic]')]
  let wait
  const show = (b) => {
    names.forEach((n) => { n.setAttribute('aria-pressed', n === b); n.parentNode.classList.toggle('on', n === b) })
    pics.forEach((p) => p.classList.toggle('on', p.dataset.pic === b.dataset.planFor))
  }
  names.forEach((b) => {
    b.onclick = () => { clearTimeout(wait); show(b) }
    b.onpointerenter = (e) => { if (e.pointerType === 'mouse') { clearTimeout(wait); wait = setTimeout(show, 140, b) } }
    b.onpointerleave = () => clearTimeout(wait)
  })
  // Fetch the other pictures shortly before the section is reached, so the first change never shows an empty frame.
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.querySelectorAll('img').forEach((i) => (i.loading = 'eager')); io.disconnect() } }, { rootMargin: '600px' })
  io.observe(el)
  return () => { io.disconnect(); clearTimeout(wait) }
}
