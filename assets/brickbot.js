// Shared brick-built robot model + expressive face screen.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const plastic = c => new THREE.MeshPhysicalMaterial({ color: c, roughness: .32, metalness: 0, clearcoat: .7, clearcoatRoughness: .25 });
export const MAT = () => ({ white: plastic(0xf3f6f8), teal: plastic(0x14b8ad), dark: plastic(0x2b3440), grey: plastic(0x9aa7b2), yellow: plastic(0xffc928), violet: plastic(0x8b6cff), red: plastic(0xff5a6e), blue: plastic(0x3f8cff) });

export function brick(w, h, d, mat, studs = true, r = .12) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), mat));
  if (studs) {
    const nx = Math.max(1, Math.round(w)), nz = Math.max(1, Math.round(d));
    const sg = new THREE.CylinderGeometry(.3, .3, .22, 20);
    for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) {
      const s = new THREE.Mesh(sg, mat);
      s.position.set((i - (nx - 1) / 2) * (w / nx), h / 2 + .11, (k - (nz - 1) / 2) * (d / nz)); g.add(s);
    }
  }
  return g;
}

export function addLights(scene) {
  scene.add(new THREE.HemisphereLight(0xe8fdff, 0x0b2626, 1.25));
  const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(6, 10, 9); scene.add(key);
  const rim = new THREE.DirectionalLight(0x66fcf1, 2.2); rim.position.set(-7, 5, -6); scene.add(rim);
  const rim2 = new THREE.DirectionalLight(0xb9a7ff, 1.2); rim2.position.set(7, 3, -5); scene.add(rim2);
}

