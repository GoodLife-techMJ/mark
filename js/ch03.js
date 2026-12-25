// 馬可福音第三章：伸出手來；一隻小船；十二個人；自相紛爭；圍著他坐的人
import { TWELVE, at, boatAt, farTown, plaque, reachOut, synagogue } from './gospel.js';
import { board, count, crowd, cure, dim, face, gleam, go, jesusAt, named, off, one, pic, pos, put, ray, scene, shake, shine, sky, tone, twelve } from './playbook.js';
import { indoors, onTheHill, shore, town } from './stages.js';

const stretchedHand = scene(
  { goal: '走進會堂', set: () => { synagogue(); const jesus = jesusAt(3.4, { face: 'down' }), man = put('癱子', 6.2, { left: true, label: '枯乾了一隻手的' }), watchers = ['法利賽人', '年老的法利賽人', '文士'].slice(0, at(2, 3)).map((name, i) => put(name, 8.2 + i * 1.2, { z: -2, face: 'glum', left: true })); return { jesus, man, watchers }; },
    tell: s => [[1, 4, { '枯乾了一隻手': [named(s.man), 'breath'], '眾人窺探耶穌': [face(s.watchers, 'side', true), named(s.watchers[0]), 'low'], '起來，站在當中': [go(s.man, 5.4), board('站在當中'), 'step'], '救命害命': [face(s.jesus, 'side'), 'drum'], '他們都不作聲': [tone('still'), 'breath'] }], [5, 6, { '憂愁他們的心剛硬': [dim(0.8, 0.7), 'low'], '伸出手來': [() => reachOut(s.jesus, s.man), dim(1.12, 1.2, 1), 'light'], '手就復了原': [cure(s.man, '潔淨了的人', 'pray'), 'chime'], '希律一黨': [off(s.watchers, 1), dim(0.6, 0.5), 'rumble'] }]] });

const smallBoat = scene(
  { goal: '走到海邊', set: () => { shore('gold', { boats: [] }); const boat = boatAt(pos(4.4), { crew: [['彼得', -1.4], ['安得烈', 1.6]] }); return { boat, jesus: jesusAt(3.4, { face: 'side' }), people: crowd([5, 13], 5.4, { spacing: at(0.92, 1), speed: 2.6 }) }; },
    tell: s => [[7, 9, { '退到海邊去': [named(s.jesus), 'step'], '跟隨他': 'drum', '聽見他所做的大事': [face(s.people, 'up'), 'step'], '一隻小船伺候著': [() => s.boat.crew[0].named(2), 'splash'] }], [10, 12, { '治好了許多人': [one(s.people, 0.25, man => () => { gleam(man, '#ffe8b0', 8)(); man.face('pray'); }), shine(s.jesus, 1.3, 4), 'light'], '擠進來要摸他': [go(s.people, 4.6, { gap: 0.8 }), 'step'], '就俯伏在他面前': [face(s.people, 'bow', true), 'low'], '不要把他顯露出來': [face(s.jesus, 'down'), 'breath'] }]] });

const theTwelve = scene(
  { goal: '走上山', set: () => { const hill = onTheHill('morning', { count: [0, 0], twelve: [0, 0], pose: 'side', x: pos(3) }); const men = twelve([6, 12], 5, { z: -0.9, spacing: at(0.76, 0.8), face: 'up' }); men.forEach(man => { man.a.mesh.visible = false; }); return { ...hill, twelve: men }; },
    tell: s => [[13, 15, { '耶穌上了山': [() => s.jesus.named(2), 'step'], '便來到他那裡': [one(s.twelve, 0.18, man => [() => { man.a.mesh.visible = true; man.a.birth(0.7); }, 'pop'])], '常和自己同在': [board('常和他同在'), () => s.jesus.shine(1.3), 'light', 'harp'] }],
      [16, 19, { ...Object.fromEntries([['起名叫彼得', 0], ['西庇太的兒子雅各', 2], ['雅各的兄弟約翰', 3], ['安得烈', 1], ['腓力', 4], ['巴多羅買', 5], ['馬太', 7], ['多馬', 6], ['亞勒腓的兒子雅各', 8], ['達太', 9], ['奮銳黨的西門', 10], ['加略人猶大', 11]].map(([words, order]) => [words, () => { const man = s.twelve[order]; if (man) { man.named(1.8); gleam(man, '#ffe2a0', 10, 1.6)(); } plaque(TWELVE[order].replace('亞勒腓的兒子雅各', '雅各').replace('奮銳黨的西門', '西門'), pos(1) + (order % at(4, 6)) * at(2, 2.3), at(8.6, 6.4) - Math.floor(order / at(4, 6)) * 0.66, -3.2, { tone: order === 11 ? 'stone' : 'wood', unit: at(0.036, 0.04) }).show?.(); }])), '是雷子的意思': 'thunder', '賣耶穌的': ['low', dim(1, 1.2)] }]] });

