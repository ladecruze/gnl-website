// The home picture slides apart while the page scrolls past it. The position eases towards the scroll, so a mouse wheel looks smooth too.
export function doors(el) {
  const pin = el.firstElementChild, links = [...el.querySelectorAll('.doors-text a')]
  const START = .12, END = .78 // share of the scroll where the doors begin to move and are fully open
  let now = -1, frame = 0, last = 0
  const travel = () => el.offsetHeight - pin.offsetHeight
  const target = () => { const t = travel(), x = Math.min(1, Math.max(0, (-el.getBoundingClientRect().top / (t || 1) - START) / (END - START))); return x * x * (3 - 2 * x) }
  const draw = (time = 0) => {
    // Eased by elapsed time, not by frame, so slow and fast screens settle equally quickly.
    const to = target(), gap = to - now, step = 1 - Math.exp(-(last ? Math.min(time - last, 200) : 16) / 65)
    last = time
    now = now < 0 || Math.abs(gap) < .002 ? to : now + gap * step
    el.style.setProperty('--o', now.toFixed(4)); el.classList.toggle('opened', now > .75)
    if (now === to) frame = last = 0; else frame = requestAnimationFrame(draw)
  }
  const move = () => { frame ||= requestAnimationFrame(draw) }
  draw()
  addEventListener('scroll', move, { passive: true }); addEventListener('resize', move)
  // Someone using the keyboard reaches both links: focusing one scrolls to the moment it is shown.
  links.forEach((a, i) => (a.onfocus = () => { if (travel() > 0 && a.matches(':focus-visible')) scrollTo({ top: el.getBoundingClientRect().top + scrollY + travel() * (i ? .9 : .04) }) }))
  // Fetch both pictures shortly before the section is reached.
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.querySelectorAll('img').forEach((i) => (i.loading = 'eager')); io.disconnect() } }, { rootMargin: '900px' })
  io.observe(el)
  return () => { io.disconnect(); cancelAnimationFrame(frame); removeEventListener('scroll', move); removeEventListener('resize', move) }
}
