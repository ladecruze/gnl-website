// Customer reviews: an arrow at each end, swipe on touch screens, left and right keys. The row goes round without an end.
export function reviews(el) {
  const row = el.querySelector('.rv'), view = el.querySelector('.rv-view'), all = [...view.children], count = el.querySelector('.rv-count'), n = all.length
  let at = 0, x = 0, y = 0
  const show = (to) => {
    at = (to + n) % n
    all.forEach((f, i) => { let d = (i - at + n) % n; if (d > n / 2) d -= n; f.dataset.at = d; f.style.setProperty('--side', Math.sign(d)); f.ariaHidden = d ? 'true' : 'false' })
    count.textContent = `${at + 1} of ${n}`
  }
  el.querySelector('[data-prev]').onclick = () => show(at - 1)
  el.querySelector('[data-next]').onclick = () => show(at + 1)
  row.onkeydown = (e) => { const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (by) { e.preventDefault(); show(at + by) } }
  all.forEach((f, i) => (f.onclick = () => i !== at && show(i)))
  view.addEventListener('touchstart', (e) => { x = e.touches[0].clientX; y = e.touches[0].clientY }, { passive: true })
  view.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y; if (Math.abs(dx) > 40 && Math.abs(dx) > 1.5 * Math.abs(dy)) show(at + (dx < 0 ? 1 : -1)) }, { passive: true })
  show(0)
}
