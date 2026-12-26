// The GNL symbol as a living line: rests as an infinity loop, opens into a voice wave when the house is spoken to.
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const loops = new Set()
let raf = 0
export function mountLoops(root) {
  root.querySelectorAll('[data-loop]').forEach((c) => {
    if (c.loop) return
    const l = c.loop = { c, g: c.getContext('2d'), talk: 0, goal: 0, seen: false, ink: !!c.closest('.cta') }
    l.size = new ResizeObserver(() => { const d = Math.min(devicePixelRatio, 2); c.width = c.clientWidth * d; c.height = c.clientHeight * d; paint(l, performance.now()) })
    l.size.observe(c)
    l.io = new IntersectionObserver(([e]) => { l.seen = e.isIntersecting; if (l.seen) run() })
    l.io.observe(c); loops.add(l)
  })
  for (const l of loops) if (!l.c.isConnected) { l.size.disconnect(); l.io.disconnect(); loops.delete(l) }
}
export function speak(root, ms = 1700) {
  root.querySelectorAll('[data-loop]').forEach((c) => { const l = c.loop; if (!l) return; l.goal = 1; clearTimeout(l.t); if (ms) l.t = setTimeout(() => (l.goal = 0), ms) })
  run()
}
const run = () => { if (!raf) raf = requestAnimationFrame(tick) }
function tick(now) {
  raf = 0
  if (document.hidden) return
  let any = false
  for (const l of loops) if (l.seen && l.c.isConnected) { l.talk += (l.goal - l.talk) * .09; paint(l, now); any = true }
  if (any && !reduced.matches) run()
}
document.addEventListener('visibilitychange', run)
function paint(l, now) {
  const { c, g, talk } = l, w = c.width, h = c.height, N = 180, t = now / 1000
  if (!w) return
  g.clearRect(0, 0, w, h)
  const line = Math.max(2, h * .085), X = w / 2 - line, Y = h / 2 - line, pts = []
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI * 2 - Math.PI / 2, s = 1 + Math.sin(a) ** 2 * .35
    const x = Math.cos(a) * X / s * 1.02, y = Math.sin(2 * a) * Y * .98 / s
    const u = i / N * 2 - 1, env = Math.cos(u * Math.PI / 2) ** 1.6
    const wy = env * Y * (.55 * Math.sin(u * 11 + t * 7) + .4 * Math.sin(u * 19 - t * 9.5))
    pts.push([w / 2 + x + (u * X - x) * talk, h / 2 + y + (wy - y) * talk])
  }
  g.lineCap = 'round'; g.lineJoin = 'round'
  const head = reduced.matches ? .2 : (t * .22) % 1
  for (let i = 0; i < N; i++) {
    let d = head - i / N; if (d < 0) d += 1
    const f = Math.max(0, 1 - d * 2.2)
    g.lineWidth = line * (1 - talk * .45)
    g.strokeStyle = l.ink ? `rgb(${46 - 34 * f | 0},${212 - 190 * f | 0},${96 - 59 * f | 0})` : mix(f, talk)
    g.beginPath(); g.moveTo(...pts[i]); g.lineTo(...pts[i + 1]); g.stroke()
  }
}
const mix = (f, talk) => { const k = Math.min(1, f + talk * .55); return `rgb(${8 + (168 - 8) * k * k | 0},${122 + (232 - 122) * k | 0},${58 + 20 * k | 0})` }
