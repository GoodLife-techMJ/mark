// 馬可福音第十三章：這些大殿宇；不要慌；逃到山上；從四方來；枝子發嫩；看門的
import { Actor, SKY, angelAt, at, bg, farTown, glow, later, multitude, oliveMount, templeMount } from './gospel.js';
import { board, crowd, dim, face, gleam, go, jesusAt, named, off, one, pic, pos, put, ray, rayUpon, scene, shake, sky, tone, twelve } from './playbook.js';
import { country, indoors, road, town } from './stages.js';

const greatBuildings = scene(
  { goal: '跟著走出聖殿', set: () => { const mount = templeMount({ ...SKY.gold }, { temple: at(12, 14.6), mood: 'hold' }); return { mount, jesus: jesusAt(3.6), men: twelve([2, 5], 5, { left: true, spacing: at(1, 1) }) }; },
    tell: s => [[1, 2, { '從殿裡出來的時候': [named(s.jesus), 'step'], '何等的石頭': [() => s.men[0].named(2), face(s.men, 'up'), 'harp'], '沒有一塊石頭留在石頭上': [shake(0.14, 2), sky('storm', 3), 'rumble', 'crack'] }]] },
  { set: () => { oliveMount({ ...SKY.dusk }, { mood: 'hold', town: at(12, 16) }); const jesus = jesusAt(4.4, { face: 'sit' }), four = twelve(4, 0, { names: ['彼得', '雅各', '約翰', '安得烈'], z: -0.9 }); four.forEach(man => man.face('sit')); return { jesus, four }; },
    tell: s => [[3, 8, { '在橄欖山上對聖殿而坐': [named(s.jesus), 'breath'], '暗暗地問他說': [named(s.four), 'low'], '免得有人迷惑你們': [face(s.jesus, 'side', true), 'horn'], '打仗的風聲': [pic(['spear', 'swordblade', 'spear'], 1.6), 'drum'], '不要驚慌': [board('不要驚慌'), 'harp'], '多處必有地震': [shake(0.2, 2.4), 'rumble'], '的起頭': [sky('storm', 3), 'low'] }]] });

const doNotWorry = scene(
  { goal: '走到風大的路上', set: () => { road('storm', 'ridge', { mood: 'war' }); return { men: twelve([3, 5], 2.4), guards: ['兵丁', '第二個兵丁'].map((name, i) => put(name, 8.6 + i * 1.2, { left: true, label: '' })) }; },
    tell: s => [[9, 11, { '交給公會': [go(s.guards, 6.4), 'drum'], '福音必須先傳給萬民': [board('福音傳給萬民'), sky('gold', 3), 'horn', 'light'], '不要預先思慮': 'breath', '乃是聖靈': [ray(3.4, 0.7, 1), one(s.men, 0.3, man => gleam(man, '#fff4c0', 14, 1.7)), 'light', 'harp'] }], [12, 13, { '弟兄要把弟兄': [dim(0.6, 0.5), 'low'], '忍耐到底的': [board('忍耐到底的，必然得救', { small: true }), face(s.men, 'up'), dim(1, 1), 'horn'] }]] });

const fleeToMountains = scene(
  { goal: '走到猶太的城外', set: () => { country('storm', 'judea', { mood: 'war', hill: 2.4 }); const city = farTown(at(6.6, 5), -10, { scale: at(0.56, 0.74), seed: 5 }), people = crowd([4, 9], 1, { spacing: at(1.1, 1.1), speed: 3.4 }); return { city, people }; },
    tell: s => [[14, 18, { '行毀壞可憎的': [shake(0.12, 2), 'rumble'], '應當逃到山上': [board('應當逃到山上'), () => s.people.forEach((man, i) => later(i * 0.12, () => bg(man.go(man.p.x + 16, man.p.z)))), 'step', 'drum'], '在房上的': pic('boxhouse', 1.7, 3), '懷孕的': [pic('human:mother:down:teal', 1.8), 'low'], '冬天': ['wind', sky('mist', 2)] }]] },
  { set: () => { country('ash', 'judea', { mood: 'hold' }); return { men: twelve([3, 5], 1.6), shady: put('作假見證的', 8, { left: true, label: '假先知' }) }; },
    tell: s => [[19, 23, { '必有災難': [shake(0.16, 2), 'thunder'], '主減少那日子': [ray(3, 0.5), 'harp'], '假先知': [named(s.shady), gleam(s.shady, '#c0a0ff', 20, 1.6), 'low'], '你們要謹慎': [board('你們要謹慎'), face(s.men, 'side'), off(s.shady, 1), 'horn'] }]] });

