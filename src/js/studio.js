import { tabs } from './tabs.js'
import { add, toast } from './enquiry.js'
import { speak } from './loop.js'
export function studio(el) {
  const main = el.closest('main'), frames = {}; let now
  const base = new URL(el.dataset.base, location.href).href
  function show(id) {
    now = id; el.setAttribute('aria-labelledby', 'tab-' + id)
    if (!frames[id]) {
      const f = frames[id] = document.createElement('iframe'); f.title = '3D model: ' + id; f.allow = 'fullscreen'; f.src = base + id + '.html'
      speak(el, 0); f.onload = () => { f.classList.add('on'); speak(el, 1) }; el.append(f)
    }
    for (const k in frames) frames[k].hidden = k !== id
    try { frames[id].contentWindow.resumeViewer?.() } catch {}
  }
  const bar = main.querySelector('[data-studio-tabs]')
  const choose = tabs(bar, (b) => { const u = new URL(location.href); u.searchParams.set('tab', b.dataset.model); history.replaceState(history.state, '', u); show(b.dataset.model) })
  const want = new URLSearchParams(location.search).get('tab')
  const first = bar.querySelector(`[data-model="${CSS.escape(want || '')}"]`)
  first ? choose(first) : show('switches')
  main.querySelector('[data-studio-add]').onclick = () => {
    const d = frames[now]?.contentDocument
    const name = now === 'switches' ? 'Touch switch: ' + (d?.querySelector('#selection')?.textContent || 'to be confirmed').replace(/ · /g, ', ') : now === 'curtains' ? 'Curtain motors' : 'IR remote'
    add(name); toast('Added to your enquiry')
  }
}
