import { extraScenes } from './extra-scenes.js';
import { moreScenes } from './more-scenes.js';

export const WIDTH = 900;
export const HEIGHT = 540;
export const SCENES_PER_THEME = 2048;

const spot = (x, y, radius, before, after) => ({ x, y, radius, before, after });
const cloud = '<path d="M-48 13a17 17 0 0 1 14-20 23 23 0 0 1 42-5 17 17 0 0 1 32 3 13 13 0 0 1 0 26h-75q-13 0-13-4Z" fill="#fff7df"/>';
const bird = '<path d="M-22 6q11-14 22 0 11-14 22 0" fill="none" stroke="#364761" stroke-width="3" stroke-linecap="round"/>';
const dots = '<path d="M5 31l8 3m-24 2l7-2m1 20l6 3" fill="none" stroke="#fff3c9" stroke-width="2" stroke-linecap="round"/>';

function cactus(bloom) {
  return '<path d="M-7 31V-34a8 8 0 0 1 16 0v19h5v-14a5 5 0 0 1 10 0v17q0 8-8 8H9v35M-7 6h-7q-9 0-9-9v-13a5 5 0 0 1 10 0v12h6" fill="#417b69" stroke="#2c574d" stroke-width="2" stroke-linejoin="round"/>' +
    (bloom ? '<path d="M0-41q-14-3-12-11 8-3 12 4 2-10 9-10 7 8-9 17" fill="#f17787"/>' : '');
}

function tent(color, pennant) {
  return '<path d="M-84 52 0-57 96 52Z" fill="' + color + '" stroke="#483849" stroke-width="4" stroke-linejoin="round"/>' +
    '<path d="M0-57 29 52H-26Z" fill="#57374b"/><path d="M0-57 29 52H-8Z" fill="#382e48"/><path d="M-78 45 0-57 90 45" fill="none" stroke="#fff2d6" stroke-opacity=".65" stroke-width="3"/>' +
    (pennant ? '<path d="M0-57v-29l37 11L0-65" fill="#fbe4a2" stroke="#483849" stroke-width="3"/>' : '');
}

function mug(color) {
  return '<path d="M12-7h7a9 9 0 0 1 0 18h-7" fill="none" stroke="' + color + '" stroke-width="5"/><path d="M-16-13H15V9a9 9 0 0 1-9 9H-7a9 9 0 0 1-9-9Z" fill="' + color + '"/><ellipse cy="-13" rx="15" ry="4" fill="#3f3444"/><path d="M-5-21q-8-6 0-13m7 13q-5-6 2-12" fill="none" stroke="#fff6d7" stroke-width="2" stroke-linecap="round"/>';
}

