// 馬可福音第十五章：猶太人的王；紫袍；三個十字架；遍地都黑暗了；細麻布
import { SKY, at, bearCross, bg, holding, praetorium, recast, templeVeil } from './gospel.js';
import { after, board, cry, dim, face, go, jesusAt, named, pic, put, ray, rayUpon, scene, shake, sky, tone } from './playbook.js';
import { burialGarden, judgement, theHill } from './passion.js';
import { road } from './stages.js';

const kingOfTheJews = scene(
  { goal: '一早，走進巡撫的衙門', set: () => judgement(),
    tell: s => [[1, 5, { '大家商議': [face(s.chiefs, 'down'), 'low'], '解去交給彼拉多': [named(s.jesus), 'step'], '你是猶太人的王嗎': [named(s.pilate), 'drum'], '你說的是': 'harp', '耶穌仍不回答': [face(s.jesus, 'down'), tone('still'), 'breath'] }],
      [6, 11, { '名叫巴拉巴': [pic('human:barabbas:down:sack', 1.9), 'low'], '照常例': face(s.people, 'up'), '是因為嫉妒': 'breath', '挑唆眾人': [face(s.chiefs, 'side', true), 'rumble'] }],
      [12, 15, { '把他釘十字架': [face(s.people, 'pray'), shake(0.12, 1.8), 'drum', 'rumble'], '他做了甚麼惡事呢': [face(s.pilate, 'down'), 'breath'], '喊著說': [shake(0.18, 2), 'thunder'], '將耶穌鞭打了': [dim(0.36, 0.26, 1.6), tone('grief'), 'breath'], '釘十字架': [rayUpon(s.jesus, 0.4, 0.5), 'harp'] }]] });

const purpleRobe = scene(
  { goal: '走進衙門的院子', set: () => { praetorium({ centre: 10.4, seat: null, mood: 'grief', sky: { hemiI: 0.7, keyI: 0.6 } }); const jesus = jesusAt(5.2, { name: '被綁的耶穌', glow: 0.4, face: 'down' }), soldiers = ['兵丁', '第二個兵丁', '兵丁', '第二個兵丁'].slice(0, at(3, 4)).map((name, i) => put(name, [2, 7.6, 9, 0.6][i], { z: -1.2 - i % 2 * 0.5, label: '', left: i === 1 || i === 2 })); return { jesus, soldiers }; },
    tell: s => [[16, 20, { '叫齊了全營的兵': 'drum', '穿上紫袍': [() => recast(s.jesus, '穿朱紅袍的耶穌'), 'wind'], '用荊棘編做冠冕': [() => holding(s.jesus, 'thorncrown', { dx: 0, dy: 1.62, scale: 0.62 }), pic('thorncrown', 1.5, 3), 'low'], '猶太人的王啊': [face(s.soldiers, 'bow'), 'breath'], '打他的頭': [dim(0.4, 0.3), 'low'], '仍穿上他自己的衣服': [() => recast(s.jesus, '被綁的耶穌'), 'step'] }, 1]] },
  { set: () => { road('ash', 'salem', { mood: 'grief', env: { hemiI: 1.05 } }); return { jesus: jesusAt(5, { name: '被綁的耶穌', glow: 0.3, speed: 0.7 }), simon: put('古利奈人西門', 3, { speed: 0.7 }), boys: ['小孩子', '小孩子'].map((name, i) => put(name, 0.4 + i, { z: -1.8, scale: 0.76, label: ['亞力山大', '魯孚'][i], garb: ['sky', 'moss'][i], speed: 0.8 })), guards: ['兵丁', '第二個兵丁'].map((name, i) => put(name, 1.6 + i * 6, { z: -1.8, label: '', speed: 0.7 })) }; },
    tell: s => [[21, 21, { '有一個古利奈人西門': named(s.simon), '亞力山大': [named(s.boys), 'breath'], '背著耶穌的十字架': [() => { bearCross(s.simon); [s.jesus, s.simon, ...s.guards, ...s.boys].forEach(man => bg(man.go(man.p.x + at(1.6, 3), man.p.z))); }, 'creak', 'step', 'harp'] }]] });

