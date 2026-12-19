const spot = (x, y, radius, before, after) => ({ x, y, radius, before, after });
const placed = (x, y, art, scale = 1) =>
  `<g transform="translate(${x} ${y}) scale(${scale})">${art}</g>`;

const umbrella = color => `
  <path d="M0-8v46q0 12 12 12 10 0 10-11" fill="none" stroke="#354c63" stroke-width="4" stroke-linecap="round"/>
  <path d="M-48 0Q-42-40 0-44 42-40 48 0 32-10 16 0 0-10-16 0-32-10-48 0Z" fill="${color}" stroke="#354c63" stroke-width="3" stroke-linejoin="round"/>
  <path d="M0-42Q18-31 16-1 0-11-16-1-18-31 0-42Z" fill="#ffe2b3" opacity=".65"/>`;

const tram = color => `
  <path d="M-63-31H60q13 0 13 12v38H-73v-34q0-12 10-16Z" fill="${color}" stroke="#35465e" stroke-width="4"/>
  <path d="M-73-14H73V4H-73Z" fill="#f3d4a6"/>
  <path d="M-61-23h22v19h-22zm31 0h24v19h-24zm34 0h24v19H4zm34 0h26v19H38z" fill="#526c83"/>
  <path d="M-73 13H73v6H-73Z" fill="#556176"/>
  <g fill="#38465e"><circle cx="-48" cy="21" r="11"/><circle cx="48" cy="21" r="11"/></g>
  <path d="M-72-29q65-16 143-1M-16-35 6-52h17" fill="none" stroke="#3d5068" stroke-width="4" stroke-linecap="round"/>
  <circle cx="64" cy="10" r="5" fill="#ffecb1"/>`;

const trafficLight = color => `
  <path d="M0 41v-61" stroke="#35465e" stroke-width="6"/>
  <rect x="-13" y="-38" width="26" height="52" rx="7" fill="#35465e"/>
  <circle cy="-26" r="5" fill="${color === 'red' ? '#f38783' : '#7c6776'}"/>
  <circle cy="-12" r="5" fill="#b09478"/>
  <circle cy="2" r="5" fill="${color === 'green' ? '#9ee4b2' : '#5f938f'}"/>`;

