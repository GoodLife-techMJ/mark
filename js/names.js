// 名字：念到哪一個名字，那個名字就亮起來。名牌、旗子、星星上的名字、路邊的石頭，都用同一種做法
import { T } from './engine.js';
import { art } from './art.js';
import { stage, groundAt } from './world.js';
import { Actor, G, P2, R, S, bg, glint, glow, later, onUpdate, play, tween } from './kit.js';
import { dot, lights, starLine } from './handy.js';

// ── 把字畫成像素圖 ──
const EM = 12, UNIT = 0.034; // 俐方體 11 號：一個字 12 格；一格在世界裡多大
const TONES = { // 邊、底、亮面、字
  clay: ['#5c2c18', '#b06840', '#d8946c', '#fff0d8'], wood: ['#2c1a10', '#6c462a', '#94683e', '#ffe8b4'], stone: ['#3c3a3c', '#7c786f', '#a8a294', '#fffbe8'], gold: ['#6c420c', '#c08c24', '#f0c858', '#3c2008'], linen: ['#8c7c5c', '#d8c8a0', '#f4ead0', '#4c3018'], star: [null, null, null, '#fff0b8'],
};
const sheet = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
function letters(pen, text, x, y, colour, { down = false } = {}) { // 先寫在暫存的紙上，把毛邊去掉再上色
  const chars = [...text], w = down ? EM : EM * chars.length, h = down ? EM * chars.length : EM, draft = sheet(w + 2, h + 3), ink = draft.getContext('2d', { willReadFrequently: true }); ink.font = `${EM}px Cubic,"PingFang TC",sans-serif`; ink.textBaseline = 'top'; chars.forEach((char, index) => ink.fillText(char, down ? 0 : index * EM, down ? index * EM : 0));
  const dots = ink.getImageData(0, 0, w + 2, h + 3), rgb = [1, 3, 5].map(k => parseInt(colour.slice(k, k + 2), 16)); for (let k = 0; k < dots.data.length; k += 4) { const on = dots.data[k + 3] > 96; dots.data[k] = rgb[0]; dots.data[k + 1] = rgb[1]; dots.data[k + 2] = rgb[2]; dots.data[k + 3] = on ? 255 : 0; } ink.putImageData(dots, 0, 0); pen.drawImage(draft, x, y);
}
const widthOf = text => [...text].length * EM; // 每個字都占一格
function draw(text, tone) {
  const [edge, base, light, ink] = TONES[tone], w = widthOf(text) + 10, h = EM + 9, canvas = sheet(w, h), pen = canvas.getContext('2d');
  if (edge) { pen.fillStyle = edge; pen.fillRect(1, 0, w - 2, h); pen.fillRect(0, 1, w, h - 2); pen.fillStyle = base; pen.fillRect(2, 1, w - 4, h - 2); pen.fillRect(1, 2, w - 2, h - 4); pen.fillStyle = light; pen.fillRect(2, 1, w - 4, 2); pen.fillRect(1, 2, 1, h - 5); letters(pen, text, 6, 6, tone === 'gold' || tone === 'linen' ? light : edge); } else for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1]]) letters(pen, text, 5 + dx, 5 + dy, '#0c1230');
  letters(pen, text, 5, 5, ink); return canvas;
}
function board(canvas, unit, order = 3) {
  const map = new T.CanvasTexture(canvas); map.colorSpace = T.SRGBColorSpace; map.magFilter = T.NearestFilter; map.minFilter = T.LinearFilter; map.generateMipmaps = false;
  const mesh = new T.Mesh(new T.PlaneGeometry(canvas.width * unit, canvas.height * unit), new T.MeshBasicMaterial({ map, transparent: true, depthWrite: true, alphaTest: 0.04, fog: false, opacity: 0 })); mesh.renderOrder = order; stage.add(mesh); return mesh;
}
// 一塊名牌：.show(秒) 暗暗地出現、.shine() 亮起來、.fade(秒)
export function plaque(text, x, y, z = -2.6, { tone = 'clay', unit = UNIT, dim = 0.5 } = {}) {
  const mesh = board(draw(text, tone), unit), item = { mesh, text, w: mesh.geometry.parameters.width, h: mesh.geometry.parameters.height, lit: false }, tint = k => mesh.material.color.setScalar(k); mesh.position.set(x, y, z); tint(dim);
  item.show = (seconds = 0.6, to = tone === 'star' ? 0.55 : 0.92) => tween(seconds, t => { mesh.material.opacity = Math.max(mesh.material.opacity, to * t); });
  item.shine = again => { if (item.lit) { if (again) bg(tween(0.7, t => { mesh.scale.setScalar(1 + 0.14 * Math.sin(t * Math.PI)); })); return; } item.lit = true; const from = mesh.material.opacity; bg(tween(0.5, t => { mesh.material.opacity = from + (1 - from) * t; tint(dim + (1.5 - dim) * t); mesh.scale.setScalar(1 + 0.16 * Math.sin(t * Math.PI)); }).then(() => tween(1.6, t => tint(1.5 - 0.42 * t)))); glint(mesh.position.x, mesh.position.y, z + 0.1, '#ffe8a8', 7); };
  item.rest = () => { bg(tween(0.8, t => tint(1.08 - 0.3 * t))); };
  item.fade = (seconds = 0.8) => { const from = mesh.material.opacity; return tween(seconds, t => { mesh.material.opacity = from * (1 - t); }).then(() => { stage.remove(mesh); }); }; return item;
}
// ── 念到的名字 ──
export function roll(first, last, show, list) {
  const cues = {}, seen = {}; let verse = first;
  list.forEach((entry, index) => { let { name } = entry; if (entry.verse) verse = entry.verse; else { name = entry; while (verse <= last && !S.ch.verses[verse - 1].replaceAll('|', '').includes(name)) verse++; if (verse > last) { console.error('名單裡找不到', name); verse = first; return; } } const key = `${verse}:${name}`, order = seen[verse] = (seen[verse] || 0) + 1, before = cues[key], run = () => show(name, index); cues[key] = before ? () => { before(); later(0.3, run); } : run; void order; }); return cues;
}
// 同一個名字只掛一塊牌子；at[第幾個] = 掛在第幾塊
const once = list => { const names = [], at = list.map(entry => { const name = entry.name || entry; let index = names.indexOf(name); if (index < 0) index = names.push(name) - 1; return index; }); return { names, at }; };
let lastTick = 0; const tick = () => { if (G.time - lastTick > 0.32 || G.time < lastTick) { lastTick = G.time; play('pop'); } }; // 名字念得很快的時候，聲音不要擠在一起

