// Four brick robots for "My process", each with its own emotion, prop and animation.
// One shared WebGL renderer draws all four scenes into 2D canvases.
import * as THREE from 'three';
import { makeBot, addLights, pulse, brick, MAT } from './brickbot.js';

const steps = [...document.querySelectorAll('#steps .step')];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
function ok() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } }
if (steps.length === 4 && ok()) try { init(); } catch (e) { console.warn('procbots failed', e); }

function textSprite(txt, color) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  x.font = '700 96px -apple-system,system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.shadowColor = color; x.shadowBlur = 18; x.fillStyle = color; x.fillText(txt, 64, 70);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
  return s;
}

function init() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0x000000, 0);
  const dpr = Math.min(devicePixelRatio || 1, 1.75);
  let W = 0, H = 0;

  const units = steps.map((el, i) => {
    const pic = el.querySelector('.pic');
    const cv = document.createElement('canvas'); cv.className = 'pbot'; pic.appendChild(cv);
    const ctx = cv.getContext('2d');
    const scene = new THREE.Scene(); addLights(scene);
    const cam = new THREE.PerspectiveCamera(30, 1, .1, 100); cam.position.set(0, 5.9, 24); cam.lookAt(0, 5.35, 0);
    const torso = [null, 'violet', null, 'blue'][i];
    const M = MAT();
    const B = makeBot({ mat: M, torso: torso ? M[torso] : M.teal, face: ['curious', 'think', 'excited', 'love'][i] });
    scene.add(B.robot); scene.add(B.shadow);
    const u = { el, cv, ctx, scene, cam, B, i, on: false, enter: 0, spin: 0, hop: 0, hopV: 0, t: Math.random() * 10, nextBlink: 1 + Math.random() * 3, blink: 0, props: {} };
    buildProps(u);
    el.addEventListener('pointerenter', () => { u.spin = 1; if (u.hop === 0) u.hopV = 7; });
    return u;
  });

  function buildProps(u) {
    const { B, scene, i } = u; const M = B.M;
    if (i === 0) { // Discover: magnifying glass + floating question marks
      const mag = new THREE.Group();
      const ring = new THREE.Mesh(new THREE.TorusGeometry(.95, .17, 14, 40), M.dark);
      const lens = new THREE.Mesh(new THREE.CircleGeometry(.92, 40), new THREE.MeshPhysicalMaterial({ color: 0x9ffff8, transparent: true, opacity: .35, roughness: 0, clearcoat: 1 }));
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(.17, .2, 1.6, 14), M.yellow);
      handle.position.y = -1.75; ring.position.y = 0; lens.position.z = .01;
      mag.add(ring, lens, handle); mag.position.set(0, 1.0, .2); B.hands[1].add(mag);
      u.props.lens = lens;
      u.props.q = [textSprite('?', '#66fcf1'), textSprite('?', '#b9a7ff')];
      u.props.q[0].position.set(-3.2, 10, 0); u.props.q[1].position.set(3.4, 9, 0);
      u.props.q.forEach(s => { s.scale.setScalar(1.6); scene.add(s); });
    }
    if (i === 1) { // Strategize: lightbulb idea + orbiting plan bricks
      const bulb = new THREE.Group();
      const glass = new THREE.Mesh(new THREE.SphereGeometry(.85, 28, 20), new THREE.MeshStandardMaterial({ color: 0xfff2b0, emissive: 0xffc928, emissiveIntensity: 0, roughness: .2 }));
      const base = new THREE.Mesh(new THREE.CylinderGeometry(.42, .38, .55, 18), M.grey); base.position.y = -.95;
      const light = new THREE.PointLight(0xffd25a, 0, 10);
      bulb.add(glass, base, light); bulb.position.set(-.4, 10.6, 0); scene.add(bulb);
      const rays = new THREE.Group(); bulb.add(rays);
      for (let k = 0; k < 8; k++) { const r = new THREE.Mesh(new THREE.BoxGeometry(.12, .5, .12), new THREE.MeshBasicMaterial({ color: 0xffd25a })); const a = k / 8 * Math.PI * 2; r.position.set(Math.cos(a) * 1.5, Math.sin(a) * 1.5, 0); r.rotation.z = a - Math.PI / 2; rays.add(r); }
      u.props = { bulb, glass, light, rays };
      const orbit = new THREE.Group(); orbit.position.y = 5; scene.add(orbit);
      [M.teal, M.yellow, M.red].forEach((m, k) => { const b = brick(1, .6, 1, m, true, .08); const a = k / 3 * Math.PI * 2; b.position.set(Math.cos(a) * 4.2, Math.sin(a * 2) * .6, Math.sin(a) * 2.5); b.scale.setScalar(.8); orbit.add(b); });
      u.props.orbit = orbit;
    }
    if (i === 2) { // Execute: rocket launch
      const rocket = new THREE.Group();
      const hull = new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, 1.8, 20), M.white);
      const nose = new THREE.Mesh(new THREE.ConeGeometry(.45, .8, 20), M.red); nose.position.y = 1.3;
      const win = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .1, 16), new THREE.MeshBasicMaterial({ color: 0x66fcf1 })); win.rotation.x = Math.PI / 2; win.position.set(0, .3, .45);
      rocket.add(hull, nose, win);
      for (let k = 0; k < 3; k++) { const f = new THREE.Mesh(new THREE.BoxGeometry(.08, .7, .55), M.teal); const a = k / 3 * Math.PI * 2; f.position.set(Math.cos(a) * .45, -.7, Math.sin(a) * .45); f.rotation.y = -a; rocket.add(f); }
      const flame = new THREE.Mesh(new THREE.ConeGeometry(.38, 1.3, 16), new THREE.MeshBasicMaterial({ color: 0xffb020, transparent: true, opacity: .9 }));
      flame.rotation.x = Math.PI; flame.position.y = -1.55; rocket.add(flame);
      const inner = new THREE.Mesh(new THREE.ConeGeometry(.2, .8, 12), new THREE.MeshBasicMaterial({ color: 0xffffff })); inner.rotation.x = Math.PI; inner.position.y = -1.3; rocket.add(inner);
      rocket.position.set(0, -.3, .4); B.hands[1].add(rocket);
      u.props = { rocket, flame };
      const puffs = []; for (let k = 0; k < 14; k++) { const p = new THREE.Mesh(new THREE.SphereGeometry(.25, 10, 8), new THREE.MeshBasicMaterial({ color: k % 2 ? 0x66fcf1 : 0xffd25a, transparent: true })); p.userData.l = Math.random(); scene.add(p); puffs.push(p); }
      u.props.puffs = puffs;
    }
    if (i === 3) { // Optimize: growing bar chart + arrow
      const chart = new THREE.Group(); chart.position.set(2.9, 0, -.6); scene.add(chart);
      const bars = [[M.teal, 2.2], [M.violet, 3.6], [M.yellow, 5.2]].map(([m, h], k) => {
        const g = new THREE.Group(); g.position.x = k * 1.25; const b = brick(1, 1, 1, m, true, .08); b.position.y = .5; g.add(b); g.userData.h = h; chart.add(g); return g;
      });
      const arrow = new THREE.Mesh(new THREE.ConeGeometry(.45, .9, 4), M.red); chart.add(arrow);
      u.B.robot.position.x = -1.8;
      u.props = { bars, arrow };
      u.props.h = textSprite('♥', '#ff6f9c'); u.props.h.scale.setScalar(1.3); scene.add(u.props.h);
    }
  }

  const size = () => {
    const r = units[0].cv.getBoundingClientRect(); const w = Math.round(r.width), h = Math.round(r.height);
    if (!w || !h || (w === W && h === H)) return; W = w; H = h;
    renderer.setPixelRatio(dpr); renderer.setSize(W, H, false);
    units.forEach(u => { u.cv.width = W * dpr; u.cv.height = H * dpr; u.cam.aspect = W / H; u.cam.updateProjectionMatrix(); });
  };
  new ResizeObserver(size).observe(units[0].el); size();
  let visible = false; new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { rootMargin: '100px' }).observe(document.getElementById('steps'));
  document.getElementById('steps').classList.add('has3d');

  const ease = x => 1 - Math.pow(1 - x, 3);
  const back = x => { const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const clock = new THREE.Clock();
  const tick = () => {
    requestAnimationFrame(tick);
    if (!visible) return;
    size();
    const dt = Math.min(clock.getDelta(), .05);
    units.forEach(u => {
      const { B, props: P, i } = u; const on = u.el.classList.contains('on') || calm;
      if (on && !u.on) { u.on = true; u.enter = 0; u.hopV = 0; }
      if (!on && u.on) { u.on = false; }
      u.t += calm ? 0 : dt; const t = u.t;
      u.enter = on ? Math.min(1, u.enter + dt * 1.1) : Math.max(0, u.enter - dt * 2);
      const e = back(u.enter);

      // hop physics
      u.hopV -= 30 * dt; u.hop = Math.max(0, u.hop + u.hopV * dt); if (u.hop === 0 && u.hopV < 0) u.hopV = 0;
      u.spin = Math.max(0, u.spin - dt * 1.4);

      const r = B.robot;
      r.position.y = -.4 + (1 - Math.min(1, e)) * 9 + u.hop + Math.sin(t * 2.2) * .1;
      r.scale.setScalar(.6 + .4 * Math.min(1, e));
      r.rotation.y = (u.spin > 0 ? (1 - u.spin) * Math.PI * 2 : 0);
      B.shadow.scale.setScalar(Math.min(1, u.enter * 1.3) * (1 - Math.min(.5, u.hop * .12)));
      B.shadow.position.x = r.position.x;
      const sw = Math.sin(t * 2.2) * .12;
      B.arms[0].rotation.set(sw, 0, -.12 - sw * .4); B.arms[1].rotation.set(-sw, 0, .12 + sw * .4);
      B.head.rotation.set(Math.sin(t * 1.3) * .03, 0, 0);
      B.legs[0].rotation.x = u.hop > 0 ? -.35 : 0; B.legs[1].rotation.x = u.hop > 0 ? .25 : 0;

      if (i === 0) { // scanning with magnifier
        const sweep = Math.sin(t * 1.3);
        B.arms[1].rotation.set(-1.25 + Math.sin(t * 2.6) * .08, 0, .55 + sweep * .25);
        B.head.rotation.y = sweep * .45; r.rotation.y += sweep * .15;
        P.lens.material.opacity = .25 + .2 * (.5 + .5 * Math.sin(t * 4));
        if (((t * 20) | 0) % 3 === 0) B.face(null, u.blink > 0, sweep);
        P.q.forEach((s, k) => { s.position.y = 9.4 + k * -.6 + Math.sin(t * 1.6 + k * 2) * .5; s.material.opacity = on ? .55 + .45 * Math.sin(t * 2 + k * 3) : 0; s.material.rotation = Math.sin(t + k) * .25; });
      }
      if (i === 1) { // thinking, then idea!
        B.arms[0].rotation.set(-2.1, 0, .55); B.head.rotation.set(.08, -.25, .12 + Math.sin(t * 1.1) * .05);
        const cyc = (t % 4.5) / 4.5; const lit = on ? (cyc > .35 ? 1 : 0) : 0;
        const pop = cyc > .35 && cyc < .45 ? 1 + Math.sin((cyc - .35) / .1 * Math.PI) * .35 : 1;
        P.bulb.scale.setScalar((.3 + .7 * Math.min(1, e)) * pop);
        P.glass.material.emissiveIntensity += ((lit ? 2.2 : .05) - P.glass.material.emissiveIntensity) * .2;
        P.light.intensity = P.glass.material.emissiveIntensity * 6;
        P.rays.visible = !!lit; P.rays.rotation.z = t * .8; P.rays.scale.setScalar(1 + .15 * Math.sin(t * 8));
        P.bulb.position.y = 10.6 + Math.sin(t * 1.8) * .2 + (1 - Math.min(1, e)) * 6;
        if (lit && B.faceName !== 'excited' && cyc < .8) B.face('excited'); else if (!lit && B.faceName !== 'think') B.face('think');
        if (cyc > .8 && B.faceName !== 'happy') B.face('happy');
        P.orbit.rotation.y = t * .7; P.orbit.visible = u.enter > .5;
      }
      if (i === 2) { // launching rocket, bouncing with excitement
        B.arms[1].rotation.set(0, 0, 2.75 + Math.sin(t * 6) * .1); B.arms[0].rotation.set(0, 0, -2.2 - Math.sin(t * 9) * .5);
        if (on && u.hop === 0 && u.hopV === 0 && u.enter >= 1) u.hopV = 5.5;
        P.flame.scale.set(1 + Math.sin(t * 40) * .15, 1 + Math.sin(t * 33) * .3, 1);
        const top = new THREE.Vector3(); P.rocket.getWorldPosition(top);
        P.puffs.forEach(p => { p.userData.l += dt * 1.4; if (p.userData.l > 1) { p.userData.l = 0; p.position.set(top.x + (Math.random() - .5) * .4, top.y - 2, top.z); p.userData.vx = (Math.random() - .5) * 2; }
          const l = p.userData.l; p.position.y -= dt * 4; p.position.x += (p.userData.vx || 0) * dt; p.scale.setScalar(.4 + l * 1.4); p.material.opacity = on ? (1 - l) * .8 : 0; });
      }
      if (i === 3) { // bars grow, pointing & loving it
        const g = on ? Math.min(1, u.enter * 1.1) : 0;
        P.bars.forEach((b, k) => { const local = Math.max(0, Math.min(1, g * 1.6 - k * .3)); const hh = .4 + b.userData.h * ease(local) * (1 + .05 * Math.sin(t * 2 + k)); b.scale.y = hh; b.children[0].position.y = .5; });
        const tall = P.bars[2]; P.arrow.position.set(tall.position.x, tall.scale.y + .9 + Math.sin(t * 3) * .25, 0); P.arrow.rotation.y = t * 2;
        B.arms[1].rotation.set(-.3, 0, 1.45 + Math.sin(t * 3) * .12);
        P.h.position.set(r.position.x + 1.4 + Math.sin(t * 1.5) * .4, 10.6 + ((t * .8) % 1) * 1.8, 0); P.h.material.opacity = on ? 1 - ((t * .8) % 1) : 0;
        if (on && Math.sin(t * 1.4) > .995 && u.hop === 0) u.hopV = 6;
      }

      // blink
      if (t > u.nextBlink && B.faceName !== 'cool' && i !== 0) { u.blink = .14; u.nextBlink = t + 2.4 + Math.random() * 2.6; B.face(null, true); }
      if (u.blink > 0) { u.blink -= dt; if (u.blink <= 0 && i !== 0) B.face(null, false); }
      pulse(B, t);

      renderer.render(u.scene, u.cam);
      u.ctx.clearRect(0, 0, u.cv.width, u.cv.height);
      u.ctx.drawImage(renderer.domElement, 0, 0, u.cv.width, u.cv.height);
    });
  };
  tick();
}