const rainy = {
  title: 'Rainy City',
  subtitle: 'A streetcar, bright umbrellas, and puddles after the rain',
  obvious: [0, 2, 3, 5],
  subtle: [6, 7],
  groups: [[2, 5]],
  fixed: [0, 1, 3],
  details: {
    range: [410, 510],
    shapes: [
      '<path d="M-22 4h44m-32 6H9" stroke="#a4c3cb" stroke-width="2" stroke-linecap="round" opacity=".55"/>',
      '<ellipse rx="17" ry="4" fill="none" stroke="#c2dada" stroke-width="2" opacity=".45"/>',
      '<path d="M-6-6-10 2m18-8-4 8" stroke="#deebe2" stroke-width="2" stroke-linecap="round" opacity=".55"/>'
    ]
  },
  background: `
    <defs>
      <linearGradient id="rain-sky" x2="0" y2="1"><stop stop-color="#8dabbd"/><stop offset="1" stop-color="#c2d4d0"/></linearGradient>
      <linearGradient id="rain-road" x2="0" y2="1"><stop stop-color="#67868f"/><stop offset="1" stop-color="#567081"/></linearGradient>
      <pattern id="rain-windows" width="32" height="36" patternUnits="userSpaceOnUse"><rect x="8" y="7" width="13" height="19" rx="2" fill="#5c788b"/><path d="M8 20h13" stroke="#aac4bd" opacity=".5"/></pattern>
    </defs>
    <rect width="900" height="540" fill="url(#rain-sky)"/>
    <path d="M0 219v-40h43v-46h55v75h37v-38h58v-35h48v65h49V95h72v61h42v59h42v-71h68v-29h79v61h57v-45h52v68h70v-45h64v-37h64v203H0Z" fill="#819baa"/>
    <path d="M0 144h179v194H0zm194 43h104v145H194zm330-13h132v177H524zm145-62h231v241H669z" fill="#a78d8e"/>
    <path d="M0 144h179v194H0zm194 43h104v145H194zm330-13h132v177H524zm145-62h231v241H669z" fill="url(#rain-windows)"/>
    <path d="M0 271h160v72H0zm686-11h214v92H686z" fill="#53798a"/>
    <path d="M4 277h155m535-10h206" stroke="#dfbc9c" stroke-width="8"/>
    <path d="M0 333 900 324v216H0Z" fill="url(#rain-road)"/>
    <path d="M0 349 900 338v19L0 379Z" fill="#d4b9a5"/>
    <path d="M0 420 900 380M0 472 900 425" stroke="#d8c4af" stroke-width="5" opacity=".6"/>
    <path d="M0 436 900 394M0 490 900 440" stroke="#495d71" stroke-width="3"/>
    <path d="M25 230Q343 185 899 232" fill="none" stroke="#71828b" stroke-width="2"/>
    <path d="M53 76l-8 19m87-63-12 29m53 15-7 18m95-41-10 26m123-42-10 23m77-8-10 21m69-22-8 17m132-39-10 24m93 12-8 17m99-50-9 19m65 35-8 17" stroke="#eef1da" stroke-width="3" opacity=".57" stroke-linecap="round"/>
    <g fill="#acc6c5" opacity=".55"><ellipse cx="89" cy="505" rx="56" ry="8"/><ellipse cx="431" cy="419" rx="57" ry="6"/><ellipse cx="865" cy="460" rx="85" ry="7"/></g>`,
  spots: [
    spot(790, 165, 52, '<rect x="-44" y="-15" width="88" height="30" rx="9" fill="#eec989" stroke="#4b6277" stroke-width="4"/><path d="M-19 0h40m-9-8 9 8-9 8" fill="none" stroke="#4b6277" stroke-width="4" stroke-linecap="round"/>', '<rect x="-44" y="-15" width="88" height="30" rx="9" fill="#d88589" stroke="#4b6277" stroke-width="4"/><path d="M19 0h-40m9-8-9 8 9 8" fill="none" stroke="#4b6277" stroke-width="4" stroke-linecap="round"/>'),
    spot(438, 291, 79, tram('#cc747d'), tram('#78a5a2')),
    spot(168, 405, 59, umbrella('#e8a966'), ''),
    spot(627, 296, 48, trafficLight('red'), trafficLight('green')),
    spot(840, 407, 46, '<path d="M-33-17h66v34h-66Z" fill="#477486" stroke="#344f64" stroke-width="4"/><path d="M-35-19h70m-60 20h49" stroke="#d7c7a7" stroke-width="5" stroke-linecap="round"/>', '<path d="M-33-17h66v34h-66Z" fill="#946876" stroke="#344f64" stroke-width="4"/><path d="M-35-19h70m-60 20h49" stroke="#e2c39f" stroke-width="5" stroke-linecap="round"/>'),
    spot(670, 450, 59, umbrella('#dc8494'), umbrella('#82c2af')),
    spot(107, 183, 31, '<rect x="-17" y="-21" width="34" height="42" rx="3" fill="#f2d8a4" stroke="#567285" stroke-width="4"/><path d="M0-18v36m-14-24h28m-28 12h28" stroke="#a48781" stroke-width="4"/>', '<rect x="-17" y="-21" width="34" height="42" rx="3" fill="#f2d8a4" stroke="#567285" stroke-width="4"/><path d="M0-18v36" stroke="#a48781" stroke-width="4"/>'),
    spot(374, 498, 34, '<ellipse rx="29" ry="8" fill="#a7c5c7"/><ellipse rx="14" ry="4" fill="none" stroke="#eef0d9" stroke-width="3"/>', '<ellipse rx="29" ry="8" fill="#a7c5c7"/>')
  ]
};

