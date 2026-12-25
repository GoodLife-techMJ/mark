// 開場畫面：夜裡的海，船在大浪裡搖，書名是被風打散的浪花；點一下，耶穌站起來，風停了、浪平了，浪花一點一點回到自己的位置，書名亮起來，也倒映在水面上；章節清單出現時，書名移到旁邊
import { T, rig, view, tween, tweenEnv, wait, bg, onUpdate } from './engine.js';
import { stage } from './world.js';
import { face, input, spawn } from './hero.js';
import { R } from './stagecraft.js';
import { play, setMood } from './audio.js';
import { BOOK } from './book.js';
import { glint, later } from './kit.js';
import { cast } from './actors.js';
import { SKY } from './skies.js';
import { inTheBoat } from './galilee.js';
import { rainfall } from './kingdom.js';
import { letterDots } from './ashheap.js';
import { MIDDLE, dawn, dock, frameUp, heightAt, leave, spot, start, topEdge } from './curtain.js';
export { leave };

const NIGHT_SEA = { ...SKY.storm, top: '#0c1428', mid: '#1c2c4c', bot: '#3c4c68', fog: '#24344c', hemi: '#9cb0d8', key: '#b0c4e8', deep: '#0c1c30', shallow: '#305468', hemiI: 0.8, keyI: 0.8, stars: 0 };
// 書名：calm 是 0 的時候，每一點都被風浪推來推去；calm 是 1 的時候，停在自己的位置上發亮
function sprayLetters(dots, unit, x, y, z) {
  const corner = [], seat = [], trait = [], index = [], wide = Math.max(...dots.map(([dx]) => Math.abs(dx))); dots.forEach(([dx, dy], order) => { const first = order * 4, luck = R(), when = Math.abs(dx) / wide; for (const pair of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { corner.push(...pair); seat.push(dx * unit, dy * unit); trait.push(when, luck); } index.push(first, first + 1, first + 2, first, first + 2, first + 3); });
  const geometry = new T.BufferGeometry(); geometry.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(dots.length * 12), 3)); for (const [name, data] of [['corner', corner], ['seat', seat], ['trait', trait]]) geometry.setAttribute(name, new T.Float32BufferAttribute(data, 2)); geometry.setIndex(index);
  const uniforms = { calm: { value: 0 }, unit: { value: unit }, clock: { value: 0 } }, mesh = new T.Mesh(geometry, new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, vertexShader: `attribute vec2 corner,seat,trait;uniform float calm,unit,clock;varying vec2 vAt;varying float vCalm,vLuck,vPop;
    void main(){vAt=corner;vLuck=trait.y;float t=clamp((calm*1.3-trait.x*.3-trait.y*.1)/.8,0.,1.);t=t*t*(3.-2.*t);vCalm=t;float wild=1.-t,a=trait.y*40.;vec2 p=seat;p.x+=unit*wild*(sin(clock*2.1+seat.y*1.3)*.6+sin(clock*5.3+a)*.34);p.y+=unit*wild*(sin(clock*1.7+seat.x*.9)*.95+cos(clock*6.1+a)*.32);vPop=exp(-pow((t-.94)*22.,2.));
    float size=mix(.4+.2*fract(a),.5,t)+.12*vPop;gl_Position=projectionMatrix*modelViewMatrix*vec4(p+corner*unit*size,0.,1.);}`,
    fragmentShader: `varying vec2 vAt;varying float vCalm,vLuck,vPop;uniform float clock;void main(){vec2 p=(floor((vAt*.5+.5)*6.)+.5)/6.*2.-1.;float bright=min(step(.6,p.y)+step(p.x,-.6),1.),dim=min(step(p.y,-.6)+step(.6,p.x),1.)*(1.-bright);vec3 foam=mix(vec3(.5,.62,.74),vec3(.82,.9,.96),vLuck)*(1.+.2*bright-.3*dim);vec3 moon=vec3(1.,.93,.72)*(.9+.14*vLuck);moon=mix(moon,vec3(1.,1.,.94),bright*.8);moon=mix(moon,vec3(.8,.62,.34),dim*.8);moon+=pow(max(0.,sin(clock*1.2+vLuck*44.)),36.)*.6;vec3 c=mix(foam,moon,vCalm)+vPop*vec3(1.,.95,.8);float a=mix(.62+.3*vLuck,1.,vCalm);if(vCalm<.4&&max(abs(p.x),abs(p.y))>.7&&abs(p.x)+abs(p.y)>1.5)discard;gl_FragColor=vec4(c,a);}` }));
  mesh.position.set(x, y, z); mesh.frustumCulled = false; mesh.renderOrder = 5; stage.add(mesh); onUpdate(dt => { uniforms.clock.value += dt; }); return { mesh, settle: seconds => tween(seconds, t => { uniforms.calm.value = t; }, t => t) };
}

