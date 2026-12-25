// 歷代志上的器物和場面：彈琴唱歌的人、掣籤的瓶子、鑰匙和府庫、窯匠的轉盤、金線畫出來的殿、堆成山的禮物
import { C, E, P, PLUG, paint, rng } from './art.js';
import { T } from './engine.js';
import { Actor, G, P as sparks, P2, R, bg, fly, glint, glow, later, onUpdate, people, play, tween, wait } from './kit.js';
import { stage } from './world.js';
import { holding } from './actors.js';
import { plaque } from './names.js';

const flat = { noInk: 1 }, GOLD = ['#7c4c10', '#b87c1c', '#e8b83c', '#fff0a4'], SILVER = ['#5c6478', '#8c98ac', '#c4ccd8', '#ffffff'], BRONZE = ['#4c2814', '#80481c', '#b8742c', '#eab45c'], WOOD = ['#3c2418', '#64402a', '#906440', '#bc9060'], CEDAR = ['#4c2414', '#7c3c20', '#a85c30', '#d08c50'], PALE = ['#9c8868', '#c4b08c', '#e4d4b0', '#f8f0d8'], CLAY = ['#6c3420', '#a05434', '#cc8054', '#ecb48c'], DARK = ['#1c1410', '#2c2018'], IRON = ['#24282e', '#444c56', '#707c88', '#a8b4bc'];
Object.assign(PLUG, {
  lotjar: () => paint(38, 46, [P([[12, 12], [26, 12], [35, 25], [29, 44], [9, 44], [3, 25]], CLAY), P([[9, 6], [29, 6], [27, 13], [11, 13]], CLAY, { bias: 0.12 }), E(19, 7, 8, 2.4, DARK, flat), C(5, 24, 33, 24, 1, 1, [CLAY[0], CLAY[1]], flat), C(6, 29, 32, 29, 1, 1, ['#e8c878', '#fff0c0'], flat)]),
  potterswheel: () => paint(56, 48, [E(28, 40, 20, 6, ['#5c5448', '#80766a', '#a89c8c', '#d0c4b0']), C(28, 38, 28, 26, 2.6, 2.6, WOOD), E(28, 25, 15, 4.4, ['#5c5448', '#80766a', '#a89c8c', '#d0c4b0']), P([[21, 24], [18, 14], [23, 6], [33, 6], [38, 14], [35, 24]], ['#5c3828', '#80503c', '#a87458', '#d0a484']), E(28, 7, 5, 1.8, DARK, flat)]),
  goldheap: kind => { const n = +kind || 3, random = rng(n * 7 + 3), parts = [], W = 40 + n * 22, H = 12 + n * 9; for (let i = 0; i < 26 + n * 16; i++) { const t = random(), x = W / 2 + (random() - 0.5) * W * 0.9 * (1 - t * 0.86), y = H - 3 - t * (H - 9), ramp = random() < 0.62 ? GOLD : random() < 0.6 ? SILVER : BRONZE, shape = random(); parts.push(shape < 0.5 ? P([[x - 6, y + 2], [x - 4, y - 3], [x + 5, y - 3], [x + 7, y + 2]], ramp) : shape < 0.85 ? E(x, y, 4, 2.6, ramp) : E(x, y, 2.6, 2.6, [['#7c1c34', '#c83c58', '#ff90a0'], ['#143c7c', '#3878d0', '#a0d0ff'], ['#145c3c', '#38a870', '#a8f0c8']][Math.floor(random() * 3)])); } return paint(Math.round(W), Math.round(H), parts); },
});

