// 馬可福音第十六章：石頭已經滾開了；向她顯現；往普天下去
import { SKY, at, bg, farTown, glow, later, lights, dot, thing } from './gospel.js';
import { board, cry, dim, face, gleam, go, jesusAt, named, off, petal, pic, pos, put, ray, rayUpon, scene, shiver, sky, tone, twelve } from './playbook.js';
import { TOMB, burialGarden, riseFrom } from './passion.js';
import { country, indoors, road } from './stages.js';

const rolledAway = scene(
  { goal: '清早，走到墳墓前', set: () => { const garden = burialGarden({ ...SKY.night, stars: 0.6 }, { flowers: 0.6 }), women = ['抹大拉的馬利亞', '雅各的母親馬利亞', '撒羅米'].map((name, i) => put(name === '雅各的母親馬利亞' ? '那個馬利亞' : name, i * at(1.1, 1.1) - 0.2, { z: -1 - i % 2 * 0.5, speed: 1.4 })), youth = put('穿白袍的少年人', 0, { z: -2.5, face: 'sit', hidden: true }); youth.p.x = TOMB() + at(1.5, 1.9); youth.a.mesh.visible = false; women.forEach(woman => thing('jar', woman.p.x, woman.p.z + 0.1, { y: -5 })); return { garden, women, youth }; },
    tell: s => [[1, 4, { '買了香膏': [named(s.women), pic(['alabaster', 'alabaster', 'alabaster'], 1.3), 'breath'], '出太陽的時候': [sky('dawn', 5, { stars: 0 }), go(s.women, 2, { gap: at(1.1, 1.1) }), 'step', 'bird'], '誰給我們把石頭': [pic('rollingstone', 1.8, 3), 'low'], '石頭已經滾開了': [face(s.women, 'up'), () => s.garden.shine(0.8, 1.6), 'light', 'harp'] }],
      [5, 8, { '一個少年人坐在右邊': [() => { s.youth.a.mesh.visible = true; s.youth.appear(1); s.youth.named(2.4); }, gleam(s.youth, '#ffffff', 40), shiver(s.women), 'chime'], '不要驚恐': [board('不要驚恐'), 'harp'], '他已經復活了': [board('他已經復活了', { seconds: 6 }), sky('glory', 3), ray(at(7.2, 6.6), 0.7, 1), petal(80), tone('light'), 'horn', 'light'], '告訴他的門徒和彼得': [face(s.women, 'up'), 'flute'], '從墳墓那裡逃跑': [off(s.women, -1, 4), shiver(s.women), 'step'] }]] });

const appearedToHer = scene(
  { goal: '走到園子外面', set: () => { country('dawn', 'salem', { mood: 'light', flowers: 0.6 }); return { mary: put('抹大拉的馬利亞', 3, { face: 'glum' }), jesus: jesusAt(6.4, { name: '復活的耶穌', hidden: true, left: true, glow: 0.6 }) }; },
    tell: s => [[9, 9, { '先向抹大拉的馬利亞顯現': [() => { s.jesus.appear(1.2); s.jesus.named(2.4); }, rayUpon(s.jesus, 0.8, 0.9), named(s.mary), 'light', 'harp'], '七個鬼': [face(s.mary, 'bow'), 'breath'] }]] },
  { set: () => { indoors(0.7, { mood: 'grief' }); const men = twelve([3, 7], 5, { left: true, face: 'glum' }); return { men, mary: put('抹大拉的馬利亞', 0.6, { speed: 3 }) }; },
    tell: s => [[10, 11, { '哀慟哭泣': [cry(() => s.men[1], 4), 'low'], '聽見耶穌活了': [go(s.mary, 3), named(s.mary), dim(0.9, 0.8), 'step'], '卻是不信': [face(s.men, 'down'), 'breath'] }]] },
  { set: () => { road('gold', 'north'); return { two: ['鄉下人', '同伴'].map((name, i) => put(name, 2 + i * 1.2, { label: '', speed: 1.2 })), jesus: jesusAt(5.6, { name: '復活的耶穌', hidden: true, glow: 0.5, speed: 1.2 }) }; },
    tell: s => [[12, 13, { '往鄉下去': [go(s.two, 5), 'step'], '變了形像': [() => s.jesus.appear(1.4), rayUpon(s.jesus, 0.7), 'light'], '去告訴其餘的門徒': [off(s.two, -1, 3.6), 'step'], '也是不信': 'breath' }]] });

