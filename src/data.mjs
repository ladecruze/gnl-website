// All business facts live here. Edit this file, then run `npm run build`.
export const site = {
  name: 'GNL Electrical & Automation',
  url: 'https://gnlelectricalautomation.in/',
  phone: '+919940171945',
  phoneText: '+91 99401 71945',
  email: 'gnl.electricalautomation@gmail.com',
  city: 'Chennai',
}
export const wa = (text) => `https://wa.me/${site.phone.slice(1)}?text=${encodeURIComponent(text)}`

// Every home automation service. `at` is the camera position in the house drawing: x, y, zoom.
export const services = [
  { group: 'Comfort', items: [
    { id: 'lights', name: 'Lighting', say: 'Dim the living room lights', reply: 'Living room dimmed.', what: 'Dim, warm or switch any light by room, by scene or by schedule.', at: [440, 540, 1.9] },
    { id: 'strip', name: 'Colour and cove lighting', say: 'Make the bedroom ceiling purple', reply: 'Bedroom cove is purple.', what: 'LED strips behind the ceiling cove, the TV or the stairs, in white or colour.', at: [430, 330, 1.9] },
    { id: 'fan', name: 'Fans', say: 'Set the bedroom fan to three', reply: 'Fan at speed three.', what: 'Speed control for regular ceiling fans, from the wall, the app or your voice.', at: [430, 330, 1.9] },
    { id: 'curtains', name: 'Curtains and blinds', say: 'Close the curtains', reply: 'Curtains closing.', what: 'Quiet motors for curtains and roller blinds. Stop them halfway, or let sunrise open them.', at: [390, 540, 2] },
    { id: 'ac', name: 'Air conditioning', say: 'Set the bedroom to 24 degrees', reply: 'Cooling to 24.', what: 'An infrared remote on the network runs the AC you already own. Central VRF and VRV systems get their own gateway.', at: [470, 320, 2] },
    { id: 'tv', name: 'TV and entertainment', say: 'Turn on the TV', reply: 'TV is on.', what: 'TV, set-top box and sound bar on one command, with the lights dropping at the same time.', at: [520, 550, 2.1] },
    { id: 'music', name: 'Music in every room', say: 'Play music in the kitchen', reply: 'Playing in the kitchen.', what: 'Speakers grouped by room, or one playlist through the whole house.', at: [650, 545, 2.1] },
    { id: 'theatre', name: 'Projector and home theatre', say: 'Start the home theatre', reply: 'Screen down, projector on.', what: 'The projector, screen, receiver and lights start together, in the right order.', at: [470, 540, 2] },
    { id: 'announce', name: 'Announcements and intercom', say: 'Tell everyone dinner is ready', reply: 'Announced in every room.', what: 'Your voice plays on every speaker in the house, so nobody has to shout up the stairs.', at: [600, 400, 1.3] },
    { id: 'skylight', name: 'Windows, skylights and awnings', say: 'Open the skylight', reply: 'Skylight opening.', what: 'Motorised windows, roof lights, awnings and sliding doors. A rain sensor can close them for you.', at: [400, 260, 2] },
    { id: 'air', name: 'Air purifier and humidifier', say: 'Clean the bedroom air', reply: 'Purifier on. Air quality is good.', what: 'Purifiers, humidifiers, fresheners and air quality monitors that start when the air gets stale.', at: [500, 380, 2.1] },
    { id: 'heater', name: 'Room heater', say: 'Warm up the study', reply: 'Heater on until ten.', what: 'Room heaters and thermostats with a time limit, so they are never left on.', at: [830, 380, 2.1] },
    { id: 'bed', name: 'Adjustable bed', say: 'Raise the head of the bed', reply: 'Raising the bed.', what: 'Motorised beds, recliners and heated blankets, by voice from under the covers.', at: [400, 380, 2.1] },
    { id: 'study', name: 'Computer, printer and console', say: 'Turn on the study desk', reply: 'Desk is on.', what: 'Computer, monitor, printer and games console, on together and fully off at night.', at: [760, 390, 2.2] },
  ] },
  { group: 'Security', items: [
    { id: 'lock', name: 'Door locks', say: 'Lock the front door', reply: 'Front door locked.', what: 'Fingerprint, PIN, card, phone or key. Face unlock on selected models. Unlocking by voice always asks for a PIN.', at: [850, 560, 2.1] },
    { id: 'bell', name: 'Video doorbell and intercom', say: 'Who is at the door?', reply: 'Showing the front door.', what: 'See and speak to visitors from a wall screen or your phone, then let them in.', at: [930, 550, 2.1] },
    { id: 'camera', name: 'Cameras', say: 'Show me the driveway', reply: 'Driveway camera is live.', what: 'Indoor and outdoor cameras with night vision, on your phone or on a wall screen.', at: [990, 540, 1.8] },
    { id: 'presence', name: 'Motion and presence sensors', say: 'Light the stairs when someone walks by', reply: 'Stairs will light on movement.', what: 'Lights follow you through the house and go off once a room is empty.', at: [800, 550, 2] },
    { id: 'window', name: 'Door and window sensors', say: 'Is any window open?', reply: 'The study window is open.', what: 'Know what is open before you leave or go to bed.', at: [800, 340, 2] },
    { id: 'gate', name: 'Gate', say: 'Open the gate', reply: 'Gate opening.', what: 'Motorised gates on the same app, linked to the camera and the porch light.', at: [1080, 540, 1.8] },
    { id: 'garage', name: 'Garage door and shutters', say: 'Close the garage', reply: 'Garage closing.', what: 'Garage doors and rolling shutters that tell you when they have been left open.', at: [250, 570, 2] },
    { id: 'alarm', name: 'Security alarm', say: 'Arm the alarm', reply: 'Alarm is on.', what: 'One command arms every door, window and motion sensor. Turning it off by voice asks for a PIN.', at: [910, 390, 2] },
  ] },
  { group: 'Safety', items: [
    { id: 'gas', name: 'Gas leak', say: 'Is the gas off?', reply: 'Gas is off. No leak found.', what: 'A sensor near the hob alerts every phone, and can shut a motorised valve.', at: [670, 540, 2.2] },
    { id: 'smoke', name: 'Smoke', say: 'Test the smoke alarm', reply: 'Smoke alarm is working.', what: 'An alarm in the house and an alert on your phone, wherever you are.', at: [760, 320, 2.1] },
    { id: 'leak', name: 'Water leak', say: 'Any water leaks?', reply: 'No leaks. Floors are dry.', what: 'Small sensors under the sink and washing machine catch a leak early.', at: [630, 350, 2.2] },
    { id: 'sos', name: 'Help button for elders', say: 'Call for help', reply: 'Calling your family now.', what: 'A button by the bed or in the bathroom, or a spoken request, calls the family phones you choose.', at: [650, 350, 2.1] },
  ] },
  { group: 'Kitchen and chores', items: [
    { id: 'kitchen', name: 'Kitchen appliances', say: 'Start the coffee', reply: 'Coffee is brewing.', what: 'Coffee maker, kettle, oven, microwave, cooker and fridge, for models that connect or run from a smart socket.', at: [655, 560, 2.2] },
    { id: 'hood', name: 'Chimney and exhaust fans', say: 'Turn on the chimney', reply: 'Chimney is on.', what: 'Kitchen chimneys and bathroom exhaust fans that run for as long as you ask.', at: [690, 530, 2.2] },
    { id: 'laundry', name: 'Washing machine and dishwasher', say: 'Is the washing done?', reply: 'Twelve minutes left.', what: 'Start, stop and finish alerts for washers, dryers and dishwashers that connect to Wi-Fi.', at: [620, 580, 2.2] },
    { id: 'vacuum', name: 'Robot vacuum and mop', say: 'Vacuum the living room', reply: 'Cleaning the living room.', what: 'Send it to one room, start it when you leave and dock it before you are back.', at: [430, 590, 2] },
    { id: 'purifier', name: 'Water purifier and softener', say: 'Check the water filter', reply: 'Filter is good for six weeks.', what: 'Filter life, leaks and daily use for purifiers and softeners that connect.', at: [665, 540, 2.3] },
    { id: 'pets', name: 'Pet feeder and aquarium', say: 'Feed the fish', reply: 'Fish fed.', what: 'Meals on time, aquarium lights and pump on a schedule, and a camera to check in.', at: [535, 600, 2.2] },
  ] },
  { group: 'Power and outdoors', items: [
    { id: 'geyser', name: 'Water heater', say: 'Heat water for 20 minutes', reply: 'Heater on for 20 minutes.', what: 'A heavy-duty relay turns the geyser on before you wake and off when you are done.', at: [620, 330, 2.2] },
    { id: 'shower', name: 'Shower, taps and bath', say: 'Start the shower', reply: 'Shower on at 38 degrees.', what: 'Digital showers, taps and baths that reach your temperature and shut off by themselves.', at: [655, 320, 2.2] },
    { id: 'pump', name: 'Pump and water tank', say: 'Fill the tank', reply: 'Pump on. It stops when full.', what: 'The motor starts when the tank runs low and stops before it overflows.', at: [815, 220, 2] },
    { id: 'plugs', name: 'Sockets and appliances', say: 'Turn off the study socket', reply: 'Study socket is off.', what: 'Smart sockets for irons, chargers and pumps, so nothing is left running.', at: [790, 390, 2.2] },
    { id: 'energy', name: 'Energy use', say: 'How much power did we use today?', reply: 'Here is today, by room.', what: 'See what each circuit uses and find out what drives the bill.', at: [800, 520, 2.1] },
    { id: 'backup', name: 'Solar, inverter and generator', say: 'How much battery is left?', reply: 'Battery is at 80 percent.', what: 'See solar output and backup charge, and choose what stays on in a power cut.', at: [680, 220, 1.9] },
    { id: 'ev', name: 'Electric car charger', say: 'Start charging the car', reply: 'Charging. Full by six.', what: 'Charge at night or when the sun is out, and stop at the level you set.', at: [970, 590, 2] },
    { id: 'garden', name: 'Garden and balcony', say: 'Water the plants', reply: 'Watering for ten minutes.', what: 'Drip lines, sprinklers and robot mowers on a timer, with garden lights to match.', at: [180, 560, 1.8] },
    { id: 'pool', name: 'Pool and fountain', say: 'Turn on the pool lights', reply: 'Pool lights are on.', what: 'Filter pump, heater, lights and fountain, on a schedule or on request.', at: [110, 620, 1.9] },
    { id: 'wifi', name: 'Wi-Fi and network', say: 'Turn on guest Wi-Fi', reply: 'Guest Wi-Fi is on.', what: 'Wired access points on each floor, so the whole house stays connected.', at: [780, 460, 1.6] },
  ] },
]

