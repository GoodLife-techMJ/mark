// 馬可福音第八章：七個餅；只有一個餅；人好像樹木；你是基督；背起十字架
import { Actor, SKY, at, basketFor, bearCross, bg, inTheBoat, later, onUpdate, reachOut, thing } from './gospel.js';
import { board, count, crowd, cure, dim, face, gleam, go, jesusAt, named, one, pic, pos, put, ray, rayUpon, scene, shake, shine, sky, tone, twelve } from './playbook.js';
import { country, onTheHill, road, shore } from './stages.js';

const sevenLoaves = scene(
  { goal: '走到曠野的眾人中間', set: () => { country('scorch', 'ridge', { grass: 160 }); const jesus = jesusAt(3.4), men = twelve([2, 4], -0.4), people = [...crowd([5, 11], 5, { z: -0.9, spacing: at(1, 1.02), spread: 1.4 }), ...crowd([4, 12], 1, { z: -3.4, spacing: at(1.9, 1.4), offset: 6 })]; return { jesus, men, people }; },
    tell: s => [[1, 5, { '我憐憫這眾人': [named(s.jesus), 'heart'], '必在路上困乏': [face(s.people, 'glum'), 'breath'], '有多少餅': 'breath', '七個': [pic(Array(7).fill('bread'), at(1, 1.2)), 'pop'] }], [6, 10, { '吩咐眾人坐在地上': [face(s.people, 'sit'), 'step'], '祝謝了': [face(s.jesus, 'pray'), rayUpon(s.jesus, 0.7), 'light', 'harp'], '門徒就擺在眾人面前': [go(s.men, 5, { gap: 1.3 }), () => s.men.forEach(man => basketFor(man)), 'step'], '並且吃飽了': [one(s.people, 0.06, man => gleam(man, '#ffe0a0', 6)), 'chime', 'flute'], '有七筐子': [count('筐子', 0, 7, '個', 1.2), 'horn'], '約有四千': count('吃飽的人', 0, 4000, '人', 1.8), '上船': 'splash' }]] });

const onlyOneLoaf = scene(
  { goal: '走到海邊', set: () => { shore('dusk', { boats: [at(14.4, 18)] }); return { jesus: jesusAt(3), critics: ['法利賽人', '年輕的法利賽人'].map((name, i) => put(name, 6 + i * 1.4, { left: true })) }; },
    tell: s => [[11, 13, { '求他從天上顯個神蹟': [named(s.critics[0]), pic('star', 1.6, 3), 'low'], '深深地歎息': [face(s.jesus, 'glum'), named(s.jesus), 'breath'], '沒有神蹟給這世代看': [sky('ember', 3), 'low'], '往海那邊去了': 'splash' }]] },
  { set: () => { inTheBoat({ ...SKY.morning, deep: '#1c5c8c', shallow: '#74bccc' }, { storm: 0.1, mast: 'whole', mood: 'sea' }); const loaf = thing('bread', pos(4.6), -0.3, { y: 0.8, scale: 0.7 }); return { loaf, jesus: jesusAt(6, { z: -0.8, left: true }), men: twelve([3, 4], 1, { z: -0.9, spacing: at(0.95, 1.1) }) }; },
    tell: s => [[14, 18, { '除了一個餅': [gleam(s.loaf, '#ffe2a0', 16, 0.3), 'pop'], '酵': [named(s.jesus), pic('doughbowl:risen', 1.6), 'low'], '你們有眼睛': pic('eye', 1.8), '有耳朵': pic('ear', 1.8), '也不記得嗎': 'breath' }], [19, 21, { '擘開那五個餅': [count('籃子', 0, 12, '個', 1.4), pic(Array(5).fill('bread'), at(1, 1.2)), 'pop'], '擘開那七個餅': [count('筐子', 0, 7, '個', 1.4), pic(Array(7).fill('bread'), at(1, 1.2)), 'pop'], '你們還是不明白嗎': [face(s.men, 'down'), shine(s.jesus), 'harp'] }]] });

