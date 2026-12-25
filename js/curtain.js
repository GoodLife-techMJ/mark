// 開場畫面共用的鏡頭：場景不動，用畫面平移把書名擺到想要的位置
import { T, rig, camera, view, tween, bg, onUpdate, lerp, flash, abortAll } from './engine.js';
import { wipeUI, measure } from './story.js';

export const MIDDLE = 9; // 畫面的中間
export const lens = { x: 0, y: 0 };
const $ = id => document.getElementById(id), eye = new T.PerspectiveCamera(), point = new T.Vector3();
export const leave = () => { camera.clearViewOffset(); camera.updateProjectionMatrix(); measure(); };
// 開場沒有字幕，不必替字幕留位置。lx、ly 是畫面平移多少（螢幕寬高的幾分之幾）
export function frameUp({ lx = 0, ly = 0, up = 0, ...options }) { rig.target = null; Object.assign(rig, { x: MIDDLE, y: 0, z: 0, reserve: -4000, res: -4000, shiftX: 0, ...options, up: view.portrait ? (up - 2) / 0.75 : up }); lens.x = lx; lens.y = ly; onUpdate(() => { rig.reserve = rig.res = -4000; camera.setViewOffset(view.w, view.h, -lens.x * view.w, -lens.y * view.h, view.w, view.h); }); }
const glide = (goal, seconds) => { const from = { x: lens.x, y: lens.y, half: rig.half, dist: rig.dist }, to = { ...from, ...goal }; return tween(seconds, t => { lens.x = lerp(from.x, to.x, t); lens.y = lerp(from.y, to.y, t); rig.half = lerp(from.half, to.half, t); rig.dist = lerp(from.dist, to.dist, t); }); };
// 世界上 (0, y, z) 這一點（不含平移）在畫面多高、那裡一單位是幾個像素：字級、瀏海、螢幕大小每支手機都不同，所以用算的
export function spot(y, z, half = rig.half, dist = rig.dist) {
  const slope = Math.tan(camera.fov * Math.PI / 360), away = Math.max(dist, half / (slope * camera.aspect)), tilt = rig.pitch * Math.PI / 180, level = rig.y + 0.9, up = view.portrait ? rig.up * 0.75 + 2 : rig.up; eye.fov = camera.fov; eye.aspect = camera.aspect; eye.updateProjectionMatrix();
  eye.position.set(0, level + Math.sin(tilt) * away, Math.cos(tilt) * away); eye.lookAt(0, level + up, 0); eye.updateMatrixWorld(); point.set(0, y, z).project(eye); const py = (1 - point.y) / 2 * view.h; point.set(1, y, z).project(eye); return { py, u: point.x * view.w / 2 };
}
// 書名多大：unit 是一格在世界裡多大。回傳書名中心的高度，讓它落在畫面的 goalY（像素，已經算進平移）
export function heightAt(goalY, z, start = 3) { let y = start; for (let i = 0; i < 40; i++) { const now = spot(y, z); y += (now.py + lens.y * view.h - goalY) / now.u; } return y; }
export const topEdge = () => parseFloat(getComputedStyle($('cover')).paddingTop) || 20;
export const quoteTop = () => Math.min($('coverline').getBoundingClientRect().top || view.h * 0.8, view.h * 0.86);
// 章節頁：書名縮放、移動到清單以外的空位。box = 書名中心的高度 y、深度 z、寬 w、高 h
export function dock(box, seconds = 1.5) {
  const home = $('home'), first = [...home.children].find(child => child.offsetHeight > 4 && getComputedStyle(child).display !== 'none'), list = first.getBoundingClientRect(), top = parseFloat(getComputedStyle(home).paddingTop) || 20; let half = rig.half; const room = view.portrait ? { x: view.w / 2, y: (top + list.top - 14) / 2, w: view.w * 0.86, h: list.top - 14 - top } : { x: list.left / 2 + 6, y: view.h * 0.46, w: list.left * 0.88, h: view.h * 0.8 };
  const want = Math.max(90, Math.min(room.w, room.h * box.w / box.h)); for (let i = 0; i < 9; i++) half *= box.w * spot(box.y, box.z, half, 6).u / want; return glide({ half, dist: 6, x: room.x / view.w - 0.5, y: (room.y - spot(box.y, box.z, half, 6).py) / view.h }, seconds);
}
export const start = () => { abortAll(); wipeUI(); flash.white = 0; flash.black = 1; };
export const dawn = (seconds = 1) => bg(tween(seconds, t => { flash.black = 1 - t; }));
