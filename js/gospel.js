// 每一章的劇本都從這裡拿零件；另外放幾個每一章都用得到的小動作
import { Actor, Beast, P2, S, bg, env, later, onUpdate, play, setMood, tween, tweenEnv } from './kit.js';
import { heaven } from './actors.js';
import { pictureHeight, pictureRow } from './visions.js';
import { plaque } from './names.js';
import { SKY } from './skies.js';
import { godText } from './story.js';
import { standAt } from './town.js';

export { Actor, Beast, G, P2, R, baby, bg, brink, carry, dustUp, fire, flock, fly, glint, glow, later, lerp, me, onUpdate, people, petals, plant, play, presence, release, rig, setMood, stars, tally, tween, tweenEnv, until, vanish, wait, word } from './kit.js';
export { SKY } from './skies.js';
export { LANE, arrive, changeScene, close, each, moveOn, setOut, standBy, tell, walkAndListen } from './narrate.js';
export { glimpse, picture, pictureHeight, pictureRow } from './visions.js';
export { callOut, cast, exit, heaven, holding, nod, oneByOne, recast, sparkle } from './actors.js';
export { showName, tremble, walkEveryone, walkTo, weep } from './troupe.js';
export { bonfire, cityGate, farTown, home, passersBy, roofHouse, standAt, village } from './town.js';
export { cheer, crowdOf, openGround, rainfall, strike } from './kingdom.js';
export { assembly, stoneAltar, tentsBehind } from './gathering.js';
export { blaze, mounted, quake, scatter, smokeColumn, torchFor } from './battle.js';
export { harvesters, lieDown, starLine, dot, lights } from './handy.js';
export { approach, footprints, hold, lead, reachEach, stones } from './deeds.js';
export { nameStars, nameWall, plaque, roll } from './names.js';
export { bolt, lampFor, oliveMount, palaceRoof, riverside } from './citadel.js';
export { ashWind, grazing, letterDots, tempest } from './ashheap.js';
export { dance } from './choir.js';
export { grainField, inHands, sheaves, spreadOut, threshingFloor, vineyard, wheatRows } from './land.js';
export { basketFor, boatAt, hillside, inTheBoat, jumpFish, lakeside, lakeTown, netOver, synagogue } from './galilee.js';
export { chamber, councilHall, gardenTomb, gethsemane, golgotha, herodsHall, portico, praetorium, templeMount, templeVeil, upperRoom } from './jerusalem.js';
export { cutawayHouse } from './houses.js';
export { cloudCover, royalEntry } from './parade.js';
export { treasury } from './treasury.js';
export { floodAgainst, guidingStar, scatterSeed, sparrows, sproutRow, twinkleOver } from './parables.js';
export { TWELVE, angelAt, bearCross, castOut, comeNear, disciples, doveDescends, followJesus, heal, kneelAll, lord, multitude, reachOut, shadowAt } from './miracles.js';

export const CENTRE = 10.4; // 每一幕的中間；旅人站在左邊 5.5 的地方
export const at = (tall, wide) => P2() ? tall : wide; // 直的手機、橫的螢幕各放哪裡
// 天色慢慢變
export const turnSky = (name, seconds = 3, extra = {}) => bg(tweenEnv({ ...(typeof name === 'string' ? SKY[name] : name), ...extra }, seconds));
export const dimAll = (hemiI = 0.5, keyI = 0.4, seconds = 2) => bg(tweenEnv({ hemiI, keyI }, seconds));
// 天上亮起一排圖畫，過一會兒收起來
export function show(names, { seconds = 4, lift = 0, centre = CENTRE, size, cloud, spacing } = {}) { const row = pictureRow([].concat(names), centre, pictureHeight() + lift, { size, cloud, spacing }); row.show(); later(seconds, () => row.hide()); return row; }
// 天上一句話的牌子；「　神」會跟著設定變成「上帝」或「神」
export function sign(text, { x = CENTRE, y = pictureHeight() + 0.2, z = -3, tone = 'gold', seconds = 4, unit = P2() ? 0.05 : 0.056 } = {}) { const board = plaque(godText(text), x, y, z, { tone, unit }); bg(board.show(0.5, 1)); board.shine(); play('star'); if (seconds) later(seconds, () => bg(board.fade(0.8))); return board; }
// 從天上照下來的光
export function rayOn(x, { rest = 0.3, peak = 2.6, width = 0.46, ...options } = {}) { const day = env.hemiI > 1.15, soft = day ? 0.5 : 0.8; const light = heaven(x, { rest: Math.min(rest, 1) * soft, width: Math.min(width, day ? 0.7 : 1.1), ...options }); light.pulse(peak * soft); return light; } // 白天的光柱淡一點，才不會整片發白
// 走到水裡：水淹到腰
export function wade(person, x, z = -3, deep = -0.12) { const from = person.p.x, fromZ = person.p.z; play('wstep'); const state = { y: 0.75 }; standAt(person, 0.75); onUpdate(() => { person.p.y = state.y; }); return tween(1.2, t => { person.p.x = from + (x - from) * t; person.p.z = fromZ + (z - fromZ) * t; state.y = 0.75 + (deep - 0.75) * t; }).then(() => play('splash')); }
// 牲口慢慢走
export const beast = (kind, x, z = -2, options = {}) => new Beast(kind, x, z, { sp: 1.2, ...options });
export const thing = (art, x, z = -2, options = {}) => new Actor(art, x, z, { scale: 0.8, ...options });
export const isPart = number => S.part === number;
export { setMood as music };
