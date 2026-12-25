// 王國的時候常用的地方和動作：邱壇、膏油、王的座位、群眾歡呼、逃走的塵土
import { Actor, P, P2, R, bg, dustUp, field, flash, fly, glint, later, makeRain, onUpdate, people, petals, plant, play, setMood, tween } from './kit.js';
import { sky } from './stagecraft.js';
import { SKY } from './skies.js';
import { cast, holding } from './actors.js';
import { farTown } from './town.js';
import { quake } from './battle.js';
import { tentsBehind } from './gathering.js';
import { stoneHall } from './palace.js';

// 掃羅比眾人高過一頭
export const saul = (x, { king = false, ...options } = {}) => cast(king ? '掃羅王' : '掃羅', x, { scale: 1.2, height: 2.7, ...options, ...(options.scale ? { height: 2.35 * options.scale } : {}) });
// 一片空地：place 是哪裡的山，trees 是樹的位置
export function openGround(sky = {}, { start = 0, width = 116, hill = 1.2, grass = 520, flowers = 0.1, path = 0, sun = [0.14, 0.2], mood = 'land', trees = [[-7, -5.6, 'olive'], [18, -5.8, 'olive'], [33, -5.4, 'olive']], town = null, ...options } = {}) {
  const ground = field({ place: 'ephraimhills', ...sky }, { x0: start - 36, w: width, hill, n: grass, fl: flowers, cr: 0, path, sun, ...options }); setMood(mood); plant(trees.map(([x, z, kind, scale]) => [start + x, z, kind, scale])); if (town !== null) ground.town = farTown(start + town, -15, { scale: 0.52, seed: Math.round(town) + 3 }); return ground;
}
// 倒膏油：角或瓶舉起來，一串金色的油流到頭上
export function anoint(giver, receiver, { art = 'oilhorn', seconds = 3 } = {}) {
  const horn = holding(giver, art, { dx: 0.62, dy: 1.3, scale: art === 'oilhorn' ? 0.42 : 0.7 }), top = () => receiver.p.y + 1.95 * (receiver.a.mesh.scale.y || 1); play('harp'); play('light'); let left = seconds;
  onUpdate(dt => { if (left <= 0) return; left -= dt; for (let i = 0; i < 3; i++) P().emit({ x: receiver.p.x + (Math.random() - 0.5) * 0.16, y: top() + 0.75, z: receiver.p.z + 0.2, vy: -1.2, life: 0.7, size: 0.07, color: i ? '#ffd45c' : '#fff2b8', bright: 1.8 }); if (Math.random() < dt * 7) P().emit({ x: receiver.p.x + (Math.random() - 0.5) * 0.7, y: receiver.p.y + 0.6 + Math.random(), z: receiver.p.z + 0.3, vy: 0.3, life: 1.6, size: 0.06, color: '#ffe08a', bright: 1.6 }); });
  later(seconds + 0.6, () => horn.drop()); return horn;
}
// 眾人歡呼：一個接一個舉手
export function cheer(crowd, centre, { flowers = 40 } = {}) { crowd.forEach((person, index) => later(index * 0.05, () => person.face('pray'))); play('drum'); play('horn'); petals(flowers, centre, 18); }
// 一堆行李：袋子、包裹、箱子、車
export function baggage(centre, { count = P2() ? 9 : 14, z = -1.6, spread = P2() ? 4 : 6.4 } = {}) { const kinds = ['sack:1', 'bundle', 'basketwide', 'sack:2', 'goldchest', 'waterjars', 'jar', 'sack:1', 'bundle']; return Array.from({ length: count }, (_, index) => new Actor(kinds[index % kinds.length], centre + (index - (count - 1) / 2) / count * spread * 2, z - (index % 3) * 0.7, { scale: 0.8 - (index % 4) * 0.05 })); }
// 東西一樣一樣飛到王那裡去
export async function takenAway(items, target, { gap = 0.3 } = {}) { items.forEach((item, index) => later(index * gap, () => { if (!item.p) return; play('pop'); bg(fly(item, target, 1, 1.6).then(() => { glint(item.p.x, item.p.y, item.p.z, '#c0a0ff', 6); item.remove?.(); })); })); }
export const crowdOf = (count, startX, { kinds = [['man', 'ochre'], ['youth', 'moss'], ['elder', 'wool'], ['father', 'clay'], ['man', 'sky'], ['judge', 'ash']], spacing = 1.1, z = -1.3, spread = 0.9, speed = 2.4, ...rest } = {}) => people(Array.from({ length: count }, (_, index) => { const [kind, garb] = kinds[index % kinds.length]; return [kind, startX + index * spacing, z - (index * 0.618 % 1) * spread, garb]; }), { sp: speed, ...rest });


// 打雷：畫面閃白、震一下
export function strike(x, power = 0.3) { flash.white = 0.75; bg(tween(0.7, t => { flash.white = 0.75 * (1 - t); })); play('thunder'); quake(power, 1.2); dustUp(x, 5, 30); }
// 下雨：三層雨絲，.fall(1) 下大、.fall(0) 停
export function rainfall() { const sheets = [makeRain(3, { dens: 0.4, a: 0.36 }), makeRain(-3, { dens: 0.55, seed: 4 }), makeRain(-10, { dens: 0.6, seed: 9, a: 0.4 })], rain = { k: 0 }; sheets.forEach(sheet => { sheet.u.k.value = 0; }); rain.fall = (value, seconds = 1.6) => { const from = rain.k; return bg(tween(seconds, t => { rain.k = from + (value - from) * t; sheets.forEach(sheet => { sheet.u.k.value = rain.k; }); })); }; return rain; }
// 掃羅的營：石榴樹、插在地上的槍
export function saulsCamp(sky = {}, { place = 'ridge', tents = 5, ...options } = {}) { const ground = openGround({ ...SKY.noon, place, ...sky }, { mood: 'hold', ...options }); tentsBehind((options.start ?? 0) + 10, { count: tents }); return ground; }

// 王宮的廳：石牆、柱子、寶座
export const royalHall = ({ dim = false, throne = 12.4, ...options } = {}) => { const hall = stoneHall(dim ? { hemiI: 0.6, keyI: 0.55 } : {}, { x1: 28, pillars: [5.2, P2() ? 16 : 18.6], lamp: 11.4, mood: dim ? 'grief' : 'city', warmth: dim ? 14 : 34, ...options }); hall.throne = new Actor('throne', throne, -3, { scale: 1 }); return hall; };
// 一團暗暗的霧，圍著坐在那裡的人
export const gloomAround = (person, strength = 1) => { const gloom = { k: strength }; onUpdate(dt => { if (gloom.k > 0 && R() < dt * 14 * gloom.k) P().emit({ x: person.p.x + (R() - 0.5) * 3, y: 1 + R() * 2.6, z: person.p.z + 0.3 + R() * 0.8, vx: (R() - 0.5) * 0.4, vy: 0.2, life: 2.4, size: 0.24, color: '#241c34', bright: 0.3, grav: 0 }); }); return gloom; };