const acacia = `
  <path d="M-9 26-4-29l-31-22 7-8L1-43l22-26 9 7L5-23l5 49Z" fill="#76575a"/>
  <path d="M-85-50q9-22 41-20 14-17 43-14 26-20 55 2 31-3 40 18-17 17-62 13-28 12-63 2-29 12-54-1Z" fill="#657554"/>
  <path d="M-71-54q13-17 41-8 26-21 68-9l21 5q-53 10-130 12Z" fill="#889155"/>`;

const giraffe = color => `
  <path d="M-31 8v47m17-42v42m40-48v48m12-46v46" stroke="#8c6555" stroke-width="6" stroke-linecap="round"/>
  <path d="M-43-5q9-17 33-14l26 4 12-53 19 3-5 62q-5 25-36 24h-24q-28 0-25-26Z" fill="${color}" stroke="#906657" stroke-width="3"/>
  <path d="M26-63q-6-13 10-16l21 4q10 12-2 19l-23-2Z" fill="${color}" stroke="#906657" stroke-width="3"/>
  <path d="M35-78v-8m12 9 4-9m-91 86-8 15" stroke="#906657" stroke-width="4" stroke-linecap="round"/>
  <path d="M25-38l10-5-1 16-10 4ZM-28-8l15-3 8 12-13 11-12-6Z" fill="#b77a58"/>
  <path d="M1-7l13-3 8 8-4 10-14-2Z" fill="#b77a58"/>
  <circle cx="48" cy="-69" r="2.4" fill="#533f49"/>`;

const elephant = color => `
  <path d="M-44 7v25m24-20v20m43-24v24m18-25v25" stroke="#777481" stroke-width="10" stroke-linecap="round"/>
  <path d="M-56-4q-1-29 35-33 34-5 55 18 7-13 22-9 19 5 17 26-3 22 6 23 7 0 10-11" fill="none" stroke="#777481" stroke-width="9" stroke-linecap="round"/>
  <path d="M-55-5q-2-30 34-33 36-4 55 19 9-14 25-6 17 10 10 27-9 18-48 15h-46q-29 0-30-22Z" fill="${color}" stroke="#666978" stroke-width="3"/>
  <ellipse cx="33" cy="-6" rx="16" ry="21" fill="#b88e91" stroke="#777481" stroke-width="3"/>
  <circle cx="58" cy="-10" r="3" fill="#543f54"/>
  <path d="M63 5q14 4 17-3-1 16-17 10" fill="#f5e1bb"/>`;

const zebra = (color, stripes = true) => `
  <path d="M-35 6v35m21-31v31m35-31v31m18-36v36" stroke="#5a515a" stroke-width="5" stroke-linecap="round"/>
  <path d="M-46-2q2-15 18-16l52 2 10-24 16-1 10 17-13 13-2 15q-4 14-25 14h-40q-23 0-26-20Z" fill="${color}" stroke="#5b5058" stroke-width="3"/>
  <path d="M39-40l-5-11 10 4 8-9 2 14m-23 5-9 18m-67 16-8 13" fill="none" stroke="#514b55" stroke-width="4" stroke-linecap="round"/>
  <path d="M-22-16-14 9m38-23-5 27m25-35 11-3${stripes ? 'M-2-16l7 24m-40-22 9 22' : ''}" fill="none" stroke="#675862" stroke-width="5"/>
  <circle cx="47" cy="-34" r="2.4" fill="#453f4c"/>`;