// ── 擺法一：一排一排的名牌，擺滿一頁就換下一頁 ──
export function nameWall(centre, list, { tone = 'clay', top = P2() ? 8.6 : 6, bottom = P2() ? 3.5 : 3.1, half = P2() ? 4.3 : 8, z = -2.6, unit = UNIT, gapY = 0.2, sway = 0, ahead = true } = {}) {
  const { names, at } = once(list), pages = [[]], high = (EM + 9) * unit + gapY; let row = [], used = 0; const rows = Math.max(1, Math.floor((top - bottom) / high)), closeRow = () => { if (!row.length) return; const page = pages.at(-1).length < rows ? pages.at(-1) : (pages.push([]), pages.at(-1)); page.push(row); row = []; used = 0; };
  names.forEach((name, index) => { const wide = (widthOf(name) + 10) * unit + 0.18; if (used + wide > half * 2) closeRow(); row.push({ name, index, wide }); used += wide; }); closeRow();
  const items = [], pageOf = []; let open = -1; pages.forEach((page, number) => page.forEach(line => line.forEach(({ index }) => { pageOf[index] = number; })));
  const turnTo = number => { if (number === open) return; const old = open; open = number; if (old >= 0) pages[old].flat().forEach(({ index }) => bg(items[index].fade(0.6))); const page = pages[number], tall = page.length * high, start = Math.min(top, bottom + (top - bottom + tall) / 2); page.forEach((line, depth) => { const total = line.reduce((sum, { wide }) => sum + wide, 0); let x = centre - total / 2; line.forEach(({ name, index, wide }) => { const item = items[index] = plaque(name, x + wide / 2, start - (depth + 0.5) * high, z, { tone, unit }); x += wide; if (ahead) later((old >= 0 ? 0.5 : 0) + depth * 0.1, () => bg(item.show(0.6))); if (sway) { const base = item.mesh.position.x, beat = R() * 6; onUpdate(() => { item.mesh.rotation.z = Math.sin(G.time * 1.3 + beat) * sway; item.mesh.position.x = base + Math.sin(G.time * 1.3 + beat) * sway * 0.4; }); } }); }); };
  if (pages[0].length) turnTo(0);
  return { items, light(order) { const index = at[order]; turnTo(pageOf[index]); items[index]?.shine(true); tick(); }, all() { items.forEach(item => item.shine()); }, clear(seconds = 0.8) { items.forEach((item, index) => { if (pageOf[index] === open) bg(item.fade(seconds)); }); open = -2; } };
}
// ── 擺法二：夜空裡一顆一顆的星，名字在星旁邊，用線連起來 ──
export function nameStars(centre, list, { bottom = P2() ? 4 : 3.3, top = P2() ? 10 : 6.6, half = P2() ? 3.6 : 7.4, z = -6, per = P2() ? 10 : 14 } = {}) {
  const names = list.map(entry => entry.name || entry), skies = [], seats = names.map((name, index) => { const place = index % per, count = Math.min(per, names.length - Math.floor(index / per) * per), t = count > 1 ? place / (count - 1) : 0.5, swing = P2() ? (place % 2 ? 1 : -1) * (1 + (half - 1) * (0.5 + 0.5 * Math.sin(place * 2.3 + 0.4))) : (t - 0.5) * 2 * half; return P2() ? [centre + swing, top - t * (top - bottom)] : [centre + swing, bottom + (top - bottom) * (0.5 + 0.46 * Math.sin(place * 2.2 + 0.8))]; }), items = []; let page = 0;
  return { items, light(index) { const now = Math.floor(index / per), [x, y] = seats[index]; if (now !== page) { skies[page] && (skies[page].mesh.visible = false); page = now; items.forEach(item => item && item.mesh.material.opacity > 0 && bg(item.fade(0.8))); } const sky = skies[now] ||= lights(400); dot(sky, x, y, z, { colour: '#ffe8a8', size: 1.02 }); if (index % per) starLine(sky, [seats[index - 1], [x, y]], { z: z - 0.05, seconds: 0.7, size: 0.1 }); const item = items[index] = plaque(names[index], x, y - 0.52, z + 0.1, { tone: 'star', unit: UNIT * 1.2 }); bg(item.show(0.4)); item.shine(); if (G.time - lastTick > 0.3) { lastTick = G.time; play('star'); } } };
}
// ── 擺法三：路邊的木牌，走過去一塊一塊亮起來 ──
export function nameStones(list, startX, { gap = P2() ? 2.2 : 2.3, z = -1.9, rows = P2() ? 3 : 2, tone = 'stone', unit = UNIT * 0.98 } = {}) {
  const { names, at } = once(list), items = names.map((name, index) => { const row = index % rows, x = startX + Math.floor(index / rows) * gap + row * gap * 0.36, back = z - row * 0.5, base = groundAt(x, back), high = base + 1.15 + row * 0.86, item = plaque(name, x, high, back, { tone, unit }), post = new T.Mesh(new T.PlaneGeometry(0.13, high - base), new T.MeshBasicMaterial({ color: '#5c4028', fog: false })); post.position.set(x, base + (high - base) / 2, back - 0.03); stage.add(post); if (!row) new Actor('rock:' + (1 + index % 4), x + 0.3, back - 0.1, { scale: 0.4 }); bg(item.show(0.4)); return item; });
  return { items, width: Math.ceil(names.length / rows) * gap, light(order) { items[at[order]].shine(true); tick(); } };
}
// ── 擺法四：掛在大樹上 ──
export function nameTree(centre, list, { z = -4.2, tree = 'tree:olive:2', high = P2() ? 9 : 7 } = {}) {
  const size = high / (art(tree).fh / 16), trunk = new Actor(tree, centre, z, { scale: size }), beside = P2() ? [] : [-1, 1].map(side => new Actor(tree, centre + side * 4.6, z - 0.7, { scale: size * 0.86, flip: side > 0 })), wall = nameWall(centre, list, { tone: 'wood', sway: 0.06, z: z + 0.5, half: P2() ? Math.min(4, trunk.w * 0.44) : trunk.w * 0.44 + 3.4, top: high * 0.94, bottom: high * 0.42 }); return { ...wall, trunk, beside };
}
// ── 旗子：直的寫上名字，風吹著動 ──
export const TRIBES = { 流便: '#a83c34', 西緬: '#4c7c3c', 利未: '#d8d0b8', 猶大: '#3c78b8', 以薩迦: '#35456c', 西布倫: '#c8bca8', 但: '#4c5c8c', 約瑟: '#6c8c3c', 便雅憫: '#8c5c9c', 拿弗他利: '#b04c6c', 迦得: '#7c7468', 亞設: '#6c8c74', 以法蓮: '#5c7c34', 瑪拿西: '#94743c' };
const shade = (hex, k) => '#' + [1, 3, 5].map(i => Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(i, i + 2), 16) * k))).toString(16).padStart(2, '0')).join('');
export function standard(text, x, z = -2, { colour = TRIBES[text] || '#8c3c34', scale = 1, up = 0 } = {}) {
  const count = [...text].length, w = 21, h = count * EM + 18, canvas = sheet(w, h), pen = canvas.getContext('2d'), pale = parseInt(colour.slice(1, 3), 16) * 0.3 + parseInt(colour.slice(3, 5), 16) * 0.6 > 140; pen.fillStyle = shade(colour, 0.5); pen.fillRect(0, 0, w, h - 6); for (let i = 0; i < 6; i++) { pen.fillRect(0, h - 6 + i, Math.max(0, 10 - i * 1.6), 1); pen.fillRect(w - Math.max(0, 10 - i * 1.6), h - 6 + i, 10, 1); }
  pen.fillStyle = colour; pen.fillRect(1, 1, w - 2, h - 9); pen.fillStyle = shade(colour, 1.32); pen.fillRect(1, 1, w - 2, 2); pen.fillRect(1, h - 11, w - 2, 1); letters(pen, text, 6, 6, shade(colour, 0.42), { down: true }); letters(pen, text, 5, 5, pale ? '#3c2c1c' : '#fff4d8', { down: true });
  const unit = 0.045 * scale, tall = 2.9 * scale + up, base = groundAt(x, z), pole = new T.Mesh(new T.PlaneGeometry(0.1, tall), new T.MeshBasicMaterial({ color: '#6c4a2c', fog: false })), bar = new T.Mesh(new T.PlaneGeometry(w * unit + 0.24, 0.09), new T.MeshBasicMaterial({ color: '#a8783c', fog: false })), cloth = board(canvas, unit, 2), beat = R() * 6; pole.position.set(x, base + tall / 2, z - 0.05); bar.position.set(x, base + tall, z - 0.03); stage.add(pole, bar); cloth.material.opacity = 1; cloth.material.color.setScalar(0.62); const drop = h * unit / 2, lift = { k: 0 };
  onUpdate(() => { const lean = Math.sin(G.time * 1.6 + beat) * 0.05; cloth.rotation.z = lean; cloth.position.set(x + lean * drop, base + tall + lift.k - drop, z); pole.scale.y = (tall + lift.k) / tall; pole.position.y = base + (tall + lift.k) / 2; bar.position.y = base + tall + lift.k; });
  return { x, cloth, text, shine() { bg(tween(0.6, t => cloth.material.color.setScalar(0.62 + 0.7 * t)).then(() => tween(1.4, t => cloth.material.color.setScalar(1.32 - 0.28 * t)))); glint(x, base + tall - drop, z + 0.1, '#ffe8a8', 10); tick(); }, raise(more) { lift.k = more; }, move(to, seconds) { const from = x; return tween(seconds, t => { x = from + (to - from) * t; pole.position.x = x; bar.position.x = x; }, t => t); } };
}
export function standards(names, centre, { z = -2.2, spacing = P2() ? 1.5 : 2, rows = P2() ? 2 : 1, scale = P2() ? 0.86 : 1, lift = 0, colourOf } = {}) {
  const per = Math.ceil(names.length / rows), flags = names.map((name, index) => { const row = Math.floor(index / per), place = index % per, count = Math.min(per, names.length - row * per); return standard(name, centre + (place - (count - 1) / 2) * spacing + (row % 2) * spacing * 0.25, z - row * 1.6, { scale, up: lift + row * 1.9, ...colourOf && { colour: colourOf(name, index) } }); }); return { flags, light(name) { (typeof name === 'number' ? flags[name] : flags.find(flag => flag.text === name))?.shine(); }, all() { flags.forEach((flag, index) => later(index * 0.12, () => flag.shine())); } };
}
export const lampGlow = (x, y = 3) => glow(x, y, -1, () => 1, { c: '#ffbe70', dist: 12, k: 14 });
