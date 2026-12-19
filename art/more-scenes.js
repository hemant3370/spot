const spot = (x, y, radius, before, after) => ({ x, y, radius, before, after });
const star = '<path d="M0-13 4-4l10 4-10 4-4 9-4-9-10-4 10-4Z" fill="#fff2bd"/>';
const trail = '<path d="M-37-6q27-18 74-1m-65 13q27-10 55-3" fill="none" stroke="#89acbc" stroke-width="3" stroke-linecap="round" opacity=".6"/>';
const tree = (color, snowy = true) => `<path d="M-5 34h10v15H-5Z" fill="#544a63"/><path d="M0-55 23-14H13l23 38H22l15 18H-37l15-18h-14l22-38h-9Z" fill="${color}"/>${snowy ? '<path d="M0-55 19-20l-15-6-7 9-14-6ZM-17 18l15-11 12 12 17-3-6 8h-44Z" fill="#e9f5ef"/>' : ''}`;
const windowPane = (color, cross) => `<rect x="-19" y="-22" width="38" height="44" rx="6" fill="#583e59"/><rect x="-15" y="-18" width="30" height="36" rx="3" fill="${color}"/>${cross ? '<path d="M0-18v36M-15 0h30" stroke="#8d5a58" stroke-width="3"/>' : ''}`;
const sled = (color, rail) => `<path d="M-32-12h67l8 9-9 12h-62l-12-12Z" fill="${color}" stroke="#60485c" stroke-width="3"/><path d="M-33 15h64m-64 0q-8-4-12-12m21 6v7m45-8v8${rail ? 'm-43 5h58' : ''}" fill="none" stroke="#60485c" stroke-width="4" stroke-linecap="round"/>`;

