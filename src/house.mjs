// The cutaway house on the Homes page. Each <g data-dev> is one service; class "on" plays it.
const arcs = (x, y, n = 3, dir = -90) => `<g transform="translate(${x} ${y}) rotate(${dir + 90})" class="arcs">${Array.from({ length: n }, (_, i) => { const r = 12 + i * 10; return `<path style="--i:${i}" d="M${-r * .7} ${-r * .7}A${r} ${r} 0 0 1 ${r * .7} ${-r * .7}"/>` }).join('')}</g>`
const plant = (x, s = 1) => `<g transform="translate(${x} 640) scale(${s})" class="leaf"><path d="M0 0C-4-30-26-36-34-58C-10-56 0-36 0-18C2-46 14-62 34-70C34-40 10-32 0 0Z"/></g>`
export const house = `
<svg class="house" viewBox="0 96 1200 680" role="img" aria-label="Cutaway of a two-storey home showing each automated device">
<defs>
<linearGradient id="glow" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffd48a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd48a" stop-opacity="0"/></linearGradient>
<linearGradient id="cove" x1="0" y1="0" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".85"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient>
<linearGradient id="beam"><stop stop-color="#36f16c" stop-opacity=".5"/><stop offset="1" stop-color="#36f16c" stop-opacity="0"/></linearGradient>
</defs>
<g class="cam">
<path class="ground" d="M-200 640H1400V900H-200Z"/>
<g class="rooms"><path d="M300 440h280v200H300z"/><path d="M580 440h160v200H580z"/><path d="M740 440h160v200H740z"/><path d="M300 240h260v200H300z"/><path d="M560 240h140v200H560z"/><path d="M700 240h200v200H700z"/></g>
<g class="furniture">
<path d="M318 640v-34q0-10 10-10h98q10 0 10 10v34zM318 612q-10-4-10 8v20h12M436 612q10-4 10 8v20h-12"/>
<path d="M322 440v-44h150v44M322 408h150M322 396v-26q0-6 6-6h20q6 0 6 6v26"/>
<path d="M590 640v-60h140v60M590 580h140M636 580v60M684 580v60M590 470h64v44h-64z"/>
<path d="M744 640h16v-22h14v-22h14v-22h14v-22h12v-22h0"/>
<path d="M574 440v-26q0-6 6-6h54q6 0 6 6v26M712 440v-46h96v46M738 394v-20h40v20"/>
<path d="M494 640v-62h80v62M494 606h80"/>
</g>
<g data-dev="wifi"><rect class="solid" x="752" y="446" width="44" height="8" rx="4"/>${arcs(774, 446, 4, 90)}<g class="mesh"><path d="M774 446L430 262M774 446L450 500M774 446L640 560M774 446L820 390M774 446L905 562"/></g></g>
<g data-dev="lights"><path d="M450 440v44"/><path class="glow" d="M430 498h40l70 142H360z" fill="url(#glow)"/><path class="solid lamp" d="M430 500q0-18 20-18t20 18z"/></g>
<g data-dev="curtains"><path class="glass" d="M322 484h88v84h-88z"/><path class="sun" d="M322 568v-30l24-18 20 22 22-30 22 24v32z"/><path d="M314 478h104"/><path class="drape l" d="M316 480h50v96q-6-6-12 0t-13 0-12 0-13 0z"/><path class="drape r" d="M416 480h-50v96q6-6 12 0t13 0 12 0 13 0z"/></g>
<g data-dev="tv"><rect class="screen" x="492" y="522" width="84" height="50" rx="3"/><path class="show" d="M496 566l20-24 14 14 16-22 26 32z"/><path class="shine" d="M492 572h84l30 50H462z"/></g>
<g data-dev="strip"><path class="cove" d="M302 243h256v78H302z" fill="url(#cove)"/><path class="tape" d="M306 245h248"/></g>
<g data-dev="fan"><path d="M400 240v26"/><g class="blades"><path class="solid" d="M400 262q-34-10-66 2q32 12 66 4zM400 262q34-10 66 2q-32 12-66 4z"/></g><circle class="solid" cx="400" cy="266" r="7"/></g>
<g data-dev="ac"><rect class="solid" x="486" y="272" width="64" height="22" rx="5"/><path class="air" d="M494 302q-6 14 2 26t-2 28M514 302q-6 14 2 26t-2 28M534 302q-6 14 2 26t-2 28"/><text class="num" x="500" y="288">24°</text></g>
<g data-dev="music"><rect class="solid" x="604" y="548" width="24" height="32" rx="8"/>${arcs(632, 562, 3, 0)}</g>
<g data-dev="gas"><path d="M680 580v-6h38v6M686 574q-4-10 4-16 8 6 4 16"/><path class="flame" d="M704 574q-6-10 2-20q10 12 4 20z"/><g class="valve"><circle cx="664" cy="606" r="9"/><path d="M664 598v16"/></g>${arcs(664, 594, 2)}</g>
<g data-dev="energy"><rect class="solid" x="824" y="452" width="28" height="38" rx="4"/><path d="M830 462h16M830 470h16M830 478h10"/><g class="pop"><rect x="742" y="500" width="92" height="58" rx="8"/><path class="bars" d="M756 548v-14M768 548v-26M780 548v-18M792 548v-34M804 548v-22M818 548v-10"/></g></g>
<g data-dev="presence"><path class="steps" d="M744 640h16v-22h14v-22h14v-22h14v-22h12"/><circle class="solid" cx="738" cy="520" r="4"/><g class="walker"><circle cx="790" cy="562" r="8"/><path d="M790 571v26M790 578l-11 10M790 578l11 8M790 597l-9 21M790 597l9 19"/></g>${arcs(742, 520, 3, 0)}</g>
<g data-dev="lock"><rect class="door" x="836" y="532" width="50" height="108" rx="2"/><path d="M845 545h32v34h-32z"/><circle class="bolt" cx="845" cy="596" r="6"/><g class="tick"><circle cx="861" cy="562" r="13"/><path d="M855 562l5 5 8-9"/></g></g>
<g data-dev="bell"><rect class="solid" x="903" y="552" width="10" height="24" rx="4"/><g class="pop"><rect x="926" y="500" width="78" height="72" rx="10"/><circle cx="965" cy="526" r="11"/><path d="M943 564q4-20 22-20t22 20"/></g></g>
<g data-dev="camera"><g class="pan"><path class="cone" d="M914 470L1130 560V660L1000 690Z" fill="url(#beam)"/></g><path d="M900 462h10"/><rect class="solid" x="908" y="456" width="26" height="13" rx="4"/></g>
<g data-dev="geyser"><rect class="solid" x="578" y="262" width="30" height="58" rx="11"/><path class="heat" d="M586 306v-30M593 306v-30M600 306v-30"/><path d="M593 320v22h22"/><path class="air" d="M612 350v24M620 350v24M628 350v24"/></g>
<g data-dev="leak"><circle class="solid" cx="664" cy="434" r="6"/><path class="drop" d="M664 392q-9 13 0 18q9-5 0-18z"/>${arcs(664, 428, 2)}</g>
<g data-dev="smoke"><path class="solid" d="M734 240h28l-5 10h-18z"/><path class="air up" d="M742 304q-7-10 0-20t0-22M754 308q-7-10 0-20t0-22"/>${arcs(748, 250, 3, 90)}</g>
<g data-dev="window"><path class="glass" d="M806 282h72v74h-72z"/><path d="M842 282v74M806 318h72"/><path class="sash" d="M842 282l28-12v98l-28-12z"/><rect class="tag" x="800" y="308" width="6" height="18" rx="2"/></g>
<g data-dev="plugs"><rect class="solid" x="830" y="396" width="22" height="22" rx="4"/><circle cx="837" cy="407" r="1.6"/><circle cx="845" cy="407" r="1.6"/><path class="cable" d="M830 407q-14 0-14-12t-16-1"/><circle class="led" cx="848" cy="400" r="2.4"/></g>
<g data-dev="theatre"><path class="cone" d="M388 452L488 462V572Z" fill="url(#beam)"/><rect class="solid" x="362" y="444" width="26" height="14" rx="4"/><rect class="solid" x="484" y="448" width="100" height="6" rx="3"/><rect class="roll" x="488" y="454" width="92" height="120"/></g>
<g data-dev="announce"><circle class="solid" cx="352" cy="336" r="7"/><circle class="solid" cx="716" cy="330" r="7"/><circle class="solid" cx="606" cy="532" r="7"/>${arcs(352, 330)}${arcs(716, 324)}${arcs(606, 526)}</g>
<g data-dev="skylight"><path d="M336 224h76"/><path class="lid" d="M336 224h76v-6h-76z"/></g>
<g data-dev="air"><rect class="solid" x="506" y="394" width="32" height="46" rx="8"/><path class="vent" d="M513 404h18M513 411h18M513 418h18"/>${arcs(522, 390)}</g>
<g data-dev="heater"><rect class="solid" x="858" y="400" width="34" height="38" rx="5"/><path class="heat" d="M866 408v22M875 408v22M884 408v22"/><path class="air warm" d="M866 392q-6-10 0-20M875 392q-6-10 0-20M884 392q-6-10 0-20"/></g>
<g data-dev="bed"><path class="rest" d="M330 402h60"/></g>
<g data-dev="study"><rect class="screen" x="738" y="374" width="40" height="20"/><path class="show line" d="M744 388l8-7 6 4 12-8"/></g>
<g data-dev="garage"><path class="solid dim" d="M204 640V540H286V640H278V550H212V640z"/><rect class="shutter" x="212" y="550" width="66" height="90"/><path class="slats" d="M212 568h66M212 586h66M212 604h66M212 622h66"/></g>
<g data-dev="alarm"><path class="solid" d="M903 372h14v24h-14z"/><circle class="siren" cx="910" cy="368" r="6"/>${arcs(920, 384, 3, 0)}</g>
<g data-dev="sos"><rect class="solid" x="672" y="342" width="20" height="26" rx="5"/><circle class="siren" cx="682" cy="355" r="5"/>${arcs(682, 338)}</g>
<g data-dev="kitchen"><path class="solid" d="M642 580v-22h20v22zM662 562h7v11h-7"/><path class="air" d="M648 552q-5-8 0-16M656 552q-5-8 0-16"/></g>
<g data-dev="hood"><path class="solid dim" d="M674 514h50l-14-22v-50h-22v50z"/><path class="air up" d="M690 562q-6-10 0-20t0-20M700 562q-6-10 0-20t0-20M710 562q-6-10 0-20t0-20"/></g>
<g data-dev="laundry"><rect class="solid dim" x="592" y="586" width="42" height="52" rx="4"/><g class="drum"><circle cx="613" cy="614" r="14"/><path d="M613 600q10 14 0 28"/></g></g>
<g data-dev="vacuum"><g class="robot"><ellipse class="solid" cx="400" cy="634" rx="20" ry="6"/><circle class="led" cx="412" cy="633" r="2.4"/></g></g>
<g data-dev="purifier"><rect class="solid" x="652" y="518" width="16" height="28" rx="3"/><path class="drop" d="M660 550q-6 9 0 12q6-3 0-12z"/></g>
<g data-dev="pets"><rect class="aqua" x="502" y="610" width="64" height="28" rx="2"/><g class="fish"><path d="M524 624q8-7 16 0q-8 7-16 0zM524 624l-6-4v8z"/></g></g>
<g data-dev="shower"><path d="M696 268h-28v10"/><path class="solid" d="M656 278h24v5h-24z"/><path class="spray" d="M660 288l-4 44M668 288v46M676 288l4 44"/></g>
<g data-dev="backup"><path class="panel" d="M606 222l22-34h62l-22 34z"/><path class="cells" d="M627 222l22-34M648 222l22-34M617 205h62"/><path class="charge" d="M668 222h40v30"/></g>
<g data-dev="ev"><path class="car" d="M944 632v-16q0-8 10-10l12-2 14-16h28q10 0 14 16h10q8 0 8 10v18z"/><circle class="solid" cx="964" cy="634" r="8"/><circle class="solid" cx="1022" cy="634" r="8"/><rect class="solid" x="903" y="588" width="12" height="22" rx="3"/><path class="charge" d="M915 602q14 22 29 16"/></g>
<g data-dev="pool"><path class="basin" d="M30 641h136v30q-68 12-136 0z"/><path class="ripple" d="M40 652q9-6 18 0t18 0 18 0 18 0 18 0 18 0"/><circle class="lit" cx="60" cy="664" r="4"/><circle class="lit" cx="98" cy="668" r="4"/><circle class="lit" cx="136" cy="664" r="4"/></g>
<path class="wall" d="M300 640V240h600v400M284 240h632v-16H284zM300 440h600M580 440v200M740 440v40M740 560v80M560 240v200M700 240v60M700 390v50"/>
<g data-dev="pump"><path d="M778 224v-10M852 224v-10"/><rect class="tank" x="768" y="144" width="94" height="70" rx="6"/><path class="water" d="M771 211v-60h88v60z"/><path class="tank-line" d="M768 150q0-6 6-6h82q6 0 6 6v58q0 6-6 6h-82q-6 0-6-6z"/><path class="pipe" d="M862 170h24v54"/></g>
<g data-dev="garden"><g transform="translate(-68 0)">${plant(90, 1.2)}${plant(180)}${plant(250, .8)}<path class="spray" d="M136 636q-4-50-46-44M136 636q4-54 48-44M136 636q-2-64-20-70M136 636q2-64 22-70"/><path class="solid" d="M132 640v-8h8v8z"/></g></g>
<path class="wall thin" d="M20 640v-54M1190 640v-90M1046 640v-90M900 420l96 30"/>
<g data-dev="gate"><g class="bars-gate"><path d="M1050 566h136M1050 628h136M1060 560v74M1078 560v74M1096 560v74M1114 560v74M1132 560v74M1150 560v74M1168 560v74"/></g></g>
</g>
</svg>`
