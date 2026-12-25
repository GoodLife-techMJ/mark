// 馬可福音第十一章：拴著的驢駒；遠遠地看見；萬國禱告的殿；從根都枯乾了；誰給你權柄
import { Actor, Beast, CENTRE, SKY, at, bg, dustUp, later, royalEntry, oneByOne, play, portico, sparrows, templeMount, thing } from './gospel.js';
import { board, crowd, dim, face, gleam, go, jesusAt, named, off, pic, pos, put, ray, rayUpon, scene, shake, shine, sky, tone, twelve } from './playbook.js';
import { road, town } from './stages.js';

const tiedColt = scene(
  { goal: '走到橄欖山的村子', set: () => { town('morning', 'salem', { mood: 'rest' }); thing('gate:shut', pos(7.6), -3.2, { scale: 0.7 }); const colt = new Beast('donkey', pos(6.4), -1.6, { s: 0.86, sp: 1.4 }); return { colt, two: twelve(2, 1, { names: ['彼得', '約翰'] }), others: [put('鄉下人', 9.4, { left: true, label: '站在那裡的人' })] }; },
    tell: s => [[1, 6, { '打發兩個門徒': [named(s.two), 'step'], '一匹驢駒拴在那裡': [gleam({ p: { x: pos(6.4), y: 1.6, z: -1.4 } }, '#ffe2a0', 12), 'chime'], '主要用牠': [board('主要用牠'), 'harp'], '把牠解開': [go(s.two, 4.6), 'pop'], '有幾個說': named(s.others[0]), '就任憑他們牽去了': [() => bg(s.colt.go(pos(2.6), -1.4)), 'step', 'flute'] }]] },
  { set: () => { road('gold', 'salem', { width: 150, path: 0.9 }); return royalEntry(); },
    tell: s => [[7, 11, { '牽到耶穌那裡': 'step', '把衣服鋪在路上': () => s.lay(), '樹枝': () => s.wave(), '和散那': [board('和散那！', { seconds: 5 }), () => s.cheer(), () => s.ride(), tone('light'), 'timbrel'], '高高在上和散那': [ray(6, 0.5, 1), 'harp'], '進了耶路撒冷': [sky('dusk', 3), 'step'], '看了各樣物件': 'breath' }]] });

const onlyLeaves = scene(
  { goal: '走在伯大尼的路上', set: () => { road('morning', 'salem'); const tree = new Actor('tree:fig:2', pos(7), -2, { scale: 0.8 }); return { tree, jesus: jesusAt(2), men: twelve([2, 4], -2) }; },
    tell: s => [[12, 14, { '耶穌餓了': [named(s.jesus), 'breath'], '遠遠地看見': [go(s.jesus, 5.2), 'step'], '竟找不著甚麼': [face(s.jesus, 'up'), pic('figleaf', 1.6, 3), 'wind'], '永沒有人吃你的果子': [dim(0.8, 0.8), 'low'], '門徒也聽見了': face(s.men, 'up') }]] });

const houseOfPrayer = scene(
  { goal: '走進殿的院子', set: () => { templeMount({ ...SKY.noon }, { temple: at(12.4, 15), mood: 'city', altar: false }); const tables = [5.4, 8].map(k => new Actor('moneytable', pos(k), -1.2, { scale: 0.86 })), doves = new Actor('dovecage', pos(9.4), -1.4, { scale: 0.8 }), sellers = ['買賣人', '同伴', '管事的'].slice(0, at(2, 3)).map((name, i) => put(name, [5.6, 8.2, 9.8][i], { z: -2, face: 'down', label: '', speed: 4 })); return { tables, doves, sellers, jesus: jesusAt(2.4), chiefs: ['祭司長', '文士'].map((name, i) => put(name, 11 + i, { hidden: true })) }; },
    tell: s => [[15, 17, { '趕出殿裡做買賣的人': [named(s.jesus), go(s.jesus, 4), 'drum', 'step'], '推倒兌換銀錢之人的桌子': [() => s.tables.forEach((table, i) => later(i * 0.5, () => { table.mesh.rotation.z = -0.9; dustUp(table.p.x, 1.6, 12); for (let k = 0; k < 6; k++) later(k * 0.05, () => gleam({ p: { x: table.p.x + (k - 3) * 0.2, y: 1, z: -0.8 } }, '#ffe08a', 4, 0.4)()); play('clang'); })), shake(0.12, 1.4), 'crash', off(s.sellers, 1, 4.6)], '賣鴿子之人': [() => { const birds = sparrows([[pos(9.4), -1.2, 1.8], [pos(9), -1.2, 2], [pos(9.8), -1.2, 1.7]]); later(0.3, () => birds.away()); s.doves.mesh.rotation.z = 0.5; }, 'bird'], '萬國禱告的殿': [board('萬國禱告的殿'), rayUpon(s.jesus, 0.8), sky('glory', 2), 'light', 'harp', tone('light')], '賊窩': [dim(0.8, 0.8), 'low'] }], [18, 19, { '想法子要除滅耶穌': [() => s.chiefs.forEach(man => { man.appear(0.8); man.named(2); }), dim(0.7, 0.6), 'rumble'], '出城去': [sky('dusk', 2), go(s.jesus, -8), 'step'] }]] });

const witheredFromRoots = scene(
  { goal: '早晨，又走過那棵樹', set: () => { road('dawn', 'salem'); const tree = new Actor('bare:2', pos(7), -2, { scale: 0.8 }); return { tree, jesus: jesusAt(3.4), men: twelve([3, 5], -1) }; },
    tell: s => [[20, 23, { '根都枯乾了': ['wind', 'low', () => s.men[0].named(2)], '你們當信服　神': [named(s.jesus), board('你們當信服　神'), 'horn'], '你挪開此地': [shake(0.1, 1.6), pic('hillrock:1', 2), 'rumble', 'splash'] }], [24, 26, { '只要信是得著的': [rayUpon(s.jesus, 0.6), 'light'], '站著禱告的時候': [face(s.men, 'pray'), tone('still'), 'harp'], '就當饒恕': [board('就當饒恕'), 'heart', sky('gold', 3)] }]] });

const whoGaveAuthority = scene(
  { goal: '走進殿裡的廊子', set: () => { portico({ centre: CENTRE }); return { jesus: jesusAt(3.4), leaders: ['祭司長', '文士', '長老'].map((name, i) => put(name, 6 + i * at(1.2, 1.5), { left: true })), people: crowd([1, 4], -1, { z: -2.4 }) }; },
    tell: s => [[27, 30, { '在殿裡行走': [named(s.jesus), 'step'], '祭司長和文士並長老進前來': [() => oneByOne(s.leaders, 0.5, man => man.named(2)), 'drum'], '仗著甚麼權柄': [face(s.leaders, 'up'), 'low'], '約翰的洗禮': [pic('human:john:down:camelhair', 1.9), 'splash'] }], [31, 33, { '彼此商議': [face(s.leaders, 'down'), 'breath'], '又怕百姓': face(s.people, 'up'), '我們不知道': [face(s.leaders, 'glum', true), 'low'], '我也不告訴你們': [shine(s.jesus), 'harp'] }]] });

export const SCENES = [tiedColt, onlyLeaves, houseOfPrayer, witheredFromRoots, whoGaveAuthority];
