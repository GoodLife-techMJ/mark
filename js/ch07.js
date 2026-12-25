// 馬可福音第七章：洗手；從裡面出來的；桌子底下；以法大
import { Beast, at, bg, reachOut, thing } from './gospel.js';
import { after, board, come, crowd, cure, dim, face, gleam, go, jesusAt, named, pic, pos, put, ray, rayUpon, scene, shine, sky, tone, twelve } from './playbook.js';
import { indoors, shore, town } from './stages.js';

const washedHands = scene(
  { goal: '走進吃飯的屋子', set: () => { indoors(1); thing('lowtable', pos(4), -1.9, { scale: at(0.66, 0.84), sink: 0.05 }); thing('bronzebasin', pos(9.4), -2.2, { scale: 0.62 }); const men = twelve([3, 4], 1.8, { z: -2.2, spacing: at(1, 1.2) }); men.forEach(man => man.face('sit')); return { jesus: jesusAt(5.6, { z: -2.2, face: 'sit' }), men, critics: ['法利賽人', '文士'].map((name, i) => put(name, 7.6 + i * 1.2, { left: true })) }; },
    tell: s => [[1, 5, { '到耶穌那裡聚集': [named(s.critics[0]), 'step'], '用俗手': [pic('hand', 1.6, 3), 'low'], '若不仔細洗手': [gleam({ p: { x: pos(9.4), y: 0.8, z: -2 } }, '#b8dcf4', 20, 0.8), 'splash'], '就是洗杯': pic(['winecup', 'jar', 'bowl'], 1.4) }], [6, 8, { '以賽亞指著': [named(s.jesus), pic('scroll', 1.7), 'harp'], '用嘴唇尊敬我': pic('mouth', 1.7), '心卻遠離我': [pic('heart', 1.7), 'heart', 'low'], '拘守人的遺傳': face(s.critics, 'glum', true) }], [9, 13, { '當孝敬父母': [board('當孝敬父母'), pic(['human:father:down:clay', 'human:mother:down:teal'], 1.7), 'horn'], '各耳板': 'clang', '廢了　神的道': [dim(0.7, 0.6), 'low'] }]] });

const fromWithin = scene(
  { goal: '走到眾人中間', set: () => { town('gold'); const jesus = jesusAt(3.6, { face: 'down' }), people = crowd([4, 10], 5, { spacing: at(1, 1.05) }); people.look('side', true); return { jesus, people }; },
    tell: s => [[14, 17, { '你們都要聽我的話': [named(s.jesus), pic('ear', 1.7), 'horn'], '從外面進去的': pic(['bread', 'mouth'], 1.4), '從裡面出來的乃能污穢人': [pic('heart', 1.8), 'heart'], '離開眾人': 'step' }]] },
  { set: () => { indoors(0.9); const men = twelve([4, 6], 4.6, { left: true }); men.forEach(man => man.face('sit', true)); return { jesus: jesusAt(2.8), men }; },
    tell: s => [[18, 23, { '也是這樣不明白嗎': [named(s.jesus), 'breath'], '是入他的肚腹': pic('bread', 1.4, 3), '各樣的食物都是潔淨的': 'chime', '從人心裡': [dim(0.62, 0.5), pic('heart', 1.9, 6), 'heart', 'low'], '驕傲': 'rumble', '從裡面出來': [ray(2.8, 0.6), dim(1, 0.9), 'light'] }]] });

const crumbsUnderTable = scene(
  { goal: '走到泰爾境內的一家門口', set: () => { indoors(0.9); thing('lowtable', pos(7.6), -2, { scale: at(0.56, 0.7), sink: 0.05 }); ['小孩子', '女孩'].forEach((name, i) => put(name, 7 + i * 1.6, { z: -2.3, face: 'sit', label: '', scale: 0.74 })); return { jesus: jesusAt(4.6, { left: true }), mother: put('敘利非尼基婦人', -0.4, { label: '婦人' }), dogs: [6.6, 8.6].map(k => new Beast('fox', pos(k), -0.7, { s: 0.5, sp: 1 })) }; },
    tell: s => [[24, 27, { '往泰爾': 'step', '的小女兒': [named(s.mother), come(s.mother, s.jesus, 'bow', 2)], '屬敘利腓尼基族': 'low', '讓兒女們先吃飽': [named(s.jesus), pic('breadbasket', 1.4, 3), 'breath'] }], [28, 30, { '狗在桌子底下': [() => s.dogs.forEach((dog, i) => bg(dog.go(pos(7.4) + i * 0.8, -1))), pic('bread', 1, 3), 'pop'], '因這句話': [shine(s.jesus), 'light'], '鬼已經離開你的女兒了': [board('你回去吧'), face(s.mother, 'pray'), rayUpon(s.mother, 0.7), 'harp', 'heart'], '見小孩子躺在床上': [pic('human:canaandaughter:down:sun', 1.7), 'chime'] }]] });

const beOpened = scene(
  { goal: '走到低加坡里的海邊', set: () => { shore('gold', { boats: [at(14.6, 18.4)] }); const people = crowd([3, 7], 6.4, { spacing: at(1, 1.05) }); people.look('side', true); return { jesus: jesusAt(2), deaf: put('聾子', 5, { left: true, face: 'glum', label: '耳聾舌結的人' }), people }; },
    tell: s => [[31, 34, { '耳聾舌結的人': [named(s.deaf), tone('still'), 'low'], '領他離開眾人': [go(s.deaf, 3.6), face(s.people, 'down'), 'step'], '探他的耳朵': [() => reachOut(s.jesus, s.deaf), pic('ear', 1.7, 3)], '望天歎息': [face(s.jesus, 'pray'), rayUpon(s.jesus, 0.7), 'breath'], '以法大': [board('以法大　開了吧', { seconds: 5 }), 'light', 'harp'] }], [35, 37, { '他的耳朵就開了': [cure(s.deaf, '看見了的人', 'pray'), sky('morning', 2), tone('light'), 'bird', 'flute', 'chime'], '說話也清楚了': [after(0.4, 'horn'), gleam(s.deaf, '#ffe2a0', 30, 1.7)], '他所做的事都好': [face(s.people, 'pray'), 'drum', 'harp'], '聾子': pic(['ear', 'mouth'], 1.7) }]] });

export const SCENES = [washedHands, fromWithin, crumbsUnderTable, beOpened];
