// 士師記的道具：火把瓶、羊毛、會說話的樹、迦薩的城門、大袞廟的柱子……畫法和 wares.js 一樣，一個名字畫一張像素圖
import { C, E, P, PLUG, X, paint, rng } from './art.js';
import { MOUNTAINS } from './wares.js';

const flat = { noInk: 1 }, WOOD = ['#33211f', '#523529', '#775038', '#a0744e'], PALEWOOD = ['#4c3420', '#70502e', '#98724a', '#c49c6c'], STONE = ['#4c4844', '#746c62', '#a0968a', '#d0c6b6'], MUD = ['#5c4030', '#7c5a40', '#9c7854', '#bc9870'], CLAY = ['#5c2a1c', '#8c4428', '#b8683c', '#dc9860'];
const GOLD = ['#7c4c10', '#b87c1c', '#e8b83c', '#fff0a4'], BRONZE = ['#4c2814', '#80481c', '#b8742c', '#eab45c'], SILVER = ['#5c6c84', '#94a4b8', '#ccd8e4', '#ffffff'], IRON = ['#23262e', '#3e434e', '#646b78', '#98a2ae'], LINEN = ['#9c9484', '#c8c0ac', '#ece6d4', '#fffdf4'], WOOL = ['#a8a098', '#d4ccc0', '#f4f0e6', '#ffffff'], BONE = ['#8c7c60', '#bcac88', '#e4d8b8', '#fffbe8'];
const FLAME = ['#a8461e', '#e08328', '#ffc44d', '#fff0a8'], DARK = ['#140e14', '#241a20', '#38282c'], RED = ['#5c1418', '#94262a', '#cc4c40', '#f0907c'], LEAF = ['#28482a', '#426a34', '#689044', '#a4bc60'], HAIR = ['#1d1418', '#352126', '#553336', '#7a4a42'], GRAPE = ['#2e1a4c', '#54307c', '#8450a8', '#bc8cd4'], HONEY = ['#8c4c08', '#c87c10', '#f0b028', '#ffe880'];

MOUNTAINS.tabor = { ramp: ['#2c4434', '#446640', '#688c50', '#98b468', '#ccd890'], width: 300, height: 134, peaks: [[0.5, 1, 0.5], [0.5, 0.82, 0.36]], seed: 34, trees: 110 };
MOUNTAINS.gaash = { ramp: ['#50503c', '#74704c', '#9c9464', '#c4b888', '#e4d8b0'], width: 300, height: 100, peaks: [[0.4, 1, 0.6], [0.74, 0.8, 0.5]], seed: 41, trees: 60 };

// ── 基甸：瓶、角、火把、羊毛、大麥餅 ──
Object.assign(PLUG, {
  torchjar: state => { // whole 空瓶；lit 瓶裡藏著火把
    const parts = [E(11, 17, 8.4, 9, CLAY), P([[7, 9], [15, 9], [14, 5], [8, 5]], CLAY), E(11, 4.6, 5, 1.8, CLAY, { bias: 0.16 }), C(4, 15, 18, 15, 0.7, 0.7, ['#7c3c20', '#a85c34'], flat)];
    if (state === 'lit') parts.push(E(11, 4.4, 3.6, 1.2, FLAME, flat), C(5, 20, 8, 23, 0.6, 0.5, FLAME, flat), C(13, 12, 15, 18, 0.6, 0.5, FLAME, flat), C(8, 11, 7, 17, 0.5, 0.5, FLAME, flat)); else parts.push(E(11, 4.4, 3.6, 1.1, DARK, flat)); return paint(22, 27, parts); },
});

