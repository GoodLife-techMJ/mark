// 馬可福音第十四章：打破玉瓶；一間大樓；立約的血；橄欖山；阿爸，父啊；親嘴；大祭司的院子；雞叫兩遍
import { Actor, SKY, at, bg, councilHall, holding, later, sparkle, thing, vanish, village } from './gospel.js';
import { after, board, cry, dim, dusty, face, gleam, go, jesusAt, leave, named, off, one, pic, pos, put, ray, rayUpon, scene, shake, shine, sky, tone, twelve } from './playbook.js';
import { arrestParty, council, courtyard, lastSupper, oliveGarden } from './passion.js';
import { country, indoors } from './stages.js';

const brokenJar = scene(
  { goal: '走進伯大尼的一家', set: () => { councilHall({ centre: 10.4 }); return { chiefs: ['祭司長', '文士'].map((name, i) => put(name, 4 + i * 1.8, { left: i > 0 })) }; },
    tell: s => [[1, 2, { '過兩天是逾越節': 'low', '用詭計捉拿耶穌': [named(s.chiefs), face(s.chiefs, 'down'), dim(0.7, 0.6), 'rumble'] }]] },
  { set: () => { indoors(1); thing('lowtable', pos(6), -1.9, { scale: at(0.66, 0.8), sink: 0.05 }); const jesus = jesusAt(5, { z: -0.9, face: 'sit' }), guests = twelve([2, 4], 7.4, { names: ['約翰', '猶大', '安得烈', '腓力'], left: true }), woman = put('拿香膏的女人', 0.2, { z: -0.6, label: '女人' }); woman.jar = holding(woman, 'alabaster', { dx: 0.36, dy: 0.7, scale: 0.62 }); return { jesus, guests, woman }; },
    tell: s => [[3, 5, { '一玉瓶至貴的真哪噠香膏': [named(s.woman), go(s.woman, 3.8), 'step'], '打破玉瓶': [() => { s.woman.jar.setArt('alabaster:open'); for (let i = 0; i < 8; i++) later(i * 0.24, () => sparkle(s.jesus, i % 2 ? '#ffe8a8' : '#fff6d8', 10, 1.5)); }, 'crack', 'light', 'flute', tone('light')], '有幾個人心中很不喜悅': [face(s.guests, 'glum', true), 'low'], '三十多兩銀子': [pic('silvercoins', 1.4, 3), 'clang'] }],
      [6, 9, { '由她吧': [named(s.jesus), 'drum'], '一件美事': [board('一件美事'), rayUpon(s.woman, 0.6), 'heart', 'harp'], '她所做的，是盡她所能的': gleam(s.woman, '#ffe8b0', 24), '安葬': [dim(0.8, 0.7), 'low'], '普天之下': [dim(1, 0.9), 'horn', face(s.woman, 'down')] }]] },
  { set: () => { councilHall({ centre: 10.4 }); const coins = thing('silvercoins', pos(4.6), -0.6, { y: -9, scale: 0.7, sink: 0 }); return { coins, judas: put('猶大', 2), chiefs: ['祭司長', '長老'].map((name, i) => put(name, 6.4 + i * 1.5, { left: true, z: -1.5 })) }; },
    tell: s => [[10, 11, { '加略人猶大': [named(s.judas), 'low'], '應許給他銀子': [() => { s.coins.p.y = 0.75; sparkle(s.coins, '#d8e4f4', 20, 0.4); }, 'clang'], '得便': [face(s.judas, 'glum'), dim(0.6, 0.5), 'rumble'] }]] });

const largeUpperRoom = scene(
  { goal: '走進耶路撒冷城', set: () => { village({ ...SKY.gold, place: 'salem' }, { mood: 'city', well: 15 }); const porter = put('鄉下人', 6.6, { left: false, label: '拿著一瓶水的人', speed: 1.2 }); holding(porter, 'jar', { dx: 0.1, dy: 1.5, scale: 0.6 }); return { porter, two: twelve(2, 1, { names: ['彼得', '約翰'], speed: 1.2 }) }; },
    tell: s => [[12, 15, { '打發兩個門徒': [named(s.two), 'step'], '拿著一瓶水': [named(s.porter), 'splash'], '你們就跟著他': [go(s.porter, 10), go(s.two, 6), 'step', 'flute'], '一間大樓': [pic(['lowtable', 'oillamp'], 1.6), 'chime'] }]] },
  { set: () => { const room = lastSupper({ names: ['彼得', '約翰'] }); room.jesus.a.mesh.visible = false; room.jesus.light.k = 0; return room; },
    tell: s => [[16, 16, { '進了城': 'step', '預備了逾越節的筵席': [face(s.men, 'down'), pic(['bread', 'winecup', 'bread'], 1.4), 'harp'] }]] });

