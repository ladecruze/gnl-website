// Five buildings: choosing one opens it and closes the one before.
export function bays(el) {
  const all = [...el.children]
  let back
  // The name sits just above the text, whatever its height.
  const fit = () => all.forEach((b) => b.style.setProperty('--foot', `${b.querySelector('.bay-text').offsetHeight + 14}px`))
  const open = (one) => all.forEach((b) => { b.classList.toggle('open', b === one); b.querySelector('button').setAttribute('aria-expanded', b === one) })
  const settle = (b) => {
    if (b.getAnimations().length) { back = setTimeout(settle, 60, b); return }
    const y = b.getBoundingClientRect().top - 84
    if (y < 0) scrollBy({ top: y, behavior: 'smooth' })
  }
  all.forEach((b) => (b.querySelector('button').onclick = () => {
    open(b)
    // On phones the one above closes, so the chosen one can slide under the menu bar: bring it back once it has settled.
    clearTimeout(back); back = setTimeout(settle, 640, b)
  }))
  const ro = new ResizeObserver(fit); ro.observe(el); fit()
  return () => { ro.disconnect(); clearTimeout(back) }
}