const safari = {
  title: 'Safari Waterhole',
  subtitle: 'Wildlife gathered beside an acacia-lined pool',
  obvious: [0, 2, 3, 5],
  subtle: [6, 7],
  groups: [[0, 1], [3, 5]],
  fixed: [2, 4],
  details: {
    range: [427, 504],
    shapes: [
      '<path d="M-10 5-13-4m12 8L2-8M7 5l5-8" stroke="#9a8a51" stroke-width="3" stroke-linecap="round"/>',
      '<path d="M-22 0q15-8 37-2m-37 9q11-4 23-3" stroke="#a98d64" stroke-width="2" fill="none" opacity=".58"/>',
      '<ellipse rx="10" ry="4" fill="#a88167" opacity=".55"/>'
    ]
  },
  background: `
    <defs>
      <linearGradient id="safari-sky" x2="0" y2="1"><stop stop-color="#e8a578"/><stop offset="1" stop-color="#f9d994"/></linearGradient>
      <linearGradient id="safari-soil" x2="0" y2="1"><stop stop-color="#d7ae6c"/><stop offset="1" stop-color="#c4875c"/></linearGradient>
    </defs>
    <rect width="900" height="540" fill="url(#safari-sky)"/>
    <path d="M0 260q104-53 199-35 137 26 224-27 90-48 199 8 114 43 278 12v152H0Z" fill="#b68870"/>
    <path d="M0 299q181-41 335-10 119-29 245-17t320-11v279H0Z" fill="url(#safari-soil)"/>
    <path d="M0 435q106-9 209 22 109 25 220 0 125-42 232-37 112 2 239 40v80H0Z" fill="#bc865d" opacity=".6"/>
    <path d="M175 379q108-43 237-45 132-14 251 27 86 32 33 62-68 38-259 31-192-9-258-30-49-17-4-45Z" fill="#ba9a6e"/>
    <path d="M194 382q98-31 223-38 151-8 230 25 75 33 12 57-70 25-219 21-159-5-238-28-48-14-8-37Z" fill="#759f97"/>
    <path d="M227 398q109 18 179 1m-117-29q117-17 190 0m35 50q82-1 130-14m-207 22q40 5 61 4" stroke="#c5cba0" stroke-width="3" opacity=".68" fill="none" stroke-linecap="round"/>
    ${placed(70, 290, acacia, .65)}
    ${placed(763, 303, acacia, 1.24)}
    ${placed(511, 276, acacia, .49)}
    <path d="M28 476q36-11 70-6m574 11q59 4 117-12m-430 33q42-9 83-8M76 345q33-10 55-9" stroke="#aa8059" fill="none" stroke-width="3" opacity=".65" stroke-linecap="round"/>`,
  spots: [
    spot(137, 105, 43, '<circle r="34" fill="#fff0b0"/>', ''),
    spot(449, 111, 55, '<path d="M-39 5q12-16 24 0 12-15 24-1m4-14q9-10 18 0 9-10 18 0" fill="none" stroke="#795968" stroke-width="4" stroke-linecap="round"/>', '<path d="M-39 5q12-16 24 0 12-15 24-1" fill="none" stroke="#795968" stroke-width="4" stroke-linecap="round"/>'),
    spot(239, 308, 95, giraffe('#e1ae6d'), giraffe('#edca85')),
    spot(630, 333, 96, elephant('#9e959b'), ''),
    spot(457, 393, 47, '<ellipse cy="10" rx="38" ry="9" fill="#68978f"/><path d="M-30 5q7-24 27-15 12-24 30-7L34 8Z" fill="#939279" stroke="#717a6d" stroke-width="3"/><circle cx="17" cy="-10" r="3" fill="#584d54"/>', '<ellipse cy="10" rx="38" ry="9" fill="#68978f"/><path d="M-30 5q7-24 27-15 12-24 30-7L34 8Z" fill="#bd956f" stroke="#8d745b" stroke-width="3"/><circle cx="17" cy="-10" r="3" fill="#584d54"/>'),
    spot(121, 448, 64, zebra('#f6e5c3'), zebra('#f6e5c3', false)),
    spot(819, 437, 42, '<path d="M-24 6q10 8 24-1 14 8 24-2M-10-5q12-10 22-4" stroke="#805f56" fill="none" stroke-width="5" stroke-linecap="round"/>', '<path d="M-24 6q10 8 24-1 14 8 24-2" stroke="#805f56" fill="none" stroke-width="5" stroke-linecap="round"/>'),
    spot(628, 151, 43, '<path d="M-23 8q11-12 23 0 11-12 23 0m-31-19q6-6 12 0 6-6 12 0" stroke="#795968" fill="none" stroke-width="3" stroke-linecap="round"/>', '<path d="M-23 8q11-12 23 0 11-12 23 0" stroke="#795968" fill="none" stroke-width="3" stroke-linecap="round"/>')
  ]
};