const alpine = {
  title: 'Alpine Lodge',
  subtitle: 'Fresh snow at the foot of the mountains',
  obvious: [0, 3, 4, 6],
  subtle: [2, 7],
  groups: [[0, 2], [5, 6, 7]],
  fixed: [4],
  background: `<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#567fa1"/><stop offset="1" stop-color="#b4d0cf"/></linearGradient>
    <linearGradient id="bank" x2="0" y2="1"><stop stop-color="#f7eee4"/><stop offset="1" stop-color="#d5e2e6"/></linearGradient></defs>
  <path d="M0 0h900v540H0Z" fill="url(#sky)"/>
  <path d="m0 268 144-144 69 49 117-127 108 137 58-65 118 159 103-141 183 128v110H0Z" fill="#758da8"/>
  <path d="m236 148 94-102 85 108-39-12-36 17-26-32-34 26Zm416 77 65-89 95 66-36 1-16-21-35 34-14-19ZM87 184l57-60 55 39-41 4-14-13Z" fill="#e9eee6"/>
  <path d="M0 322q145-69 284-35t317 4q141-25 299 14v235H0Z" fill="url(#bank)"/>
  <path d="M0 447q146-36 341-18t559-29v140H0Z" fill="#c2d5df"/>
  <path d="M0 479q139-38 262-38 128 0 320 30t318-13v82H0Z" fill="#e7e8e5"/>
  <path d="M395 379q-134 20-94 48t113 52q70 20 39 61h83q8-38-72-63t-96-50q-16-20 71-38" fill="#c5becd" opacity=".7"/>
  <g transform="translate(658 328)">
    <ellipse cy="66" rx="142" ry="21" fill="#90a6bb" opacity=".5"/>
    <path d="M-113-7h226v72h-226Z" fill="#af725e" stroke="#56465b" stroke-width="4"/>
    <path d="m-133 4 73-78h124l70 78Z" fill="#fff0dd" stroke="#586180" stroke-width="4"/>
    <path d="M-123-7h244l13 11h-267Z" fill="#d8d9d9"/>
    <path d="M-109 21h218m-218 16h218m-218 16h218" stroke="#865e63" opacity=".65" stroke-width="3"/>
    <rect x="49" y="17" width="30" height="48" rx="4" fill="#59475e"/><circle cx="57" cy="44" r="3" fill="#edc887"/>
    <g transform="translate(-70 37) scale(.75)">${windowPane('#f2c880', true)}</g>
    <path d="M64-54v-33h20v52" fill="#a16966" stroke="#56465b" stroke-width="4"/>
  </g>
  <g opacity=".85" transform="translate(55 337) scale(.73)">${tree('#698d97')}</g>
  <g opacity=".85" transform="translate(831 353) scale(.73)">${tree('#698d97')}</g>
  <g transform="translate(472 292) scale(.48)">${tree('#7697a2')}</g>
  <g transform="translate(265 457)">${trail}</g><g transform="translate(556 518)">${trail}</g><g transform="translate(874 478) scale(.7)">${trail}</g>`,
  spots: [
    spot(132, 93, 38, '<circle r="30" fill="#fff0bb"/>', '<path d="M2-31A31 31 0 1 0 27 18 28 28 0 0 1 2-31Z" fill="#fff0bb"/>'),
    spot(433, 101, 49, '<path d="M-40 9q8-21 20-12 11-26 31-11 12-1 18 11 18-2 18 12Z" fill="#e9f5ef"/>', '<path d="M-40 9q8-21 20-12 11-26 31-11 12-1 18 11 18-2 18 12Z" fill="#e9f5ef"/><path d="M-11 19h29" stroke="#e9f5ef" stroke-width="4" stroke-linecap="round"/>'),
    spot(773, 92, 36, star + '<g transform="translate(18 -16) scale(.7)">' + star + '</g>', star),
    spot(170, 351, 61, tree('#497b83'), tree('#916681')),
    spot(651, 364, 33, windowPane('#f2c880', true), windowPane('#5c6383', true)),
    spot(334, 343, 57, '<circle cy="6" r="28" fill="#f8f1e6"/><circle cy="-24" r="18" fill="#faf4ec"/><path d="M-19-15q17 10 36-1l2 9q-18 13-39-1ZM-14-40h29l-5-16h-20Z" transform="translate(0 6)" fill="#ab526b"/><path d="m1-22 17 5-17 1Z" fill="#db886b"/><circle cx="-6" cy="-26" r="2" fill="#54455a"/>', '<circle cy="6" r="28" fill="#f8f1e6"/><circle cy="-24" r="18" fill="#faf4ec"/><path d="M-19-9q17 10 36-1l2 9q-18 13-39-1Z" fill="#ab526b"/><path d="m1-22 17 5-17 1Z" fill="#db886b"/><circle cx="-6" cy="-26" r="2" fill="#54455a"/>'),
    spot(186, 469, 51, sled('#bd6f87', false), ''),
    spot(729, 466, 50, sled('#779f9b', true), sled('#779f9b', false))
  ]
};

const lantern = (color, tassel = true) => `<path d="M0-43v21" stroke="#46405a" stroke-width="4"/><rect x="-17" y="-24" width="34" height="42" rx="12" fill="${color}" stroke="#784357" stroke-width="3"/><path d="M-11-20v34m11-34v34m11-34v34" stroke="#ffdf96" stroke-width="2" opacity=".7"/><path d="M-9-25h18m-16 44H7${tassel ? 'm-7 1v12m-5-9v6m10-6v6' : ''}" stroke="#633f54" stroke-width="4" stroke-linecap="round"/>`;
const fruitCrate = (color, pairs) => `<path d="M-39-16h78v37h-78Z" fill="#b09282" stroke="#65536b" stroke-width="4"/>
  <g fill="${color}"><circle cx="-24" cy="-17" r="12"/><circle cx="1" cy="-20" r="13"/><circle cx="25" cy="-17" r="11"/>${pairs ? '<circle cy="-36" r="10"/>' : ''}</g><path d="M-37-7h74m-74 16h74" stroke="#7e6174" stroke-width="3"/>`;
const shop = (color, awning) => `<path d="M-118-56h236v124h-236Z" fill="${color}" stroke="#58445e" stroke-width="4"/>
  <path d="M-112-24h224v63h-224Z" fill="#493d59"/><path d="M-114 32h228v38h-228Z" fill="#ac7982"/><path d="M-128-51h256l14 32h-284Z" fill="${awning}" stroke="#59435a" stroke-width="3"/>
  <path d="M-88-49h26l-6 28h-31Zm62 0h26v28h-30Zm63 0h26l13 28H46Zm65 0h18l11 28h-20Z" fill="#f5caa2"/>
  <path d="M-96 52H96" stroke="#f7b092" stroke-width="3"/>`;