// Draws an expression onto the face canvas.
function paint(fx, n, closed) {
  fx.fillStyle = '#0b1418'; fx.fillRect(0, 0, 512, 320);
  const g = fx.createRadialGradient(256, 160, 20, 256, 160, 300); g.addColorStop(0, 'rgba(102,252,241,.10)'); g.addColorStop(1, 'rgba(0,0,0,0)'); fx.fillStyle = g; fx.fillRect(0, 0, 512, 320);
  fx.lineCap = 'round'; fx.lineJoin = 'round';
  const col = { love: '#ff6f9c', hurt: '#ff6b81', excited: '#ffd25a', think: '#b9a7ff' }[n] || '#66fcf1';
  fx.strokeStyle = col; fx.fillStyle = col; fx.shadowColor = col; fx.shadowBlur = 26; fx.lineWidth = 24;
  const E = [[166, 140], [346, 140]];
  const star = (x, y, r) => { fx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; fx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } fx.closePath(); fx.fill(); };
  if (closed && n !== 'cool') { E.forEach(([x, y]) => { fx.beginPath(); fx.moveTo(x - 38, y); fx.lineTo(x + 38, y); fx.stroke(); }); }
  else if (n === 'happy') { E.forEach(([x, y]) => { fx.beginPath(); fx.arc(x, y + 22, 40, Math.PI * 1.15, Math.PI * 1.85); fx.stroke(); }); }
  else if (n === 'love') { E.forEach(([x, y]) => { fx.beginPath(); fx.moveTo(x, y + 44); fx.bezierCurveTo(x - 70, y - 4, x - 34, y - 54, x, y - 18); fx.bezierCurveTo(x + 34, y - 54, x + 70, y - 4, x, y + 44); fx.fill(); }); }
  else if (n === 'hurt') { E.forEach(([x, y]) => { fx.beginPath(); fx.moveTo(x - 30, y - 30); fx.lineTo(x + 30, y + 30); fx.moveTo(x + 30, y - 30); fx.lineTo(x - 30, y + 30); fx.stroke(); }); }
  else if (n === 'excited') { E.forEach(([x, y]) => star(x, y, 52)); }
  else if (n === 'curious') {
    fx.lineWidth = 14; E.forEach(([x, y], i) => { fx.beginPath(); fx.arc(x, y, i ? 40 : 52, 0, 7); fx.stroke(); });
    fx.beginPath(); fx.arc(E[0][0] + paint.look * 18, E[0][1] + 6, 20, 0, 7); fx.arc(E[1][0] + paint.look * 14, E[1][1] + 6, 15, 0, 7); fx.fill();
    fx.lineWidth = 12; fx.beginPath(); fx.moveTo(110, 62); fx.quadraticCurveTo(166, 36, 214, 66); fx.stroke();
  }
  else if (n === 'think') {
    fx.beginPath(); fx.arc(166, 150, 30, 0, 7); fx.fill();
    fx.lineWidth = 20; fx.beginPath(); fx.moveTo(310, 146); fx.lineTo(384, 146); fx.stroke();
    fx.lineWidth = 12; fx.beginPath(); fx.moveTo(300, 96); fx.lineTo(390, 78); fx.stroke();
  }
  else if (n === 'cool') {
    fx.shadowBlur = 0; fx.fillStyle = '#020405';
    fx.beginPath(); fx.roundRect(96, 100, 140, 82, [10, 10, 40, 40]); fx.roundRect(276, 100, 140, 82, [10, 10, 40, 40]); fx.fill();
    fx.fillRect(220, 112, 72, 16);
    fx.strokeStyle = '#66fcf1'; fx.lineWidth = 6; fx.shadowColor = '#66fcf1'; fx.shadowBlur = 14;
    fx.beginPath(); fx.roundRect(96, 100, 140, 82, [10, 10, 40, 40]); fx.roundRect(276, 100, 140, 82, [10, 10, 40, 40]); fx.stroke();
    fx.fillStyle = 'rgba(255,255,255,.75)'; fx.shadowBlur = 0; fx.fillRect(116, 114, 34, 10); fx.fillRect(296, 114, 34, 10);
  }
  fx.lineWidth = 16; fx.shadowBlur = 20; fx.strokeStyle = col; fx.fillStyle = col; fx.beginPath();
  if (n === 'hurt') { fx.moveTo(206, 262); fx.quadraticCurveTo(256, 226, 306, 262); fx.stroke(); }
  else if (n === 'cool') { fx.moveTo(206, 236); fx.quadraticCurveTo(270, 276, 316, 228); fx.stroke(); }
  else if (n === 'excited') { fx.moveTo(206, 226); fx.quadraticCurveTo(256, 300, 306, 226); fx.closePath(); fx.fill(); }
  else if (n === 'curious') { fx.arc(270, 248, 18, 0, 7); fx.lineWidth = 12; fx.stroke(); }
  else if (n === 'think') { fx.moveTo(226, 250); fx.quadraticCurveTo(262, 240, 300, 256); fx.stroke(); }
  else { fx.moveTo(214, 236); fx.quadraticCurveTo(256, 278, 298, 236); fx.stroke(); }
  fx.shadowBlur = 0;
}
paint.look = 0;