const desert = {
  title: 'Desert Camp',
  subtitle: 'A quiet evening in the red rocks',
  obvious: [0, 1, 4, 5],
  subtle: [2, 7],
  groups: [[0, 1, 2], [3, 7]],
  fixed: [6],
  background: `<defs>
    <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#86b8c7"/><stop offset="1" stop-color="#f7d1a1"/></linearGradient>
    <linearGradient id="sand" x2="0" y2="1"><stop stop-color="#eaaa79"/><stop offset="1" stop-color="#f5c091"/></linearGradient>
    <pattern id="grains" width="35" height="28" patternUnits="userSpaceOnUse"><circle cx="6" cy="8" r="1" fill="#713e52" opacity=".15"/><circle cx="25" cy="20" r="1" fill="#fff7da" opacity=".4"/></pattern>
  </defs>
  <path fill="url(#sky)" d="M0 0h900v540H0z"/>
  <path d="M0 251 104 193l35 10 76-47 84 67 69-24 61 45 103-54 69 44 104-82 108 53 87-42v180H0Z" fill="#ae7184"/>
  <path d="M0 255q66-25 115-20l45-19 12-44q5-14 29-15h100q14 0 23 19l16 52 42 13 14 50H0Z" fill="#be755e"/>
  <path d="M151 230h180l16 12H127Zm19-44h156l4 12H166Z" fill="#df9471"/>
  <path d="M557 285l29-48 33-12 18-55q6-15 28-15h106q20 0 28 23l14 58 87 11v65H557Z" fill="#ad6062"/>
  <path d="M632 194h174l5 15H628Zm-25 52h216l40 12H595Z" fill="#ce806c"/>
  <path d="M0 284q130-28 298-9t303 9 299-6v262H0Z" fill="url(#sand)"/>
  <path d="M0 354q210-31 365 23t535 3v160H0Z" fill="#f1b284"/>
  <path d="M0 458q140-65 292-16t298 14 310 3v81H0Z" fill="#e9a47b"/>
  <path fill="url(#grains)" d="M0 286h900v254H0Z"/>
  <path d="M20 404q41-15 81-9m280 61q39-9 66-1m308 36q66-13 109-5M530 310q36-15 59-9" fill="none" stroke="#9d615d" stroke-width="2" stroke-linecap="round" opacity=".45"/>
  <g fill="#a76c68"><ellipse cx="259" cy="396" rx="13" ry="4"/><ellipse cx="385" cy="492" rx="11" ry="3"/><ellipse cx="676" cy="371" rx="13" ry="4"/><ellipse cx="66" cy="472" rx="9" ry="3"/></g>
  <g transform="translate(705 383)"><ellipse cy="45" rx="73" ry="13" fill="#835663" opacity=".24"/><path d="M-55 0H55l-6 45h-98Z" fill="#716c83"/><path d="M-55 0 0-17 55 0 1 13Z" fill="#b6a3a5"/><path d="M0 13v32m-53-31 54 10 52-10" stroke="#524c66" stroke-width="3" fill="none"/></g>
  <g transform="translate(550 365)"><ellipse cy="61" rx="95" ry="16" fill="#875963" opacity=".26"/>${tent('#df8b66', false)}</g>
  <g transform="translate(45 305) scale(.5)">${cactus(false)}</g>
  <g transform="translate(833 307) scale(.65)">${cactus(false)}</g>`,
  spots: [
    spot(113, 76, 56, cloud, ''),
    spot(452, 112, 49, '<circle r="36" fill="#fff1b4"/>', '<path d="M14-33A36 36 0 1 0 31 17 29 29 0 0 1 14-33Z" fill="#fff1b4"/>'),
    spot(735, 77, 52, bird, bird + '<path d="M20-18q8-9 16 0 8-9 16 0" transform="translate(-9)" fill="none" stroke="#364761" stroke-width="2.5" stroke-linecap="round"/>'),
    spot(124, 354, 61, cactus(true), cactus(false)),
    spot(287, 349, 112, tent('#dd6575', false), tent('#696bae', false)),
    spot(466, 459, 46, '<ellipse cy="17" rx="36" ry="8" fill="#90596a" opacity=".3"/><path d="m-28 9 53 14m-54-2L29 8" stroke="#704f53" stroke-width="8" stroke-linecap="round"/><path d="M-19 7Q-31-8-10-22q-3 12 4 13Q9-22 7-35 35-12 16 10Z" fill="#d55763"/><path d="M-8 10q-6-9 10-19Q17 4 8 13Z" fill="#ffdd87"/>', '<ellipse cy="17" rx="36" ry="8" fill="#90596a" opacity=".3"/><path d="m-28 9 53 14m-54-2L29 8" stroke="#704f53" stroke-width="8" stroke-linecap="round"/>'),
    spot(705, 363, 38, mug('#507982'), mug('#bd536a')),
    spot(820, 443, 55, '<path d="M-40-14h61l18 12 2 20h-79Z" fill="#647c6d" stroke="#3e514c" stroke-width="3"/><ellipse cx="-40" cy="1" rx="10" ry="15" fill="#d2be86" stroke="#3e514c" stroke-width="3"/><path d="M-18-14v32M15-14v32" stroke="#edc781" stroke-width="6"/>', '<path d="M-40-14h61l18 12 2 20h-79Z" fill="#647c6d" stroke="#3e514c" stroke-width="3"/><ellipse cx="-40" cy="1" rx="10" ry="15" fill="#d2be86" stroke="#3e514c" stroke-width="3"/><path d="M-18-14v32" stroke="#edc781" stroke-width="6"/>')
  ]
};

function fish(color, stripe) {
  return '<path d="M23 0 49-20v40Z" fill="' + color + '" stroke="#294e65" stroke-width="3"/><ellipse rx="34" ry="19" fill="' + color + '" stroke="#294e65" stroke-width="3"/><circle cx="-20" cy="-3" r="3" fill="#203953"/>' +
    (stripe ? '<path d="M0-17q-9 17 0 34m12-32q-8 15 0 30" fill="none" stroke="#fff4cc" stroke-width="4"/>' : '<path d="M3-2l10 9" stroke="#294e65" stroke-width="3" stroke-linecap="round"/>');
}

