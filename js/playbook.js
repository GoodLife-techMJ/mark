// 劇本的寫法：一幕 = 幾個景。每個景說清楚：擺什麼場景、念哪幾節、念到哪幾個字的時候發生什麼事
//   scene({ set: () => 人物, goal: '走到哪裡', tell: s => [[第幾節, 到第幾節, { '經文裡的字': 做什麼 }]] }, { 下一個景 })
// 「做什麼」可以是音效的名字、函式，或一串這些東西
import { CENTRE, arrive, at, bg, cast, changeScene, close, comeNear, dimAll, disciples, exit, heal, later, lord, multitude, music, petals, play, quake, rayOn, show, sign, sparkle, standBy, tally, tell, tremble, turnSky, walkTo, weep } from './gospel.js';
import { R, dustUp } from './kit.js';

const run = action => { if (typeof action === 'string') play(action); else if (Array.isArray(action)) action.forEach(run); else action?.(); };
const ready = cues => Object.fromEntries(Object.entries(cues).map(([words, action]) => [words, typeof action === 'string' ? action : () => run(action)]));
export const scene = (...views) => async () => {
  for (const [index, view] of views.entries()) {
    const isLast = index === views.length - 1; let made;
    if (index) { made = await changeScene(view.set, { dark: 0.1 }); standBy(CENTRE, view.stand); } else { made = view.set(); await arrive(CENTRE, view.goal, view.stand); }
    const lines = view.tell(made ?? {}), tail = lines.findLastIndex(Array.isArray);
    for (const [order, line] of lines.entries()) { if (typeof line === 'function') { await line(); continue; } const [first, last, cues = {}, endHold = order === tail ? (isLast ? 3.2 : 0.9) : 1.4] = line; await tell(first, last, ready(cues), { endHold }); }
    await close(view.close ?? (isLast ? 1.7 : 0.9));
  }
};

// ── 站在哪裡：0 是畫面左邊（旅人旁邊），10 是右邊。直的手機、橫的螢幕各自換算 ──
export const pos = place => at(6.9 + place * 0.79, 6.4 + place * 1.06);
const many = count => Array.isArray(count) ? at(...count) : count;
export const put = (name, place, { left = false, ...options } = {}) => cast(name, pos(place), { flip: left, ...options });
export const jesusAt = (place, { left = false, ...options } = {}) => lord(pos(place), { flip: left, ...options });
export const twelve = (count, place, { left = false, ...options } = {}) => disciples(many(count), pos(place), { flip: left, ...options });
export const crowd = (count, place, options = {}) => multitude(many(count), pos(place), options);

// ── 做什麼：每一個都先記下來，念到那幾個字才做 ──
// who 可以是一個人、一群人，或是「到時候才知道是誰」的函式
const list = who => typeof who === 'function' ? list(who()) : Array.isArray(who) ? who.filter(Boolean) : who ? [who] : [];
export const named = (who, seconds = 2.2) => () => list(who).forEach((person, index) => later(index * 0.5, () => person.named(seconds)));
export const face = (who, pose, left) => () => list(who).forEach((person, index) => later(index * 0.06, () => person.face(pose, left ?? (person.a?.flip || false))));
export const toward = (who, place, pose = 'side') => () => list(who).forEach(person => person.face(pose, person.p.x > pos(place)));
export const go = (who, place, { z, pose, left, gap = 0.9 } = {}) => () => list(who).forEach((person, index) => { const goal = pos(place) + index * gap, turned = left ?? goal < person.p.x; bg(walkTo(person, goal, z ?? person.p.z, turned).then(() => pose && person.face(pose, turned))); });
export const come = (who, jesus, pose = 'bow', gap = 1.6) => () => list(who).forEach((person, index) => bg(comeNear(person, jesus, { pose, gap: gap + index * 0.9 })));
export const off = (who, way = 1, speed = 2.6) => () => { exit(list(who), way > 0 ? 14 : -14, { speed }); play('step'); };
export const appear = (who, seconds = 1) => () => list(who).forEach(person => person.appear(seconds));
export const leave = (who, seconds = 1) => () => list(who).forEach(person => person.leave(seconds));
export const cure = (person, after, pose) => () => heal(person, after, { pose });
export const pic = (names, size = 1.5, seconds = 3.6) => () => { show(names, { size, seconds }); };
export const board = (text, { seconds = 4, small = false, ...options } = {}) => () => { sign(text, { seconds, ...(small || text.length > 7 ? { unit: at(0.04, 0.052) } : {}), ...options }); };
export const ray = (place, rest = 0.5, width = 0.6) => () => { rayOn(place === 'centre' ? CENTRE : pos(place), { rest, width }); }; // 'centre' 是畫面正中間
export const rayUpon = (person, rest = 0.5, width = 0.6) => () => { rayOn(person.p.x, { rest, width }); };
export const sky = (name, seconds = 3, extra) => () => { turnSky(name, seconds, extra); };
export const dim = (hemi = 0.5, key = 0.4, seconds = 2) => () => { dimAll(hemi, key, seconds); };
export const tone = name => () => { music(name); };
export const shine = (jesus, peak = 0.9, seconds) => () => { jesus.shine(peak, seconds); };
export const gleam = (who, colour = '#ffe8b0', count = 16, height = 1.3) => () => list(who).forEach(person => sparkle(person, colour, count, height));
export const petal = (count = 40) => () => { petals(count, CENTRE, at(12, 22)); };
export const cry = (who, seconds = 4) => () => list(who).forEach(person => weep(person, seconds));
export const shiver = (who, strength = 0.07) => () => { tremble(list(who), strength); };
export const shake = (strength = 0.16, seconds = 2) => () => { quake(strength, seconds); };
export const count = (label, from, to, unit, seconds = 1.4) => () => { bg(tally(label, from, to, unit, seconds)); };
export const dusty = (place, width = 2, amount = 14) => () => { dustUp(pos(place), width, amount); };
// 一下一下地挖：彎腰、直起來，土跟著翻起來
export const digging = (person, times = 5) => () => { let left = times; const down = () => { person.face('bow', person.a.flip); later(0.25, () => dustUp(person.p.x + (person.a.flip ? -0.8 : 0.8), 0.8, 7)); later(0.6, () => { person.face('side', person.a.flip); if (--left > 0) later(0.45, down); }); }; down(); };
export const after = (seconds, ...actions) => () => { later(seconds, () => run(actions)); };
export const one = (who, gap, action) => () => list(who).forEach((person, index) => later(index * gap, () => run(action(person, index))));
export { R };
