// 切開來看的房子：看得見屋裡，也看得見平屋頂；房頂可以拆開，把人縋下去
import { C, E, P, PLUG, paint, rng } from './art.js';
import { Actor, P2, bg, later, onUpdate, people, play, tween } from './kit.js';
import { presence } from './kit.js';
import { cast } from './actors.js';
import { SKY } from './skies.js';
import { village } from './town.js';

const flat = { noInk: 1 }, CLAY = ['#6c4628', '#94643c', '#bc8a58', '#dcb484'], SHADE = ['#3c2618', '#58392466', '#6c4a30', '#84603e'], INNER = ['#3a2517', '#4e3421', '#644630', '#7c5a3e'], BEAM = ['#3c2418', '#64402a', '#8c6040', '#b4845c'], STRAW = ['#7c5c24', '#ac8434', '#d4b058', '#f4dc94'];
const SIZE = [176, 92], ROOF = 30, HOLE = [74, 104]; // 房子多大、屋頂從上面數下來第幾格、拆開的地方
Object.assign(PLUG, {
  cutaway: state => { const [W, H] = SIZE, random = rng(9), parts = [P([[8, ROOF + 8], [W - 8, ROOF + 8], [W - 8, H], [8, H]], INNER, flat)];
    for (let row = 0; row < 7; row++) for (let i = 0; i < 9; i++) { const x = 8 + i * 19 + row % 2 * 9, y = ROOF + 10 + row * 8; if (x < W - 26) parts.push(P([[x, y], [x + 18, y], [x + 18, y + 7], [x, y + 7]], INNER, { ...flat, bias: (random() - 0.55) * 0.24 })); }
    parts.push(P([[30, 54], [46, 54], [46, 57], [30, 57]], BEAM, flat), E(35, 51, 3, 3.4, CLAY), E(42, 51, 2.4, 3, ['#5c2c18', '#94482c', '#c47048']), P([[132, 50], [146, 50], [146, 64], [132, 64]], ['#8cb4d0', '#c4dce4', '#fff4d0'], { bias: 0.1 }), C(139, 50, 139, 64, 0.8, 0.8, BEAM, flat)); // 架子、窗
    for (const x of [0, W - 10]) parts.push(P([[x, ROOF], [x + 10, ROOF], [x + 10, H], [x, H]], CLAY)); const slab = (x0, x1) => { parts.push(P([[x0, ROOF], [x1, ROOF], [x1, ROOF + 8], [x0, ROOF + 8]], CLAY)); for (let x = x0 + 4; x < x1 - 2; x += 9) parts.push(E(x, ROOF + 9.4, 2.2, 2.2, BEAM)); }; if (state === 'open') { slab(0, HOLE[0]); slab(HOLE[1], W); for (let i = 0; i < 7; i++) parts.push(C(HOLE[0] + (i % 2 ? 0 : 30), ROOF + 2 + i, HOLE[0] + (i % 2 ? 5 : 25), ROOF + 5 + i, 0.7, 0.4, STRAW, flat)); } else slab(0, W);
    for (const x of [0, W - 26]) parts.push(P([[x, ROOF - 7], [x + 26, ROOF - 7], [x + 26, ROOF], [x, ROOF]], CLAY)); return paint(W, H, parts, { dither: 0.12 }); },
  rooftile: () => paint(18, 12, [P([[1, 5], [12, 1], [17, 6], [7, 11]], CLAY), C(3, 6, 14, 5, 0.6, 0.5, STRAW, flat)]),
  matropes: () => paint(30, 64, [C(3, 0, 1, 64, 0.7, 0.7, ['#8c7040', '#d0b880'], flat), C(27, 0, 29, 64, 0.7, 0.7, ['#8c7040', '#d0b880'], flat), C(9, 0, 8, 64, 0.5, 0.5, ['#6c5430', '#a08858'], flat), C(21, 0, 22, 64, 0.5, 0.5, ['#6c5430', '#a08858'], flat)]),
});

// 平屋頂的家。.floor 屋裡地板的高度、.roof 屋頂的高度、.hole 拆開的地方在哪裡
export function cutawayHouse(sky = {}, { centre = 11, mood = 'city', town = {} } = {}) {
  village({ ...SKY.morning, place: 'lake', ...sky }, { mood, well: null, houses: P2() ? 6 : 8, ...town }); const scale = P2() ? 0.96 : 1.12, z = -2.7, shell = new Actor('cutaway:whole', centre, z, { scale, shadow: false }), roof = 0.75 + (SIZE[1] - ROOF) / 16 * scale, hole = centre + ((HOLE[0] + HOLE[1]) / 2 - SIZE[0] / 2) / 16 * scale, light = presence(hole, z + 0.3, 0.5, 9); light.k = 0;
  const house = { shell, roof, hole, z, centre, scale, light,
    // 站在屋頂上的人
    above(names, { gap = P2() ? 1 : 1.3, from = hole - (names.length - 1) * gap / 2 } = {}) { return names.map((name, index) => { const person = cast(name, from + index * gap, { z: z + 0.12, label: '', scale: 0.92 }); person.p.y = roof; onUpdate(() => { person.p.y = roof; }); person.a.mesh.castShadow = false; return person; }); },
    open() { play('crack'); for (let i = 0; i < 9; i++) later(i * 0.12, () => { const tile = new Actor('rooftile', hole + (i % 5 - 2) * 0.34, z + 0.5, { y: roof - 0.4, scale: 0.7, sink: 0, shadow: false }), way = (i % 2 ? 1 : -1) * (0.6 + i % 3 * 0.4), from = tile.p.x; if (i % 3 === 0) play('thud'); bg(tween(0.8, t => { tile.p.y = roof - 0.4 - t * t * (roof - 1.2); tile.p.x = from + way * t; tile.mesh.rotation.z = way * t * 3; }, t => t).then(() => later(2, () => tile.remove()))); }); later(0.6, () => { shell.setArt('cutaway:open'); bg(light.to(1, 1.2)); play('light'); }); },
    // 把躺在褥子上的人縋下去；回來的是床，.rise() 站起來
    lower(name, { seconds = 4.6 } = {}) { const [sick] = people([['paralytic', hole, z + 1, 'ochre']], { sp: 2 }); sick.a.mesh.visible = false; const bed = new Actor('human:paralytic:lie:ochre', hole, z + 1, { y: roof + 0.2, sink: 0, shadow: false }), ropes = new Actor('matropes', hole, z + 0.95, { scale: 0.8, sink: 0, shadow: false }), hands = roof + 1.1, hang = () => { ropes.p.y = bed.p.y + 0.2; ropes.mesh.scale.y = Math.max(0.02, (hands - ropes.p.y) / ropes.h); }; hang(); play('creak'); const done = bg(tween(seconds, t => { bed.p.y = roof + 0.2 + (0.78 - roof - 0.2) * t; hang(); })); return { bed, ropes, done, p: bed.p, rise(after = '潔淨了的人', label = '站起來了') { ropes.remove(); bed.remove(); sick.remove?.(); const person = cast(after, hole, { z: z + 1, face: 'pray', label }); return person; } }; },
  }; return house;
}
