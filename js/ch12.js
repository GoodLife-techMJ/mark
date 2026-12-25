// 馬可福音第十二章：葡萄園；該撒的物；活人的神；第一要緊的；大衛的子孫；兩個小錢
import { CENTRE, SKY, at, later, portico, templeMount, thing, treasury, vineyard } from './gospel.js';
import { after, board, crowd, dim, face, gleam, go, jesusAt, leave, named, off, pic, pos, put, ray, rayUpon, scene, sky, tone, twelve } from './playbook.js';

const theVineyard = scene(
  { goal: '走進葡萄園', set: () => { vineyard({ ...SKY.morning }, { mood: 'land' }); thing('watchtower', pos(9.4), -3.4, { scale: 0.7 }); thing('winepress', pos(6.6), -1.6, { scale: 0.7 }); return { owner: put('家主', 2.4), tenants: ['同伴', '做工的', '買賣人'].map((name, i) => put(name, 5.4 + i * 1.3, { left: true, label: i ? '' : '園戶' })), servant: put('僕人', -1.6, { face: 'side' }), son: put('兒子', -2.4, { label: '愛子' }) }; },
    tell: s => [[1, 5, { '栽了一個葡萄園': [named(s.owner), 'dig'], '蓋了一座樓': 'chop', '往外國去了': [off(s.owner, -1), 'step'], '打發一個僕人': [go(s.servant, 3.6), named(s.tenants[0]), 'step'], '叫他空手回去': [off(s.servant, -1, 3), 'low'], '又打發好些僕人去': [dim(0.7, 0.6), 'low'] }], [6, 9, { '是他的愛子': [go(s.son, 3.2), named(s.son), rayUpon({ p: { x: pos(3.2) } }, 0.5), 'harp'], '這是承受產業的': [face(s.tenants, 'down', true), 'low'], '他，殺了': [leave(s.son), dim(0.36, 0.3), tone('grief'), 'low'], '將葡萄園轉給別人': [sky('morning', 3), off(s.tenants, 1, 3), 'horn'] }]] },
  { set: () => { portico({ centre: CENTRE }); const stone = thing('hallstone:1', pos(6), -1.2, { scale: 1 }); return { stone, jesus: jesusAt(3.4), leaders: ['祭司長', '長老'].map((name, i) => put(name, 8 + i * 1.3, { left: true })) }; },
    tell: s => [[10, 12, { '匠人所棄的石頭': [named(s.jesus), 'thud'], '房角的頭塊石頭': [gleam(s.stone, '#ffe08a', 40, 0.8), ray(6, 0.7), 'light', 'harp'], '想要捉拿他': [named(s.leaders[0]), 'low'], '離開他走了': [off(s.leaders, 1), 'step'] }]] });

const caesarsThings = scene(
  { goal: '走到殿的院子', set: () => { templeMount({ ...SKY.noon }, { temple: at(12.4, 14.6), mood: 'hold' }); return { jesus: jesusAt(3.4), askers: ['法利賽人', '長老', '年輕的法利賽人'].slice(0, at(2, 3)).map((name, i) => put(name, 5.8 + i * 1.3, { left: true, label: i === 1 ? '希律黨的人' : undefined })) }; },
    tell: s => [[13, 15, { '希律黨的人': [named(s.askers), 'step'], '納稅給該撒': [pic('romaneagle', 1.8, 3), 'low'], '知道他們的假意': [named(s.jesus), 'breath'], '拿一個銀錢來': [pic('denarius', 1.7), 'clang'] }], [16, 17, { '這像和這號': pic('denarius', 1.8), '神的物當歸給　神': [board('　神的物當歸給　神'), ray(3.4, 0.8), 'light', 'horn', 'harp'], '就很希奇他': face(s.askers, 'pray') }]] });

const godOfTheLiving = scene(
  { goal: '走到撒都該人旁邊', set: () => { portico({ centre: CENTRE }); return { jesus: jesusAt(3.4), askers: ['撒都該人', '撒都該人', '撒都該人'].slice(0, at(2, 3)).map((name, i) => put(name, 6 + i * 1.3, { left: true })) }; },
    tell: s => [[18, 23, { '撒都該人常說沒有復活': [named(s.askers[0]), 'low'], '有弟兄七人': [pic(Array(at(4, 7)).fill('human:man:down:clay'), at(1.4, 1.5)), 'breath'], '第二個娶了她': 'pop', '是哪一個的妻子呢': [pic('human:woman:down:teal', 1.8), 'low'] }], [24, 27, { '不明白聖經': [named(s.jesus), pic('scroll', 1.7), 'horn'], '像天上的使者': [pic('human:angel:down:light', 1.9), 'light'], '荊棘篇': [pic('thornbush', 1.9, 3), 'crackle'], '我是亞伯拉罕的　神': [pic(['human:abraham:down:wool', 'human:elder:down:moss', 'human:father:down:sky'], 1.7), 'harp'], '乃是活人的　神': [board('是活人的　神'), ray(3.4, 0.8), sky('glory', 2), 'light', 'horn'] }]] });

