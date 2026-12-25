// 殿裡的銀庫：牆邊一排口像號角的奉獻箱、小錢
import { C, E, P, PLUG, paint } from './art.js';
import { Actor, bg, play, tween } from './kit.js';
import { sparkle } from './actors.js';

const flat = { noInk: 1 }, BRASS = ['#6c4410', '#a87420', '#e0b040', '#fff0a0'], WOOD = ['#3c2418', '#64402a', '#8c6040', '#b4845c'];
Object.assign(PLUG, {
  trumpetchest: () => paint(34, 58, [P([[3, 34], [31, 34], [29, 57], [5, 57]], WOOD), P([[2, 30], [32, 30], [32, 36], [2, 36]], BRASS), P([[13, 30], [21, 30], [19, 14], [15, 14]], BRASS), P([[15, 15], [19, 15], [28, 2], [6, 2]], BRASS), E(17, 3, 11, 2.6, ['#2c1c0c', '#4c3010'], flat), C(5, 46, 29, 46, 0.8, 0.8, BRASS, flat)]),
  lepton: () => paint(10, 10, [E(5, 5, 4.4, 4.4, ['#5c2c14', '#94501f', '#cc7c38', '#f4b878']), E(5, 5, 2, 2, ['#94501f', '#f4b878'], flat)]),
});
// 一排奉獻箱；.drop(人, 第幾個, 什麼錢) 把錢投進去
export function treasury(places, { z = -2.7 } = {}) {
  const chests = places.map(x => new Actor('trumpetchest', x, z, { scale: 0.92 })); return { chests, drop(person, order, art = 'lepton', { size = 0.8, loud = false } = {}) { const chest = chests[order], coin = new Actor(art, person.p.x, person.p.z + 0.2, { y: 1.7, scale: size, sink: 0, shadow: false }), from = [person.p.x, 1.7]; play(loud ? 'clang' : 'pop'); return bg(tween(0.9, t => { coin.p.x = from[0] + (chest.p.x - from[0]) * t; coin.p.y = from[1] + (0.75 + chest.h - from[1]) * t + Math.sin(t * Math.PI) * 0.9; coin.p.z = z + 0.3; }, t => t).then(() => { coin.remove(); sparkle(chest, loud ? '#ffe08a' : '#ffd0a0', loud ? 20 : 12, chest.h); play(loud ? 'clang' : 'chime'); })); } };
}