const market = {
  title: 'Night Market',
  subtitle: 'Lantern light and colorful stalls',
  obvious: [0, 3, 5, 6],
  subtle: [2, 7],
  groups: [[5, 6, 7]],
  fixed: [0, 1, 2, 3, 4],
  background: `<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#4c4870"/><stop offset="1" stop-color="#a77388"/></linearGradient>
    <linearGradient id="street" x2="0" y2="1"><stop stop-color="#b7808a"/><stop offset="1" stop-color="#e6a18f"/></linearGradient></defs>
  <path d="M0 0h900v540H0Z" fill="url(#sky)"/>
  <path d="M0 268v-70h49v25h35v-69h85v69h64v-36h92v74h84v-59h75v-44h73v82h37v-55h66v46h62v-72h83v80h95v61Z" fill="#716185"/>
  <path d="M0 363q145-23 305-9 175 11 328-4 131-18 267 2v188H0Z" fill="url(#street)"/>
  <path d="M0 473q161-25 419-12t481-10m-900 68q222-38 501-21t399-7M0 422q148-24 329-14t571-18" fill="none" stroke="#825b79" opacity=".45" stroke-width="3"/>
  <path d="M-9 55q272 97 465 47 192-50 461-42" fill="none" stroke="#57475f" stroke-width="4"/>
  <g fill="#f8cd97" opacity=".8"><circle cx="63" cy="81" r="5"/><circle cx="223" cy="111" r="5"/><circle cx="332" cy="118" r="5"/><circle cx="493" cy="90" r="5"/><circle cx="600" cy="70" r="5"/><circle cx="806" cy="58" r="5"/></g>
  <g transform="translate(229 304)">${shop('#956383', '#589a9d')}</g>
  <g transform="translate(677 283) scale(1.04)">${shop('#986479', '#cf7485')}</g>
  <g transform="translate(154 326) scale(.68)">${fruitCrate('#f2b575', true)}</g>
  <g transform="translate(738 303) scale(.67)">${fruitCrate('#e39e9c', false)}</g>
  <path d="M14 440h82m207 44h66m372-47h88M98 511h53m323-56h63" stroke="#f5c8a1" stroke-width="4" opacity=".5" stroke-linecap="round"/>`,
  spots: [
    spot(146, 142, 45, lantern('#ed8d78'), ''),
    spot(391, 148, 46, lantern('#edb36b'), lantern('#8cc6ab')),
    spot(724, 107, 46, lantern('#ea8a8a', true), lantern('#ea8a8a', false)),
    spot(302, 319, 52, fruitCrate('#ed956a', true), fruitCrate('#a0bf91', true)),
    spot(647, 299, 46, '<path d="M-25-16h50l-5 33h-40Z" fill="#80a7a7"/><path d="M17-10h12a7 7 0 0 1 0 14h-9m-38-20q11-27 34-1M-20 16h39" fill="none" stroke="#b8d3ba" stroke-width="4"/>', '<path d="M-25-16h50l-5 33h-40Z" fill="#ad7799"/><path d="M17-10h12a7 7 0 0 1 0 14h-9m-38-20q11-27 34-1M-20 16h39" fill="none" stroke="#f0c4ab" stroke-width="4"/>'),
    spot(132, 465, 51, '<path d="M-43 16H43L29-17h-58Z" fill="#8ea9ad" stroke="#6c576d" stroke-width="3"/><path d="M-32 10h62m-54-9h49m-44-10h36" stroke="#edcd99" stroke-width="3"/>', ''),
    spot(481, 391, 57, '<path d="M-27 27q-10-21-8-47h70q2 26-8 47Z" fill="#7c5970" stroke="#563f57" stroke-width="3"/><path d="M-27-22h54M-35-5h70m-65 16h60" stroke="#deb78f" stroke-width="4"/><path d="M-15-23q-28-23-15-30 18 2 25 28M0-23q-1-33 20-28 4 9-11 28M16-22q16-20 30-14 4 8-18 14" fill="#76a18b"/>', '<path d="M-27 27q-10-21-8-47h70q2 26-8 47Z" fill="#b26f7b" stroke="#563f57" stroke-width="3"/><path d="M-27-22h54M-35-5h70m-65 16h60" stroke="#f1cb9f" stroke-width="4"/><path d="M-15-23q-28-23-15-30 18 2 25 28M0-23q-1-33 20-28 4 9-11 28M16-22q16-20 30-14 4 8-18 14" fill="#76a18b"/>'),
    spot(753, 436, 49, fruitCrate('#b99ac4', true), fruitCrate('#b99ac4', false))
  ]
};