function coral(color) {
  return '<path d="M0 37V-33M0 17-20 0v-17M0 1l21-15v-14m-1 49 17-9V-4M0 32 20 21m-21 7-29-7v-12" fill="none" stroke="' + color + '" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>';
}

const reef = {
  title: 'Hidden Reef',
  subtitle: 'A little world below the waves',
  obvious: [1, 3, 4, 5],
  subtle: [2, 6],
  groups: [[0, 1, 3, 6], [4, 5, 7]],
  background: `<defs><linearGradient id="water" x2="0" y2="1"><stop stop-color="#60c6c4"/><stop offset=".65" stop-color="#367e99"/><stop offset="1" stop-color="#344b75"/></linearGradient>
    <pattern id="floor" width="39" height="25" patternUnits="userSpaceOnUse"><circle cx="8" cy="9" r="1.2" fill="#6b557a" opacity=".36"/><circle cx="27" cy="19" r="1" fill="#f9dbb0" opacity=".38"/></pattern></defs>
  <path d="M0 0h900v540H0Z" fill="url(#water)"/>
  <path d="M130 0h70l255 414H328ZM365 0h40l139 397h-38ZM676 0h78L609 400H508Z" fill="#e6fff5" opacity=".14"/>
  <path d="M0 31q64-21 128 0t128 0 128 0 128 0 128 0 128 0 132 0M0 58q64-21 128 0t128 0 128 0 128 0 128 0 128 0 132 0" fill="none" stroke="#ddffef" stroke-opacity=".32" stroke-width="3"/>
  <path d="M0 381q165-73 295-10t272-8 333-16v193H0Z" fill="#416990"/>
  <path d="M0 443q134-55 281-13t303-12 316-14v136H0Z" fill="#b48b94"/>
  <path d="M0 482q169-57 309-7t277-15 314-11v91H0Z" fill="#d8a491"/>
  <path d="M0 448q160-46 300-16t294-13 306-16v137H0Z" fill="url(#floor)"/>
  <g fill="#56618a"><ellipse cx="53" cy="450" rx="63" ry="32"/><ellipse cx="848" cy="463" rx="89" ry="35"/><ellipse cx="663" cy="448" rx="42" ry="19"/><ellipse cx="117" cy="468" rx="38" ry="13"/></g>
  <path d="M792 452q-35-44-12-106m28 100q32-42 28-91m-21 81q-5-43 4-110M35 425q-16-41-2-86m4 86q24-30 27-55" fill="none" stroke="#527e7c" stroke-width="7" stroke-linecap="round"/>
  <g transform="translate(86 425) scale(.68)">${coral('#fda988')}</g>
  <g transform="translate(852 432) scale(.9)">${coral('#b383b2')}</g>
  <g fill="none" stroke="#b0e8e1" stroke-width="2" opacity=".7"><circle cx="43" cy="257" r="7"/><circle cx="62" cy="229" r="5"/><circle cx="858" cy="162" r="8"/><circle cx="871" cy="139" r="5"/><circle cx="550" cy="338" r="6"/><circle cx="569" cy="315" r="4"/></g>
  <g transform="translate(755 310) scale(.42)">${fish('#a3d3b8', false)}</g><g transform="translate(791 290) scale(.32)">${fish('#a3d3b8', false)}</g>
  <g transform="translate(480 419)">${dots}</g>`,
  spots: [
    spot(120, 154, 56, fish('#f5b578', true), fish('#f5b578', false)),
    spot(324, 225, 68, '<path d="M-51 19q-13-22 2-31 13-5 24 9h69l22 11-25 16h-60l-14 14-13-5 6-13Z" fill="#a3cd9e" stroke="#31596a" stroke-width="3"/><ellipse rx="41" ry="28" fill="#77986d" stroke="#31596a" stroke-width="3"/><path d="m-25-18 14 12 18-10 17 12-11 18-23 2-13-13Z" fill="#acca90" stroke="#638664" stroke-width="2"/><circle cx="-50" cy="-3" r="2.5" fill="#263d58"/>', '<path d="M-51 19q-13-22 2-31 13-5 24 9h69l22 11-25 16h-60l-14 14-13-5 6-13Z" fill="#a3cd9e" stroke="#31596a" stroke-width="3"/><ellipse rx="41" ry="28" fill="#c38470" stroke="#31596a" stroke-width="3"/><path d="m-25-18 14 12 18-10 17 12-11 18-23 2-13-13Z" fill="#efad8c" stroke="#a56e67" stroke-width="2"/><circle cx="-50" cy="-3" r="2.5" fill="#263d58"/>'),
    spot(564, 129, 42, '<g fill="none" stroke="#e2faf0" stroke-width="3"><circle r="16"/><circle cx="19" cy="25" r="7"/><circle cx="-19" cy="-23" r="7"/></g>', '<g fill="none" stroke="#e2faf0" stroke-width="3"><circle r="16"/><circle cx="19" cy="25" r="7"/></g>'),
    spot(748, 191, 59, fish('#cbb4de', false), '<g transform="scale(-1 1)">' + fish('#cbb4de', false) + '</g>'),
    spot(164, 431, 47, coral('#eb805c'), coral('#f5cc85')),
    spot(336, 477, 47, '<path d="M0-35 8-10l27-2L14 6l10 25L0 15l-24 16 10-25-21-18 27 2Z" fill="#ed785e" stroke="#925b70" stroke-width="3"/><circle r="4" fill="#ffc1a0"/>', ''),
    spot(530, 229, 52, '<path d="M-42 3q7-44 42-44T42 3Q21 20 0 6-21 20-42 3Z" fill="#e8a0c2" stroke="#655584" stroke-width="3"/><path d="M-19 10q13 15 0 36M0 7q13 15 0 39m19-35q13 15 0 35" fill="none" stroke="#edbede" stroke-width="3" stroke-linecap="round"/>', '<path d="M-42 3q7-44 42-44T42 3Q21 20 0 6-21 20-42 3Z" fill="#e8a0c2" stroke="#655584" stroke-width="3"/><path d="M-19 10q13 15 0 36m19-35q13 15 0 35" fill="none" stroke="#edbede" stroke-width="3" stroke-linecap="round"/>'),
    spot(670, 452, 55, '<path d="M-43-10q0-16 16-16h54q16 0 16 16v35h-86Z" fill="#936b73" stroke="#4a4669" stroke-width="3"/><path d="M-43-7h86m-65-19v51m44-51v51" stroke="#ffd68e" stroke-width="5"/><rect x="-9" y="-8" width="18" height="18" rx="2" fill="#efb45e"/><circle r="3" fill="#5b506c"/>', '<path d="M-43-10q0-16 16-16h54q16 0 16 16v35h-86Z" fill="#936b73" stroke="#4a4669" stroke-width="3"/><path d="M-43-7h86m-65-19v51m44-51v51" stroke="#a5d6ca" stroke-width="5"/><rect x="-9" y="-8" width="18" height="18" rx="2" fill="#a5d6ca"/><circle r="3" fill="#5b506c"/>')
  ]
};

