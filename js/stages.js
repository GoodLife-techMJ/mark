// 常用的場景：說出天色和地方就擺好。天色的名字在 skies.js，地方的名字在 places.js
import { CENTRE, at, chamber, disciples, hillside, home, lakeside, lakeTown, lord, multitude, openGround, standAt, thing, village } from './gospel.js';
import { riverside } from './citadel.js';
import { SKY } from './skies.js';

const tint = (sky, env) => ({ ...(typeof sky === 'string' ? SKY[sky] : sky), ...env });
// 曠野：石頭多、草少
export const wilderness = (sky = 'scorch', { mood = 'dust', env, ...options } = {}) => openGround(tint(sky, { place: 'judea', ...env }), { mood, grass: 80, trees: [[-8, -5.6, 'rock:2', 1.2], [25, -5.8, 'rock:3', 1.2]], ...options });
// 鄉間、路上、野地
export const country = (sky = 'gold', place = 'north', { mood = 'land', tree = 'olive', env, ...options } = {}) => openGround(tint(sky, { place, ...env }), { mood, grass: 420, flowers: 0.2, trees: [[-8, -5.7, tree], [27, -5.8, tree]], ...options });
export const road = (sky = 'gold', place = 'ridge', options = {}) => country(sky, place, { path: 0.7, grass: 340, ...options });
export const river = (sky = 'morning', { mood = 'sea', env, ...options } = {}) => riverside(tint(sky, { place: 'jordan', ...env }), { mood, place: 'jordan', wide: 9, ...options });
// 屋裡：light 是多亮
export const indoors = (light = 0.96, { mood = 'rest', door = 17.8, env, ...options } = {}) => home({ hemiI: light, keyI: light * 0.86, ...env }, { centre: CENTRE, table: false, family: false, mood, door, ...options });
export const town = (sky = 'gold', place = 'north', { mood = 'city', env, ...options } = {}) => place === 'lake' ? lakeTown(tint(sky, env), { mood, ...options }) : village(tint(sky, { place, ...env }), { mood, well: null, ...options });
export const shore = (sky = 'morning', { boats = [at(14.2, 17.4)], mood = 'sea', env, ...options } = {}) => lakeside(tint(sky, env), { mood, boats, ...options });
export const prison = (options = {}) => chamber('limewall', { mood: 'grief', sky: { hemi: '#8c98b8', hemiI: 0.5, keyI: 0.4, top: '#080a14', mid: '#101420', bot: '#181c28', fog: '#10141c' }, warmth: 10, lamp: at(13.4, 14.4), ...options });
// 耶穌坐在山坡的石頭上，眾人圍著聽
export function onTheHill(sky = 'morning', { count = [5, 11], twelve = [2, 4], pose = 'sit', x = CENTRE + 0.4, env, ...options } = {}) { hillside(tint(sky, env), { rock: null, ...options }); thing('rock:2', x, -2.1, { scale: 1.5 }); const jesus = lord(x, { z: -1.9, face: 'sit' }); standAt(jesus, 1.5); const men = disciples(at(...twelve), at(6.9, 3.4), { z: -1.2 }), people = multitude(at(...count), at(12.4, 13), { z: -0.9, spacing: at(0.92, 1.05), spread: 1.3 }); men.forEach(person => person.face(pose)); people.look(pose, true); return { jesus, men, people }; }
