// 馬可福音第六章：這不是那木匠嗎；兩個兩個地；監裡的約翰；青草地上；四更天
import { SKY, at, bg, basketFor, herodsHall, inTheBoat, later, multitude, onUpdate, sparkle, standAt, synagogue, tween } from './gospel.js';
import { board, count, crowd, dim, face, gleam, go, jesusAt, leave, named, one, pic, pos, put, rayUpon, scene, shake, shine, sky, tone, twelve } from './playbook.js';
import { country, prison, road, shore, town } from './stages.js';

const theCarpenter = scene(
  { goal: '走進家鄉的會堂', set: () => { synagogue(); const jesus = jesusAt(3.6, { face: 'down' }), people = crowd([4, 9], 5.6, { z: -1.8, spacing: at(0.95, 1.05) }); people.look('side', true); return { jesus, people }; },
    tell: s => [[1, 3, { '來到自己的家鄉': [named(s.jesus), 'step'], '在會堂裡教訓人': 'harp', '從哪裡有這些事': [face(s.people, 'up'), 'breath'], '這不是那木匠嗎': [pic(['axe', 'planks', 'timber'], 1.5), 'chop'], '他們就厭棄他': [face(s.people, 'glum'), dim(0.8, 0.7), 'low'] }], [4, 6, { '大凡先知': [face(s.jesus, 'side'), 'breath'], '治好他們': [gleam(s.people[0], '#ffe8b0', 20), 'light'], '詫異他們不信': [face(s.jesus, 'down'), 'low'], '往周圍鄉村': [go(s.jesus, -12), 'step', dim(1, 1)] }]] });

const twoByTwo = scene(
  { goal: '走到十二個門徒旁邊', set: () => { road('morning', 'north', { path: 0.8 }); const jesus = jesusAt(2.2), pairs = twelve([4, 10], 4.2, { left: true, spacing: at(0.95, 0.86), speed: 1.8 }); return { jesus, pairs }; },
    tell: s => [[7, 9, { '叫了十二個門徒來': [named(s.jesus), 'horn'], '兩個兩個地出去': [board('兩個兩個地出去'), one(s.pairs, 0.3, man => gleam(man, '#ffe2a0', 6)), 'chime'], '除了柺杖以外': [pic(['staff', 'sandals'], 1.6), 'step'] }], [10, 13, { '就住在那裡': pic('boxhouse', 1.8, 3), '塵土': ['thud', 'wind'], '門徒就出去傳道': [() => s.pairs.forEach((man, i) => later(Math.floor(i / 2) * 0.9, () => bg(man.go(man.p.x + (Math.floor(i / 2) % 2 ? -16 : 16), man.p.z)))), 'step', 'drum'], '用油抹了許多病人': [pic('oilhorn', 1.5, 3), 'light', 'harp'] }]] });

const johnInPrison = scene(
  { goal: '走進希律的王宮', set: () => { herodsHall({ centre: 10.4, throne: pos(7.4), mood: 'hold' }); return { herod: put('分封的王希律', 7.4, { z: -2, face: 'down' }), others: ['長老', '兵丁'].map((name, i) => put(name, 4 + i * 1.6, { label: '' })) }; },
    tell: s => [[14, 16, { '希律王聽見了': [named(s.herod), 'low'], '施洗的約翰從死裡復活了': [face(s.herod, 'glum'), 'rumble'], '是以利亞': [pic('human:elijah:down:camelhair', 1.8, 3), 'wind'] }]] },
  { set: () => { prison(); return { john: put('施洗約翰', 6, { face: 'sit' }), herod: put('分封的王希律', 2.2, {}) }; },
    tell: s => [[17, 20, { '鎖在監裡': [named(s.john), pic('fetters', 1.4, 3), 'clang'], '是不合理的': [face(s.john, 'down'), 'drum'], '希羅底懷恨他': 'low', '是義人，是聖人': [rayUpon(s.john, 0.5), 'harp'], '樂意聽他': [face(s.herod, 'sit'), 'breath'] }]] },
  { set: () => { const hall = herodsHall({ centre: 10.4, throne: pos(8), mood: 'hold' }); return { hall, herod: put('分封的王希律', 8, { z: -2, face: 'sit' }), queen: put('希羅底', 9.6, { z: -2, face: 'down' }), girl: put('希羅底的女兒', 4.4, { z: -0.8, left: true }), guests: crowd([2, 5], 1, { z: -2.2, adultsOnly: true }) }; },
    tell: s => [[21, 25, { '擺設筵席': [pic(['winecup', 'breadbasket', 'winecup'], 1.4), 'flute'], '進來跳舞': [named(s.girl), 'timbrel', () => bg(tween(5, t => { s.girl.a.mesh.rotation.z = Math.sin(t * 30) * 0.1; }))], '就是我國的一半': [named(s.herod), 'clang'], '我可以求甚麼呢': [go(s.girl, 7.6), 'step'], '施洗約翰的頭': [dim(0.4, 0.3, 1.6), named(s.queen), tone('grief'), 'low'] }]] },
  { set: () => { const cell = prison({ warmth: 8 }); return { cell, john: put('施洗約翰', 6, { face: 'pray' }) }; },
    tell: s => [[26, 29, { '王就甚憂愁': 'breath', '在監裡斬了約翰': [leave(s.john, 2), dim(0.16, 0.1, 2.4), 'low'], '約翰的門徒聽見了': [() => { rayUpon({ p: { x: pos(6) } }, 0.4)(); }, 'harp'], '葬在墳墓裡': 'wind' }, 4]] });

