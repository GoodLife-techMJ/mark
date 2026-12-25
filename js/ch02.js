// 馬可福音第二章：拆了房頂；坐在稅關上；新皮袋；走過麥地
import { at, bg, cutawayHouse, grainField, later, thing } from './gospel.js';
import { after, board, crowd, face, gleam, jesusAt, named, one, pic, pos, put, ray, scene, shine, sky, tone, twelve } from './playbook.js';
import { indoors, shore, town } from './stages.js';
import { SKY } from './skies.js';

const throughTheRoof = scene(
  { goal: '走到擠滿人的房子前面', set: () => { const house = cutawayHouse({}, { centre: at(10.8, 11.4) }), jesus = jesusAt(3.2, { z: -1.7, face: 'side' }), listeners = crowd([3, 6], 6.6, { z: -1.6, spacing: at(0.8, 0.9), spread: 0.5 }), door = crowd([1, 4], -0.4, { z: -0.8, spacing: 0.9 }); jesus.p.x = house.hole - at(1.9, 2.4); listeners.look('side', true); return { house, jesus, listeners, door, critics: [put('文士', 9.6, { z: -2.2, face: 'sit', left: true })] }; },
    tell: s => [[1, 2, { '聽見他在房子裡': [named(s.jesus), 'step'], '沒有空地': [face(s.door, 'up'), 'drum'], '對他們講道': [shine(s.jesus), 'harp'] }],
      [3, 5, { '四個人抬來': [() => { s.four = s.house.above(['撒種的', '買賣人', '同伴', '僕人']); s.four.forEach(man => { man.a.birth(0.7); man.face('down'); }); }, 'step'], '因為人多，不得近前': 'low', '就把耶穌所在的房子': [() => s.house.open(), () => s.four.forEach(man => man.face('bow'))], '既拆通了': [() => { s.sick = s.house.lower(); }, face(s.listeners, 'up')], '見他們的信心': [face(s.jesus, 'side'), shine(s.jesus)], '你的罪赦了': [board('你的罪赦了'), 'light', 'harp'] }],
      [6, 12, { '心裡議論': [() => s.critics[0].named(2), face(s.critics, 'glum', true), 'low'], '耶穌心中知道': face(s.jesus, 'down'), '哪一樣容易呢': 'breath', '有赦罪的權柄': 'horn', '起來！拿你的褥子回家去吧': [() => { s.man = s.sick.rise('潔淨了的人', ''); gleam(s.man, '#ffe8b0', 40)(); }, board('起來！'), 'light', 'chime'], '立刻拿著褥子': [() => { const mat = thing('sleepmat', s.man.p.x, s.man.p.z, { scale: 0.5, y: 1.9 }); bg(s.man.go(s.man.p.x + 14, 0)); later(0.05, function carry() { mat.p.x = s.man.p.x; if (s.man.p.x < 30) later(0.03, carry); }); }, 'step'], '眾人都驚奇': [face(() => [...s.listeners, ...s.door, ...s.four], 'pray'), 'horn', tone('light')] }]] });

const taxBooth = scene(
  { goal: '走到海邊的稅關', set: () => { shore('morning', { boats: [at(15, 18.6)] }); thing('taxtable', pos(7), -1.2, { scale: 1 }); return { jesus: jesusAt(1.6), levi: put('稅吏馬太', 7.2, { z: -2, face: 'sit', label: '利未' }), men: twelve([1, 4], -1.6, { z: -2.2 }) }; },
    tell: s => [[13, 14, { '又出到海邊去': [named(s.jesus), 'step'], '利未坐在稅關上': [named(s.levi), 'clang'], '你跟從我來': [shine(s.jesus), board('你跟從我來'), 'light'], '他就起來': [face(s.levi, 'side', true), () => bg(s.levi.go(pos(3.4), -1.4)), 'step', 'flute'] }]] },
  { set: () => { indoors(1); thing('lowtable', pos(4.2), -1.9, { scale: at(0.66, 0.86), sink: 0.05 }); const guests = ['稅吏馬太', '買賣人', '彼得', '欠債的', '約翰'].slice(0, at(3, 5)).map((name, i) => put(name, [2.8, 5.8, 7, 1.6, 8.2][i], { z: -2.2, face: 'sit', label: name === '稅吏馬太' ? '利未' : '' })); return { jesus: jesusAt(4.3, { z: -2.4, face: 'sit' }), guests, critics: ['文士', '法利賽人'].slice(0, at(1, 2)).map((name, i) => put(name, 9.2 + i, { left: true, face: 'glum' })) }; },
    tell: s => [[15, 17, { '在利未家裡坐席': [named(s.jesus), 'harp'], '好些稅吏和罪人': named(s.guests[0]), '法利賽人中的文士': [named(s.critics[0]), 'low'], '健的人用不著醫生': [shine(s.jesus), 'chime'], '乃是召罪人': [board('來召罪人'), one(s.guests, 0.3, man => gleam(man, '#ffe8b0', 10)), 'heart', 'light'] }]] });

const newWineskin = scene(
  { goal: '走到眾人中間', set: () => { town('gold'); return { jesus: jesusAt(4.4, { face: 'down' }), askers: [put('長老', 7, { left: true, label: '' }), put('法利賽人', 8.4, { left: true, label: '' })], men: twelve([2, 4], 0) }; },
    tell: s => [[18, 20, { '當下，約翰的門徒': 'breath', '你的門徒倒不禁食': [face(s.men, 'down'), 'low'], '新郎和陪伴之人': [named(s.jesus), pic(['winecup', 'breadbasket', 'winecup'], 1.4), 'flute'], '新郎要離開他們': [sky('dusk', 3), 'low'] }], [21, 22, { '新布': [pic(['robe', 'mantle'], 1.6), 'breath'], '新酒裝在舊皮袋裡': [pic('newwineskin:old', 1.8, 3), 'thud', 'splash'], '新酒裝在新皮袋裡': [after(1, pic('newwineskin', 1.8, 4)), board('新皮袋'), 'chime', sky('gold', 2)] }]] });

const grainOnSabbath = scene(
  { goal: '走進麥地', set: () => { grainField({ ...SKY.morning }, { wheat: [[-10, 34]] }); const jesus = jesusAt(4), men = twelve([3, 6], -0.6); return { jesus, men, critics: ['法利賽人', '年輕的法利賽人'].map((name, i) => put(name, 7.6 + i * 1.3, { left: true })) }; },
    tell: s => [[23, 26, { '從麥地經過': [named(s.jesus), 'step', 'wind'], '掐了麥穗': [face(s.men, 'bow'), pic('wheat:2', 1.6, 3), 'pop'], '法利賽人對耶穌說': [named(s.critics[0]), 'low'], '大衛和跟從他的人': [pic(['human:davidking:down:azure', 'bread'], 1.7), 'harp'] }], [27, 28, { '安息日是為人設立的': [board('安息日是為人設立的'), shine(s.jesus), 'light', gleam(s.men, '#ffe2a0', 8)], '安息日的主': [ray(4, 0.7), face(s.critics, 'down', true), 'horn', 'harp'] }]] });

export const SCENES = [throughTheRoof, taxBooth, newWineskin, grainOnSabbath];