export const scenes = { desert, reef, ...moreScenes, ...extraScenes };

export const difficulties = { easy: 3, medium: 5, hard: 7 };

export function difficultyName(difficulty) {
  return difficulty[0].toUpperCase() + difficulty.slice(1);
}

export function pickSpots(scene, difficulty, random = Math.random) {
  const count = difficulties[difficulty];
  if (!Object.hasOwn(difficulties, difficulty)) throw new RangeError('Unknown difficulty.');
  const required = difficulty === 'hard' ? scene.subtle : [];
  const indices = difficulty === 'easy' ? [...scene.obvious] :
    scene.spots.map((_, index) => index).filter(index => !scene.subtle.includes(index));
  for (let current = indices.length - 1; current > 0; current--) {
    const next = Math.floor(random() * (current + 1));
    [indices[current], indices[next]] = [indices[next], indices[current]];
  }
  return required.concat(indices.slice(0, count - required.length)).sort((a, b) => a - b);
}

export function renderScene(scene, selected = []) {
  const objects = scene.spots.map((spot, index) => {
    const transform = `translate(${spot.x} ${spot.y}) rotate(${spot.rotation ?? 0}) scale(${spot.scale ?? 1})`;
    return `<g transform="${transform}">${selected.includes(index) ? spot.after : spot.before}</g>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">${scene.background}${objects}</svg>`;
}

export function makePuzzle(scene, selected, difficulty, title, original, altered) {
  return {
    version: 1,
    title: title.trim() || scene.title,
    difficulty,
    scene: scene.identity,
    width: WIDTH,
    height: HEIGHT,
    original,
    altered,
    spots: selected.map(index => {
      const {x, y, radius} = scene.spots[index];
      return {x, y, radius};
    })
  };
}
