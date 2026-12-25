// 福音書的人物表：叫名字就請他上場。每個人有固定的樣子和衣服顏色
// 人物的長相在 cast.js，衣服的顏色在這裡的 ROLES
import { Actor, P, R, above, bg, carry, glint, later, onUpdate, people, play, presence, talk, tween, vanish, wait } from './kit.js';
import { nameTag, showName } from './troupe.js';

const ROLES = {
  耶穌: ['jesus', 'robe'], 小孩耶穌: ['jesusboy', 'robe'], 復活的耶穌: ['jesusrisen', 'snow'], 發光的耶穌: ['jesusrisen', 'snow'], 穿朱紅袍的耶穌: ['jesusscarlet', 'robe'], 被綁的耶穌: ['jesusbound', 'robe'],
  約瑟: ['josephc', 'clay'], 馬利亞: ['mary', 'rose'], 主的使者: ['angel', 'light'], 博士: ['magus', 'royal'], 第二個博士: ['magusb', 'sun'], 第三個博士: ['magusc', 'lilac'], 施洗約翰: ['john', 'camelhair'],
  彼得: ['peter', 'teal'], 安得烈: ['andrew', 'sky'], 雅各: ['james', 'clay'], 約翰: ['johnapostle', 'moss'], 腓力: ['philip', 'ochre'], 巴多羅買: ['bartholomew', 'plum'], 多馬: ['thomas', 'ash'], 馬太: ['matthew', 'lilac'], 亞勒腓的兒子雅各: ['jamesyounger', 'wool'], 達太: ['thaddaeus', 'rose'], 奮銳黨的西門: ['simonzealot', 'iron'], 猶大: ['judas', 'dim'], 稅吏馬太: ['matthewtax', 'lilac'],
  希律: ['herod', 'crimson'], 分封的王希律: ['tetrarch', 'plum'], 希羅底: ['herodias', 'purple'], 希羅底的女兒: ['dancer', 'rose'], 亞基老: ['archelaus', 'crimson'],
  法利賽人: ['pharisee', 'ash'], 年輕的法利賽人: ['phariseeb', 'iron'], 年老的法利賽人: ['phariseec', 'plum'], 文士: ['scribe', 'wool'], 撒都該人: ['sadducee', 'linen'], 大祭司: ['highpriest', 'royal'], 祭司長: ['priest', 'linen'], 長老: ['judge', 'wool'], 管會堂的: ['ruler', 'moss'],
  彼拉多: ['pilate', 'linen'], 彼拉多的夫人: ['pilatewife', 'linen'], 百夫長: ['centurion', 'crimson'], 兵丁: ['legionary', 'clay'], 第二個兵丁: ['legionaryb', 'clay'],
  長大痲瘋的: ['leper', 'dim'], 潔淨了的人: ['healed', 'wool'], 癱子: ['paralytic', 'ochre'], 瞎子: ['blindman', 'dim'], 第二個瞎子: ['blindmanb', 'sack'], 看見了的人: ['seeing', 'sky'], 第二個看見了的人: ['seeingb', 'moss'], 被鬼附的: ['possessed', 'sack'], 第二個被鬼附的: ['possessedb', 'dim'],
  患血漏的女人: ['bleeding', 'plum'], 女孩: ['littlegirl', 'rose'], 迦南婦人: ['canaanite', 'crimson'], 迦南婦人的女兒: ['canaandaughter', 'sun'], 彼得的岳母: ['motherinlaw', 'wool'], 少年人: ['richyouth', 'royal'], 西庇太: ['zebedee', 'sky'], 西庇太兒子的母親: ['zebedeewife', 'clay'], 長大痲瘋的西門: ['simonleper', 'moss'], 拿香膏的女人: ['ointment', 'lilac'],
  抹大拉的馬利亞: ['magdalene', 'rose'], 那個馬利亞: ['othermary', 'wool'], 亞利馬太的約瑟: ['arimathea', 'linen'], 古利奈人西門: ['cyrene', 'sun'], 巴拉巴: ['barabbas', 'sack'], 作假見證的: ['falsewitness', 'dim'], 使女: ['servantgirl', 'wool'],
  撒種的: ['sower', 'ochre'], 家主: ['master', 'linen'], 兒子: ['son', 'linen'], 管事的: ['steward', 'moss'], 新郎: ['bridegroom', 'linen'], 童女: ['virgin', 'linen'], 買賣人: ['merchantman', 'teal'], 王: ['king', 'royal'], 欠債的: ['debtor', 'dim'], 同伴: ['debtorb', 'clay'], 坐監的: ['prisoner', 'sack'], 作客旅的: ['stranger', 'ash'], 小孩子: ['boy', 'sky'], 僕人: ['servant', 'ash'],
  聾子: ['debtorb', 'sack'], 窮寡婦: ['othermary', 'plum'], 父親: ['father', 'clay'], 睚魯: ['ruler', 'moss'], 睚魯的妻子: ['mother', 'teal'], 巴底買: ['blindman', 'dim'], 披麻布的少年人: ['youth', 'linen'], 穿白袍的少年人: ['angel', 'light'], 撒羅米: ['zebedeewife', 'clay'], 敘利非尼基婦人: ['canaanite', 'crimson'], 看門的: ['servant', 'moss'], 做工的: ['reaper', 'clay'], 鄉下人: ['man', 'moss'], 母親: ['mother', 'teal'], 老婦人: ['crone', 'plum'],
  摩西: ['moses', 'wool'], 以利亞: ['elijah', 'camelhair'], 大衛: ['davidking', 'azure'], 所羅門: ['solomon', 'royal'], 亞伯拉罕: ['abraham', 'wool'], 以賽亞: ['isaiah', 'wool'], 拉結: ['rachel', 'plum'], 南方的女王: ['queen', 'sun'], 約拿: ['jonah', 'sky'], 挪亞: ['noah', 'clay'],
};
// 同一個人在畫面上的名牌
const LABELS = {
  小孩耶穌: '耶穌', 復活的耶穌: '耶穌', 發光的耶穌: '耶穌', 穿朱紅袍的耶穌: '耶穌', 被綁的耶穌: '耶穌', 第二個博士: '博士', 第三個博士: '博士', 亞勒腓的兒子雅各: '雅各', 奮銳黨的西門: '西門', 稅吏馬太: '馬太', 分封的王希律: '希律', 希羅底的女兒: '女兒',
  睚魯的妻子: '妻子', 披麻布的少年人: '少年人', 穿白袍的少年人: '少年人', 敘利非尼基婦人: '婦人',
  年輕的法利賽人: '法利賽人', 年老的法利賽人: '法利賽人', 第二個兵丁: '兵丁', 潔淨了的人: '潔淨了', 第二個瞎子: '瞎子', 看見了的人: '看見了', 第二個看見了的人: '看見了', 第二個被鬼附的: '被鬼附的', 迦南婦人的女兒: '女兒', 彼得的岳母: '岳母', 西庇太兒子的母親: '母親', 長大痲瘋的西門: '西門', 拿香膏的女人: '女人', 那個馬利亞: '馬利亞', 亞利馬太的約瑟: '約瑟', 古利奈人西門: '西門', 彼拉多的夫人: '夫人',
};
export function cast(name, x, { z = -1.1, face = 'side', flip = false, garb, scale = 1, speed = 2.2, label = LABELS[name] || name, height = 2.35, hidden = false } = {}) {
  const [kind, cloth] = ROLES[name] || ['man', 'ochre'], person = people([[kind, x, z, garb || cloth, scale]], { sp: speed, ...(hidden ? { birth: 0.001 } : {}) })[0]; person.face(face, flip);
  person.tag = talk(label, above(person.p, height * scale)); person.named = (seconds = 2.8) => { showName(person.tag, seconds); return person; }; person.appear = (seconds = 1) => bg(person.a.birth(seconds)); person.leave = (seconds = 1) => bg(vanish(person, seconds)); return person;
}
// 換一個樣子（剪了頭髮、換了衣服）
export function recast(person, name) { const [kind, garb] = ROLES[name]; person.kind = kind; person.garb = garb; person.look(person.d || 'down', person.a.flip); return person; }
// 耶和華說話的光：.pulse() 亮一下
export function heaven(x, { z = -3, width = 0.46, rest = 0.55, lamp = 7 } = {}) { const light = presence(x, z, width, lamp); bg(light.to(rest, 1.6)); light.pulse = (peak = 1.6) => { play('light'); bg(light.to(peak, 0.9).then(() => light.to(rest + 0.2, 1.8))); }; return light; }
export const sparkle = (target, colour = '#ffe2a0', amount = 18, up = 1.4) => { const spot = target.p || target; glint(spot.x, spot.y + up, spot.z + 0.2, colour, amount); };
export const holding = (person, art, { dx = 0.4, dy = 0.1, scale = 0.8, ...rest } = {}) => carry(art, person, dx, dy, { scale, sink: 0, ...rest });
// 一排人依次做一件事
export const oneByOne = (group, gap, action) => group.forEach((person, index) => later(index * gap, () => action(person, index)));
export const exit = (group, distance, { speed, gap = 0.08 } = {}) => oneByOne(group, gap, person => { if (speed) person.sp = speed; person.rest = ['side', distance < 0]; bg(person.go(person.p.x + distance, person.p.z)); });
export const nod = (thing, angle, seconds = 0.8) => { const from = thing.mesh.rotation.z; return bg(tween(seconds, t => { thing.mesh.rotation.z = from + (angle - from) * t; })); };
export { wait, Actor, P, R };

// 在人或東西頭上亮出名字
export const callOut = (person, name, seconds = 2.6, height = 2.35) => showName(nameTag(person, name, height), seconds);
