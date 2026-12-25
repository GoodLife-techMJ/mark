// 馬可福音第四章：海邊的撒種人；四樣土地；燈在燈臺上；自己長起來；風和海
import { Actor, at, bg, boatAt, glow, inTheBoat, later, rainfall, scatterSeed, sparrows, sproutRow, thing, tween } from './gospel.js';
import { after, board, count, crowd, dim, face, gleam, go, jesusAt, named, pic, pos, put, ray, scene, shake, shine, sky, tone, twelve } from './playbook.js';
import { country, indoors, shore } from './stages.js';
import { SKY } from './skies.js';

const field = (sky, options = {}) => country(sky, 'fields', { grass: 120, flowers: 0, tree: 'veg:poplar:1', ...options });
const sowerByTheSea = scene(
  { goal: '走到海邊', set: () => { shore('morning', { boats: [] }); const boat = boatAt(pos(6.4), { crew: [['耶穌', 0, 'down']] }), people = crowd([5, 13], 0.4, { z: -1, spacing: at(1.05, 1.1) }); people.look('up'); return { boat, people }; },
    tell: s => [[1, 2, { '在海邊教訓人': [() => s.boat.crew[0].named(2), 'harp'], '坐下': 'splash', '站在岸上': [face(s.people, 'sit'), 'step'] }]] },
  { set: () => { field('morning'); const sower = put('撒種的', 0.4, { speed: 1.5 }), beds = [2, 4.2, 6.4, 8.6].map(pos); thing('rock:2', beds[1], -2.2, { scale: 0.8 }); thing('thornbush', beds[2], -2.6, { scale: 0.8 }); return { sower, beds, sprouts: beds.slice(1).map((x, i) => sproutRow(x - 0.6, x + 0.7, -1.5, { gap: 0.45, scale: [0.4, 0.44, 0.7][i] })) }; },
    tell: s => [[3, 7, { '有一個撒種的': [named(s.sower), go(s.sower, 9.4), () => s.beds.forEach((x, i) => later(i * 1.6, () => scatterSeed(s.sower, [[x - 0.5, -1.3], [x, -1.7], [x + 0.5, -1.2]]))), 'flute'], '飛鳥來吃盡了': [() => { const birds = sparrows([[s.beds[0], -1.3], [s.beds[0] + 0.5, -1.7], [s.beds[0] - 0.5, -1.6]]); later(1.8, () => birds.away()); }, 'bird'], '土淺石頭地上': [() => s.sprouts[0].forEach(plant => plant.grow(0.7)), 'pop'], '日頭出來一曬': [sky('scorch', 1.4), () => s.sprouts[0].forEach(plant => plant.wither())], '落在荊棘裡': [() => s.sprouts[1].forEach(plant => plant.grow(0.9, 0.7)), after(1, () => s.sprouts[1].forEach(plant => plant.wither()))] }],
      [8, 9, { '落在好土裡': [() => s.sprouts[2].forEach(plant => plant.grow(1.6)), sky('gold', 2), 'chime'], '有三十倍的': [count('結實', 1, 100, '倍', 2.4), 'harp'], '有耳可聽的': [pic('ear', 1.8), 'light'] }]] });

const fourSoils = scene(
  { goal: '走到門徒旁邊', set: () => { country('dusk', 'mount'); const jesus = jesusAt(5, { face: 'sit' }), men = twelve([4, 8], 0.2, { z: -1 }); men.forEach(man => man.face('sit')); return { jesus, men }; },
    tell: s => [[10, 13, { '跟隨耶穌的人': [named(s.jesus), 'breath'], '奧祕': [board('　神國的奧祕'), 'light', 'harp'], '看是看見': pic('eye', 1.8), '聽是聽見': pic('ear', 1.8), '這樣怎能明白': 'low' }]] },
  { set: () => { field('gold'); return { hearers: [['少年人', 1.6], ['同伴', 4], ['買賣人', 6.4], ['馬利亞', 8.8]].map(([name, k]) => put(name, k, { face: 'down', label: '' })), good: sproutRow(pos(8), pos(9.8), -1.9, { gap: 0.5, scale: 0.7 }) }; },
    tell: s => [[14, 17, { '所撒的就是道': [pic('seed', 1.3), 'harp'], '撒在路旁的': [gleam(s.hearers[0], '#ffe2a0', 8), 'pop'], '撒但立刻來': [face(s.hearers[0], 'glum'), 'bird'], '撒在石頭地上': [face(s.hearers[1], 'pray'), 'flute'], '立刻就跌倒了': [face(s.hearers[1], 'glum'), 'thud'] }], [18, 20, { '還有那撒在荊棘裡的': [face(s.hearers[2], 'side'), 'low'], '錢財的迷惑': [pic(['talentbag', 'goldchest'], 1.4, 3), 'clang'], '不能結實': face(s.hearers[2], 'glum'), '撒在好地上的': [face(s.hearers[3], 'pray'), () => s.good.forEach(plant => plant.grow(1.8)), ray(8.8, 0.6), 'light'], '一百倍的': [count('結實', 1, 100, '倍', 2), 'horn'] }]] });