// ── 巴力、神堂、大袞 ──
Object.assign(PLUG, {
  baalaltar: state => { const random = rng(23), parts = []; if (state === 'broken') { for (let i = 0; i < 17; i++) { const x = 4 + random() * 58; parts.push(E(x, 27 - (1 - Math.abs(x - 34) / 34) * 9 * random(), 3 + random() * 4, 2.4 + random() * 2.4, STONE, { bias: (random() - 0.5) * 0.2 })); } return paint(68, 32, parts); }
    parts.push(P([[4, 43], [4, 14], [64, 14], [64, 43]], STONE)); for (let row = 0; row < 4; row++) for (let i = 0; i < 6; i++) parts.push(P([[5 + i * 10 + (row % 2) * 4, 15 + row * 7], [14 + i * 10 + (row % 2) * 4, 15 + row * 7], [14 + i * 10 + (row % 2) * 4, 21 + row * 7], [5 + i * 10 + (row % 2) * 4, 21 + row * 7]], STONE, { bias: (random() - 0.5) * 0.16 })); parts.push(P([[1, 9], [67, 9], [67, 15], [1, 15]], STONE, { bias: 0.14 }), P([[2, 9], [5, 2], [9, 9]], STONE), P([[59, 9], [63, 2], [66, 9]], STONE), E(34, 9, 16, 2.4, ['#2c2424', '#483c38'], flat)); return paint(74, 44, parts); },
  // 大袞廟的柱子：圓石墩上的木柱
  templepillar: () => { const parts = [E(20, 172, 18, 6, STONE), E(20, 167, 15, 5, STONE, { bias: 0.1 }), P([[9, 166], [11, 14], [29, 14], [31, 166]], ['#5c2018', '#8c3828', '#b85c3c', '#dc8c60'])]; for (const y of [26, 60, 94, 128]) parts.push(P([[9.6, y], [30.4, y], [30.6, y + 7], [9.4, y + 7]], ['#1c1820', '#342c38', '#50465a'], { noInk: 1 })); parts.push(P([[4, 6], [36, 6], [30, 15], [10, 15]], GOLD), P([[1, 0], [39, 0], [39, 7], [1, 7]], ['#5c2018', '#8c3828', '#b85c3c'], { bias: 0.12 })); return paint(40, 179, parts); },
  templewall: () => { const W = 192, parts = [P([[0, 0], [W, 0], [W, 150], [0, 150]], ['#6c4c38', '#946c4c', '#bc9468', '#dcb888'])], random = rng(31); for (let row = 0; row < 10; row++) for (let i = 0; i < 9; i++) if (random() < 0.7) parts.push(P([[i * 22 + (row % 2) * 10, row * 15], [21 + i * 22 + (row % 2) * 10, row * 15], [21 + i * 22 + (row % 2) * 10, row * 15 + 14], [i * 22 + (row % 2) * 10, row * 15 + 14]], ['#6c4c38', '#946c4c', '#bc9468', '#dcb888'], { ...flat, bias: (random() - 0.5) * 0.12 })); parts.push(P([[0, 60], [W, 60], [W, 78], [0, 78]], ['#5c2018', '#8c3828', '#b05838'], flat)); for (let i = 0; i < 12; i++) parts.push(P([[i * 16 + 2, 76], [i * 16 + 8, 62], [i * 16 + 14, 76]], ['#e0b060', '#f8dc98'], flat)); parts.push(P([[0, 132], [W, 132], [W, 150], [0, 150]], ['#3c2820', '#5c4030', '#785440'], flat)); return paint(W, 150, parts, { outline: false }); },
});