const turret = (wall, roof) => `
  <path d="M-31 0h62v94h-62Z" fill="${wall}" stroke="#3b4c69" stroke-width="3"/>
  <path d="M-38 4 0-53 38 4Z" fill="${roof}" stroke="#3b4c69" stroke-width="3"/>
  <path d="M-31 59h62m-62 15h62" stroke="#4e607a" stroke-width="2" opacity=".5"/>
  <path d="M-8 41v-14a8 8 0 0 1 16 0v14Z" fill="#ebc68c"/>`;

const banner = (color, emblem = true) => `
  <path d="M-23-32h46v50L0 32l-23-14Z" fill="${color}" stroke="#493f5b" stroke-width="4"/>
  <path d="M-29-35h58" stroke="#e7bf90" stroke-width="5" stroke-linecap="round"/>
  ${emblem ? '<path d="m0-19 4 10 11 1-9 7 3 11-9-6-9 6 3-11-9-7 11-1Z" fill="#f8d7a0"/>' : ''}`;

const owl = color => `
  <path d="M-26-6v-25l15 10q11-5 22 0l15-10v25q3 28-26 33-29-5-26-33Z" fill="${color}" stroke="#574965" stroke-width="3"/>
  <ellipse cy="9" rx="17" ry="14" fill="#e4bd9e"/>
  <g fill="#f3e5bc"><circle cx="-10" cy="-10" r="8"/><circle cx="10" cy="-10" r="8"/></g>
  <g fill="#4b455f"><circle cx="-10" cy="-10" r="3"/><circle cx="10" cy="-10" r="3"/></g>
  <path d="m-4-4 4 7 4-7Z" fill="#d09474"/>`;