// ── 彈琴唱歌的人：每人一樣樂器；.sing(秒) 開始頌讚，音符往上飄 ──
const INSTRUMENTS = [['lyre', 0.34, 0.62, 0.7], ['timbrel', 0.36, 0.86, 0.66], ['cymbals', 0.34, 0.86, 0.66], ['silvertrumpet', 0.44, 1.1, 0.62], ['lyre', 0.34, 0.62, 0.7], ['silvertrumpet', 0.44, 1.1, 0.62]];
const NOTES = ['#ffe8a0', '#ffc890', '#c8e8ff', '#ffd0dc', '#d8ffd0'];
export function singers(centre, { count = P2() ? 5 : 10, spacing = P2() ? 1.5 : 1.45, z = -1.6, rows = 1, garb = 'linen', instruments = INSTRUMENTS } = {}) {
  const per = Math.ceil(count / rows), group = people(Array.from({ length: count }, (_, index) => { const row = Math.floor(index / per), place = index % per; return [['singer', 'singerb', 'singerc', 'levite', 'singerd'][index % 5], centre + (place - (per - 1) / 2) * spacing + row * 0.6, z - row * 1.05, index % 3 === 1 ? garb : garb === 'linen' ? ['linen', 'wool', 'sky'][index % 3] : garb]; })), state = { k: 0 }; group.forEach((person, index) => { person.face('down'); const [art, dx, dy, scale] = instruments[index % instruments.length]; if (art) person.tool = holding(person, art, { dx, dy, scale }); });
  onUpdate(dt => { if (state.k < 0.01) return; group.forEach((person, index) => { if (!person.to) person.a.mesh.rotation.z = Math.sin(G.time * 2.4 + index * 0.7) * 0.05 * state.k; }); if (R() < dt * 9 * state.k) { const person = group[Math.floor(R() * group.length)]; sparks().emit({ x: person.p.x + 0.2, y: 2 + R() * 0.6, z: person.p.z + 0.3, vx: (R() - 0.5) * 0.7, vy: 1.1 + R() * 0.6, life: 3, size: 0.08, color: NOTES[Math.floor(R() * NOTES.length)], bright: 1.7, sw: 1.4 }); } });
  return { group, sing(power = 1, seconds = 1.2) { const from = state.k; play(power > 0 ? 'harp' : 'breath'); return bg(tween(seconds, t => { state.k = from + (power - from) * t; })); }, crash() { play('cymbal'); group.forEach(person => glint(person.p.x, 1.9, person.p.z + 0.2, '#fff0b0', 6)); } };
}
// 走在約櫃旁邊的樂隊：每人一樣樂器，可以往前走；dance(人, 高度) 讓他們邊走邊跳
export const musicians = (count, start, { spacing = 1.05, z = -1.6, speed = 1.4 } = {}) => people(Array.from({ length: count }, (_, index) => [['singer', 'singerb', 'singerd', 'singerc', 'levite', 'singer'][index % 6], start + index * spacing, z - index % 2 * 0.35, ['linen', 'sky', 'rose', 'moss', 'linen', 'sun'][index % 6]]), { sp: speed }).map((person, index) => { const [art, dx, dy, scale] = INSTRUMENTS[index % INSTRUMENTS.length]; person.tool = holding(person, art, { dx, dy, scale }); return person; });
export const dance = (persons, height = 0.2) => persons.forEach((person, index) => { const base = person.p.y; onUpdate(() => { person.p.y = base + Math.abs(Math.sin(G.time * 5 + index * 0.9)) * height * (person.joy ?? 1); }); });
// ── 掣籤：從瓶子裡一支一支抽出來，抽到的名字排在上面 ──
export function lotJar(x, { z = -1.2, centre = x, total = 24, half = P2() ? 4.2 : 8, top = P2() ? 8.8 : 6.1, unit = 0.034, columns = P2() ? 4 : 8 } = {}) {
  const jar = new Actor('lotjar', x, z, { scale: 0.8 }), wide = half * 2 / columns, items = [];
  return { jar, items, draw(text) { const order = items.length, row = Math.floor(order / columns), column = order % columns, sx = centre - half + (column + 0.5) * wide, sy = top - row * 0.86, lot = plaque(text, x, 2.5, z + 0.1, { tone: 'wood', unit }); items.push(lot); bg(tween(0.24, t => { jar.mesh.rotation.z = Math.sin(t * Math.PI * 2) * 0.12; })); bg(lot.show(0.2, 1)); lot.shine(); play('pop'); bg(tween(1, t => { const e = 1 - (1 - t) ** 3; lot.mesh.position.set(x + (sx - x) * e, 2.5 + (sy - 2.5) * e + Math.sin(t * Math.PI) * 0.7, z + 0.1 - 1.4 * e); })); return lot; }, clear() { items.splice(0).forEach(item => bg(item.fade(0.8))); }, total };
}
// ── 殿的樣式：金色的線一筆一筆畫在空中 ──
const PLAN = [ // 每一筆：[x, y] 連起來，單位和世界一樣，中心在 0
  [[-5.4, 0], [5.4, 0], [5.4, 0.4], [-5.4, 0.4], [-5.4, 0]], [[-4.8, 0.4], [-4.8, 0.8], [4.8, 0.8], [4.8, 0.4]], // 臺階
  [[-3.4, 0.8], [-3.4, 5], [3.4, 5], [3.4, 0.8]], [[-3.8, 5], [3.8, 5], [3.8, 5.4], [-3.8, 5.4], [-3.8, 5]], // 殿
  [[-0.9, 0.8], [-0.9, 3.4], [0.9, 3.4], [0.9, 0.8]], [[0, 0.8], [0, 3.4]], // 門
  [[-2.3, 0.8], [-2.3, 4]], [[-1.8, 0.8], [-1.8, 4]], [[-2.6, 4], [-1.5, 4], [-1.6, 4.6], [-2.5, 4.6], [-2.6, 4]], [[2.3, 0.8], [2.3, 4]], [[1.8, 0.8], [1.8, 4]], [[1.5, 4], [2.6, 4], [2.5, 4.6], [1.6, 4.6], [1.5, 4]], // 兩根柱子
  [[-3.4, 0.8], [-4.8, 0.8], [-4.8, 2.6], [-3.4, 2.6]], [[-4.8, 1.7], [-3.4, 1.7]], [[3.4, 0.8], [4.8, 0.8], [4.8, 2.6], [3.4, 2.6]], [[4.8, 1.7], [3.4, 1.7]], // 旁屋
  [[-2.9, 4.8], [-2.4, 5], [-1.9, 4.8], [-1.4, 5], [-0.9, 4.8], [-0.4, 5], [0.1, 4.8], [0.6, 5], [1.1, 4.8], [1.6, 5], [2.1, 4.8], [2.6, 5], [3.1, 4.8]],
];
export function pattern(centre, { base = P2() ? 3.6 : 2.7, scale = P2() ? 0.8 : 0.84, z = -5 } = {}) {
  const corner = [], seat = [], order = [], index = []; let length = 0; const cuts = []; PLAN.forEach(stroke => stroke.slice(1).forEach((point, i) => { const from = stroke[i], long = Math.hypot(point[0] - from[0], point[1] - from[1]); cuts.push([from, point, length, long]); length += long; }));
  for (const [from, point, start, long] of cuts) { const nx = -(point[1] - from[1]) / long * 0.055, ny = (point[0] - from[0]) / long * 0.055, first = corner.length / 3, count = Math.max(1, Math.round(long / 0.16)); for (let i = 0; i <= count; i++) { const t = i / count, x = from[0] + (point[0] - from[0]) * t, y = from[1] + (point[1] - from[1]) * t; corner.push(x + nx, y + ny, 0, x - nx, y - ny, 0); order.push((start + long * t) / length, (start + long * t) / length); if (i < count) { const a = first + i * 2; index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } } } void seat;
  const geometry = new T.BufferGeometry(); geometry.setAttribute('position', new T.Float32BufferAttribute(corner, 3)); geometry.setAttribute('order', new T.Float32BufferAttribute(order, 1)); geometry.setIndex(index);
  const uniforms = { drawn: { value: 0 }, power: { value: 1 }, clock: { value: 0 } }, mesh = new T.Mesh(geometry, new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, vertexShader: 'attribute float order;varying float vOrder;varying vec2 vAt;void main(){vOrder=order;vAt=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float vOrder;varying vec2 vAt;uniform float drawn,power,clock;void main(){if(vOrder>drawn)discard;float tip=smoothstep(.02,0.,drawn-vOrder)*step(drawn,.999);float wave=.82+.18*sin(vAt.x*2.+vAt.y*3.-clock*2.4);gl_FragColor=vec4(mix(vec3(1.,.76,.30),vec3(1.,1.,.86),tip)*wave*power*(1.1+tip),.92*power);}' }));
  mesh.position.set(centre, base, z); mesh.scale.setScalar(scale); mesh.frustumCulled = false; mesh.renderOrder = 2; stage.add(mesh); onUpdate(dt => { uniforms.clock.value += dt; }); const light = glow(centre, base + 2.6, z + 2, () => uniforms.drawn.value * uniforms.power.value, { c: '#ffd070', dist: 16, k: 16 }); void light;
  return { draw(to = 1, seconds = 6) { const from = uniforms.drawn.value; play('chime'); return tween(seconds, t => { uniforms.drawn.value = from + (to - from) * t; if (R() < 0.12) { const [a, b] = cuts[Math.min(cuts.length - 1, cuts.findIndex(cut => cut[2] + cut[3] >= uniforms.drawn.value * length) >>> 0)] || cuts.at(-1); void b; glint(centre + a[0] * scale, base + a[1] * scale, z + 0.2, '#fff0b0', 2); } }, t => t); }, fade(seconds = 1.5) { return tween(seconds, t => { uniforms.power.value = 1 - t; }); }, mesh };
}
// ── 堆禮物：一次一次變高 ──
export function treasureHeap(x, { z = -2, scale = 1 } = {}) { let level = 0, heap = null; return { x, grow() { if (level >= 5) return; level += 1; heap?.remove(); heap = new Actor('goldheap:' + level, x, z, { scale: scale * 0.9 }); glint(x, 0.6 + level * 0.5, z + 0.3, '#ffe08a', 16); play('chime'); bg(tween(0.4, t => { heap.mesh.scale.y = 0.8 + 0.2 * t + Math.sin(t * Math.PI) * 0.12; })); }, get level() { return level; } }; }
export const tossTo = (art, from, to, { seconds = 1, high = 2, scale = 0.6 } = {}) => { const item = new Actor(art, from[0], from[2] ?? -0.8, { y: from[1] ?? 1.2, scale, sink: 0, shadow: false }); return fly(item, () => to, seconds, high).then(() => item.remove()); };
export { wait, later };
