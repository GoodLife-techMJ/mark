// 馬可福音第一章：預備道路；天裂開了；撇下網；有權柄的話；全城的人；我肯
import { at, bg, boatAt, castOut, doveDescends, later, lieDown, multitude, netOver, reachOut, synagogue, thing, wade } from './gospel.js';
import { after, board, come, count, crowd, cure, dim, face, gleam, go, jesusAt, named, off, one, pic, put, ray, rayUpon, scene, shake, shine, sky, tone, twelve } from './playbook.js';
import { indoors, river, road, shore, town, wilderness } from './stages.js';

const wayPrepared = scene(
  { goal: '走進曠野', set: () => { wilderness('dawn', { mood: 'still' }); return { isaiah: put('以賽亞', 5.4, { face: 'down' }) }; },
    tell: s => [[1, 3, { '福音的起頭': [board('福音的起頭'), 'horn', 'light'], '先知以賽亞': [named(s.isaiah), pic('scroll')], '在曠野有人聲喊著': ['wind', ray(8, 0.3)], '修直他的路': ['step', sky('morning', 3)] }]] },
  { set: () => { river('morning'); const john = put('施洗約翰', 4.6, { face: 'side' }), people = crowd([4, 8], 6.4, { spacing: at(0.9, 1.1) }); people.look('side', true); return { john, people }; },
    tell: s => [[4, 8, { '約翰來了': [named(s.john), 'drum'], '都出去到約翰那裡': ['step', face(s.people, 'up')], '承認他們的罪': [face(s.people, 'bow'), 'splash'], '駱駝毛的衣服': pic(['locust', 'jar'], 1.4), '給他解鞋帶': [face(s.john, 'bow'), 'low'], '聖靈給你們施洗': [board('用聖靈施洗'), ray(4.6, 0.7), 'light', 'harp'] }]] });

const heavenTorn = scene(
  { goal: '走到約旦河邊', set: () => { river('morning', { env: { hemiI: 1.2 } }); const jesus = jesusAt(5.6), john = put('施洗約翰', 3.8); [jesus, john].forEach(person => bg(wade(person, person.p.x))); return { jesus, john }; },
    tell: s => [[9, 11, { '從加利利的拿撒勒來': [named(s.jesus), 'step'], '受了約翰的洗': [face(s.jesus, 'bow'), 'splash'], '看見天裂開了': [() => doveDescends(s.jesus), shake(0.1, 1), 'thunder', sky('glory', 3)], '從天上來': [board('你是我的愛子'), 'horn', 'light', tone('light')] }]] },
  { set: () => { wilderness('ember', { mood: 'hold' }); const jesus = jesusAt(5, { face: 'sit' }); [['beast:lion', 1.4], ['beast:goat', 7.6], ['beast:wolf', 9.2]].forEach(([art, k], i) => thing(art, at(7, 7) + k * at(0.75, 1), -2.4 - i % 2 * 0.5, { scale: 0.9 })); return { jesus }; },
    tell: s => [[12, 13, { '耶穌催到曠野裡去': [named(s.jesus), 'wind'], '四十天': [count('在曠野', 0, 40, '天', 2), 'low'], '與野獸同在一處': 'rumble', '天使來伺候他': [rayUpon(s.jesus, 0.8), gleam(s.jesus, '#ffffff', 40), 'harp', sky('dawn', 3)] }]] });

const leftTheirNets = scene(
  { goal: '走到加利利的海邊', set: () => { shore('morning', { boats: [] }); const jesus = jesusAt(3), pair = [put('彼得', 7, { left: true, label: '西門' }), put('安得烈', 8.4, { left: true })]; pair.forEach(man => netOver(man)); return { jesus, pair }; },
    tell: s => [[14, 18, { '宣傳　神的福音': [named(s.jesus), 'harp'], '日期滿了': [board('　神的國近了'), 'horn'], '在海裡撒網': [named(s.pair), 'splash'], '來跟從我': [shine(s.jesus), 'light'], '就立刻捨了網': [after(0.2, 'step'), go(s.pair, 4.6)] }]] },
  { set: () => { shore('gold', { boats: [] }); const boat = boatAt(at(13.4, 15), { crew: [['雅各', -1.2, 'side', true], ['約翰', 0], ['西庇太', 1.3, 'side', true]] }); return { boat, jesus: jesusAt(3), pair: twelve(2, 0) }; },
    tell: s => [[19, 20, { '在船上補網': one(s.boat.crew, 0.5, man => () => man.named(2)), '隨即招呼他們': [shine(s.jesus), 'light'], '就把父親西庇太': [() => s.boat.crew.slice(0, 2).forEach((man, i) => bg(s.boat.land(man, at(11.4, 12.4) + i * 1.1))), 'step'], '跟從耶穌去了': 'flute' }]] });