const castle = {
  title: 'Moonlit Castle',
  subtitle: 'Glowing windows and banners above a stone bridge',
  obvious: [0, 2, 3, 5],
  subtle: [6, 7],
  groups: [[0, 1], [5, 7]],
  fixed: [2, 3, 4],
  details: {
    range: [25, 180],
    shapes: [
      '<g fill="#f3dbac" opacity=".64"><circle r="2"/><circle cx="13" cy="7" r="1.5"/><circle cx="-17" cy="3" r="1.4"/></g>',
      '<path d="M0-8 2-2 8 0 2 2 0 8-2 2-8 0-2-2Z" fill="#f3dbac" opacity=".67"/>',
      '<path d="M-20 3h40" stroke="#9793ad" stroke-width="3" opacity=".37" stroke-linecap="round"/>'
    ]
  },
  background: `
    <defs>
      <linearGradient id="castle-sky" x2="0" y2="1"><stop stop-color="#292e50"/><stop offset="1" stop-color="#697290"/></linearGradient>
      <linearGradient id="castle-moat" x2="0" y2="1"><stop stop-color="#537982"/><stop offset="1" stop-color="#355369"/></linearGradient>
    </defs>
    <rect width="900" height="540" fill="url(#castle-sky)"/>
    <g fill="#e5cba2" opacity=".82"><circle cx="44" cy="63" r="2"/><circle cx="222" cy="60" r="3"/><circle cx="318" cy="124" r="2"/><circle cx="551" cy="58" r="2"/><circle cx="661" cy="94" r="2.5"/><circle cx="815" cy="49" r="2.5"/><circle cx="866" cy="123" r="2"/></g>
    <path d="M0 306q110-62 206-40 136 42 263-21 109-44 210 16t221-8v124H0Z" fill="#465c73"/>
    <path d="M0 374q116-31 249-18 217-43 437 0 119-32 214 2v182H0Z" fill="url(#castle-moat)"/>
    <path d="M233 241v-30h27v17h30v-17h31v17h27v-17h27v30h163v-30h27v17h32v-17h30v17h30v-17h33v139H233Z" fill="#838199" stroke="#435571" stroke-width="4"/>
    <path d="M251 284h425m-425 35h425" stroke="#606d86" stroke-width="3" opacity=".67"/>
    ${placed(291, 230, turret('#9d92a2', '#ad738c'), 1.13)}
    ${placed(610, 233, turret('#9d92a2', '#ad738c'), 1.1)}
    ${placed(451, 173, turret('#ac9bad', '#9a7396'), 1.37)}
    <path d="M425 350v-34a30 30 0 0 1 60 0v34Z" fill="#51536c" stroke="#b297a2" stroke-width="4"/>
    <path d="M425 351 486 350l129 190H295Z" fill="#89808e"/>
    <path d="M392 390h126m-176 48h217m-256 57h292" stroke="#6a6279" stroke-width="3"/>
    <path d="M423 350 284 532m204-181 138 181" fill="none" stroke="#b5a4a2" stroke-width="9" stroke-linecap="round"/>
    <path d="M27 434q41-6 78 0m-5 61q60-8 128 0m443-72q63-8 105-1m-67 66q44 6 104-5" stroke="#8fa7a7" fill="none" opacity=".65" stroke-width="3" stroke-linecap="round"/>`,
  spots: [
    spot(113, 115, 52, '<circle r="43" fill="#f3d496"/><circle cx="-16" cy="-13" r="7" fill="#e7bc8b"/><circle cx="17" cy="10" r="10" fill="#e7bc8b"/>', '<path d="M14-40A43 43 0 1 0 38 21 38 38 0 0 1 14-40Z" fill="#f3d496"/>'),
    spot(735, 138, 52, '<path d="M-37 7q12-13 24 0 12-13 24 0m4-12q8-9 16 0 8-9 16 0" fill="none" stroke="#d6bfd1" stroke-width="3" stroke-linecap="round"/>', '<path d="M-37 7q12-13 24 0 12-13 24 0" fill="none" stroke="#d6bfd1" stroke-width="3" stroke-linecap="round"/>'),
    spot(354, 290, 48, banner('#bb798b'), banner('#75a49f')),
    spot(556, 284, 52, banner('#b897a5'), ''),
    spot(452, 212, 40, '<path d="M-15 21V-9a15 15 0 0 1 30 0v30Z" fill="#efc78d" stroke="#6d607a" stroke-width="4"/><path d="M0-20v39m-12-16h24" stroke="#9e7080" stroke-width="3"/>', '<path d="M-15 21V-9a15 15 0 0 1 30 0v30Z" fill="#668388" stroke="#6d607a" stroke-width="4"/><path d="M0-20v39m-12-16h24" stroke="#779397" stroke-width="3"/>'),
    spot(740, 409, 47, owl('#b49cac'), ''),
    spot(92, 433, 37, '<path d="M-28 7h55l-12 13h-34Z" fill="#b18a92" stroke="#524e68" stroke-width="3"/><path d="M0-21v28" stroke="#e0c6a1" stroke-width="3"/><path d="M2-20 19-9 2-3Z" fill="#e2bc92"/>', '<path d="M-28 7h55l-12 13h-34Z" fill="#b18a92" stroke="#524e68" stroke-width="3"/><path d="M0-21v28" stroke="#e0c6a1" stroke-width="3"/>'),
    spot(230, 401, 36, '<path d="M-20 12h40M0-17v29m-7-29h14" stroke="#c4a091" stroke-width="5" stroke-linecap="round"/><path d="M0-30q15 13 0 19-13-6 0-19Z" fill="#f4d398"/>', '<path d="M-20 12h40M0-17v29m-7-29h14" stroke="#c4a091" stroke-width="5" stroke-linecap="round"/>')
  ]
};

