// The enquiry list is kept in this browser only. It is sent when the visitor sends their message.
const KEY = 'gnl-enquiry', subs = new Set()
let list = {}
try { list = JSON.parse(localStorage.getItem(KEY)) || {} } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(list)) } catch {} subs.forEach((f) => f()) }
export const onList = (f) => { subs.add(f); return () => subs.delete(f) }
export const count = () => Object.keys(list).length
export const add = (name, qty = 1) => { list[name] = qty; save() }
const drop = (name) => { delete list[name]; save() }
let timer
export function toast(t) { const el = document.querySelector('.toast'); el.textContent = t; el.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => el.classList.remove('on'), 2600) }

export function shop(el) {
  const items = [...el.querySelectorAll('.shelf>li')], q = el.querySelector('[data-q]'), chips = [...el.querySelectorAll('.chips button')]
  let cat = new URLSearchParams(location.search).get('c') || ''
  const filter = () => {
    const words = q.value.toLowerCase().trim().split(/\s+/); let n = 0
    items.forEach((i) => { const ok = (!cat || i.dataset.cat === cat) && words.every((w) => i.dataset.text.includes(w)); i.hidden = !ok; n += ok })
    el.querySelector('[data-none]').hidden = !!n; chips.forEach((c) => c.setAttribute('aria-pressed', c.dataset.cat === cat))
  }
  chips.forEach((c) => (c.onclick = () => { cat = c.dataset.cat; const u = new URL(location.href); cat ? u.searchParams.set('c', cat) : u.searchParams.delete('c'); history.replaceState(history.state, '', u); filter(); const top = el.getBoundingClientRect().top + scrollY - 70; if (scrollY > top) scrollTo({ top }) }))
  q.oninput = filter
  const paint = () => el.querySelectorAll('[data-add]').forEach((b) => { const on = b.dataset.add in list; b.classList.toggle('in', on); b.textContent = on ? 'Remove from enquiry' : 'Add to enquiry' })
  el.querySelectorAll('[data-add]').forEach((b) => (b.onclick = () => { const n = b.dataset.add; if (n in list) { drop(n); toast('Removed from your enquiry') } else { add(n); toast('Added to your enquiry') } }))
  filter(); paint(); return onList(paint)
}

export function estimate(el) {
  const f = el.querySelector('form'), out = el.querySelector('[data-bill]'); let bill = []
  const calc = () => {
    const units = +f.units.value, bhk = +f.bhk.value, inc = [...f.querySelectorAll('[name=inc]:checked')].map((i) => i.value), rooms = bhk + 2
    const per = { switches: [['Smart switch panels', rooms + bhk], ['Gateways', 1]], security: [['Smart door locks', 1], ['Video doorbells', 1]], curtains: [['Curtain motors with track', bhk + 1]], climate: [['IR remotes', bhk + 1]], sensors: [['Presence sensors', rooms], ['Door and window sensors', bhk + 1], ['Gas leak sensors', 1]] }
    bill = inc.flatMap((k) => per[k]).map(([n, q]) => [n, q * units])
    if (inc.length && !inc.includes('switches') && (inc.includes('sensors') || inc.includes('climate') || inc.includes('curtains'))) bill.push(['Gateways', units])
    el.querySelector('[data-units]').textContent = units; f.units.style.setProperty('--v', (units - 1) / 1.99 + '%')
    out.innerHTML = bill.map(([n, q]) => `<tr><th scope="row">${n}</th><td>${q.toLocaleString('en-IN')}</td></tr>`).join('') || '<tr><td colspan="2" style="text-align:left;font-weight:400">Choose at least one group to see quantities.</td></tr>'
    el.querySelector('[data-use]').disabled = !bill.length
  }
  f.oninput = calc; f.onsubmit = (e) => e.preventDefault(); calc()
  el.querySelector('[data-use]').onclick = () => { if (!bill.length) return; bill.forEach(([n, q]) => add(n, q)); try { sessionStorage.setItem('gnl-units', `${f.units.value} units, ${f.bhk.value} BHK`) } catch {} const a = document.createElement('a'); a.href = '../contact/?for=business'; document.body.append(a); a.click(); a.remove() }
}

export function planner(f) {
  const p = new URLSearchParams(location.search), pick = (n) => [...f.querySelectorAll(`[name="${n}"]:checked`)].map((i) => i.value).join(', '), $ = (s) => f.querySelector(s)
  if (p.get('for') === 'business') $('[name=for][value=business]').checked = true
  f.querySelectorAll('[name=topic]').forEach((t) => { if (t.value === p.get('topic')) t.checked = true }) // links such as "Plan security" tick their topic
  if (p.get('plan')) f.note.value = 'I would like to start with: ' + p.get('plan') + '.'
  try { f.qty.value = sessionStorage.getItem('gnl-units') || '' } catch {}
  const side = () => f.querySelectorAll('[data-for]').forEach((d) => (d.hidden = d.dataset.for !== pick('for')))
  f.addEventListener('change', side); side()
  const basket = $('[data-basket]'), ul = basket.querySelector('ul')
  const paint = () => {
    basket.hidden = !count(); ul.replaceChildren(...Object.entries(list).map(([n, q]) => {
      const li = document.createElement('li'), s = document.createElement('span'), i = document.createElement('input'), b = document.createElement('button')
      s.textContent = n; i.type = 'number'; i.min = 1; i.value = q; i.inputMode = 'numeric'; i.setAttribute('aria-label', 'Quantity of ' + n); i.onchange = () => { i.value = Math.max(1, +i.value | 0); list[n] = +i.value; try { localStorage.setItem(KEY, JSON.stringify(list)) } catch {} }
      b.type = 'button'; b.setAttribute('aria-label', 'Remove ' + n); b.innerHTML = '<svg class="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'; b.onclick = () => drop(n)
      li.append(s, i, b); return li
    }))
  }
  paint()
  f.name_ = $('[name=name]'); const err = $('#e-name')
  f.name_.oninput = () => { if (f.name_.value.trim()) { err.hidden = true; f.name_.removeAttribute('aria-invalid') } }
  f.onsubmit = (e) => {
    e.preventDefault()
    if (!f.name_.value.trim()) { err.hidden = false; f.name_.setAttribute('aria-invalid', true); f.name_.focus(); return }
    const biz = pick('for') === 'business', v = (n) => $(`[name=${n}]`).value.trim()
    const rows = [['Name', v('name')], ['Location', v('area')], ...(biz ? [['Company', v('company')], ['Business', pick('trade')], ['Quantity', v('qty')]] : [['Home', pick('place')], ['Stage', pick('stage')]]), ['Interested in', pick('topic')]].filter((r) => r[1]).map((r) => r.join(': '))
    const items = Object.entries(list).map(([n, q]) => `- ${n}: ${q}`)
    const text = [biz ? 'Hello GNL, I would like a business quote.' : 'Hello GNL, I would like a free consultation.', '', ...rows, ...(items.length ? ['', 'My list:', ...items] : []), ...(v('note') ? ['', v('note')] : [])].join('\n')
    const phone = document.querySelector('.foot a[href^="tel:"]').href.replace(/\D/g, ''), mail = document.querySelector('.foot a[href^="mailto:"]').href
    if (e.submitter?.value === 'email') location.href = `${mail}?subject=${encodeURIComponent(biz ? 'Business quote request' : 'Home automation consultation')}&body=${encodeURIComponent(text.replace(/\n/g, '\r\n'))}`
    else window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }
  return onList(paint)
}
