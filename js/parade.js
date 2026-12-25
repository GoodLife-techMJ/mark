// 進耶路撒冷：騎著驢駒、鋪在路上的衣服、棕樹枝；另外是遮蓋山頂的雲彩
import { Actor, G, P2, R, bg, later, onUpdate, petals, play, tween } from './kit.js';
import { mounted } from './battle.js';
import { multitude } from './miracles.js';
import { farTown } from './town.js';

const at = (tall, wide) => P2() ? tall : wide;
export function royalEntry({ from = at(8, 7), seed = 11, count = at(6, 14), town = at(14, 19) } = {}) {
  const city = farTown(town, -12, { scale: at(0.7, 0.9), houses: 7, seed }), mount = mounted('jesus', 'robe', from, -0.9, { sp: 0.9 }), crowd = multitude(count, at(7, 1.6), { z: -2.1, spacing: at(1.35, 1.35) }), front = multitude(at(2, 4), at(11.6, 14), { z: 0.7, spacing: at(2, 1.8) }), everyone = [...crowd, ...front]; crowd.look('side'); front.look('side', true);
  const cloaks = Array.from({ length: at(4, 8) }, (_, index) => { const cloak = new Actor('cloak', at(9, 8.4) + index * at(1.5, 1.6), -0.6, { y: 0.77, scale: 0.6, shadow: false, birth: 0.001 }); cloak.mesh.visible = false; return cloak; }), palms = everyone.map((person, index) => { const palm = new Actor('palmbranch', person.p.x + 0.3, person.p.z + 0.1, { y: 2.1, scale: 0.5, sink: 0, shadow: false }); palm.mesh.visible = false; onUpdate(() => { palm.p.x = person.p.x + 0.3; if (palm.waving) palm.mesh.rotation.z = Math.sin(G.time * 4 + index) * 0.3; }); return palm; });
  return { city, mount, crowd, front, everyone,
    lay() { cloaks.forEach((cloak, index) => later(index * 0.2, () => { cloak.mesh.visible = true; bg(cloak.birth(0.5)); play('pop'); })); },
    wave() { palms.forEach((palm, index) => later(index * 0.08, () => { palm.mesh.visible = true; palm.waving = true; })); play('wind'); },
    cheer(centre = 10.4) { everyone.forEach((person, index) => later(index * 0.05, () => person.face('pray'))); petals(70, centre, 20); play('horn'); play('drum'); },
    ride(to = at(12, 13.6)) { return bg(mount.go(to)); } };
}
// 雲彩圍過來，過一會兒散開；x 是中間
export function cloudCover(x, { count = P2() ? 4 : 7, y = P2() ? 2.6 : 2.3, stay = 7 } = {}) { play('wind'); return Array.from({ length: count }, (_, index) => { const side = index % 2 ? 1 : -1, goal = x + (index - (count - 1) / 2) * 1.5, cloud = new Actor('cloudx:b' + (1 + index % 4), goal + side * 9, -3 - index % 3 * 0.3, { y: y + index % 2 * 0.7, scale: 0.36, sink: 0, shadow: false, lit: 0.4 }), drift = R() * 6; bg(tween(2.6, t => { cloud.p.x = goal + side * 9 * (1 - t); })); onUpdate(() => { cloud.mesh.position.y = y + index % 2 * 0.7 + Math.sin(G.time * 0.6 + drift) * 0.08; }); later(stay, () => bg(tween(2.4, t => { cloud.p.x = goal + side * 12 * t; }).then(() => cloud.remove()))); return cloud; }); }