const train = color => `
  <path d="M-48-16h31v-16h27v14h34v37h-92Z" fill="${color}" stroke="#56556a" stroke-width="4" stroke-linejoin="round"/>
  <path d="M-10-26h14v16h-14z" fill="#f6ddac"/>
  <path d="M-50 12h98" stroke="#d3aa87" stroke-width="4" stroke-linecap="round"/>
  <g fill="#655875"><circle cx="-29" cy="19" r="11"/><circle cx="21" cy="19" r="11"/></g>
  <g fill="#dbba9a"><circle cx="-29" cy="19" r="4"/><circle cx="21" cy="19" r="4"/></g>
  <path d="M29-18v-19m-7 0h14" stroke="#655875" stroke-width="5" stroke-linecap="round"/>`;

const bear = (color, bow = true) => `
  <g fill="${color}" stroke="#8c666f" stroke-width="3"><circle cx="-23" cy="-31" r="12"/><circle cx="23" cy="-31" r="12"/><ellipse cy="20" rx="27" ry="26"/><circle cy="-14" r="29"/><ellipse cx="-18" cy="36" rx="13" ry="11"/><ellipse cx="18" cy="36" rx="13" ry="11"/></g>
  <ellipse cy="-6" rx="12" ry="9" fill="#f3d0a7"/>
  <path d="M-5-8q5-5 10 0L0-3Z" fill="#785266"/>
  <g fill="#63485e"><circle cx="-10" cy="-19" r="3"/><circle cx="10" cy="-19" r="3"/></g>
  ${bow ? '<path d="M-16 12 0 18l16-6v18L0 24l-16 6Z" fill="#b45876"/><circle cy="21" r="5" fill="#dd92a0"/>' : ''}`;

const rocket = (color, stripes = true) => `
  <path d="M-12 3q-20 9-21 29l24-12h18l24 12Q32 12 12 3Z" fill="#ae687c" stroke="#7c5a76" stroke-width="3"/>
  <path d="M-16 23q-11-37 16-70 27 33 16 70Z" fill="${color}" stroke="#775a74" stroke-width="3"/>
  <circle cy="-7" r="9" fill="#7c9da9" stroke="#f7d7a6" stroke-width="3"/>
  ${stripes ? '<path d="M-17 13h34" stroke="#f8cf9d" stroke-width="5"/>' : ''}
  <path d="M-10 29 0 46l10-17Z" fill="#ed9e75"/>`;

const duck = (color, wing = true) => `
  <path d="M-29 7q12-4 19-1-3-14 3-22 9-12 22-7 12 5 10 18l12 5-13 8q-2 17-23 19-30 0-30-20Z" fill="${color}" stroke="#9d7074" stroke-width="3"/>
  <path d="m26-5 13 5-14 6" fill="#d67c6c"/>
  <circle cx="16" cy="-12" r="3" fill="#55495e"/>
  ${wing ? '<path d="M-14 10q8 8 21 2" stroke="#d5907d" stroke-width="4" fill="none" stroke-linecap="round"/>' : ''}`;