export function openingScene() {
  start(); const tall = view.portrait, short = view.h < 480, boat = inTheBoat(NIGHT_SEA, { centre: MIDDLE, storm: 1, mood: 'flood', mast: 'torn' }), rain = rainfall(); rain.fall(0.9, 0.1); boat.pole.p.x = MIDDLE + (tall ? 3 : 3.6);
  spawn(MIDDLE - (tall ? 3 : 3.4), 0.6, { bounds: [0, 18, -1, 2] }); face('side'); input.lock = true; frameUp({ half: tall ? 5.4 : 9.4, dist: 10, pitch: 8, up: tall ? 4.4 : 2.8, ly: tall ? -0.06 : short ? -0.12 : -0.05 });
  const { dots, width, height } = letterDots([BOOK.name]), z = tall ? -5.6 : -1.3, near = spot(6, z).u, wanted = Math.min(view.w * (tall ? 0.86 : 0.56), view.h * (tall ? 0.24 : 0.32) * width / height), unit = wanted / width / near, y = heightAt(topEdge() + (tall ? view.h * 0.1 : short ? 14 : 30) + height * unit * near / 2, z, 7), letters = sprayLetters(dots, unit, MIDDLE, y, z);
  const jesus = cast('耶穌', MIDDLE + (tall ? 1.2 : 1.4), { z: -0.7, face: 'sit' }), men = ['彼得', '約翰', '安得烈'].slice(0, tall ? 2 : 3).map((name, index) => cast(name, MIDDLE - (tall ? 1.6 : 1.2) + index * (tall ? 1.05 : -1.15), { z: -0.9, face: 'glum' }));
  dawn(1.6); later(0.6, () => { play('wind'); play('rumble'); }); let risen = false, next = 3; onUpdate(dt => { if (risen) return; next -= dt; if (next < 0) { next = 5 + R() * 5; play(R() < 0.5 ? 'splash' : 'wind'); rig.shake = 0.1; later(0.5, () => { if (!risen) rig.shake = 0; }); } });
  const reveal = () => { if (risen) return; risen = true; rig.shake = 0; jesus.face('up'); glint(jesus.p.x, 1.8, -0.5, '#fff0c0', 24); play('horn'); bg((async () => { await wait(0.5); jesus.face('pray'); play('light'); boat.calm(1.8); rain.fall(0, 1.2); bg(letters.settle(2.6)); bg(tweenEnv({ ...SKY.night, top: '#0a1440', mid: '#24387c', bot: '#6c7cb4', fog: '#34488c', deep: '#081c48', shallow: '#4c78b0', stars: 1.6, hemiI: 1.12, keyI: 1.2, bloom: 0.46 }, 3)); await wait(1.4); play('harp'); setMood('still'); men.forEach((man, index) => later(index * 0.3, () => man.face('up'))); await wait(1.1); play('star'); boat.pole.setArt('boatmast:whole'); play('chime'); })()); };
  return { reveal, enter: () => { reveal(); return dock({ y: y - height * unit * (tall ? 0.1 : 0.7), z, w: width * unit * 1.08, h: height * unit * (tall ? 1.7 : 2.8) }, 1.9); } };
}