const fromFourWinds = scene(
  { goal: '抬頭看天', set: () => { country({ ...SKY.deepnight, stars: 1.7 }, 'judea', { mood: 'void', grass: 160 }); const people = crowd([4, 8], 2, { spacing: at(1.3, 1.5), z: -1 }); people.look('up'); return { people }; },
    tell: s => [[24, 27, { '日頭要變黑了': [dim(0.4, 0.3), 'low'], '眾星要從天上墜落': [() => { for (let i = 0; i < at(9, 16); i++) later(i * 0.16, () => { const star = new Actor('star', pos(-1) + Math.random() * at(10, 20), -5, { y: at(10, 8), scale: 0.4, sink: 0, shadow: false, lit: 1 }), from = star.p.x; let t = 0; const drop = () => { t += 0.03; star.p.y = at(10, 8) - t * t * 9; star.p.x = from - t * 3; if (t < 1.1) later(0.03, drop); else star.remove(); }; drop(); }); }, 'star', shake(0.12, 2)], '大榮耀': [sky('glory', 2.6, { stars: 0 }), ray(5, 0.9, 1.1), face(s.people, 'pray'), tone('light'), 'horn', 'light', 'thunder'], '差遣天使': [() => { [-1, 3, 7, 11].forEach((k, i) => later(i * 0.4, () => angelAt(pos(k), { z: -2.6 }).come(1))); }, 'horn', 'harp'], '從四方': [() => { const more = multitude(at(3, 6), at(14.8, 19), {}); more.forEach((man, i) => bg(man.go(at(12.4, 14) + i, man.p.z))); }, 'step'] }]] });

const tenderBranch = scene(
  { goal: '走到無花果樹旁邊', set: () => { road('dawn', 'salem'); const tree = new Actor('bare:2', pos(6.4), -2, { scale: 0.8 }); return { tree, jesus: jesusAt(3.4), men: twelve([2, 4], -0.6) }; },
    tell: s => [[28, 31, { '無花果樹': [named(s.jesus), gleam(s.tree, '#d8ff9a', 14, 1.8)], '樹枝發嫩長葉': [() => { s.tree.setArt('tree:fig:2'); bg(s.tree.birth(1.6)); }, 'flute', 'bird', 'chime'], '夏天近了': [sky('gold', 2), board('夏天近了')], '正在門口了': pic('gate:open', 1.9, 3), '天地要廢去': [shake(0.1, 2), 'rumble'], '我的話卻不能廢去': [rayUpon(s.jesus, 0.8), pic('scroll', 1.7), 'light', 'horn', 'harp'] }]] });

const doorkeeper = scene(
  { goal: '半夜，走到一戶人家', set: () => { indoors(0.46, { mood: 'night', door: pos(8.4) }); const keeper = put('看門的', 7.4, { face: 'side' }), servants = ['僕人', '使女', '僕人'].slice(0, at(2, 3)).map((name, i) => put(name, 1.6 + i * 1.7, { label: '', face: 'side', garb: ['ash', 'wool', 'clay'][i] })), warm = { k: 0.6 }; glow(pos(7), 2.4, 0.6, () => warm.k, { c: '#ffc870', dist: 16, k: 24 }); return { keeper, servants, warm }; },
    tell: s => [[32, 34, { '沒有人知道': ['breath', tone('still')], '寄居外邦': [off([put('家主', 6, { label: '' })], 1, 2), 'step'], '分派各人當做的工': [one(s.servants, 0.5, man => () => { gleam(man, '#ffe2a0', 8)(); man.face('bow'); }), 'pop'], '看門的警醒': [named(s.keeper), 'horn'] }], [35, 37, { '家主甚麼時候來': 'low', '或雞叫': [pic('rooster', 1.6, 3), 'bird'], '看見你們睡著了': [face(s.servants, 'sit'), 'breath'], '要警醒': [board('要警醒', { seconds: 5 }), face(s.servants, 'up'), face(s.keeper, 'up'), dim(1, 0.9), 'horn', 'light', 'drum'] }]] });

export const SCENES = [greatBuildings, doNotWorry, fleeToMountains, fromFourWinds, tenderBranch, doorkeeper];