const workshop = {
  title: 'Toy Workshop',
  subtitle: 'A shelf full of wooden toys, paint, and paper planes',
  obvious: [0, 2, 4, 5],
  subtle: [6, 7],
  groups: [[2, 3, 4], [5, 6, 7]],
  fixed: [1],
  details: {
    range: [411, 505],
    shapes: [
      '<path d="M-13 5q13-11 26-4" stroke="#ae7980" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>',
      '<rect x="-5" y="-4" width="10" height="8" rx="2" fill="#8fa98d" opacity=".75"/>',
      '<path d="M-8 5h16m-8-8v16" stroke="#f9d69f" stroke-width="3" stroke-linecap="round"/>'
    ]
  },
  background: `
    <defs>
      <linearGradient id="toy-wall" x2="0" y2="1"><stop stop-color="#8dbbb2"/><stop offset="1" stop-color="#c6d0ae"/></linearGradient>
      <pattern id="toy-peg" x="8" y="6" width="34" height="34" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="2.5" fill="#769e97" opacity=".48"/></pattern>
    </defs>
    <rect width="900" height="540" fill="url(#toy-wall)"/>
    <rect width="900" height="414" fill="url(#toy-peg)"/>
    <path d="M0 55h900" stroke="#acd0b9" stroke-width="8" opacity=".66"/>
    <path d="M38 204h824v23H38zm0 151h824v23H38z" fill="#b77b79"/>
    <path d="M38 204h824v9H38zm0 151h824v9H38z" fill="#eed2a7"/>
    <path d="M85 227h13v26H85zm690 0h13v26h-13zM85 378h13v25H85zm690 0h13v25h-13z" fill="#9d7278"/>
    <path d="M0 417h900v123H0Z" fill="#dfae90"/>
    <path d="M0 417h900v15H0Z" fill="#f5cda0"/>
    <path d="M0 466h900M0 517h900" stroke="#b9827f" stroke-width="3" opacity=".5"/>
    <g fill="#8f9d93"><rect x="39" y="160" width="35" height="43" rx="3"/><rect x="79" y="174" width="20" height="29" rx="3"/><rect x="844" y="320" width="21" height="34" rx="3"/></g>
    <path d="M46 162v-24m10 26v-17m12 16v-30" stroke="#bb857c" stroke-width="5" stroke-linecap="round"/>
    <path d="M812 107q29 16 51 7M57 275q19-13 37-9m676-18q27 5 38 19" stroke="#e1d9ab" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  spots: [
    spot(229, 113, 62, '<path d="M-48-13 52-21 15 26 3 7-22 18-15-1Z" fill="#fff0c7" stroke="#8da49e" stroke-width="3"/><path d="M-15-1 52-21 3 7" fill="none" stroke="#8da49e" stroke-width="3"/>', ''),
    spot(681, 165, 56, train('#d47d87'), train('#7d9aad')),
    spot(141, 299, 54, bear('#c89288'), bear('#c89288', false)),
    spot(370, 303, 53, rocket('#f0ce96'), rocket('#f0ce96', false)),
    spot(604, 320, 49, duck('#f2c171'), duck('#8cb4b0')),
    spot(192, 462, 47, '<rect x="-35" y="-29" width="31" height="31" rx="3" fill="#c87586"/><rect x="1" y="-10" width="30" height="32" rx="3" fill="#889dc0"/><rect x="-29" y="6" width="29" height="27" rx="3" fill="#d8a574"/><path d="M-26-11h12m26 15h10M-22 18h14" stroke="#fbdeb0" stroke-width="4" stroke-linecap="round"/>', ''),
    spot(445, 463, 47, '<path d="M-19-18h38l-4 38h-30Z" fill="#889ebb" stroke="#716989" stroke-width="3"/><ellipse cy="-18" rx="19" ry="7" fill="#e6d7ad"/><path d="m-5-22 10-17m2 17 14-14" stroke="#97747c" stroke-width="5" stroke-linecap="round"/>', '<path d="M-19-18h38l-4 38h-30Z" fill="#889ebb" stroke="#716989" stroke-width="3"/><ellipse cy="-18" rx="19" ry="7" fill="#e6d7ad"/><path d="m-5-22 10-17" stroke="#97747c" stroke-width="5" stroke-linecap="round"/>'),
    spot(716, 462, 49, duck('#d8a5ad'), duck('#d8a5ad', false))
  ]
};

export const extraScenes = { rainy, safari, castle, workshop };