const lampOnStand = scene(
  { goal: '走進黑暗的屋子', set: () => { indoors(0.44, { mood: 'night' }); const stand = thing('lampstool', pos(5.6), -1.6, { scale: 1 }), lamp = thing('oillamp', pos(5.6), -1.55, { y: 0.8, scale: 0.7 }), bushel = thing('bushel', pos(5.6) + 0.1, -1.2, { y: 0.75, scale: 0.9 }); return { stand, lamp, bushel, jesus: jesusAt(2.6, { glow: 0.2 }), others: ['馬利亞', '小孩子'].map((name, i) => put(name, 8 + i * 1.1, { left: true, label: '', scale: i ? 0.74 : 1 })) }; },
    tell: s => [[21, 23, { '要放在斗底下': ['low', () => s.jesus.named(2)], '不放在燈臺上嗎': [() => { bg(tween(1, t => { s.bushel.p.y = 0.75 + t * 5; s.bushel.p.x = pos(5.6) + t * 2; })); later(0.4, () => { s.lamp.p.y = 0.75 + s.stand.h; glow(pos(5.6), 2.4, 0.4, () => 1, { c: '#ffc870', dist: 18, k: 26 }); }); }, dim(1.06, 1, 1.6), board('放在燈臺上'), 'light', 'harp'], '掩藏的事': [gleam(s.others, '#ffe2a0', 12), 'chime'], '有耳可聽的': pic('ear', 1.7) }], [24, 25, { '你們用甚麼量器': [pic(['bushel', 'grainheap'], 1.7), 'pop'], '有的，還要給他': 'chime', '也要奪去': 'low' }]] });

const growsByItself = scene(
  { goal: '走到剛翻過的田', set: () => { field('night', { mood: 'still' }); const farmer = put('撒種的', 0.8), crop = sproutRow(pos(2.4), pos(9.8), -1.6, { gap: 0.55, scale: 0.8 }); return { farmer, crop }; },
    tell: s => [[26, 29, { '把種撒在地上': [named(s.farmer), () => scatterSeed(s.farmer, [3, 4.4, 5.8, 7.2, 8.6].map(k => [pos(k), -1.5])), 'pop'], '黑夜睡覺': [face(s.farmer, 'sit'), 'breath'], '白日起來': [sky('morning', 2), face(s.farmer, 'side')], '這種就發芽漸長': [() => s.crop.forEach((plant, i) => later(i * 0.05, () => plant.grow(1.6, 0.35))), 'flute'], '先發苗': 'pop', '後長穗': [() => s.crop.forEach((plant, i) => later(i * 0.05, () => plant.grow(1.4, 0.7))), 'chime'], '結成飽滿的子粒': [() => s.crop.forEach((plant, i) => later(i * 0.05, () => plant.grow(1.4, 1))), sky('harvest', 2), 'harp'], '用鐮刀去割': [face(s.farmer, 'pray'), board('收成的時候到了'), 'horn'] }]] },
  { set: () => { field('gold'); const tree = new Actor('great:life', pos(6), -2.4, { scale: at(0.5, 0.62) }); tree.mesh.scale.setScalar(0.04); return { tree, sower: put('撒種的', 2) }; },
    tell: s => [[30, 32, { '一粒芥菜種': [pic('speck', 0.9, 3), 'pop'], '比地上的百種都小': 'breath', '就長起來': [() => { bg(tween(3.6, t => { s.tree.mesh.scale.setScalar(0.04 + 0.96 * t); })); }, 'flute', 'wind'], '天上的飛鳥': [() => sparrows([[pos(6) - 1.2, -2.2, at(3.6, 3.4)], [pos(6) + 1, -2.2, at(4, 3.8)], [pos(6), -2.2, at(4.8, 4.4)]]), 'bird', 'harp'] }], [33, 34, { '照他們所能聽的': 'chime', '講給門徒聽': [ray(6, 0.6), 'light'] }]] });

const windAndSea = scene(
  { goal: '天晚了，走到船邊', set: () => { shore('dusk', { boats: [] }); const boat = boatAt(pos(5), { crew: [['耶穌', 0.6], ['彼得', -1.2]] }), other = boatAt(pos(11), { z: -6.4, state: 'sail' }); return { boat, other, men: twelve([2, 4], 1, { z: -1 }) }; },
    tell: s => [[35, 36, { '渡到那邊去吧': [() => s.boat.crew[0].named(2), 'splash'], '離開眾人': [face(s.men, 'up'), 'step'], '也有別的船': [() => bg(s.other.sail(pos(7), 5)), 'flute'] }]] },
  { set: () => { const boat = inTheBoat({ ...SKY.dusk, deep: '#14283c', shallow: '#3c6478' }, { storm: 0.1, mast: 'whole', mood: 'sea' }), jesus = jesusAt(6, { z: -0.6, face: 'sit' }), men = twelve([3, 4], 1.4, { z: -0.9, spacing: at(0.9, 1) }), rain = rainfall(); return { boat, jesus, men, rain }; },
    tell: s => [[37, 38, { '忽然起了暴風': [() => s.boat.to(1, 1.6), () => s.boat.pole.setArt('boatmast:torn'), () => s.rain.fall(1, 1), sky('storm', 1.6, { deep: '#14283c', shallow: '#3c6478', hemiI: 0.8, keyI: 0.8 }), 'thunder', 'wind', tone('flood')], '枕著枕頭睡覺': [named(s.jesus), 'low'], '門徒叫醒了他': [go(s.men, 2.4), shake(0.16, 2), 'splash'], '你不顧嗎': [face(s.men, 'pray'), 'thunder'] }],
      [39, 41, { '斥責風': [face(s.jesus, 'pray'), shine(s.jesus, 1.6), 'horn'], '住了吧！靜了吧': [board('住了吧！靜了吧！', { seconds: 5 }), () => s.boat.calm(1.4), () => s.rain.fall(0, 1), 'light'], '大大地平靜了': [sky('night', 3, { stars: 1.4, hemiI: 1.1, deep: '#0c2048', shallow: '#4c74a8' }), tone('still'), 'harp', 'star'], '為甚麼膽怯': [face(s.jesus, 'down'), 'breath'], '這到底是誰': [face(s.men, 'bow'), 'harp'] }]] });

export const SCENES = [sowerByTheSea, fourSoils, lampOnStand, growsByItself, windAndSea];
