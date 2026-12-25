// 撒母耳記上下的器物：三齒叉、小外袍、折斷的大袞、金老鼠、幫助之石……一個名字畫一張像素圖
import { C, E, P, PLUG, X, paint, rng } from './art.js';

const flat = { noInk: 1 }, WOOD = ['#3c2418', '#64402a', '#906440', '#bc9060'], CLAY = ['#5c2a1c', '#8c4428', '#b8683c', '#dc9860'], DARK = ['#241610', '#38241a', '#4c3224'], WATER = ['#1c4c74', '#2f7ca4', '#62b4cc', '#c4ecf0'], BASKET = ['#4a3018', '#7c5428', '#ac7c40', '#d8ac68'], GRAIN = ['#8c6018', '#c48c28', '#e8b848', '#fde28c'];
const LEAF = ['#28482a', '#426a34', '#689044', '#a4bc60'], GOLD = ['#7c4c10', '#b87c1c', '#e8b83c', '#fff0a4'], IRON = ['#23262e', '#3e434e', '#646b78', '#98a2ae'], BRONZE = ['#4c2814', '#80481c', '#b8742c', '#eab45c'], STONE = ['#4c4844', '#746c62', '#a0968a', '#d0c6b6'], LINEN = ['#8c8474', '#c0b8a0', '#e8e2cc', '#fffdf2'], CRIMSON = ['#5c1c24', '#8c3036', '#bc5048', '#e48c74'], IDOL = ['#4c3c34', '#7c6450', '#ac8c6c', '#dcbc94'];

// ── 示羅 ──
Object.assign(PLUG, {
});

// ── 非利士人的五座城 ──
Object.assign(PLUG, {
  goldchest: () => paint(34, 26, [P([[2, 10], [32, 10], [31, 25], [3, 25]], WOOD), P([[1, 5], [33, 5], [32, 11], [2, 11]], WOOD, { bias: 0.1 }), C(17, 6, 17, 25, 1.3, 1.3, GOLD), C(3, 18, 31, 18, 0.9, 0.9, GOLD, flat), E(17, 13, 2.4, 2.4, GOLD)]),
});

// ── 盛膏油的角 ──
Object.assign(PLUG, { oilhorn: () => { const HORN = ['#4c3424', '#8c6a4c', '#c8aa80', '#f0dcb4', '#fff6dc'], parts = [], at = t => [5 + 26 * Math.sin(t * 1.45), 36 - 25 * (1 - Math.cos(t * 1.45))]; for (let i = 0; i < 12; i++) { const [x0, y0] = at(i / 12), [x1, y1] = at((i + 1) / 12); parts.push(C(x0, y0, x1, y1, 1 + i * 0.5, 1.5 + i * 0.5, HORN)); } for (const t of [0.42, 0.72]) { const [x, y] = at(t), a = t * 1.45, r = 2 + t * 6; parts.push(C(x - Math.sin(a) * r, y - Math.cos(a) * r, x + Math.sin(a) * r, y + Math.cos(a) * r, 1, 1, GOLD, flat)); } parts.push(E(30.8, 13, 7.4, 3, GOLD), E(30.8, 12.6, 5.4, 1.8, ['#c88c1c', '#f0c040', '#fff4b0'], flat)); return paint(40, 40, parts); } });

