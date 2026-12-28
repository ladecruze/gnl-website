import { site, wa, services, products, categories, reviews, reels, homeFaq, voiceFaq } from './data.mjs'
import { house } from './house.mjs'

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
export const icon = (n) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${{
  mic: 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21',
  plus: 'M12 5v14M5 12h14', close: 'M6 6l12 12M18 6L6 18', left: 'M15 5l-7 7 7 7', right: 'M9 5l7 7-7 7',
  phone: 'M6.5 3.5l3 .5 1.500 4-2 1.800a12 12 0 0 0 5.200 5.200l1.800-2 4 1.500.500 3a2 2 0 0 1-2 2.200A16.500 16.500 0 0 1 4.300 5.500a2 2 0 0 1 2.200-2z',
  mail: 'M3.500 6h17v12h-17zM3.500 6.500l8.500 6.500 8.500-6.500', play: 'M8 5.500v13l10.500-6.500z', cube: 'M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9', search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l4.500 4.500',
}[n]}"/></svg>`
export const waIcon = `<svg class="ico fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.200a9.700 9.700 0 0 0-8.300 14.700L2.300 21.800l5-1.300A9.700 9.700 0 1 0 12 2.200zm0 17.700c-1.500 0-3-.4-4.200-1.200l-.3-.2-3 .8.800-2.900-.2-.3A8 8 0 1 1 12 19.900zm4.500-6c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.600 6.600 0 0 1-3.300-2.900c-.2-.4.200-.4.700-1.300a.5.500 0 0 0 0-.4l-.8-1.900c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300 3 3 0 0 0-.9 2.200c0 1.300.900 2.500 1.100 2.700a10 10 0 0 0 3.900 3.500c1.500.600 2 .7 2.700.6a2.300 2.300 0 0 0 1.600-1.100c.2-.6.200-1 .1-1.100z"/></svg>`
const img = (r, src, alt, w, h, extra = 'loading="lazy"') => `<img src="${r}assets/images/${src}.webp" alt="${esc(alt)}" width="${w}" height="${h}" ${extra} decoding="async">`
const loop = (cls = '') => `<canvas class="loop ${cls}" data-loop aria-hidden="true"></canvas>`
const faq = (list) => `<div class="faq">${list.map(([q, a]) => `<details name="faq"><summary>${q}${icon('plus')}</summary><p>${a}</p></details>`).join('')}</div>`
// The two pictures under the hero. Each spot is [left %, top %, where its label opens, name, text].
const places = [
  { id: 'home', pic: 'rooms/home-lounge', alt: 'Living room with warm lighting, curtains and a smart lock on the front door', link: 'homes/', action: 'See home automation', text: 'We plan it, wire it, install it and show the whole family how to use it.', spots: [
    [67.3, 38, 'left', 'Curtains', 'Open at sunrise and close for a film, by voice or on a schedule.'],
    [23.6, 16, 'right', 'Lights', 'Say “dim the lights” and the room settles into a soft glow.'],
    [80, 59, 'left', 'Wall switch', 'Works by hand too, so guests never need an app.'],
    [88.6, 48, 'up', 'Door lock', 'Opens with a fingerprint or a PIN. Nobody carries a key.'],
  ] },
  { id: 'business', pic: 'rooms/hotel-corridor', alt: 'Hotel corridor with a smart lock on every room door', link: 'business/', action: 'See business supply', text: 'Switches, locks, lighting and controls for builders, hotels, designers and dealers.', spots: [
    [90, 52, 'up', 'Room locks', 'Guests use a card. The front desk sets up each one with an encoder.'],
    [69.7, 50, 'up', 'Door panels', 'Do not disturb or room service, shown outside every room.'],
    [44.2, 14.7, 'right', 'Lighting', 'Downlights and strips, supplied with matching drivers.'],
  ] },
]
const cta = (r, title, text, kind = 'home') => `
<section class="cta"><div class="wrap">${loop('cta-loop')}
<h2>${title}</h2><p>${text}</p>
<div class="acts"><a class="btn ink" href="${r}contact/${kind === 'business' ? '?for=business' : ''}">${kind === 'business' ? 'Request a quote' : 'Plan my home'}</a><a class="btn line" href="${wa(kind === 'business' ? 'Hello GNL, I would like to discuss supply for a project.' : 'Hello GNL, I would like a free consultation.')}" target="_blank" rel="noopener">${waIcon}Chat on WhatsApp</a></div>
</div></section>`
const studioLinks = (r) => [['switches', 'Touch switches', 'Pick the size, layout, glass and bezel.'], ['curtains', 'Curtain motor', 'Open and close it, or look inside the track.'], ['infrared', 'IR remote', 'Take it apart, then try the AC controls.']]
  .map(([id, n, t]) => `<a class="model" href="${r}studio/?tab=${id}"><img src="${r}assets/3d/previews/${id}.webp" alt="3D model of the ${n.toLowerCase()}" width="720" height="560" loading="lazy" decoding="async"><strong>${n}</strong><span>${t}</span></a>`).join('')