const intoAllTheWorld = scene(
  { goal: '走進十一個門徒坐席的屋子', set: () => { indoors(0.8); const men = twelve([5, 11], 4.4, { left: true, spacing: at(0.95, 0.9), names: ['彼得', '約翰', '雅各', '安得烈', '腓力', '多馬', '馬太', '巴多羅買', '達太', '亞勒腓的兒子雅各', '奮銳黨的西門'] }); return { men, jesus: jesusAt(2.8, { name: '復活的耶穌', hidden: true, glow: 0.6 }) }; },
    tell: s => [[14, 14, { '十一個門徒坐席的時候': [face(s.men, 'sit'), 'breath'], '耶穌向他們顯現': [() => { s.jesus.appear(1.2); s.jesus.named(2.4); }, rayUpon(s.jesus, 0.8), dim(1.05, 1), 'light'], '責備他們不信': [face(s.men, 'down'), 'low'] }]] },
  { set: () => { country('gold', 'mount', { mood: 'light', flowers: 0.6 }); const towns = [[-1, 5], [4, 7], [9, 4]].map(([k, seed], i) => farTown(pos(k), -12 - i % 2 * 2, { scale: at(0.42, 0.5), seed })), men = twelve([5, 11], 1.4, { names: ['彼得', '約翰', '雅各', '安得烈', '腓力', '多馬', '馬太', '巴多羅買', '達太', '亞勒腓的兒子雅各', '奮銳黨的西門'], spacing: at(1.05, 1), face: 'up' }), jesus = jesusAt(5, { name: '復活的耶穌', z: -2.6, glow: 0.7 }); const step = riseFrom(jesus); return { step, towns, men, jesus, sky: lights(500) }; },
    tell: s => [[15, 18, { '你們往普天下去': [named(s.jesus), board('往普天下去，傳福音給萬民', { small: true, seconds: 5 }), 'horn', 'drum'], '信而受洗的': 'splash', '說新方言': pic('mouth', 1.6, 3), '手能拿蛇': 'low', '手按病人': [pic('hand', 1.7, 3), 'light', 'harp'] }],
      [19, 20, { '被接到天上': [() => s.step.up(), rayUpon(s.jesus, 0.9, 1.1), sky('glory', 3), face(s.men, 'pray'), tone('light'), 'horn', 'light', 'harp'], '門徒出去': [face(s.men, 'side'), () => s.men.forEach((man, i) => later(1 + i * 0.15, () => bg(man.go(man.p.x + (i % 2 ? 16 : -16), man.p.z)))), 'step', 'drum'], '到處宣傳福音': [() => s.towns.forEach((town, i) => later(i * 0.5, () => town.light(0.8))), () => { for (let i = 0; i < 220; i++) dot(s.sky, 10.4 + (Math.random() - 0.5) * at(16, 44), 0.9 + Math.random() * 1.6, -5 - Math.random() * 10, { colour: ['#ffe0a0', '#ffc870', '#fff4d0'][i % 3], size: 0.2 + Math.random() * 0.5, delay: Math.random() * 4 }); }, sky('night', 5, { stars: 1.7, hemiI: 1.15 }), 'star', 'harp'], '主和他們同工': [board('主和他們同工', { seconds: 0 }), 'horn', 'light'] }, 8]], close: 3 });

export const SCENES = [rolledAway, appearedToHer, intoAllTheWorld];