const greenGrass = scene(
  { goal: '走到曠野地方', set: () => { shore('morning', { boats: [at(14.4, 18)] }); return { jesus: jesusAt(3), men: twelve([3, 7], 4.4, { left: true }), crowd: [] }; },
    tell: s => [[30, 34, { '你們來': [named(s.jesus), 'breath'], '暗暗地': [face(s.men, 'sit'), tone('still')], '眾人看見他們去': ['step', 'drum'], '見有許多的人': [() => { const people = multitude(at(4, 9), at(15.4, 20), { speed: 3.4, z: -0.8 }); people.forEach((man, i) => bg(man.go(at(9.4, 11.4) + i * at(1.1, 1), man.p.z, 'side'))); }, 'step'], '如同羊沒有牧人一般': [pic(['beast:sheep', 'beast:sheepb', 'beast:sheep'], 1.2), shine(s.jesus), 'sheep', 'heart'] }]] },
  { set: () => { country('gold', 'mount', { grass: 700, flowers: 0.4 }); const jesus = jesusAt(4), men = twelve([2, 4], 0.4), rows = [crowd([5, 11], 5.6, { z: -0.9, spacing: at(0.95, 1), spread: 1.3 }), crowd([5, 14], 0.6, { z: -3.4, spacing: at(1.6, 1.3), spread: 0.8, offset: 4 })]; const all = rows.flat(); return { jesus, men, all }; },
    tell: s => [[35, 40, { '天已經晚了': ['breath', sky('harvest', 3)], '你們給他們吃吧': named(s.jesus), '五個餅，兩條魚': [pic(['bread', 'bread', 'bread', 'bread', 'bread', 'fish', 'fish'], at(1, 1.2)), 'pop'], '坐在青草地上': [face(s.all, 'sit'), 'step', 'wind'], '一排一排地坐下': 'chime' }],
      [41, 44, { '望著天祝福': [face(s.jesus, 'pray'), rayUpon(s.jesus, 0.8), 'light', 'harp'], '擺在眾人面前': [go(s.men, 6, { gap: 1.2 }), () => s.men.forEach(man => basketFor(man)), 'step'], '他們都吃，並且吃飽了': [one(s.all, 0.06, man => gleam(man, '#ffe0a0', 6)), 'chime', 'flute'], '裝滿了十二個籃子': [count('籃子', 0, 12, '個', 1.6), 'horn'], '共有五千': [count('吃飽的人', 0, 5000, '個男人', 2), 'drum'] }]] });

const fourthWatch = scene(
  { goal: '天黑了，走到海邊', set: () => { country({ ...SKY.night, stars: 1.2 }, 'lake', { mood: 'night', hill: 1.8 }); return { jesus: jesusAt(5.4, { face: 'bow', glow: 0.4 }) }; },
    tell: s => [[45, 46, { '催門徒上船': 'splash', '往山上去禱告': [named(s.jesus), rayUpon(s.jesus, 0.5), 'harp'] }]] },
  { set: () => { const boat = inTheBoat({ ...SKY.night, stars: 0.8, deep: '#081838', shallow: '#305c84' }, { storm: 0.6, centre: at(6.6, 7), middle: 10.4 }), men = twelve([3, 4], -1.2, { z: -0.9, spacing: at(0.85, 1), face: 'glum' }), jesus = jesusAt(12, { z: -2.6, hidden: true, glow: 0.5, left: true }); jesus.a.mesh.visible = false; standAt(jesus, -0.3); return { boat, men, jesus }; },
    tell: s => [[47, 50, { '船在海中': ['splash', 'wind'], '搖櫓甚苦': [face(s.men, 'bow'), shake(0.1, 1.6), 'creak'], '在海面上走': [() => { s.jesus.a.mesh.visible = true; s.jesus.appear(1.4); bg(tween(5, t => { s.jesus.p.x = pos(12) + (pos(7.6) - pos(12)) * t; })); onUpdate(() => { if (Math.random() < 0.2) sparkle({ p: { x: s.jesus.p.x, y: -0.6, z: -2.4 } }, '#c8e4ff', 3, 0.3); }); }, 'harp'], '以為是鬼怪': [face(s.men, 'up'), 'low'], '是我，不要怕': [board('是我，不要怕', { seconds: 5 }), shine(s.jesus, 1.8), 'light', tone('light')] }],
      [51, 52, { '風就住了': [() => s.boat.calm(1.4), sky('night', 2, { stars: 1.6, hemiI: 1.1, deep: '#081838', shallow: '#4c78a8' }), 'breath'], '不明白那分餅的事': [face(s.men, 'down'), 'low'] }]] },
  { set: () => { town('morning', 'lake'); const jesus = jesusAt(2), sick = crowd([5, 11], 4.4, { spacing: at(1, 1.05) }); sick.look('glum', true); return { jesus, sick }; },
    tell: s => [[53, 56, { '來到革尼撒勒': [named(s.jesus), 'step'], '用褥子抬到那裡': ['step', pic('sleepmat', 1.4, 3)], '摸他的衣裳繸子': [go(s.jesus, 9), 'harp'], '凡摸著的人就都好了': [one(s.sick, 0.3, man => () => { gleam(man, '#ffe8b0', 12)(); man.face('pray'); }), 'light', 'horn'] }]] });

export const SCENES = [theCarpenter, twoByTwo, johnInPrison, greenGrass, fourthWatch];
