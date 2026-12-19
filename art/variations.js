import { HEIGHT, SCENES_PER_THEME, WIDTH, scenes } from './scenes.js';

export function seededRandom(seed) {
  return () => {
    seed += 0x6d2b79f5;
    let n = Math.imul(seed ^ (seed >>> 15), seed | 1);
    n ^= n + Math.imul(n ^ (n >>> 7), n | 61);
    return ((n ^ (n >>> 14)) >>> 0) / 0x100000000;
  };
}

const colorways = [
  [1.00, 1.00, 1.00], [1.07, .97, .94], [.93, 1.02, 1.08],
  [1.02, 1.05, .91], [1.06, .95, 1.05], [.91, 1.06, .99],
  [1.08, 1.00, .92], [.96, .98, 1.10], [1.00, .92, 1.04],
  [.93, 1.04, .98], [1.01, 1.04, .99], [1.07, 1.00, 1.06]
];

const details = {
  desert: {
    range: [38, 490],
    shapes: [
      '<path d="M-28 13q18-20 53-6m-43 11q18-10 49-4" fill="none" stroke="#a87575" stroke-width="2" opacity=".37"/>',
      '<path d="M-13 9q4-14 12-10l9 10Z" fill="#af776e"/><path d="m1 7 9-12 12 13" fill="#ce977e"/>',
      '<path d="M-9 9-15-3m14 13L0-8m7 17 6-13" stroke="#ba805d" stroke-width="2.5" stroke-linecap="round"/>'
    ]
  },
  reef: {
    range: [80, 504],
    shapes: [
      '<g fill="none" stroke="#c9ebe2" stroke-width="2" opacity=".55"><circle r="7"/><circle cx="11" cy="-17" r="4"/><circle cx="-2" cy="-30" r="2"/></g>',
      '<path d="M-24 2q13-10 24 0L9-7v16L0 2q-11 11-24 0Z" fill="#c0ddd2" opacity=".52"/>',
      '<path d="M-27 0q17-10 30 0t30 0" fill="none" stroke="#b9e1db" stroke-width="2" opacity=".34"/>'
    ]
  },
  alpine: {
    range: [424, 503],
    shapes: [
      '<path d="M-22 5q13-11 44-2m-33 12q20-8 33-2" fill="none" stroke="#8aa8ba" stroke-width="3" stroke-linecap="round" opacity=".6"/>',
      '<path d="M-19 4 0-13 19 4-1 10Z" fill="#8ca5b9"/><path d="M-14 0 0-13 13-1 0 0-5 4Z" fill="#faf2e5"/>',
      '<path d="m-14 3 6-6 6 6 7-6 7 6" fill="none" stroke="#f3f2e7" stroke-width="4" stroke-linecap="round"/>'
    ]
  },
  market: {
    range: [407, 505],
    shapes: [
      '<path d="M-23 5h46" stroke="#f5cd9c" stroke-width="5" stroke-linecap="round" opacity=".52"/>',
      '<path d="M-15 11-5-7h14l9 18Z" fill="#aa7992"/><path d="M-15 11h33" stroke="#6f5870" stroke-width="2"/>',
      '<path d="M-20 8q17-7 36 0" fill="none" stroke="#a66e84" stroke-width="6" stroke-linecap="round" opacity=".7"/>'
    ]
  },
  station: {
    range: [31, 229],
    shapes: [
      '<g fill="#f1d8af" opacity=".8"><circle r="2.6"/><circle cx="15" cy="-9" r="1.6"/><circle cx="-18" cy="5" r="1.7"/></g>',
      '<path d="M0-9 2-2l7 2-7 2-2 7-2-7-7-2 7-2Z" fill="#edcfae" opacity=".8"/>',
      '<circle r="7" fill="#bca5bf" opacity=".66"/><path d="M-16 10 2 0" stroke="#b6a4c0" opacity=".5" stroke-width="3" stroke-linecap="round"/>'
    ]
  },
  garden: {
    range: [454, 508],
    shapes: [
      '<path d="M-8 7q-9-7 1-13m6 13q1-11 13-10" stroke="#85a78b" stroke-width="4" fill="none" stroke-linecap="round"/>',
      '<path d="M-5 8q-14-6-5-10 6-3 9 5 5-9 11-5 4 8-15 10Z" fill="#e9b599"/>',
      '<path d="M-21 2h44" stroke="#e9bfa0" stroke-width="3" stroke-linecap="round" opacity=".65"/>'
    ]
  }
};

