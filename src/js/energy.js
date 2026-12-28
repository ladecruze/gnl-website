// Counts the saving up from 0 and fills the bar, once, when the section comes into view.
export function energy(el) {
  const card = el.querySelector('.meter'), out = el.querySelector('[data-count-to]'), to = +out.dataset.countTo
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return
  let timer
  out.textContent = 0; card.classList.add('wait')
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return
    io.disconnect(); card.classList.remove('wait')
    let n = 0; timer = setInterval(() => { out.textContent = ++n; if (n >= to) clearInterval(timer) }, 1500 / to)
  }, { threshold: .3 })
  io.observe(el)
  return () => { io.disconnect(); clearInterval(timer) }
}
