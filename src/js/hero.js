import { speak } from './loop.js'
const scenes = {
  morning: { room: 'morning', said: 'Good morning', reply: 'Curtains open, lights off. It’s a bright one today.', lights: 'Off', curtains: 'Open', ac: 'Off', door: 'Locked' },
  evening: { room: 'evening', said: 'Good evening', reply: 'Warm lights on, curtains open. Welcome home.', lights: 'Warm, 60%', curtains: 'Open', ac: '24°', door: 'Locked' },
  movie: { room: 'movie', said: 'Movie time', reply: 'Curtains closed, lights low. Enjoy the film.', lights: 'Glow, 10%', curtains: 'Closed', ac: '23°', door: 'Locked' },
  night: { room: 'night', said: 'Good night', reply: 'Lights off, doors locked. Sleep well.', lights: 'Off', curtains: 'Closed', ac: '26°, quiet', door: 'Locked' },
}
const words = [[/morning|wake|open.*curtain|sun/i, 'morning'], [/movie|film|cinema|close.*curtain|tv/i, 'movie'], [/night|sleep|lights? off|turn off/i, 'night'], [/evening|home|lights? on|turn on|warm/i, 'evening']]
export function hero(el) {
  const $ = (s) => el.querySelector(s), said = $('[data-said]'), reply = $('[data-reply]'), chips = [...el.querySelectorAll('[data-cmd]')]
  let typing
  const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches
  const from = location.href, abs = (u) => new URL(u, from).href // the address may already have changed when this runs
  const fetchRooms = () => el.querySelectorAll('[data-src],[data-srcset]').forEach((n) => { if (n.dataset.srcset) { n.srcset = abs(n.dataset.srcset); delete n.dataset.srcset } if (n.dataset.src) { n.src = abs(n.dataset.src); delete n.dataset.src } })
  const idle = setTimeout(fetchRooms, 1800)
  function play(name, heard) {
    const s = scenes[name]; fetchRooms(); clearInterval(typing); speak(el, 1700)
    chips.forEach((c) => c.setAttribute('aria-pressed', c.dataset.cmd === name))
    const text = heard || s.said
    const act = () => {
      reply.textContent = s.reply; el.dataset.scene = name
      el.querySelectorAll('[data-room]').forEach((r) => r.classList.toggle('on', r.dataset.room === s.room))
      for (const k of ['lights', 'curtains', 'ac', 'door']) $(`[data-r=${k}]`).textContent = s[k]
    }
    if (reduced) { said.textContent = text; act(); return }
    let i = 0; said.textContent = ''; reply.textContent = '\u00a0'
    typing = setInterval(() => { said.textContent = text.slice(0, ++i); if (i >= text.length) { clearInterval(typing); act() } }, 38)
  }
  chips.forEach((c) => (c.onclick = () => play(c.dataset.cmd)))
  // Speaking uses the browser's own speech service and only starts when the visitor taps the microphone.
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition, mic = $('[data-mic]')
  let rec
  if (Rec) {
    mic.hidden = false
    mic.onclick = () => {
      if (rec) { rec.stop(); return }
      rec = new Rec(); rec.lang = 'en-IN'; rec.maxAlternatives = 3
      let got = false
      const stop = () => { rec = null; mic.classList.remove('live'); mic.setAttribute('aria-label', 'Speak a command'); speak(el, 1) }
      rec.onresult = (e) => { got = true; const t = e.results[0][0].transcript, m = words.find(([r]) => [...e.results[0]].some((a) => r.test(a.transcript))); if (m) play(m[1], t[0].toUpperCase() + t.slice(1)); else { said.textContent = t; reply.textContent = 'Try “Good morning”, “Movie time” or “Good night”.' } }
      rec.onerror = (e) => { got = true; reply.textContent = e.error === 'not-allowed' ? 'The microphone is blocked. Allow it in your browser, or tap a command below.' : 'I didn’t catch that. Try again, or tap a command below.' }
      rec.onend = () => { if (!got) reply.textContent = 'I didn’t catch that. Try again, or tap a command below.'; stop() }
      clearInterval(typing); said.textContent = 'Listening'; reply.textContent = 'Say “Movie time” or “Good night”.'
      mic.classList.add('live'); mic.setAttribute('aria-label', 'Stop listening'); speak(el, 0)
      try { rec.start() } catch { stop() }
    }
  }
  return () => { clearTimeout(idle); clearInterval(typing); rec?.abort() }
}