const serviceRows = [
  ['Lighting and switches', 'Touch panels, dimmers and lighting scenes. Set the mood for dinner, or switch off a whole floor on your way out.', 'products/touch-switches', 'products/?c=Switches', 'See switches'],
  ['Curtains and blinds', 'Quiet motors that open with the sunrise, or close from the sofa when the film starts.', 'products/curtain-motor', 'products/?c=Curtains', 'See curtain motors'],
  ['Cooling and entertainment', 'One small remote on the network runs the AC, fan, TV and music you already own.', 'products/ir-remote', 'studio/?tab=infrared', 'Try the remote in 3D'],
  ['Locks, doorbells and cameras', 'Open with a fingerprint, see who is outside and check the driveway from anywhere.', 'products/door-lock', 'products/?c=Security', 'See security'],
  ['Sensors and safety', 'Lights that follow you, and early warnings for gas, smoke and water leaks.', 'products/sensors', 'products/?c=Sensors', 'See sensors'],
  ['Electrical work and Wi-Fi', 'Wiring, sockets, distribution boards and network points, planned before the interiors go in.', 'products/gateway', 'contact/', 'Discuss your wiring'],
]

export const pages = [
{ slug: '', nav: 'Home', tone: 'dark', title: 'Smart Home Automation & AI Voice Control in Chennai | GNL', desc: 'GNL designs, wires and installs AI voice-controlled homes in Chennai, and supplies smart switches, locks, curtains and lighting to businesses. Book a free consultation.',
body: (r) => `
<section class="hero" data-hero data-scene="evening">
  <div class="rooms-bg">
    ${['evening', 'morning', 'movie', 'night'].map((s) => `<picture data-room="${s}"${s === 'evening' ? ' class="on"' : ''}><source media="(max-width:760px)" ${s === 'evening' ? 'srcset' : 'data-srcset'}="${r}assets/images/rooms/living-${s}-mobile.webp"><img ${s === 'evening' ? 'src' : 'data-src'}="${r}assets/images/rooms/living-${s}.webp" alt="${s === 'evening' ? 'Living room with warm evening lighting' : ''}" ${s === 'evening' ? 'fetchpriority="high"' : ''}></picture>`).join('')}
  </div>
  <div class="wrap hero-in">
    <div class="hero-copy">
      <h1>Say the word. Your home does the rest.</h1>
      <p>GNL designs, wires and installs homes that answer to your voice. Lights, curtains, cooling, locks and cameras, set up by our own team in Chennai.</p>
      <div class="acts"><a class="btn go" href="${r}contact/">Plan my home</a><a class="btn glass" href="${r}business/">Supply for business</a></div>
    </div>
    <div class="console">
      <div class="console-top">${loop()}
        <div class="talk" aria-live="polite"><q data-said>Good evening</q><span data-reply>Warm lights on, curtains open. Welcome home.</span></div>
        <button class="mic" data-mic hidden aria-label="Speak a command">${icon('mic')}</button>
      </div>
      <div class="chips" role="group" aria-label="Try a command">
        <button data-cmd="morning">Good morning</button><button data-cmd="evening" aria-pressed="true">Good evening</button><button data-cmd="movie">Movie time</button><button data-cmd="night">Good night</button>
      </div>
      <dl class="readout"><div><dt>Lights</dt><dd data-r="lights">Warm, 60%</dd></div><div><dt>Curtains</dt><dd data-r="curtains">Open</dd></div><div><dt>AC</dt><dd data-r="ac">24°</dd></div><div><dt>Front door</dt><dd data-r="door">Locked</dd></div></dl>
    </div>
  </div>
</section>

<section class="wrap band places" data-places>
  <div class="places-top"><h2>One home, or a hundred doors</h2>
    <div class="switch" role="tablist" aria-label="What are you planning?"><button role="tab" id="place-home" aria-controls="places-home" aria-selected="true">For your home</button><button role="tab" id="place-business" aria-controls="places-business" aria-selected="false" tabindex="-1">For your business</button></div>
  </div>
  <div class="places-stage">${places.map((p, i) => `<div class="place${i ? '' : ' on'}" role="tabpanel" id="places-${p.id}" aria-labelledby="place-${p.id}"${i ? ' inert' : ''}>
    <div class="view"><div class="view-in">${img(r, p.pic, p.alt, 1600, 900)}${p.spots.map(([x, y, side, name, text], n) => `<div class="spot ${side}${x < 50 ? ' wide' : ''}" style="--x:${x}%;--y:${y}%"><button aria-expanded="${!n}" aria-label="${name}">${icon('plus')}</button><p><strong>${name}</strong>${text}</p></div>`).join('')}</div></div>
    <div class="place-card"><p>${p.text}</p><a class="btn ink" href="${r}${p.link}">${p.action}</a></div>
  </div>`).join('')}</div>
</section>

<section class="wrap band what" data-rows>
  <h2>One team, from the first wire to the first word</h2>
  <div class="what-grid">
    <figure>${serviceRows.map((s, i) => img(r, s[2], '', 900, 700, `loading="lazy" ${i ? '' : 'class="on"'}`)).join('')}</figure>
    <div class="rows">${serviceRows.map((s, i) => `<details name="what"${i ? '' : ' open'}><summary>${s[0]}${icon('plus')}</summary><div><p>${s[1]}</p><a class="link" href="${r}${s[3]}">${s[4]}</a></div></details>`).join('')}</div>
  </div>
</section>

<section class="ai-strip"><div class="wrap">
  <h2>AI first, people always</h2>
  <div class="ai-cols">
    <p><strong>It understands you.</strong> Speak the way you normally do. Alexa, Google and Siri work out what you mean and pass it to the house.</p>
    <p><strong>It notices things.</strong> Sensors know a room is occupied, and the doorbell can tell a person from passing movement.</p>
    <p><strong>We stay close.</strong> A real team in Chennai sets it up, teaches your family and picks up the phone afterwards.</p>
  </div>
  <a class="btn go" href="${r}voice/">See how voice and AI work</a>
</div></section>

<section class="wrap band studio-teaser">
  <div class="head"><h2>Pick it up. Turn it around.</h2><p>Our 3D studio lets you hold a product before you buy it. Rotate it, change the finish and switch it on.</p></div>
  <div class="models">${studioLinks(r)}</div>
</section>

<section class="voices"><div class="wrap">
  <h2>From homes we have worked on</h2>
  <div class="quotes" data-quotes tabindex="0" role="group" aria-label="Customer reviews">${reviews.map(([q, n, w]) => `<figure><blockquote>${esc(q)}</blockquote><figcaption><strong>${esc(n)}</strong>${esc(w)}</figcaption></figure>`).join('')}</div>
  <div class="quote-nav"><button data-prev aria-label="Previous review">${icon('left')}</button><button data-next aria-label="Next review">${icon('right')}</button><span>30+ smart homes completed</span></div>
</div></section>
${cta(r, 'Tell us about your place', 'Share a floor plan or a few photos. We will tell you what is possible and what we need to check on site. The first consultation is free.')}` },

{ slug: 'homes', nav: 'For homes', tone: 'light', title: 'Home Automation Services in Chennai | GNL', desc: `Voice-controlled lights, curtains, AC, locks, cameras, sensors, pumps and more, installed in new and existing Chennai homes. Explore all ${services.flatMap((g) => g.items).length} services in an interactive house.`,
faq: homeFaq,
body: (r) => `
<section class="wrap top"><h1>Everything in your home, on speaking terms</h1><p>Tap any line below and the house will show you what it does.</p></section>
<section class="explorer" data-house><div class="wrap ex-grid">
  <div class="ex-view"><div class="ex-stage">${house}</div>
    <div class="ex-say" aria-live="polite">${loop()}<div><q data-said>Dim the living room lights</q><span data-reply>Living room dimmed.</span></div></div>
    <div class="chips" role="group" aria-label="Whole-house scenes"><button data-scene="morning">Good morning</button><button data-scene="leaving">I’m leaving</button><button data-scene="night">Good night</button><button data-scene="all">Show everything</button></div>
  </div>
  <div class="ex-list">${services.map((g) => `<h2>${g.group}</h2><ul>${g.items.map((s) => `<li><button data-svc="${s.id}" data-at="${s.at}" data-say="${esc(s.say)}" data-reply="${esc(s.reply)}" aria-expanded="false"><strong>${s.name}</strong><q>${esc(s.say)}</q></button><p hidden>${s.what}</p></li>`).join('')}</ul>`).join('')}</div>
</div></section>

<section class="wrap band"><div class="head"><h2>New walls or old, both work</h2><p>We automate homes under construction and homes people already live in. The difference is where the electronics go.</p></div>
<div class="two">
  <article>${img(r, 'products/titan-switch', 'Brushed metal modular switch panel', 855, 360)}<h3>Building or renovating</h3><p>We join your architect and electrician early. Wiring, switch heights, curtain pockets, camera points and Wi-Fi are drawn before plastering starts, so nothing is patched in later.</p></article>
  <article>${img(r, 'products/retrofit-modules', 'Two small smart modules that fit behind a wall switch', 900, 832)}<h3>Already living there</h3><p>Small nodes slip in behind the switches you have. The walls and main wiring stay as they are, and you can begin with a single room.</p></article>
</div></section>

<section class="starts"><div class="wrap"><h2>Good places to begin</h2>
<div class="start-list">
  <article><h3>One room</h3><p>The living room or main bedroom.</p><ul><li>Lights and fan</li><li>AC and TV by voice</li><li>Three scenes of your choice</li></ul><a class="link" href="${r}contact/?plan=One room">Plan one room</a></article>
  <article><h3>Whole apartment</h3><p>Every room, front door included.</p><ul><li>Switches in each room</li><li>Smart lock and video doorbell</li><li>Curtains in the main rooms</li><li>Gas and motion sensors</li></ul><a class="link" href="${r}contact/?plan=Whole apartment">Plan my apartment</a></article>
  <article><h3>Villa</h3><p>Indoors, outdoors and everything between.</p><ul><li>All of the apartment list</li><li>Gate, cameras and garden</li><li>Pump, tank and energy tracking</li><li>Wi-Fi on every floor</li></ul><a class="link" href="${r}contact/?plan=Villa">Plan my villa</a></article>
</div></div></section>

<section class="wrap band"><h2>How we get there</h2>
<ol class="steps"><li><h3>We visit</h3><p>Walk us through your day. We check the wiring, the switch boxes and the Wi-Fi.</p></li><li><h3>You choose</h3><p>You get a room-by-room plan and a quotation. Nothing starts until you approve it.</p></li><li><h3>We install</h3><p>Our own team fits, wires and tests every device.</p></li><li><h3>You talk to it</h3><p>We connect your voice assistant, build your scenes and practise with the whole family.</p></li></ol></section>

<section class="wrap band split"><div><h2>Questions people ask first</h2><p>Something else on your mind? <a href="tel:${site.phone}">Call ${site.phoneText}</a>.</p>
<h3 class="reels-h">Short films from our Instagram</h3><ul class="reels">${reels.map(([id, t]) => `<li><a href="https://www.instagram.com/reel/${id}/" target="_blank" rel="noopener">${icon('play')}${t}</a></li>`).join('')}</ul></div>${faq(homeFaq)}</section>
${cta(r, 'Start with one room', 'Or start with a question. Either way, the first consultation is free.')}` },

{ slug: 'voice', nav: 'Voice & AI', tone: 'dark', title: 'AI Voice Assistant Home Automation | Alexa, Google, Siri | GNL', desc: 'See how Alexa, Google Assistant and Siri run a home from morning to night, what the AI does, what works without internet, and how GNL keeps it private.',
faq: voiceFaq,
body: (r) => `
<section class="voice-hero"><div class="wrap">${loop('big')}<h1>A home that gets what you mean</h1><p>No menus and no hunting for the right switch. You talk, an AI assistant works out what you want, and the house we wired makes it happen.</p></div></section>
<section class="day" data-day><div class="day-stage"><div class="day-pic">${['morning', 'evening', 'movie', 'night'].map((s) => `<img data-room="${s}" src="${r}assets/images/rooms/living-${s}.webp" alt="" loading="lazy" decoding="async"${s === 'morning' ? ' class="on"' : ''}>`).join('')}<time data-clock>6:30 am</time></div></div>
<div class="day-steps wrap"><h2>One day, in your own words</h2>${[
  ['6:30 am', 'morning', '', 'Good morning', 'Curtains open slowly, the water heater is already warm and the kitchen light comes on.'],
  ['9:10 am', 'morning', 'dim', 'I’m leaving', 'Lights, fans and AC go off. The door locks, the cameras start watching and you get a note if a window is open.'],
  ['1:45 pm', 'morning', '', 'Who is at the door?', 'The doorbell spots a person and rings your phone. You talk to the courier from the office.'],
  ['4:20 pm', 'morning', '', 'Fill the tank', 'The pump starts, and it stops by itself when the tank is full.'],
  ['6:45 pm', 'evening', '', 'I’m home', 'Your fingerprint opens the door. Warm lights and the AC are on before your shoes are off.'],
  ['9:00 pm', 'movie', '', 'Movie time', 'Curtains close, the lights sink to a low glow and the TV turns on.'],
  ['11:15 pm', 'night', '', 'Good night', 'Everything goes dark except a soft path to the bathroom. Doors locked, gas checked.'],
].map(([t, s, f, q, a]) => `<article data-room="${s}" data-filter="${f}" data-time="${t}"><time>${t}</time><q>${q}</q><p>${a}</p></article>`).join('')}</div></section>
<section class="wrap band"><div class="head"><h2>What the AI does, and what it does not</h2><p>We put AI where it saves you effort. The basics stay simple and stay yours.</p></div>
<div class="does"><div><h3>The AI handles</h3><ul><li><strong>Understanding speech.</strong> “It’s too bright in here” can be enough to dim the lights, once we have set up the scene.</li><li><strong>Recognising people.</strong> Selected locks know a face, a palm or a fingerprint. Doorbells can filter out passing movement.</li><li><strong>Reading the room.</strong> Presence sensors know someone is still reading on the sofa, so the lights stay on.</li></ul></div>
<div><h3>You stay in charge of</h3><ul><li><strong>Every switch.</strong> Wall switches always work by hand.</li><li><strong>Unlocking.</strong> Opening a door by voice needs your PIN.</li><li><strong>The microphone.</strong> Mute it whenever you want. Schedules and sensors carry on without it.</li></ul></div></div></section>
<section class="assist"><div class="wrap"><h2>Use the assistant you already know</h2>
<div class="table" tabindex="0" role="region" aria-label="Voice assistant comparison"><table><thead><tr><th scope="col">Assistant</th><th scope="col">Good if you have</th><th scope="col">You will need</th></tr></thead><tbody>
<tr><th scope="row">Amazon Alexa</th><td>An Echo speaker, or want one built into the wall</td><td>An Echo device, the Alexa app or one of our Alexa wall screens</td></tr>
<tr><th scope="row">Google Assistant</th><td>Android phones and Nest speakers</td><td>A phone or a Nest speaker with the Google Home app</td></tr>
<tr><th scope="row">Apple Siri</th><td>iPhone, Apple Watch or HomePod</td><td>A gateway that supports Apple Home, which we supply</td></tr></tbody></table></div></div></section>
<section class="wrap band split"><div><h2>Before you say hello</h2><p>Want to hear every command? <a href="${r}homes/">Explore all ${services.flatMap((g) => g.items).length} services</a> in the interactive house.</p></div>${faq(voiceFaq)}</section>
${cta(r, 'Teach your home its first word', 'Tell us which assistant you use and we will plan around it.')}` },

{ slug: 'business', nav: 'For business', tone: 'light', title: 'Smart Switch, Lock & Automation Supplier in Chennai | B2B | GNL', desc: 'GNL supplies smart switches, locks, curtain motors, lighting and controls to builders, designers, electrical contractors, hotels and offices, with planning and installation support.',
body: (r) => `
<section class="wrap top biz-top"><div><h1>Smart hardware, supplied to your project</h1><p>Buy the products on their own, or have our team plan, install and hand them over. One Chennai contact for switches, locks, lighting, curtains and controls.</p><div class="acts"><a class="btn go" href="#estimate">Build a starting list</a><a class="btn line" href="${r}products/">Browse products</a></div></div>${img(r, 'products/luxeray-switch', 'Glass switch panel with a built-in screen', 1200, 900, 'fetchpriority="high"')}</section>

<section class="wrap band who" data-tabs><h2>Who we supply</h2>
<div class="tabs" role="tablist" aria-label="Type of business">${['Builders', 'Architects and designers', 'Contractors and dealers', 'Hotels', 'Offices'].map((t, i) => `<button role="tab" id="t${i}" aria-controls="p${i}" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${t}</button>`).join('')}</div>
${[
  ['Builders and developers', 'Offer smart-ready flats without redesigning the electrical plan.', ['Standard kits per flat type, repeated across the tower', 'Building intercom linking gate, lobby and every flat', 'Handover training for buyers and the facilities team'], 'products/villa-intercom'],
  ['Architects and interior designers', 'Hardware that suits the finish schedule, with the technical part handled.', ['Glass, metal and custom layouts you can preview in 3D', 'Curtain pockets, track lengths and lighting points marked on drawings', 'Samples to show your client'], 'products/touch-switches'],
  ['Electrical contractors and dealers', 'Products you can fit yourself, and someone to call when you need help.', ['Switches, nodes, relays, drivers and gateways', 'Fits standard Indian gang boxes', 'Setup support for your own installers'], 'products/retrofit-modules'],
  ['Hotels and serviced apartments', 'Room controls that guests understand and energy that is not wasted.', ['Card locks, encoder and RFID cards', 'Energy-saving key switches', 'Do-not-disturb and room service panels'], 'products/hotel-locks'],
  ['Offices and commercial spaces', 'Lights, cooling and access that follow your working hours.', ['Schedules and presence sensors for lights', 'Central VRF and VRV air conditioning control', 'Access control, cameras and wired Wi-Fi points'], 'products/control-screen'],
].map((w, i) => `<div role="tabpanel" id="p${i}" aria-labelledby="t${i}" ${i ? 'hidden' : ''}><div><h3>${w[0]}</h3><p>${w[1]}</p><ul>${w[2].map((x) => `<li>${x}</li>`).join('')}</ul></div>${img(r, w[3], w[0], 900, 600)}</div>`).join('')}</section>

<section class="estimate" id="estimate" data-estimate><div class="wrap"><div class="head"><h2>Build a starting list</h2><p>Set the size of your project and see roughly what it needs. We correct the numbers against your drawings before quoting.</p></div>
<div class="est-grid"><form>
  <label class="range">Homes or rooms in the project<output data-units>24</output><input type="range" name="units" min="1" max="200" value="24"></label>
  <fieldset><legend>Size of each</legend><div class="seg">${['1 BHK', '2 BHK', '3 BHK', '4 BHK'].map((b, i) => `<label><input type="radio" name="bhk" value="${i + 1}" ${i === 1 ? 'checked' : ''}><span>${b}</span></label>`).join('')}</div></fieldset>
  <fieldset><legend>Include</legend><div class="checks">${[['switches', 'Smart switches', 1], ['security', 'Locks and doorbells', 1], ['curtains', 'Curtain motors', 0], ['climate', 'AC and TV control', 1], ['sensors', 'Sensors', 0]].map(([v, t, c]) => `<label><input type="checkbox" name="inc" value="${v}" ${c ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div></fieldset>
</form><div class="bill" aria-live="polite"><table><thead><tr><th scope="col">Item</th><th scope="col">Quantity</th></tr></thead><tbody data-bill></tbody></table><div class="acts"><button class="btn go" data-use>Add to my enquiry</button></div></div></div></div></section>

<section class="wrap band"><h2>How supply works</h2><ol class="steps"><li><h3>Send the scope</h3><p>A bill of quantities, a floor plan or a short message with the number of units.</p></li><li><h3>Agree the kit</h3><p>We match products to your drawings and budget, and arrange samples where you need them.</p></li><li><h3>Receive the goods</h3><p>We agree quantities and delivery stages with your site team in the quotation.</p></li><li><h3>Hand over</h3><p>Fit it with your own electricians, or have our team install and test it.</p></li></ol></section>
${cta(r, 'Send us your drawings', 'Tell us the type of project, the number of units and when you need material on site.', 'business')}` },

{ slug: 'products', nav: 'Products', tone: 'light', title: 'Smart Switches, Locks, Sensors & Curtain Motors | Products | GNL', desc: 'Browse smart touch switches, retrofit nodes, gateways, sensors, door locks, video doorbells, curtain motors and lighting from GNL in Chennai. Add items to one enquiry.',
body: (r) => `
<section class="wrap top"><h1>Products</h1><p>For one room or a whole building. Add what interests you and send it to us as a single enquiry.</p></section>
<section class="wrap shop" data-shop><div class="shop-bar"><label class="search">${icon('search')}<span class="sr">Search products</span><input type="search" placeholder="Search products" data-q></label><div class="chips" role="group" aria-label="Filter by type"><button aria-pressed="true" data-cat="">All</button>${categories.map((c) => `<button aria-pressed="false" data-cat="${c}">${c}</button>`).join('')}</div></div>
<p class="none" data-none hidden>Nothing matches that. Try another word, or <a href="${r}contact/">ask us</a> to source it.</p>
<ul class="shelf">${products.map((x) => `<li data-cat="${x.cat}" data-text="${esc((x.name + ' ' + x.line + ' ' + x.specs.join(' ') + ' ' + x.cat).toLowerCase())}">
<div class="pic">${img(r, 'products/' + x.img, x.name, 900, 700)}</div>
<div class="info"><h2>${x.name}</h2><p>${x.line}</p><ul>${x.specs.map((s) => `<li>${s}</li>`).join('')}</ul><div class="row"><button class="btn small" data-add="${esc(x.name)}">Add to enquiry</button>${x.tab ? `<a class="link" href="${r}studio/?tab=${x.tab}">View in 3D</a>` : ''}</div></div></li>`).join('')}</ul>
<p class="brochure">Prefer paper? <a href="${r}assets/brochure/gnl-smart-home-brochure.pdf" target="_blank" rel="noopener">Open the full brochure</a> (PDF, 4 MB).</p></section>
${cta(r, 'Not sure what fits?', 'Send a photo of your switchboard or a floor plan and we will suggest the right products.')}` },

{ slug: 'studio', nav: '3D Studio', tone: 'light', title: '3D Studio: Try Smart Switches & Curtain Motors | GNL', desc: 'Rotate, zoom and configure GNL smart touch switches, motorised curtains and the IR remote in 3D, in your browser on phone, tablet or computer.',
body: (r) => `
<section class="wrap studio-top"><h1>3D Studio</h1><div class="tabs" role="tablist" aria-label="Choose a model" data-studio-tabs>${[['switches', 'Touch switches'], ['curtains', 'Curtain motor'], ['infrared', 'IR remote']].map(([id, t], i) => `<button role="tab" id="tab-${id}" data-model="${id}" aria-controls="viewer" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${t}</button>`).join('')}</div></section>
<section class="studio-stage" data-studio data-base="${r}studio/viewer/" id="viewer" role="tabpanel" aria-labelledby="tab-switches"><div class="studio-wait">${loop()}<p>Loading the 3D model</p></div><noscript><p>The 3D studio needs JavaScript.</p></noscript></section>
<section class="wrap studio-foot"><p data-hint>Drag to turn it. Pinch, or use the plus and minus buttons, to zoom. Scroll the page from outside the model.</p><button class="btn go" data-studio-add>Add this to my enquiry</button></section>` },

{ slug: 'contact', nav: null, tone: 'light', title: 'Contact GNL | Free Smart Home Consultation in Chennai', desc: 'Plan your smart home or request a business quote. Send GNL your enquiry by WhatsApp, email or phone: +91 99401 71945, Chennai, Tamil Nadu.',
body: (r) => `
<section class="wrap contact"><div class="contact-side"><h1>Let’s plan it together</h1><p>Answer a few quick questions. We turn them into a message you can read before you send it.</p>
<ul class="ways"><li><a href="tel:${site.phone}">${icon('phone')}${site.phoneText}</a></li><li><a href="${wa('Hello GNL, I have a question.')}" target="_blank" rel="noopener">${waIcon}WhatsApp</a></li><li><a href="mailto:${site.email}">${icon('mail')}${site.email}</a></li></ul><p class="where">Chennai, Tamil Nadu, India</p></div>
<form class="planner" data-planner novalidate>
  <fieldset><legend>Who is this for?</legend><div class="seg"><label><input type="radio" name="for" value="home" checked><span>My home</span></label><label><input type="radio" name="for" value="business"><span>My business</span></label></div></fieldset>
  <div data-for="home"><fieldset><legend>What kind of place is it?</legend><div class="checks">${['Apartment', 'Independent house', 'Villa'].map((t) => `<label><input type="radio" name="place" value="${t}"><span>${t}</span></label>`).join('')}</div></fieldset>
  <fieldset><legend>What stage is it at?</legend><div class="checks">${['Under construction', 'Renovating', 'Living there now'].map((t) => `<label><input type="radio" name="stage" value="${t}"><span>${t}</span></label>`).join('')}</div></fieldset></div>
  <div data-for="business" hidden><label class="field">Company<input name="company" autocomplete="organization"></label><fieldset><legend>What do you do?</legend><div class="checks">${['Builder', 'Architect or designer', 'Contractor or dealer', 'Hotel', 'Office', 'Other'].map((t) => `<label><input type="radio" name="trade" value="${t}"><span>${t}</span></label>`).join('')}</div></fieldset><label class="field">Number of units or quantity<input name="qty" inputmode="numeric"></label></div>
  <fieldset><legend>What would you like to talk about?</legend><div class="checks">${['Lighting and switches', 'Curtains', 'AC and TV', 'Locks and cameras', 'Sensors and safety', 'Voice control', 'Appliances', 'Wiring and Wi-Fi'].map((t) => `<label><input type="checkbox" name="topic" value="${t}"><span>${t}</span></label>`).join('')}</div></fieldset>
  <div class="basket" data-basket hidden><h2>Your list</h2><ul></ul></div>
  <label class="field">Your name<input name="name" autocomplete="name" required aria-describedby="e-name"></label><p class="err" id="e-name" hidden>Add your name so we know who to reply to.</p>
  <label class="field">Area or site location<input name="area" autocomplete="address-level2"></label>
  <label class="field">Anything else? (optional)<textarea name="note" rows="3"></textarea></label>
  <div class="acts"><button class="btn go" name="via" value="whatsapp">${waIcon}Continue in WhatsApp</button><button class="btn line" name="via" value="email">${icon('mail')}Send by email</button></div>
  <p class="fine">Nothing is stored on this website. Your message opens in WhatsApp or your mail app, and you press send.</p>
</form></section>` },

{ slug: '404', file: '404.html', nav: null, tone: 'light', noindex: true, title: 'Page not found | GNL', desc: 'This page does not exist.',
body: (r) => `<section class="wrap top lost">${loop()}<h1>That page isn’t here</h1><p>The link may be old. Try one of these instead.</p><div class="acts"><a class="btn go" href="${r}">Go to the home page</a><a class="btn line" href="${r}contact/">Contact us</a></div></section>` },
]
