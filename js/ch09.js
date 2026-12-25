// 馬可福音第九章：放光的衣服；下山的時候；求主幫助；作眾人的用人；一杯水
import { at, bg, cloudCover, later, recast, shadowAt, thing } from './gospel.js';
import { board, come, crowd, cry, cure, dim, face, gleam, go, jesusAt, named, pic, pos, put, ray, rayUpon, scene, shake, shine, shiver, sky, tone, twelve } from './playbook.js';
import { country, indoors, road, town } from './stages.js';

const shiningClothes = scene(
  { goal: '走上高山', set: () => { country('morning', 'mount', { hill: 2.4, mood: 'still' }); const jesus = jesusAt(5.6, { face: 'down' }), men = twelve(3, 0.4, { names: ['彼得', '雅各', '約翰'], z: -0.9 }), guests = [put('以利亞', 4, { z: -1.8, label: '以利亞' }), put('摩西', 7.2, { z: -1.8, left: true })]; guests.forEach(man => { man.a.mesh.visible = false; }); return { jesus, men, guests }; },
    tell: s => [[1, 4, { '神的國大有能力臨到': 'horn', '暗暗地上了高山': [face(s.men, 'side'), 'step'], '變了形像': [() => recast(s.jesus, '發光的耶穌'), shine(s.jesus, 2, 6), sky('glory', 2), 'light', tone('light')], '衣服放光': [gleam(s.jesus, '#ffffff', 50, 1.4), 'harp'], '以利亞同摩西': [() => s.guests.forEach((man, i) => later(i * 0.6, () => { man.a.mesh.visible = true; man.appear(1.2); man.named(2.6); })), 'chime'] }],
      [5, 8, { '搭三座棚': [() => s.men[0].named(2), pic(['booth', 'booth', 'booth'], 1.6), 'pop'], '甚是懼怕': shiver(s.men), '有一朵雲彩來遮蓋': () => cloudCover(pos(5)), '這是我的愛子': [board('這是我的愛子，你們要聽他', { seconds: 5, small: true }), 'horn', 'harp'], '門徒忽然周圍一看': [() => s.guests.forEach(man => man.leave(0.8)), () => recast(s.jesus, '耶穌'), sky('morning', 2), tone('still'), 'breath'] }]] });

const comingDown = scene(
  { goal: '跟著他們下山', set: () => { road('gold', 'mount', { hill: 2 }); return { jesus: jesusAt(4.6, { speed: 1 }), men: twelve(3, 0.4, { names: ['彼得', '雅各', '約翰'], speed: 1 }) }; },
    tell: s => [[9, 10, { '下山的時候': [named(s.jesus), go(s.jesus, 7), go(s.men, 3.4), 'step'], '從死裡復活': [ray(8, 0.5), 'low'], '彼此議論': [face(s.men, 'down'), 'breath'] }], [11, 13, { '以利亞必須先來': [pic('human:elijah:down:camelhair', 1.9), 'wind'], '要受許多的苦': [pic('cross', 2, 3), 'low'], '以利亞已經來了': [pic('human:john:down:camelhair', 1.9), 'harp'] }]] });

const helpMyUnbelief = scene(
  { goal: '山下圍了許多人', set: () => { road('dusk', 'mount', { mood: 'hold' }); const jesus = jesusAt(1), father = put('父親', 5, { left: true }), boy = put('被鬼附的', 6.4, { left: true, label: '兒子', scale: 0.8, face: 'glum' }), people = crowd([3, 8], 7.6, { z: -1.9, spacing: at(0.95, 1) }), men = twelve([1, 3], 3, { names: ['安得烈', '腓力', '馬太'], z: -2.2 }); people.look('side', true); return { jesus, father, boy, people, men }; },
    tell: s => [[14, 18, { '許多人圍著他們': [face(s.people, 'up'), 'drum'], '眾人一見耶穌': [named(s.jesus), 'step'], '我帶了我的兒子': [named([s.father, s.boy]), 'low'], '把他摔倒': [face(s.boy, 'bow'), shake(0.1, 1), 'thud'], '他們卻是不能': [face(s.men, 'glum'), 'breath'] }],
      [19, 24, { '不信的世代': [face(s.jesus, 'side'), 'low'], '倒在地上': [() => { s.shadow = shadowAt(s.boy.p.x, { strength: 0.9 }); }, face(s.boy, 'bow'), 'thud'], '從小的時候': [cry(s.father), 'breath'], '在信的人，凡事都能': [board('在信的人，凡事都能', { small: true }), shine(s.jesus), 'light'], '我信不足，求主幫助': [come(s.father, s.jesus), cry(s.father, 5), 'heart', 'harp'] }],
      [25, 29, { '我吩咐你從他裡頭出來': [face(s.jesus, 'side'), shine(s.jesus, 1.8), 'horn', 'thunder'], '大大地抽了一陣瘋': [() => { s.shadow.flee(); }, shake(0.16, 1.4), 'wind'], '好像死了一般': [tone('still'), 'breath'], '拉著他的手': [go(s.jesus, 5.4), 'step'], '他就站起來了': [cure(s.boy, '小孩子', 'pray'), sky('gold', 2), face(s.people, 'pray'), tone('light'), 'light', 'chime', 'horn'], '非用禱告': [pic('hand', 1.6, 3), rayUpon(s.jesus, 0.6), 'harp'] }]] });