const dividedHouse = scene(
  { goal: '走進擠滿人的屋子', set: () => { indoors(0.96); const jesus = jesusAt(4, { face: 'down' }), people = crowd([3, 6], 5.6, { z: -2, spacing: 0.95 }), kin = [put('母親', -0.4, { label: '親屬' }), put('同伴', 0.8, { z: -1.6, label: '' })], scribes = ['文士', '法利賽人'].slice(0, at(1, 2)).map((name, i) => put(name, 9 + i, { left: true, label: '文士' })); people.look('side', true); return { jesus, people, kin, scribes }; },
    tell: s => [[20, 22, { '連飯也顧不得吃': [pic('breadbasket', 1.4, 3), face(s.people, 'up')], '親屬聽見': [named(s.kin[0]), go(s.kin, 0.8), 'step'], '從耶路撒冷下來的文士': [named(s.scribes[0]), 'low'], '被別西卜附著': [dim(0.8, 0.7), 'rumble'] }]] },
  { set: () => { town('dusk'); const city = farTown(at(11.6, 13), -9, { scale: at(0.6, 0.8), seed: 7 }); return { city, jesus: jesusAt(3.4), scribe: put('文士', 1, {}) }; },
    tell: s => [[23, 27, { '撒但怎能趕出撒但': [named(s.jesus), 'low'], '一國自相紛爭': [shake(0.12, 1.6), 'crack'], '一家自相紛爭': [() => s.city.ruin(), 'crash'], '站立不住': 'rumble', '進壯士家裡': [pic(['fetters', 'goldchest'], 1.6), 'clang'] }], [28, 30, { '一切的罪': [ray(6, 0.6), sky('gold', 3), 'harp'], '聖靈': 'wind', '永不得赦免': [sky('dusk', 3), 'low'] }]] });

const aroundHim = scene(
  { goal: '走到門口', set: () => { indoors(1); const jesus = jesusAt(5.6, { z: -0.6, face: 'sit', glow: 0.3 }), people = crowd([5, 9], 2.6, { z: -1.8, spacing: at(1.05, 1) }); people.look('sit'); const outside = [put('馬利亞', -0.4, { label: '母親' }), put('同伴', -1.4, { z: -1.8, label: '弟兄' })]; return { jesus, people, outside }; },
    tell: s => [[31, 33, { '耶穌的母親和弟兄來': [named(s.outside), 'step'], '在耶穌周圍坐著': 'breath', '誰是我的母親': [() => s.jesus.named(2), 'low'] }], [34, 35, { '四面觀看': [face(s.jesus, 'down'), 'harp'], '我的母親，我的弟兄': [one(s.people, 0.22, man => gleam(man, '#ffe2a0', 12, 1.4)), 'heart'], '凡遵行　神旨意的人': [board('就是我的弟兄姊妹和母親了', { small: true }), ray(6, 0.6, 1), face(s.people, 'up'), 'light', tone('light')] }]] });

export const SCENES = [stretchedHand, smallBoat, theTwelve, dividedHouse, aroundHim];