const planet = (color, rings) => `<circle r="34" fill="${color}"/><path d="M-30-10q34 10 62-1m-63 22q32 10 60-1" fill="none" stroke="#f2c997" stroke-width="5" opacity=".55"/>${rings ? '<ellipse rx="56" ry="12" transform="rotate(-20)" fill="none" stroke="#f5cf9f" stroke-width="4"/>' : ''}`;
const panel = (color, strip = true) => `<rect x="-41" y="-24" width="82" height="48" rx="8" fill="#505773" stroke="#aab3bd" stroke-width="3"/><rect x="-32" y="-15" width="48" height="30" rx="4" fill="${color}"/>${strip ? '<path d="M-24 6l7-10 8 4 13-8" stroke="#e7e9b3" stroke-width="3" fill="none"/>' : ''}<circle cx="28" cy="-8" r="4" fill="#e7a587"/><circle cx="28" cy="6" r="4" fill="#e6d499"/>`;
const robot = (color, antenna = true) => `<rect x="-27" y="-35" width="54" height="35" rx="8" fill="${color}" stroke="#434a6a" stroke-width="3"/><rect x="-30" y="1" width="60" height="36" rx="8" fill="#b5b6bf" stroke="#434a6a" stroke-width="3"/><path d="M-25 41h13m25 0h13" stroke="#434a6a" stroke-width="6" stroke-linecap="round"/>
  <circle cx="-11" cy="-17" r="5" fill="#eae4be"/><circle cx="11" cy="-17" r="5" fill="#eae4be"/><path d="M-13 17h26" stroke="#839daa" stroke-width="4"/>${antenna ? '<path d="M0-37v-13" stroke="#434a6a" stroke-width="4"/><circle cy="-52" r="5" fill="#e7a587"/>' : ''}`;