const servantOfAll = scene(
  { goal: '走在加利利的路上', set: () => { road('gold', 'north'); return { jesus: jesusAt(8, { speed: 1 }), men: twelve([5, 10], 0, { spacing: at(0.95, 0.86) }) }; },
    tell: s => [[30, 32, { '經過加利利': [named(s.jesus), 'step'], '將要被交在人手裡': [pic('cross', 2, 3), 'low'], '門徒卻不明白': [face(s.men, 'down'), 'breath'] }]] },
  { set: () => { indoors(0.98); const men = twelve([4, 9], 4.6, { left: true, z: -2 }), jesus = jesusAt(3, { face: 'sit' }), child = put('小孩子', 9.6, { z: -0.6, left: true, scale: 0.76 }); return { men, jesus, child }; },
    tell: s => [[33, 37, { '在路上議論的是甚麼': [named(s.jesus), 'breath'], '門徒不作聲': [face(s.men, 'glum', true), tone('still')], '誰為大': [pic('crown', 1.5, 3), 'low'], '作眾人的用人': [board('作眾人的用人'), pic(['bronzebasin', 'breadbasket'], 1.5), 'chime'], '領過一個小孩子來': [named(s.child), () => bg(s.child.go(pos(3) + 1, -0.8)), 'step', 'flute'], '抱起他來': [face(s.jesus, 'up'), rayUpon(s.jesus, 0.7), 'heart', 'light', 'harp'] }]] });

const cupOfWater = scene(
  { goal: '走到約翰旁邊', set: () => { town('gold'); return { jesus: jesusAt(4.4), john: put('約翰', 6, { left: true }), men: twelve([2, 4], 0, { names: ['彼得', '雅各', '安得烈', '腓力'] }) }; },
    tell: s => [[38, 41, { '約翰對耶穌說': [named(s.john), 'breath'], '不敵擋我們的': [named(s.jesus), board('不敵擋我們的，就是幫助我們的', { small: true }), 'chime'], '一杯水': [pic('winecup', 1.6), 'splash', 'harp'] }]] },
  { set: () => { country('ember', 'lake', { mood: 'hold', grass: 200 }); thing('millstone', pos(7.4), -1.8, { scale: 1 }); return { jesus: jesusAt(4), child: put('小孩子', 2.6, { scale: 0.76, z: -0.7 }), men: twelve([1, 3], 9, { left: true }) }; },
    tell: s => [[42, 48, { '大磨石': [pic('millstone', 1.7, 3), 'thud', 'splash'], '一隻手': [pic('hand', 1.7, 3), 'low'], '一隻腳': 'low', '一隻眼': pic('eye', 1.7, 3), '火是不滅的': [dim(0.56, 0.5), 'crackle', 'rumble'] }], [49, 50, { '鹽本是好的': [pic('salt', 1.6), sky('gold', 3), 'chime'], '彼此和睦': [board('彼此和睦'), face(s.men, 'side', true), rayUpon(s.jesus, 0.6), 'light', 'harp', 'heart'] }]] });

export const SCENES = [shiningClothes, comingDown, helpMyUnbelief, servantOfAll, cupOfWater];