// ── 參孫：城門、腮骨、髮綹、織機、蜜 ──
Object.assign(PLUG, {
  jawbone: () => paint(28, 16, [C(3, 4, 6, 11, 1.8, 2, BONE), C(6, 11, 24, 12, 2.2, 1.6, BONE), ...[9, 12, 15, 18, 21].map(x => P([[x - 1, 9], [x + 1, 9], [x + 1, 6], [x - 1, 6.4]], BONE, { bias: 0.12 }))]),
  loom: state => { const parts = [C(5, 71, 8, 2, 1.8, 1.6, PALEWOOD), C(59, 71, 56, 2, 1.8, 1.6, PALEWOOD), C(4, 7, 60, 7, 2, 2, PALEWOOD)]; for (let i = 0; i < 11; i++) parts.push(C(13 + i * 3.8, 9, 13 + i * 3.8, 58, 0.5, 0.5, LINEN, flat), E(13 + i * 3.8, 60, 1.7, 2.4, CLAY)); for (let row = 0; row < 7; row++) parts.push(P([[11, 11 + row * 3.4], [53, 11 + row * 3.4], [53, 14 + row * 3.4], [11, 14 + row * 3.4]], [RED, LINEN, ['#22406c', '#345f98', '#5488c0']][row % 3], { ...flat, bias: 0.06 })); if (state === 'hair') for (let i = 0; i < 4; i++) parts.push(P([[11, 36 + i * 3.4], [53, 36 + i * 3.4], [53, 39 + i * 3.4], [11, 39 + i * 3.4]], HAIR, { ...flat, bias: i % 2 ? 0.1 : -0.02 })); return paint(64, 73, parts); },
  rope: state => state === 'burst' ? paint(34, 12, [C(2, 6, 12, 4, 1.1, 0.8, PALEWOOD), C(12, 4, 14, 1, 0.7, 0.4, PALEWOOD), C(32, 6, 22, 8, 1.1, 0.8, PALEWOOD), C(22, 8, 20, 11, 0.7, 0.4, PALEWOOD)]) : paint(22, 13, [0, 1, 2, 3].map(i => C(2, 3 + i * 2.6, 20, 2 + i * 2.6, 1.1, 1.1, PALEWOOD, { bias: i % 2 ? 0.1 : 0 }))),
});

// ── 房子、門窗 ──
Object.assign(PLUG, {
  // 摩押王的涼樓：樓下是石牆，樓上有窗格和門；shut 門鎖著
  coolroom: state => { const wall = ['#7c5c48', '#a88264', '#cca888', '#ecd0ac'], parts = [P([[8, 70], [142, 70], [142, 129], [8, 129]], wall), P([[24, 14], [126, 14], [126, 70], [24, 70]], wall, { bias: 0.08 }), P([[18, 8], [132, 8], [132, 16], [18, 16]], wall, { bias: 0.18 }), P([[4, 66], [146, 66], [146, 74], [4, 74]], PALEWOOD, { bias: 0.06 })]; for (let i = 0; i < 18; i++) parts.push(C(6 + i * 8.2, 66, 6 + i * 8.2, 56, 0.8, 0.8, PALEWOOD, flat)); parts.push(C(4, 56, 146, 56, 1.2, 1.2, PALEWOOD)); for (const x of [34, 96]) { parts.push(P([[x, 24], [x + 20, 24], [x + 20, 46], [x, 46]], DARK, flat)); for (let i = 1; i < 5; i++) parts.push(C(x + i * 4, 24, x + i * 4, 46, 0.7, 0.7, PALEWOOD, flat), C(x, 24 + i * 4.4, x + 20, 24 + i * 4.4, 0.6, 0.6, PALEWOOD, flat)); }
    parts.push(P([[64, 26], [86, 26], [86, 66], [64, 66]], state === 'open' ? ['#c87c28', '#f0b050', '#ffe4a0'] : WOOD, flat)); if (state !== 'open') parts.push(C(75, 26, 75, 66, 0.6, 0.6, DARK, flat), E(75, 48, 2.6, 2.6, BRONZE)); parts.push(P([[62, 92], [88, 92], [88, 129], [62, 129]], DARK, flat), P([[59, 88], [91, 88], [91, 93], [59, 93]], PALEWOOD)); for (let i = 0; i < 8; i++) parts.push(P([[108 + i * 4, 129], [108 + i * 4, 122 - i * 7], [146, 122 - i * 7], [146, 129]], STONE, { bias: i % 2 ? 0.05 : -0.02 })); return paint(150, 130, parts); },
  // 一座堅固的樓
  keep: state => { const wall = ['#50443c', '#78685a', '#a4907a', '#ccb89c'], parts = [P([[6, 18], [78, 18], [84, 149], [0, 149]], wall)], random = rng(17); for (let row = 0; row < 14; row++) for (let i = 0; i < 6; i++) if (random() < 0.66) parts.push(P([[6 + i * 13 + (row % 2) * 5, 20 + row * 9], [17 + i * 13 + (row % 2) * 5, 20 + row * 9], [17 + i * 13 + (row % 2) * 5, 28 + row * 9], [6 + i * 13 + (row % 2) * 5, 28 + row * 9]], wall, { ...flat, bias: (random() - 0.5) * 0.14 })); for (let i = 0; i < 6; i++) parts.push(P([[3 + i * 13.6, 4], [12 + i * 13.6, 4], [12 + i * 13.6, 20], [3 + i * 13.6, 20]], wall, { bias: 0.1 })); parts.push(P([[30, 149], [30, 116], [36, 108], [48, 108], [54, 116], [54, 149]], state === 'burnt' ? FLAME : WOOD, flat)); for (const [x, y] of [[18, 48], [60, 48], [39, 72], [18, 92], [60, 92]]) parts.push(P([[x, y], [x + 6, y], [x + 6, y + 13], [x, y + 13]], state === 'burnt' ? FLAME : DARK, flat)); return paint(85, 150, parts); },
});