const p = (id, name, cat, img, line, specs, tab) => ({ id, name, cat, img, line, specs, tab })
export const categories = ['Switches', 'Retrofit', 'Control', 'Sensors', 'Security', 'Curtains', 'Lighting']
export const products = [
  p('coved', 'Coved touch switches', 'Switches', 'touch-switches', 'Glass touch panels that combine lights, fans, curtains and sockets on one plate.', ['2, 4 and 6/8 module', 'Black or white glass', 'Gold, black, white or grey bezel'], 'switches'),
  p('luxeray', 'LuxeRay glass panels', 'Switches', 'luxeray-switch', 'Curved glass panels in a metal bezel, with an optional built-in touch screen.', ['2 to 12 module', 'Adjusts to room light', 'Child lock']),
  p('titan', 'Titan modular switches', 'Switches', 'titan-switch', 'Push buttons, a dimmer knob and USB charging in brushed aluminium.', ['2 to 8 module', 'Fits standard Indian gang boxes', 'USB-A and USB-C']),
  p('knob', 'Wireless knob', 'Switches', 'knob', 'A metal dial that sets lights, curtains and scenes from the sofa or bedside.', ['Four designs', 'Zigbee', 'No wiring']),
  p('node', 'Smart nodes', 'Retrofit', 'retrofit-modules', 'Fits behind the switch you already have, so the wall stays as it is.', ['1 to 4 channels', 'Curtain version', 'Wall switch keeps working']),
  p('relay', 'Heavy-duty relay', 'Retrofit', 'heavy-relay', 'For geysers, pumps and other appliances that draw more power.', ['App and voice control', 'Timers and countdown']),
  p('screen', 'Wall control screens', 'Control', 'control-screen', 'One screen for scenes, doorbell calls and cameras.', ['3.5, 4, 8 and 10 inch', 'Alexa built in on selected sizes']),
  p('gateway', 'Gateways', 'Control', 'gateway', 'The hub that links switches, sensors and locks and keeps them talking.', ['Zigbee, Matter and Apple Home options', 'Up to 200 devices on the Pro model']),
  p('ir', 'IR remote', 'Control', 'ir-remote', 'Runs the AC, TV and music system you already own.', ['Works with most infrared remotes', 'App and voice control'], 'infrared'),
  p('vrf', 'VRF and VRV gateway', 'Control', 'vrf-gateway', 'Brings central air conditioning into the same app.', ['Multiple indoor units', 'Group control']),
  p('presence', 'Human presence sensor', 'Sensors', 'presence-sensor', 'Radar that knows you are in the room even when you sit still.', ['Up to 6 m range', 'Senses light level', 'Zigbee']),
  p('sensors', 'Motion, door and leak sensors', 'Sensors', 'sensors', 'Small wireless sensors for movement, doors, windows and gas.', ['Phone alerts', 'Triggers lights and scenes']),
  p('lock', 'Smart door locks', 'Security', 'door-lock', 'From slim fingerprint handles to models with a camera and screen.', ['Fingerprint, PIN, card, app and key', 'Face and palm on selected models', 'Cabinet locks too']),
  p('bell', 'Video doorbell', 'Security', 'video-doorbell', 'Rings your phone and tells a person from passing movement.', ['1080p with night vision', 'Two-way audio', 'IP65 weatherproof']),
  p('vdp', 'Video door phone', 'Security', 'video-door-phone', 'A 7 inch indoor screen with an outdoor camera and remote unlock.', ['Wi-Fi or 4-wire', 'Night vision']),
  p('cctv', 'CCTV cameras', 'Security', 'cctv', 'Indoor and outdoor cameras, recorded and viewed from one app.', ['Night vision', 'Planned around your site']),
  p('intercom', 'Villa and apartment intercom', 'Security', 'villa-intercom', 'Links the gate, every door and every flat over network cable.', ['10.1 inch screens', 'CAT5/CAT6 wiring', 'Built for whole buildings']),
  p('hotel', 'Hotel locks and room controls', 'Security', 'hotel-locks', 'Card locks, card encoder, energy-saving key switch and door panels.', ['Ten lock series', 'RFID cards', 'Do-not-disturb panels']),
  p('curtain', 'Curtain motors', 'Curtains', 'curtain-motor', 'A quiet motor and track that moves with a tap, a tug or a word.', ['Up to 50 kg or 90 kg', 'Wall or ceiling mount', 'Tracks cut to size'], 'curtains'),
  p('blind', 'Roller blind motors', 'Curtains', 'curtains', 'A slim tubular motor that hides inside the blind.', ['45 dB or quieter', 'Switch, remote or app']),
  p('downlight', 'Downlights and spotlights', 'Lighting', 'downlight', 'Recessed, surface and low-glare fittings for every ceiling.', ['Warm to cool white', 'Dimmable drivers']),
  p('track', 'Magnetic track lights', 'Lighting', 'track-lights', 'Click-in spots and linear lights you can move whenever you like.', ['Surface or concealed track']),
  p('strips', 'LED strips and controllers', 'Lighting', 'led-strip', 'White, colour and pixel strips with matching controllers and power supplies.', ['12 V and 24 V', 'Music sync on selected controllers']),
  p('driver', 'Dimmable LED drivers', 'Lighting', 'led-driver', 'Smooth, flicker-free dimming for panel and COB lights.', ['8 W to 24 W', 'Dims as low as 0.1%', 'Zigbee models']),
]