export function makeBot(opts = {}) {
  const M = opts.mat || MAT();
  const torsoMat = opts.torso || M.teal;
  const glow = new THREE.MeshBasicMaterial({ color: 0x9ffff8 });
  const robot = new THREE.Group();
  const body = new THREE.Group(); robot.add(body);

  const legs = [];
  [-0.9, 0.9].forEach(x => {
    const leg = new THREE.Group(); leg.position.set(x, 2.1, 0);
    const l = brick(1.4, 1.5, 1.4, M.white, false); l.position.y = -.8; leg.add(l);
    const f = brick(1.6, .6, 2.0, M.dark, false); f.position.set(0, -1.75, .25); leg.add(f);
    robot.add(leg); legs.push(leg);
  });
  const hip = brick(3.6, .5, 1.8, M.grey, false); hip.position.y = 2.35; body.add(hip);
  const torso = brick(3.6, 2.6, 2.0, torsoMat, false); torso.position.y = 3.95; body.add(torso);
  const panel = new THREE.Mesh(new RoundedBoxGeometry(2.2, 1.5, .2, 2, .08), M.dark); panel.position.set(0, 4.0, 1.02); body.add(panel);
  const core = new THREE.Mesh(new THREE.CylinderGeometry(.38, .38, .14, 32), glow); core.rotation.x = Math.PI / 2; core.position.set(0, 4.05, 1.16); body.add(core);
  const coreLight = new THREE.PointLight(0x66fcf1, 6, 6); coreLight.position.set(0, 4.05, 2); body.add(coreLight);
  [-.75, .75].forEach(x => { const b = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, .12, 16), M.yellow); b.rotation.x = Math.PI / 2; b.position.set(x, 3.55, 1.16); body.add(b); });
  const shoulders = brick(3.6, .4, 2.0, M.white, true, .08); shoulders.position.y = 5.45; body.add(shoulders);

  const arms = [], hands = [];
  [-1, 1].forEach(side => {
    const arm = new THREE.Group(); arm.position.set(side * 2.35, 5.1, 0);
    const up = brick(1.0, 2.0, 1.0, M.white, false, .2); up.position.y = -.9; arm.add(up);
    const hand = new THREE.Group(); hand.position.set(0, -2.2, .15); arm.add(hand);
    const c = new THREE.Mesh(new THREE.TorusGeometry(.42, .2, 12, 24, Math.PI * 1.5), M.yellow);
    c.rotation.set(Math.PI / 2, 0, Math.PI * .75); hand.add(c);
    arm.rotation.z = side * .12;
    body.add(arm); arms.push(arm); hands.push(hand);
  });

  const head = new THREE.Group(); head.position.y = 6.0; body.add(head);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .5, 24), M.grey); neck.position.y = .1; head.add(neck);
  const skull = brick(3.4, 2.5, 2.6, M.white, true, .35); skull.position.y = 1.55; head.add(skull);
  [-1, 1].forEach(s => { const e = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .3, 24), torsoMat); e.rotation.z = Math.PI / 2; e.position.set(s * 1.82, 1.55, 0); head.add(e); });
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .9, 10), M.grey); ant.position.set(.8, 3.35, 0); head.add(ant);
  const antBall = new THREE.Mesh(new THREE.SphereGeometry(.24, 20, 16), M.violet); antBall.position.set(.8, 3.85, 0); head.add(antBall);
  const antGlow = new THREE.Mesh(new THREE.SphereGeometry(.42, 20, 16), new THREE.MeshBasicMaterial({ color: 0xb9a7ff, transparent: true, opacity: .25 })); antBall.add(antGlow);

  const fc = document.createElement('canvas'); fc.width = 512; fc.height = 320;
  const fx = fc.getContext('2d');
  const tex = new THREE.CanvasTexture(fc); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const screen = new THREE.Mesh(new RoundedBoxGeometry(2.8, 1.75, .12, 3, .05), [M.dark, M.dark, M.dark, M.dark, new THREE.MeshBasicMaterial({ map: tex }), M.dark]);
  screen.position.set(0, 1.5, 1.27); head.add(screen);
  let cur = 'happy';
  const face = (n, closed, look = 0) => { if (n) cur = n; paint.look = look; paint(fx, cur, closed); tex.needsUpdate = true; };
  face(opts.face || 'happy');

  const sc = document.createElement('canvas'); sc.width = sc.height = 128; const sx = sc.getContext('2d');
  const sg = sx.createRadialGradient(64, 64, 4, 64, 64, 62); sg.addColorStop(0, opts.shadowColor || 'rgba(102,252,241,.45)'); sg.addColorStop(.5, 'rgba(0,0,0,.3)'); sg.addColorStop(1, 'rgba(0,0,0,0)'); sx.fillStyle = sg; sx.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(6.5, 3.2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = .02;

  return { robot, body, head, arms, hands, legs, core, coreLight, antGlow, face, get faceName() { return cur; }, shadow, M };
}

export function pulse(bot, t) {
  const p = .5 + .5 * Math.sin(t * 3);
  bot.core.material.color.setHSL(.48, .9, .62 + p * .12); bot.coreLight.intensity = 4 + p * 4;
  bot.antGlow.scale.setScalar(1 + p * .35); bot.antGlow.material.opacity = .15 + p * .25;
}