// ── 會說話的樹（第九章的寓言）：樹幹上有眼睛和嘴 ──
const TALKERS = {
  olive: { bark: ['#3c3430', '#5c5048', '#847464', '#b09c84'], leaf: ['#2c3f35', '#4a6350', '#71896a', '#9db089', '#c9d3ad'], fruit: ['#38402c', '#5c6838', '#8c9c4c'], wide: 1.1 },
  fig: { bark: ['#443830', '#6c5a48', '#988068', '#c4a88c'], leaf: ['#1c4a2c', '#2c6a38', '#4c9048', '#84b85c', '#c0dc80'], fruit: ['#3c1c44', '#643468', '#9c5c98'], wide: 1.16 },
  vine: { bark: ['#38241c', '#5c3c2c', '#845840', '#b0805c'], leaf: ['#24482c', '#3c6c34', '#649444', '#9cbc58', '#d4dc80'], fruit: ['#381c5c', '#643498', '#a068d0'], wide: 1.3 },
};
PLUG.talktree = kind => {
  const random = rng({ olive: 3, fig: 8, vine: 14, bramble: 21 }[kind] || 1), parts = [];
  const faceAt = (x, y, size, angry) => [E(x - 6 * size, y, 2.6 * size, 3 * size, ['#f4e8c8', '#fffdf0'], flat), E(x + 6 * size, y, 2.6 * size, 3 * size, ['#f4e8c8', '#fffdf0'], flat), E(x - 5.4 * size, y + 0.6, 1.3 * size, 1.7 * size, DARK, flat), E(x + 6.6 * size, y + 0.6, 1.3 * size, 1.7 * size, DARK, flat), ...(angry ? [C(x - 10 * size, y - 5 * size, x - 3 * size, y - 3 * size, 1.1, 1, DARK, flat), C(x + 10 * size, y - 5 * size, x + 3 * size, y - 3 * size, 1.1, 1, DARK, flat)] : [C(x - 9 * size, y - 4.6 * size, x - 3.4 * size, y - 5.4 * size, 0.9, 0.8, DARK, flat), C(x + 9 * size, y - 4.6 * size, x + 3.4 * size, y - 5.4 * size, 0.9, 0.8, DARK, flat)]), C(x - 4 * size, y + 8 * size, x + 4 * size, y + (angry ? 7 : 8.6) * size, 1.3, 1.3, DARK, flat)];
  if (kind === 'bramble') { const thorn = ['#2c1c1c', '#4c3028', '#704a38', '#987058']; for (let i = 0; i < 22; i++) { const angle = -Math.PI * (0.06 + 0.88 * i / 21), reach = 22 + random() * 24, x = 54 + Math.cos(angle) * reach, y = 62 + Math.sin(angle) * reach * 0.94, midX = 54 + Math.cos(angle + 0.3) * reach * 0.55, midY = 62 + Math.sin(angle + 0.3) * reach * 0.6; parts.push(C(54, 64, midX, midY, 2.4, 1.7, thorn), C(midX, midY, x, y, 1.7, 0.8, thorn), C(midX, midY, midX + (random() - 0.5) * 9, midY - 5, 0.7, 0.3, thorn, flat), C(x, y, x + 3, y + 3, 0.7, 0.3, thorn, flat)); } parts.push(E(54, 56, 17, 15, thorn), ...faceAt(54, 52, 1, true)); for (let i = 0; i < 12; i++) parts.push(X([[Math.round(16 + random() * 76), Math.round(16 + random() * 44)]], i % 2 ? '#c84838' : '#8c9c4c')); return paint(108, 74, parts); }
  const { bark, leaf, fruit, wide } = TALKERS[kind], W = 124, H = 138, middle = W / 2;
  parts.push(C(middle - 13, H - 2, middle - 4, H - 18, 4.4, 5, bark), C(middle + 14, H - 2, middle + 4, H - 18, 4.4, 5, bark), P([[middle - 12, H - 6], [middle - 10, 66], [middle + 10, 66], [middle + 13, H - 6]], bark), C(middle - 6, 74, middle - 30, 48, 4.6, 3, bark), C(middle + 6, 74, middle + 30, 46, 4.6, 3, bark), C(middle, 74, middle + 2, 34, 4.4, 3, bark));
  for (let i = 0; i < 46; i++) { const angle = random() * 6.283, reach = Math.sqrt(random()), x = middle + Math.cos(angle) * reach * 38 * wide, y = 38 + Math.sin(angle) * reach * 28; parts.push(E(x, y, 9 + random() * 6, 7 + random() * 4, leaf, { cn: [middle, 38, 52, 38], bias: (random() - 0.5) * 0.16, ...(i % 2 ? flat : {}) })); }
  for (let i = 0; i < 15; i++) { const angle = random() * 6.283, reach = Math.sqrt(random()), x = middle + Math.cos(angle) * reach * 40 * wide, y = 44 + Math.sin(angle) * reach * 24; if (kind === 'vine') for (let j = 0; j < 6; j++) parts.push(E(x + (j % 3 - 1) * 3, y + Math.floor(j / 3) * 3 + (j % 3 === 1 ? 1.4 : 0), 1.9, 1.9, fruit)); else parts.push(E(x, y, 2.6, 3, fruit)); }
  parts.push(...faceAt(middle, 90, 1, false)); return paint(W, H, parts);
};

// ── 山頂、樹枝 ──
Object.assign(PLUG, {
  // 站得上人的山頂：上面平平的一塊岩石
  hillrock: () => { const random = rng(41), rock = ['#4c4038', '#74645a', '#a08c7a', '#ccb8a0', '#ece0c8'], parts = [P([[0, 69], [14, 40], [34, 22], [44, 14], [112, 12], [126, 24], [146, 44], [160, 69]], rock, { bias: -0.04 })]; for (let i = 0; i < 16; i++) { const x = 16 + random() * 126, y = 30 + random() * 34; parts.push(P([[x - 9 - random() * 6, y + 5], [x - 4, y - 5], [x + 8, y - 4], [x + 13, y + 6]], rock, { ...flat, bias: (random() - 0.5) * 0.2 })); } parts.push(P([[40, 16], [116, 13], [110, 9], [48, 10]], rock, { bias: 0.22 })); return paint(160, 70, parts); },
});