const mostImportant = scene(
  { goal: '走到文士旁邊', set: () => { templeMount({ ...SKY.gold }, { temple: at(9.8, 8.4), mood: 'light' }); return { jesus: jesusAt(4), scribe: put('文士', 6, { left: true }), people: crowd([2, 6], 8, { z: -2.2 }) }; },
    tell: s => [[28, 31, { '有一個文士來': [named(s.scribe), 'step'], '哪是第一要緊的呢': 'breath', '主─我們　神是獨一的主': [named(s.jesus), board('主是獨一的主'), 'horn', ray(4, 0.8)], '盡心': [pic(['heart', 'flameless'].slice(0, 1), 1.8), 'heart'], '要愛人如己': [board('要愛人如己'), pic(['human:man:down:clay', 'heart', 'human:woman:down:teal'], 1.6), 'light', 'harp', tone('light')] }], [32, 34, { '實在不錯': [face(s.scribe, 'up'), 'chime'], '你離　神的國不遠了': [rayUpon(s.scribe, 0.7), 'light', 'flute'], '沒有人敢再問他甚麼': [face(s.people, 'down'), 'breath'] }]] });

const davidsLord = scene(
  { goal: '走進廊子聽他教訓人', set: () => { portico({ centre: CENTRE }); const people = crowd([4, 9], 5, { z: -1.6, spacing: at(1, 1.05) }); people.look('side', true); return { jesus: jesusAt(3), people, scribe: put('文士', 10.4, { left: true, hidden: true, garb: 'royal' }) }; },
    tell: s => [[35, 37, { '基督是大衛的子孫': [named(s.jesus), pic('human:davidking:down:azure', 1.9), 'harp'], '你坐在我的右邊': [pic(['throne', 'human:davidking:down:azure'], 1.7), 'horn'], '眾人都喜歡聽他': [face(s.people, 'up'), 'flute'] }], [38, 40, { '穿長衣遊行': [() => s.scribe.appear(0.8), named(s.scribe), go(s.scribe, 7), 'step'], '筵席上的首座': [pic(['spread', 'winecup'], 1.5), 'low'], '侵吞寡婦的家產': [pic('human:othermary:down:plum', 1.8), dim(0.7, 0.6), 'low'], '更重的刑罰': [face(s.scribe, 'glum'), 'rumble'] }]] });

const twoSmallCoins = scene(
  { goal: '走到殿裡的銀庫', set: () => { portico({ centre: CENTRE }); const chests = treasury([5, 7, 9].map(pos)), jesus = jesusAt(1.8, { face: 'sit' }), men = twelve([1, 3], -0.6, { z: -2.2 }), rich = ['少年人', '管事的'].map((name, i) => put(name, 10.6 + i * 1.4, { left: true, label: '財主', garb: ['royal', 'plum'][i] })), widow = put('窮寡婦', 11.4, { left: true, face: 'glum', speed: 1.7 }); return { chests, jesus, men, rich, widow }; },
    tell: s => [[41, 42, { '對銀庫坐著': [named(s.jesus), 'breath'], '有好些財主': [go(s.rich, 5.8, { gap: 2.2 }), named(s.rich), after(1.8, () => { s.chests.drop(s.rich[0], 0, 'goldring', { loud: true }); s.chests.drop(s.rich[1], 1, 'goldring', { loud: true }); }), 'clang'], '有一個窮寡婦來': [off(s.rich, 1, 2.6), go(s.widow, 7.8), named(s.widow), tone('still'), 'step'], '兩個小錢': [() => { later(0.2, () => s.chests.drop(s.widow, 1)); later(1.1, () => s.chests.drop(s.widow, 1)); }, 'breath'] }],
      [43, 44, { '叫門徒來': [face(s.jesus, 'side'), face(s.men, 'side'), 'step'], '比眾人所投的更多': [rayUpon(s.widow, 0.9, 0.8), board('比眾人所投的更多', { small: true }), gleam(s.widow, '#ffe08a', 30), 'light', 'harp'], '把她一切養生的都投上了': [pic(['lepton', 'lepton'], 1.1, 5), () => s.widow.face('pray'), 'heart', 'horn', tone('light')] }]] });

export const SCENES = [theVineyard, caesarsThings, godOfTheLiving, mostImportant, davidsLord, twoSmallCoins];