const covenantBlood = scene(
  { goal: '天黑了，走進樓上的房間', stand: { lane: 2.3 }, set: () => lastSupper(),
    tell: s => [[17, 21, { '和十二個門徒都來了': [named(s.jesus), 'harp'], '有一個與我同吃的人要賣我': [face(s.men, 'down'), tone('grief'), 'low'], '一個一個地問他': [one(s.men, 0.35, man => () => man.face('side', man.p.x > 10.4)), 'breath'], '同我蘸手在盤子裡': 'pop', '那人不生在世上倒好': dim(0.66, 0.5) }],
      [22, 26, { '拿起餅來': [() => s.bread.show(), dim(1, 0.9), 'harp'], '這是我的身體': [board('這是我的身體'), () => s.share(), after(0.4, () => s.bread.remove()), ray('centre', 0.6), 'light', tone('still')], '又拿起杯來': [() => s.cup.show(), 'chime'], '這是我立約的血': [board('立約的血'), shine(s.jesus, 1.4, 5), 'heart', 'light'], '喝新的那日子': 'star', '他們唱了詩': [face(s.men, 'up'), 'flute', 'harp'] }]] });

const mountOfOlives = scene(
  { goal: '夜裡，走上橄欖山', set: () => { country({ ...SKY.night, stars: 1.4 }, 'salem', { mood: 'night', hill: 1.6 }); return { jesus: jesusAt(6, { left: true }), men: twelve([3, 6], 0) }; },
    tell: s => [[27, 31, { '我要擊打牧人': [named(s.jesus), pic(['staff', 'beast:sheep', 'beast:sheepb'], 1.3), 'sheep', 'low'], '往加利利去': [ray(8, 0.4), 'light'], '我總不能': [() => s.men[0].named(2), 'drum'], '雞叫兩遍以先': [pic(['rooster', 'rooster'], 1.4), 'low'], '眾門徒都是這樣說': [face(s.men, 'up'), 'breath'] }]] });

const abbaFather = scene(
  { goal: '走進客西馬尼', set: () => oliveGarden(),
    tell: s => [[32, 36, { '名叫客西馬尼': board('客西馬尼', { tone: 'stone' }), '就驚恐起來': [named(s.jesus), face(s.jesus, 'glum'), 'low'], '幾乎要死': [face(s.men, 'down'), 'harp'], '俯伏在地': [go(s.jesus, 7, { pose: 'bow', left: false }), 'step'], '阿爸！父啊': [board('阿爸！父啊！', { seconds: 5 }), ray(7, 0.5), tone('still'), 'harp'], '求你將這杯撤去': [pic('winecup', 1.5, 4), 'breath'], '只要從你的意思': [ray(7, 0.7), 'light'] }],
      () => s.sleep(),
      [37, 40, { '見他們睡著了': [go(s.jesus, 4.4, { left: true }), 'step', 'breath'], '不能警醒片時嗎': [() => s.men[0].wake('sit'), 'low'], '肉體卻軟弱了': 'low', '耶穌又去禱告': [go(s.jesus, 7, { pose: 'bow', left: false }), 'harp'], '他們的眼睛甚是困倦': 'breath' }],
      [41, 42, { '時候到了': [face(s.jesus, 'up'), () => s.wake('down'), 'horn'], '起來！我們走吧': [face(s.jesus, 'side', false), shine(s.jesus, 1.2), 'drum'] }]] });