export const reviews = [
  ['The smart home automation system blends perfectly with our home interior design. We couldn’t be happier with the automated lighting and app controls!', 'Arvind Krishnan & Nithyashree MK', 'Flat with koi pond, Chennai'],
  ['The retrofit smart home automation exceeded our expectations. Everything blends seamlessly without changing our existing wiring, making daily living effortless.', 'Anand & Roopa', 'Duplex villa at ECR, Chennai'],
  ['Very satisfied with the quality of installation. The touch switch automation system is smooth, user-friendly, and has made daily life much more convenient. Excellent service!', 'Krithik Chouhan', 'Independent house, Chennai'],
  ['Had a great experience with GNL Automation. The smart switch setup was neat, work completed on time, and Alexa voice integration works perfectly. Highly recommended!', 'Aswin Appu', 'Apartment in Nanganallur, Chennai'],
  ['Excellent service! I actually wanted an automated sliding window solution. The GNL team executed the motorized window control seamlessly.', 'Karthikeyan Narayanan', 'Individual house, Chennai'],
]
export const reels = [
  ['DWTrleojtqC', 'My mom hates complicated gadgets, so we did this'],
  ['DWY1CCbjGeU', 'Top 3 electrical mistakes in house construction'],
  ['DWbZ0m_iUnT', 'Electricity bill fear vs smart automation reality'],
  ['DWd-uvIiEHz', 'Mistakes to avoid during your first smart home setup'],
  ['DWjITRJjefx', 'Smart home starter package for 2BHK apartments'],
]
export const homeFaq = [
  ['Can you automate a home that is already built?', 'Yes. Smart nodes fit behind your existing switches, so there is no need to break walls or change the main wiring. We check the switch boxes and neutral wires on a site visit first.'],
  ['Do the switches still work by hand?', 'Always. Every light has a physical switch that works as usual, so children, grandparents and guests never need an app.'],
  ['What happens when the internet goes down?', 'Wall switches, sensors and scheduled routines keep running on the network inside your home. Voice assistants and control from outside the house need the internet.'],
  ['Can I keep my current AC, fan and TV?', 'In most cases, yes. If the appliance has an infrared remote, our IR unit can usually control it. We confirm the model before you buy.'],
  ['Will it work with my fridge, washing machine or coffee maker?', 'It will if the model connects to Wi-Fi and supports your voice assistant. Simple appliances such as kettles and heaters can often run from a smart socket. We check your models before you buy anything.'],
  ['What does it cost?', 'It depends on the number of rooms, the switches you choose and whether the home is new or finished. Send us a floor plan or a few photos and we will prepare a quotation after a free consultation.'],
]
export const voiceFaq = [
  ['Which voice assistants can I use?', 'Amazon Alexa, Google Assistant and Apple Siri. Siri needs a gateway that supports Apple Home, and we will include the right one in your plan.'],
  ['Do I need a speaker in every room?', 'No. You can start with one speaker or just your phone. Some of our wall screens have Alexa built in.'],
  ['Can someone unlock my door by shouting at it?', 'No. Unlocking by voice asks for a PIN, and you can turn it off completely. Locking never needs one.'],
  ['Does an assistant hear everything we say?', 'Alexa and Google speakers wait for their wake word before they send a request. They have a microphone mute button, and you can delete recordings in their apps.'],
]
