export function tabs(root, pick) {
  const list = [...root.querySelectorAll('[role=tab]')]
  const choose = (b, focus) => {
    list.forEach((x) => { x.setAttribute('aria-selected', x === b); x.tabIndex = x === b ? 0 : -1 })
    b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: focus === undefined ? 'instant' : 'smooth' }); if (focus) b.focus(); pick(b)
  }
  list.forEach((b, i) => {
    b.onclick = () => choose(b, false)
    b.onkeydown = (e) => { const n = { ArrowRight: (i + 1) % list.length, ArrowLeft: (i + list.length - 1) % list.length, Home: 0, End: list.length - 1 }[e.key]; if (n !== undefined) { e.preventDefault(); choose(list[n], true) } }
  })
  return choose
}