const theKiss = scene(
  { goal: '看見火把從遠處過來', set: () => { const garden = oliveGarden({ men: at(2, 4), names: ['約翰', '彼得', '雅各', '安得烈'], mood: 'war' }), judas = put('猶大', at(11.6, 13.8), { left: true, speed: 1.8 }), youth = put('披麻布的少年人', -1.4, { z: -1.8 }); return { ...garden, judas, youth, band: arrestParty() }; },
    tell: s => [[43, 46, { '猶大來了': [named(s.judas), go(s.judas, 6.6), () => s.band.forEach((man, i) => bg(man.go(at(13, 13.8) + i * at(0.75, 1.1), man.p.z, 'side', true))), 'drum', 'step'], '我與誰親嘴': 'low', '便與他親嘴': [go(s.judas, 4.8), named(s.jesus), 'breath'], '下手拿住他': [() => s.band.slice(0, 2).forEach((man, i) => bg(man.go(at(11.4, 11.8) + i * 0.8, -0.8, 'side', true))), 'thud', 'clang'] }],
      [47, 50, { '拔出刀來': [pic('swordblade', 1.8, 2.4), 'clang', shake(0.08, 1)], '如同拿強盜': [face(s.jesus, 'side'), 'low'], '應驗經上的話': [pic('scroll', 1.6, 3), 'harp'], '門徒都離開他': [off(s.men, -1, 4.6), dusty(0, 5, 24), tone('grief'), dim(0.6, 0.5), 'step'] }],
      [51, 52, { '有一個少年人': [named(s.youth), go(s.youth, 1.6), 'step'], '他卻丟了麻布': [() => { const cloth = new Actor('gravecloth', s.youth.p.x, s.youth.p.z + 0.4, { scale: 0.5, shadow: false }); bg(vanish(s.youth, 0.4)); }, 'wind', 'low'] }]] });

const heKeptSilent = scene(
  { goal: '跟著走進大祭司的院子', set: () => council(),
    tell: s => [[53, 59, { '帶到大祭司那裡': [named(s.chief), 'low'], '彼得遠遠地跟著': 'step', '尋找見證': [() => s.witnesses[0].named(2), 'low'], '我們聽見他說': 'rumble', '不是人手所造的': [pic('secondtemple', 2.4), 'crack'], '各不相合': [face(s.witnesses, 'glum'), 'breath'] }],
      [60, 65, { '你甚麼都不回答嗎': [face(s.chief, 'up'), 'drum'], '耶穌卻不言語': [face(s.jesus, 'down'), named(s.jesus), tone('still'), 'breath'], '你是那當稱頌者的兒子': 'low', '我是': [board('我是', { seconds: 5 }), rayUpon(s.jesus, 0.8), 'light', 'horn'], '撕開衣服': [face(s.chief, 'pray'), 'wind', 'rumble'], '定他該死的罪': [dim(0.42, 0.3), 'thunder'], '吐唾沫在他臉上': [leave(s.witnesses, 0.8), face(s.jesus, 'down'), tone('grief'), 'low'] }, 4]] });

const crowedTwice = scene(
  { goal: '走到院子的火堆旁邊', set: () => courtyard(sky => village({ ...sky, place: 'salem' }, { mood: 'night', well: null })),
    tell: s => [[66, 68, { '大祭司的一個使女': [named(s.maid), 'step'], '見彼得烤火': [() => s.peter.named(2), 'crackle'], '彼得卻不承認': [face(s.peter, 'side', true), 'low'], '雞就叫了': [() => s.crow()] }], [69, 72, { '這也是他們一黨的': [face(s.others, 'up'), 'low'], '你真是他們一黨的': [face(s.others, 'side', true), 'drum'], '發咒起誓': [face(s.peter, 'up'), 'rumble'], '立時雞叫了第二遍': [() => s.crow(), sky('dawn', 5, { stars: 0.5 })], '彼得想起耶穌對他所說的話': [face(s.peter, 'glum'), ray(3.6, 0.2), 'breath'], '就哭了': [face(s.peter, 'bow'), cry(s.peter, 8), tone('grief'), 'harp'] }, 5]], close: 2.4 });

export const SCENES = [brokenJar, largeUpperRoom, covenantBlood, mountOfOlives, abbaFather, theKiss, heKeptSilent, crowedTwice];