const withAuthority = scene(
  { goal: '走進迦百農的會堂', set: () => { synagogue(); const jesus = jesusAt(4, { face: 'down' }), people = crowd([4, 9], 6.2, { z: -2, spacing: at(0.95, 1.05) }), man = put('被鬼附的', 8.4, { z: -0.6, face: 'glum', label: '' }); people.look('side', true); return { jesus, people, man }; },
    tell: s => [[21, 25, { '進了會堂教訓人': [named(s.jesus), 'harp'], '很希奇他的教訓': face(s.people, 'up'), '被污鬼附著': [() => s.man.named(2), dim(0.8, 0.7), 'low', shake(0.06, 1)], '拿撒勒人耶穌': [face(s.man, 'side', true), 'rumble'], '不要作聲': [shine(s.jesus, 1.4), board('不要作聲，出來吧'), 'horn'] }], [26, 28, { '大聲喊叫': [() => castOut(s.man, '看見了的人'), 'wind'], '眾人都驚訝': [face(s.people, 'pray'), dim(1.12, 1.2), 'chime'], '用權柄吩咐污鬼': 'light', '傳遍了加利利': ['drum', pic(['boxhouse', 'boxhouse', 'boxhouse'], 1.2)] }]] });

const wholeCity = scene(
  { goal: '走進西門的家', set: () => { indoors(0.94); const mother = put('彼得的岳母', 6.4, { label: '岳母' }); lieDown(mother); return { mother, jesus: jesusAt(3.4), men: twelve([2, 3], 7.6, { names: ['彼得', '安得烈', '雅各'], left: true }) }; },
    tell: s => [[29, 31, { '西門的岳母正害熱病': ['low', () => s.men[0].named(2)], '拉著她的手': [() => reachOut(s.jesus, s.mother), 'light'], '熱就退了': cure(s.mother, null, 'up'), '她就服事他們': [pic(['breadbasket', 'jar'], 1.3), 'flute'] }]] },
  { set: () => { town('ember', 'lake', { mood: 'rest' }); const jesus = jesusAt(3, { face: 'side' }), sick = crowd([5, 11], 4.8, { spacing: at(0.95, 1.05), z: -1.2 }); sick.look('glum', true); return { jesus, sick }; },
    tell: s => [[32, 34, { '日落的時候': sky('night', 4, { hemiI: 1.05 }), '合城的人都聚集': ['step', 'drum'], '耶穌治好了許多': [one(s.sick, 0.35, man => () => { gleam(man, '#ffe8b0', 10)(); man.face('pray'); }), shine(s.jesus, 1.4, 4), 'light', 'harp'], '不許鬼說話': 'low' }]] },
  { set: () => { wilderness({ top: '#0c1440', mid: '#2c3468', bot: '#6c5c80', fog: '#3c4070', stars: 1, hemiI: 0.96, keyI: 1 }, { mood: 'night' }); const jesus = jesusAt(5.4, { face: 'bow', glow: 0.4 }); return { jesus, men: twelve([2, 4], -7, { speed: 3.6 }) }; },
    tell: s => [[35, 39, { '天未亮的時候': ['breath', tone('still')], '在那裡禱告': [rayUpon(s.jesus, 0.5), 'harp'], '同伴追了他去': [go(s.men, 1), 'step', sky('dawn', 5)], '眾人都找你': named(s.men[0]), '我們可以往別處去': [face(s.jesus, 'side', true), shine(s.jesus)], '加利利': [go(s.jesus, 12), 'drum'] }]] });

const iWill = scene(
  { goal: '走到路上', set: () => { road('gold', 'mount'); return { jesus: jesusAt(3.6), leper: put('長大痲瘋的', 9.6, { face: 'glum', left: true }) }; },
    tell: s => [[40, 42, { '一個長大痲瘋的': [named(s.leper), come(s.leper, s.jesus)], '你若肯': 'breath', '耶穌動了慈心': [shine(s.jesus), 'heart'], '伸手摸他': [() => reachOut(s.jesus, s.leper), board('我肯，你潔淨了吧'), 'light'], '大痲瘋即時離開他': cure(s.leper, '潔淨了的人', 'pray') }], [43, 45, { '去把身體給祭司察看': 'low', '那人出去': [off(s.leper, 1), 'drum'], '只好在外邊曠野地方': [go(s.jesus, 6), 'wind'], '人從各處都就了他來': [() => { const people = multitude(at(4, 8), at(15, 19), { speed: 2.6 }); people.forEach((man, i) => bg(man.go(at(11, 12.4) + i * at(0.9, 1.1), man.p.z))); later(3, () => people.look('side', true)); }, 'step', 'flute'] }]] });

export const SCENES = [wayPrepared, heavenTorn, leftTheirNets, withAuthority, wholeCity, iWill];
