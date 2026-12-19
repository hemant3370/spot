import { WIDTH, HEIGHT, pickSpots, renderScene } from './art/scenes.js';
import { sceneFor, seededRandom } from './art/variations.js';

const get = id => document.getElementById(id);
const boards = document.querySelectorAll('.pictures button');
const themes = ['reef','alpine','desert','castle','garden','market','station','rainy','safari','workshop'];
const deck = [1,2,3].flatMap(n => themes.map(theme => sceneFor(theme,n)));
const gallery = get('gallery');
const sounds = [new Audio('audio/found.wav'), new Audio('audio/complete.wav')];
const pad = n => String(n).padStart(2,'0');
const source = (scene, indices) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(renderScene(scene,indices));
let position = 0, level = 'easy', targets, misses, hints, started;
const found = new Set();

function updateTime() {
  const seconds = started ? Math.floor((performance.now() - started) / 1000) : 0;
  get('time').textContent = pad(Math.floor(seconds / 60)) + ':' + pad(seconds % 60);
}
setInterval(() => { if (started && found.size < targets.length) updateTime(); }, 250);

function update() {
  get('misses').textContent = misses + (misses === 1 ? ' miss' : ' misses');
  get('count').textContent = hints;
  get('hint').disabled = !hints || found.size === targets.length;
  get('found').textContent = found.size + ' / ' + targets.length + ' found';
  get('dots').replaceChildren(...targets.map((_,i) => {
    const dot = document.createElement('span');
    if (i < found.size) dot.textContent = '✓';
    return dot;
  }));
}

function play(index) {
  position = (index + deck.length) % deck.length;
  const scene = deck[position];
  const choices = pickSpots(scene,level,seededRandom(position + 87));
  targets = choices.map(i => scene.spots[i]);
  found.clear();
  misses = 0;
  hints = 2;
  started = null;
  get('title').textContent = scene.title;
  get('number').textContent = 'Scene ' + pad(position+1) + ' of ' + deck.length;
  for (const button of get('difficulty').children) button.ariaPressed = button.dataset.level === level;
  for (const button of gallery.children) button.ariaPressed = button === gallery.children[position];
  const card = gallery.children[position];
  if (card.offsetLeft < gallery.scrollLeft || card.offsetLeft + card.offsetWidth > gallery.scrollLeft + gallery.clientWidth) {
    gallery.scrollLeft = card.offsetLeft;
  }
  boards.forEach((board,i) => {
    const image = board.querySelector('img');
    board.replaceChildren(image);
    image.src = source(scene,i ? choices : []);
  });
  updateTime();
  update();
}

function mark(board, type, x, y, radius) {
  const marker = document.createElement('span');
  marker.className = type;
  marker.style.left = x / WIDTH * 100 + '%';
  marker.style.top = y / HEIGHT * 100 + '%';
  if (radius) marker.style.width = 200 * radius / WIDTH + '%';
  board.append(marker);
  return marker;
}

function guess(x,y,board) {
  if (found.size === targets.length) return;
  started ??= performance.now();
  let nearest, distance = Infinity;
  for (const spot of targets) {
    const d = Math.hypot(x - spot.x,y - spot.y);
    if (d <= spot.radius && d < distance) {
      nearest = spot;
      distance = d;
    }
  }
  if (!nearest) {
    misses++;
    const cross = mark(board,'miss',x,y);
    cross.textContent = '×';
    setTimeout(() => cross.remove(),550);
  } else if (!found.has(nearest)) {
    found.add(nearest);
    boards.forEach(b => mark(b,'ring',nearest.x,nearest.y,nearest.radius));
    const complete = found.size === targets.length;
    if (get('sound').ariaPressed === 'true') {
      const audio = sounds[Number(complete)];
      audio.currentTime = 0;
      audio.play().catch(() => {});
    }
    if (complete) {
      updateTime();
      gallery.children[position].classList.add('solved');
      get('summary').textContent = [get('time').textContent,get('misses').textContent,
        (2-hints) + (hints === 1 ? ' hint' : ' hints')].join(' · ');
      get('win').showModal();
    }
  }
  update();
}

boards.forEach(board => {
  let x, y;
  board.onfocus = () => {
    x = WIDTH/2;
    y = HEIGHT/2;
    mark(board,'cursor',x,y);
  };
  board.onblur = () => board.querySelector('.cursor')?.remove();
  board.onkeydown = event => {
    const step = {ArrowLeft:[-15,0],ArrowRight:[15,0],ArrowUp:[0,-15],ArrowDown:[0,15]}[event.key];
    if (!step) return;
    event.preventDefault();
    x = Math.min(WIDTH,Math.max(0,x + step[0]));
    y = Math.min(HEIGHT,Math.max(0,y + step[1]));
    board.querySelector('.cursor')?.remove();
    mark(board,'cursor',x,y);
  };
  board.onclick = event => {
    if (!event.detail) return guess(x,y,board);
    const rect = board.getBoundingClientRect();
    guess((event.clientX-rect.left)*WIDTH/rect.width,(event.clientY-rect.top)*HEIGHT/rect.height,board);
  };
});

deck.forEach((scene,index) => {
  const button = document.createElement('button');
  const thumb = new Image();
  thumb.alt = '';
  thumb.src = source(scene);
  button.append(thumb,scene.title);
  button.onclick = () => {
    play(index);
    get('title').scrollIntoView({block:'center'});
  };
  gallery.append(button);
});

get('prev').onclick = () => play(position-1);
get('next').onclick = () => play(position+1);
get('restart').onclick = () => play(position);
get('advance').onclick = () => {
  get('win').close();
  play(position+1);
};
get('hint').onclick = () => {
  const spot = targets.find(s => !found.has(s));
  hints--;
  guess(spot.x,spot.y);
};
get('sound').onclick = event => {
  const button = event.currentTarget;
  button.ariaPressed = button.ariaPressed !== 'true';
};
get('help').onclick = () => get('guide').showModal();
for (const button of get('difficulty').children) {
  button.onclick = () => {
    if (level === button.dataset.level) return;
    level = button.dataset.level;
    play(position);
  };
}
for (const [id,direction] of [['left',-1],['right',1]]) {
  get(id).onclick = () => gallery.scrollBy({left:direction * gallery.clientWidth,behavior:'smooth'});
}
play(0);