const threeCrosses = scene(
  { goal: '遠遠地看見一座山', set: () => theHill(SKY.ash, { people: 0 }),
    tell: () => [[22, 27, { '髑髏地': [board('各各他', { tone: 'stone' }), 'low'], '沒藥調和的酒': 'breath', '釘他在十字架上': [ray('centre', 0.3), 'low'], '拈鬮分他的衣服': [pic('robe', 1.5, 3), 'pop'], '猶太人的王': [board('猶太人的王', { seconds: 6, tone: 'wood', y: at(9.6, 7.2) }), 'harp'], '兩個強盜': 'low' }]] },
  { set: () => theHill(SKY.ash),
    tell: s => [[29, 32, { '辱罵他': [face(s.people, 'side'), 'low'], '從十字架上下來吧': 'drum', '他救了別人': 'low', '叫我們看見，就信了': 'breath' }]] });

const wholeLandDark = scene(
  { goal: '走到山腳下，遠遠地站著', set: () => theHill(SKY.ash, { people: at(3, 7) }),
    tell: s => [[33, 37, { '遍地都黑暗了': [sky({ ...SKY.deepnight, top: '#04040a', mid: '#0a0a14', bot: '#14121c', fog: '#0c0c14', stars: 0, hemiI: 0.42, keyI: 0.3 }, 5), tone('void'), 'rumble', face(s.people, 'down')], '為甚麼離棄我': [board('為甚麼離棄我？', { seconds: 5, tone: 'stone', y: at(9.4, 7) }), 'harp'], '蘸滿了醋': 'breath', '氣就斷了': [() => ray('centre', 0.9, 0.7)(), after(2, () => tone(null)(), 'breath'), face(s.people, 'bow'), 'light'] }, 5]] },
  { set: () => templeVeil({ centre: 10.4 }), tell: s => [[38, 38, { '殿裡的幔子': 'wind', '從上到下裂為兩半': [() => s.tear(2.6), shake(0.24, 2.6)] }, 3]] },
  { set: () => theHill({ ...SKY.storm, hemiI: 0.8, keyI: 0.7 }, { people: 0, women: 3, officer: true }),
    tell: s => [[39, 41, { '對面站著的百夫長': named(s.captain), '這人真是　神的兒子': [board('這人真是　神的兒子', { small: true, seconds: 5, y: at(9.4, 7) }), face(s.captain, 'bow'), ray('centre', 0.8, 0.8), sky('dusk', 4), 'horn', 'harp'], '抹大拉的馬利亞': [named(s.women), cry(() => s.women[0], 4), 'flute'] }, 4]] });

const linenCloth = scene(
  { goal: '傍晚，走進園子', set: () => { const garden = burialGarden(); return { garden, joseph: put('亞利馬太的約瑟', 1.6), women: ['抹大拉的馬利亞', '那個馬利亞'].map((name, i) => put(name, i * 1.1 - 0.4, { z: -2.2, face: 'glum' })) }; },
    tell: s => [[42, 45, { '有亞利馬太的約瑟': [named(s.joseph), 'breath'], '他放膽進去見彼拉多': [face(s.joseph, 'up'), 'drum'], '彼拉多詫異': pic('human:pilate:down:linen', 1.9, 3) }], [46, 47, { '用細麻布裹好': [pic('gravecloth', 1.7), face(s.joseph, 'bow'), 'harp'], '安放在磐石中鑿出來的墳墓裡': [() => s.garden.shine(0.5), go(s.joseph, at(6, 5.4), { z: -2.2 }), 'low'], '又滾過一塊石頭來': [() => { s.garden.shine(0, 1); s.garden.roll(0, 2.6); }, 'rumble'], '安放他的地方': [face(s.women, 'sit'), cry(() => s.women[0], 5), 'flute'] }, 5]], close: 2.4 });

export const SCENES = [kingOfTheJews, purpleRobe, threeCrosses, wholeLandDark, linenCloth];