export function sceneFor(theme, number) {
  if (!Object.hasOwn(scenes, theme) || !Number.isInteger(number) || number < 1 || number > SCENES_PER_THEME) {
    throw new RangeError('Unknown scene.');
  }
  const source = scenes[theme];
  const identity = { theme, number };
  if (number === 1) return { ...source, identity };

  const random = seededRandom(number + 20011 * Object.keys(scenes).indexOf(theme));
  const colors = colorways[Math.floor(random() * colorways.length)];
  const spots = varyLayout(source, random).map(spot => ({
    ...spot,
    before: tint(spot.before, colors),
    after: tint(spot.after, colors)
  }));
  return {
    ...source,
    title: source.title + ' ' + number,
    identity,
    spots,
    background: tint(source.background + scenery(source.details ?? details[theme], random), colors)
  };
}

function tint(svg, gains) {
  return svg.replace(/#[a-f0-9]{6}\b/gi, color => {
    const tinted = gains.map((gain, index) => {
      const component = parseInt(color.slice(index * 2 + 1, index * 2 + 3), 16);
      return Math.min(255, Math.round(component * gain)).toString(16).padStart(2, '0');
    });
    return '#' + tinted.join('');
  });
}

function scenery(detail, random) {
  const [top, bottom] = detail.range;
  const count = 8 + Math.floor(random() * 9);
  return Array.from({ length: count }, (_, index) => {
    const x = Math.round((index + .2 + random() * .6) * WIDTH / count);
    const y = Math.round(top + random() * (bottom - top));
    const scale = (.55 + random() * .75).toFixed(2);
    const rotation = Math.round(random() * 26 - 13);
    const shape = detail.shapes[Math.floor(random() * detail.shapes.length)];
    return `<g transform="translate(${x} ${y}) rotate(${rotation}) scale(${scale})">${shape}</g>`;
  }).join('');
}

function varyLayout(scene, random) {
  for (let attempt = 0; attempt < 12; attempt++) {
    const anchors = scene.spots.map((_, index) => index);
    for (const group of scene.groups) {
      const shuffled = [...group];
      for (let index = shuffled.length - 1; index > 0; index--) {
        const other = Math.floor(random() * (index + 1));
        [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
      }
      group.forEach((index, offset) => { anchors[index] = shuffled[offset]; });
    }
    const moved = scene.spots.map((spot, index) => {
      if (scene.fixed?.includes(index)) return spot;
      const destination = scene.spots[anchors[index]];
      const scale = Math.round((.86 + random() * .28) * 100) / 100;
      const radius = Math.ceil(spot.radius * scale);
      const x = clamp(Math.round(destination.x + (random() - .5) * 64), radius + 3, WIDTH - radius - 3);
      const y = clamp(Math.round(destination.y + (random() - .5) * 36), radius + 3, HEIGHT - radius - 3);
      const rotation = Math.round((random() - .5) * 22);
      return { ...spot, x, y, radius, scale, rotation };
    });
    if (moved.every((spot, index) => moved.slice(0, index).every(other => {
      const distance = Math.hypot(spot.x - other.x, spot.y - other.y);
      return distance >= Math.max(spot.radius, other.radius) + .65 * Math.min(spot.radius, other.radius);
    }))) return moved;
  }
  return scene.spots;
}

function clamp(number, lower, upper) {
  return Math.min(upper, Math.max(lower, number));
}