const station = {
  title: 'Space Station',
  subtitle: 'An orbital workshop with a view of the stars',
  obvious: [0, 1, 4, 5],
  subtle: [2, 7],
  groups: [[0, 1, 2], [5, 6, 7]],
  fixed: [3, 4],
  background: `<defs><linearGradient id="space" x2="0" y2="1"><stop stop-color="#383758"/><stop offset="1" stop-color="#62668a"/></linearGradient>
    <linearGradient id="metal" x2="0" y2="1"><stop stop-color="#9eb1c6"/><stop offset="1" stop-color="#c4c0c9"/></linearGradient></defs>
  <path d="M0 0h900v540H0Z" fill="url(#space)"/>
  <path d="M0 192q220-107 404-67T900 91v63q-198 73-466 43T0 241Z" fill="#8d7c9d" opacity=".35"/>
  <g fill="#e5debe"><circle cx="76" cy="145" r="2"/><circle cx="110" cy="70" r="3"/><circle cx="257" cy="205" r="2"/><circle cx="341" cy="56" r="2"/><circle cx="584" cy="59" r="3"/><circle cx="657" cy="192" r="3"/><circle cx="850" cy="82" r="2"/><circle cx="510" cy="197" r="2"/></g>
  <path d="M0 285h900v255H0Z" fill="url(#metal)"/>
  <path d="M0 270h900v22H0ZM0 395h900v16H0Z" fill="#6c7490"/>
  <path d="M0 434q361-25 900 0v106H0Z" fill="#9394ac"/>
  <path d="M0 477h900m-900 43h900m-780-85L50 540m245-110-32 110m326-112 33 112m151-108 77 108" fill="none" stroke="#707b99" stroke-width="3"/>
  <path d="M55 11h24v277H55Zm768 0h24v277h-24Z" fill="#8f99b2"/><path d="M55 219h25v27H55Zm768 0h25v27h-25Z" fill="#e8b99a"/>
  <path d="M292 320h316l32 42v26H260v-26Z" fill="#6f718c" stroke="#4a506f" stroke-width="4"/><path d="M279 352h342l18 13H261Z" fill="#a7b9c1"/>
  <path d="M310 386v21m281-21v21" stroke="#4a506f" stroke-width="8" stroke-linecap="round"/>
  <g transform="translate(454 338) scale(.58)">${panel('#596e8c', false)}</g>`,
  spots: [
    spot(202, 139, 62, planet('#bf8095', true), planet('#bf8095', false)),
    spot(466, 120, 55, '<path d="M-49 9-19-6l17-21 10 18 26 9 14 11-24 9-24-8-18 13-13-1 9-13-22 5Z" fill="#a5bfc1" stroke="#514f72" stroke-width="3"/><path d="m-2-27 10 18-20 1Z" fill="#e9b699"/><circle cx="24" cy="9" r="4" fill="#f0d39d"/>', ''),
    spot(702, 125, 47, '<path d="m-42 19 68-36 15 1-58 43Z" fill="#b4a2ba" opacity=".6"/><circle cx="28" cy="-11" r="10" fill="#f2c899"/><circle cx="4" cy="17" r="6" fill="#e7ae93"/>', '<path d="m-42 19 68-36 15 1-58 43Z" fill="#b4a2ba" opacity=".6"/><circle cx="28" cy="-11" r="10" fill="#f2c899"/>'),
    spot(347, 340, 48, panel('#749f9c', true), panel('#749f9c', false)),
    spot(554, 339, 48, panel('#749f9c', true), panel('#af728f', true)),
    spot(149, 365, 60, robot('#668b9c', true), robot('#b77591', true)),
    spot(381, 468, 48, '<path d="M-40-15h61l19 16v17h-80Z" fill="#adb3c4" stroke="#4f5776" stroke-width="4"/><path d="M-20-16v34m36-34v34" stroke="#e5ac96" stroke-width="6"/><path d="M-9 3H5" stroke="#4f5776" stroke-width="4"/>', ''),
    spot(745, 411, 60, robot('#7585a2', true), robot('#7585a2', false))
  ]
};

const flowerPot = (color, bloom = true) => `<path d="M0 3v-48m0 17q-10-15-25-12 0 14 25 19m0-1q12-18 27-17-1 14-27 24" fill="none" stroke="#6c966f" stroke-width="6" stroke-linecap="round"/>${bloom ? `<g fill="${color}"><circle cy="-48" r="15"/><circle cx="-12" cy="-47" r="9"/><circle cx="12" cy="-47" r="9"/><circle cy="-58" r="9"/></g><circle cy="-49" r="6" fill="#f6d190"/>` : ''}<path d="M-30 0h60l-7 36h-46Z" fill="#c78173" stroke="#79585e" stroke-width="3"/><path d="M-29 10h58" stroke="#f3b98c" stroke-width="5"/>`;
const cup = (color, steam) => `<path d="M15-8h12a9 9 0 0 1 0 18H15" fill="none" stroke="${color}" stroke-width="6"/><path d="M-23-10h44v13a15 15 0 0 1-15 15H-8a15 15 0 0 1-15-15Z" fill="${color}"/><ellipse cy="-10" rx="22" ry="5" fill="#775365"/><path d="M-28 21h57" stroke="#9b6870" stroke-width="4" stroke-linecap="round"/>${steam ? '<path d="M-7-19q-9-5-3-15m11 15q-7-9 1-15" fill="none" stroke="#fff1da" stroke-width="3" stroke-linecap="round"/>' : ''}`;
const butterfly = (color, dot = true) => `<path d="M0 2q-35-31-38-4 1 12 17 11-4 15 7 14 9-2 14-13 6 10 15 13 10 3 11-11 17-4 14-14-6-24-40 4Z" fill="${color}" stroke="#745a70" stroke-width="3"/><path d="M0-2v17" stroke="#745a70" stroke-width="4" stroke-linecap="round"/>${dot ? '<circle cx="-22" cy="1" r="4" fill="#f9dfad"/><circle cx="22" cy="1" r="4" fill="#f9dfad"/>' : ''}`;