// 先看見一棵一棵會走的樹，再看見一個一個的人
const treesWalking = scene(
  { goal: '走到伯賽大的村外', set: () => { road({ ...SKY.mist }, 'mount', { mood: 'still' }); const jesus = jesusAt(2.6), blind = put('瞎子', 4.2, { left: true }), walkers = Array.from({ length: at(3, 6) }, (_, i) => { const person = put(['買賣人', '馬利亞', '撒種的', '小孩子', '長老', '使女'][i], 6 + i * at(1.4, 1), { z: -2.8 - i % 2 * 0.6, label: '', speed: 1, scale: i === 3 ? 0.76 : 1 }), tree = new Actor('tree:olive:' + (1 + i % 3), person.p.x, person.p.z + 0.02, { scale: 0.52, shadow: false }); person.a.mesh.visible = false; tree.mesh.visible = false; onUpdate(() => { tree.p.x = person.p.x; tree.mesh.rotation.z = Math.sin(tree.p.x * 5) * 0.05; }); return { person, tree }; }); return { jesus, blind, walkers }; },
    tell: s => [[22, 24, { '有人帶一個瞎子來': [named(s.blind), 'step'], '拉著瞎子的手': [() => reachOut(s.jesus, s.blind), tone('still')], '你看見甚麼了': ['breath', dim(0.9, 0.9)], '他們好像樹木，並且行走': [() => s.walkers.forEach(({ person, tree }, i) => later(i * 0.3, () => { tree.mesh.visible = true; bg(tree.birth(0.8)); bg(person.go(person.p.x + (i % 2 ? -1.6 : 1.6), person.p.z)); })), 'step', 'creak'] }],
      [25, 26, { '又按手在他眼睛上': [() => reachOut(s.jesus, s.blind), shine(s.jesus, 1.4), 'light'], '他定睛一看': [cure(s.blind, '看見了的人', 'side'), sky('morning', 2), 'harp'], '樣樣都看得清楚了': [() => s.walkers.forEach(({ person, tree }, i) => later(i * 0.16, () => { tree.remove(); person.a.mesh.visible = true; bg(person.a.birth(0.6)); bg(person.go(person.p.x + (i % 2 ? 1.6 : -1.6), person.p.z)); gleam(person, '#d8ff9a', 10)(); })), tone('light'), 'chime', 'horn'], '連這村子': 'step' }]] });

const youAreTheChrist = scene(
  { goal: '走在凱撒利亞‧腓立比的路上', set: () => { road('morning', 'mount'); thing('greatrock', pos(9.4), -4.4, { scale: at(0.6, 0.8) }); return { jesus: jesusAt(6), men: twelve([5, 9], 0, { spacing: at(0.95, 0.86) }) }; },
    tell: s => [[27, 30, { '在路上問門徒': [named(s.jesus), 'step'], '是施洗的約翰': [pic(['human:john:down:camelhair', 'human:elijah:down:camelhair', 'human:isaiah:down:wool'], 1.7), 'breath'], '你們說我是誰': [face(s.jesus, 'side', true), tone('still'), 'low'], '你是基督': [() => s.men[0].named(2), board('你是基督', { seconds: 5 }), ray(6, 0.8, 0.9), 'light', 'horn', 'harp'], '不要告訴人': [face(s.men, 'down'), 'breath'] }]] });

const takeUpTheCross = scene(
  { goal: '走到門徒旁邊', set: () => { road('dusk', 'ridge', { mood: 'hold' }); return { jesus: jesusAt(4.6), peter: put('彼得', 6.2, { left: true }), men: twelve([3, 5], 0, { names: ['雅各', '約翰', '安得烈', '腓力', '馬太'] }) }; },
    tell: s => [[31, 33, { '必須受許多的苦': [named(s.jesus), pic('cross', 2.2, 3), 'low', tone('grief')], '過三天復活': [ray(8, 0.5), 'light'], '勸他': [named(s.peter), 'breath'], '撒但，退我後邊去吧': [face(s.jesus, 'side', true), shake(0.08, 1), 'thunder'], '不體貼': [face(s.peter, 'down', true), 'low'] }]] },
  { set: () => { onTheHill('ember', { count: [4, 9], mood: 'rest' }); const walker = put('撒種的', 0.4, { z: 0.2, label: '', speed: 0.8 }); bearCross(walker); return { walker }; },
    tell: s => [[34, 38, { '就當捨己': [board('背起十字架來跟從我', { small: true }), go(s.walker, 9.6), 'step', 'creak'], '凡要救自己生命': 'breath', '必救了生命': [ray(5, 0.7), 'light', 'harp'], '賺得全世界': [pic(['goldchest', 'crown', 'goldheap:3'], 1.5), 'clang'], '拿甚麼換生命呢': [sky('night', 4), 'low'], '同聖天使降臨': [pic(['human:angel:down:light', 'human:angel:down:light', 'human:angel:down:light'], 1.6), 'horn'] }]] });

export const SCENES = [sevenLoaves, onlyOneLoaf, treesWalking, youAreTheChrist, takeUpTheCross];