// ── 山崖、外袍、紀念碑 ──
const CLIFF = ['#4c4038', '#75655a', '#a08c7a', '#ccb8a0', '#ece0c8'], ROBE = ['#4c2c1c', '#84502c', '#b87c48', '#e0ac74'];
Object.assign(PLUG, {
  // 高高的山峰：一層一層的岩石，中間有可以踩的窄邊
  crag: kind => { const random = rng(kind === 'b' ? 77 : 31), W = 158, H = 150, edge = y => { const t = 1 - y / H; return [4 + 36 * t ** 1.4, W - 4 - 32 * t ** 1.5]; }, WARM = ['#54443c', '#7c6a5c', '#a4907c', '#ccb89c', '#ece0c4'], parts = [P([[2, H], [10, 90], [28, 40], [42, 5], [W - 38, 5], [W - 24, 46], [W - 8, 96], [W - 1, H]], ['#2c241f', '#3c322b', '#4c4038'], flat)]; const tilt = kind === 'b' ? 0.13 : -0.12, wave = x => tilt * (x - W / 2) + 4 * Math.sin(x * 0.07 + (kind === 'b' ? 2 : 0)); let y = H + 14; while (y > 6) { const tall = 12 + random() * 17, top = Math.max(4, y - tall), [left, right] = edge(Math.min(H, (y + top) / 2)); let x = left - random() * 6; while (x < right) { const wide = 13 + random() * 34, end = Math.min(x + wide, right + random() * 6), lift = at => (random() - 0.5) * 7 + wave(at), chip = 2 + random() * 5; parts.push(P([[x + 1, Math.min(H, y + lift(x))], [x + 1 + random() * 3, Math.max(3, top + chip + lift(x))], [x + chip + 2, Math.max(3, top + lift(x + chip))], [end - chip, Math.max(3, top + lift(end - chip))], [end - 0.6, Math.max(4, top + chip + lift(end))], [end - 1 - random() * 2, Math.min(H, y + lift(end))]], random() < 0.35 ? WARM : CLIFF, { bias: (random() - 0.5) * 0.14 })); if (random() < 0.4) parts.push(C(x + wide * 0.4, top + 4, x + wide * (0.3 + random() * 0.3), y - 2, 0.7, 0.5, ['#4c4038', '#5c4e44'], flat)); if (random() < 0.2) parts.push(E(x + wide * 0.5, top + 1, 5 + random() * 4, 2.6, ['#4a6032', '#6c8844', '#98b060'], flat)); x = end; } y = top + 1; } for (let i = 0; i < 9; i++) parts.push(E(44 + i * 9 + random() * 4, 5 + random() * 2, 5 + random() * 4, 2.4, ['#566c38', '#7c9850', '#a8bc6c'], flat)); return paint(W, H + 2, parts); },
  monument: () => paint(44, 74, [P([[4, 73], [4, 62], [40, 62], [40, 73]], STONE), P([[10, 62], [11, 12], [16, 4], [28, 4], [33, 12], [34, 62]], STONE, { bias: 0.06 }), P([[14, 24], [22, 16], [30, 24], [22, 32]], ['#7c4c10', '#b87c1c', '#e8b83c'], flat), ...[38, 43, 48, 53].map(y => C(15, y, 29, y, 0.8, 0.8, [STONE[0], STONE[1]], flat))]),
});

// ── 家裡、路上常用的東西 ──
Object.assign(PLUG, {
  waterjars: () => paint(58, 38, [...[[12, 1], [30, 1.12], [47, 0.94]].flatMap(([x, s], i) => [E(x, 25 - (s - 1) * 6, 9.6 * s, 11.6 * s, CLAY, { bias: i % 2 ? 0.06 : -0.02 }), P([[x - 4, 9], [x + 4, 9], [x + 5, 15], [x - 5, 15]], CLAY), E(x, 9, 5, 2, CLAY, { bias: 0.1 }), E(x, 9, 3.4, 1.2, WATER, flat), X([[x - 6, 24], [x - 3, 23], [x, 24], [x + 3, 23], [x + 6, 24]], '#f0c890')]), C(52, 6, 47, 10, 0.9, 0.9, WOOD)]),
  mealmat: () => paint(74, 22, [P([[2, 20], [10, 9], [64, 9], [72, 20]], CRIMSON, { bias: 0.04 }), C(9, 12, 65, 12, 0.7, 0.7, ['#e8c878', '#fff0b0'], flat), C(5, 18, 69, 18, 0.7, 0.7, ['#e8c878', '#fff0b0'], flat), E(20, 11, 7, 4, ['#8a5a28', '#c08a44', '#e8bc74', '#fae0a8']), E(27, 13.4, 6, 3.4, ['#8a5a28', '#c08a44', '#e8bc74', '#fae0a8'], { bias: 0.06 }), P([[37, 9], [47, 9], [45, 16], [39, 16]], CLAY), E(42, 9, 5, 1.8, ['#4c1424', '#7c2438', '#a8404c'], flat), E(57, 11.6, 7, 3.8, GRAIN), X([[53, 10], [56, 9], [59, 10], [61, 12], [55, 12]], '#7c4c14')]), // 餅、醋、烘了的穗子
  sleepmat: () => paint(48, 12, [P([[1, 9], [5, 3], [43, 3], [47, 9]], ['#7c6434', '#a88c4c', '#ccb070', '#ecd8a0']), C(4, 6, 44, 6, 0.7, 0.7, CRIMSON, flat)]),
  thoughtcloud: () => paint(128, 82, [[24, 46, 21, 17], [46, 30, 24, 21], [76, 26, 26, 21], [102, 42, 22, 19], [88, 56, 26, 18], [44, 58, 28, 17], [64, 44, 40, 26]].map(([x, y, w, h]) => E(x, y, w, h, ['#cfd6dc', '#e8ebea', '#f8f6ee', '#fffef8'], { noInk: 1, bias: 0.12 }))), // 圖畫後面墊一朵雲，才不會跟城牆混在一起
});