const garden = {
  title: 'Garden Café',
  subtitle: 'Coffee and flowers on a sunny terrace',
  obvious: [0, 1, 3, 5],
  subtle: [4, 7],
  groups: [[0, 1], [5, 6, 7]],
  fixed: [2, 3, 4],
  background: `<defs><linearGradient id="wall" x2="0" y2="1"><stop stop-color="#f7d7aa"/><stop offset="1" stop-color="#f2bc9d"/></linearGradient>
    <pattern id="tiles" width="95" height="42" patternUnits="userSpaceOnUse"><path d="M0 0h95m-95 42h95M48 0v42" stroke="#9e727e" stroke-width="2" opacity=".44"/></pattern></defs>
  <path d="M0 0h900v540H0Z" fill="url(#wall)"/>
  <path d="M0 376q235-12 451-5t449-6v175H0Z" fill="#d8a295"/><path d="M0 383h900v157H0Z" fill="url(#tiles)"/>
  <path d="M0 341q72-32 135-1v46H0Zm772-17q71-54 128-7v62H772Z" fill="#7ca78b"/>
  <path d="M237 119h429v165H237Z" fill="#a2859d" stroke="#795c76" stroke-width="5"/>
  <path d="M259 140h384v128H259Z" fill="#7b9fac"/><path d="M450 143v122m-191-47h384" fill="none" stroke="#d5b9a9" stroke-width="5"/>
  <path d="m269 188 46-48h41l-87 88m224-10 81-78h35l-75 78" fill="#c7d7bf" opacity=".55"/>
  <path d="M218 104h467l27 43H192Z" fill="#be6c83" stroke="#89607a" stroke-width="3"/>
  <path d="M252 105h35l-14 41h-42Zm86 0h36l-8 41h-41Zm87 0h36v41h-41Zm90 0h36l8 41h-41Zm87 0h36l19 41h-41Z" fill="#f9ddb1"/>
  <path d="M222 282h460v13H222Z" fill="#d29985"/>
  <g transform="translate(464 389)"><ellipse cy="67" rx="136" ry="20" fill="#a97985" opacity=".4"/>
    <path d="M-68-1-89 62 74 63 65 0Z" fill="#b67780"/><path d="M-56 9-72 58m128-49 14 48" stroke="#f4b38f" stroke-width="4"/>
    <ellipse rx="131" ry="24" fill="#c57d82" stroke="#94607a" stroke-width="4"/><ellipse cy="-4" rx="125" ry="20" fill="#f1c7a0"/>
  </g>
  <g transform="translate(835 350) scale(.8)">${flowerPot('#c286a9', true)}</g>
  <g transform="translate(41 382) scale(.64)">${flowerPot('#ca7890', true)}</g>
  <path d="M90 168q-32-5-49-29m10 66q-32-5-49-29m820-43q29-12 44-39m-14 82q30-6 48-25" stroke="#8eae87" stroke-width="9" stroke-linecap="round" fill="none"/>`,
  spots: [
    spot(143, 107, 48, butterfly('#ce829c'), ''),
    spot(758, 182, 48, butterfly('#8eabc2'), butterfly('#ca8295')),
    spot(295, 251, 54, '<path d="M-26 13q0-27 27-27t27 27Z" fill="#edab84" stroke="#7c6178" stroke-width="3"/><path d="M-26 13h54m-43 0q0-15 15-22m12 21q0-13-8-21" stroke="#c27e7c" stroke-width="3" fill="none"/>', ''),
    spot(407, 375, 49, cup('#7aaca9', true), cup('#b47292', true)),
    spot(514, 372, 49, cup('#b986a3', true), cup('#b986a3', false)),
    spot(160, 372, 72, flowerPot('#e4a27e', true), flowerPot('#e4a27e', false)),
    spot(717, 362, 72, flowerPot('#c7798d', true), flowerPot('#a490c3', true)),
    spot(796, 473, 46, butterfly('#dca77c', true), butterfly('#dca77c', false))
  ]
};

export const moreScenes = { alpine, market, station, garden };
