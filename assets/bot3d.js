// Brick-built 3D robot mascot for the hero stage.
// Exposes window.bot3d = { look(x,y), react(type), face(name, ms) }.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const wrap = document.getElementById('bot');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
function ok() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } }
if (wrap && ok()) try { init(); } catch (e) { console.warn('bot3d failed', e); }

function init() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const cv = renderer.domElement;
  cv.className = 'bot3d';
  cv.style.cssText = 'position:absolute;inset:-10% -6% -4%;width:112%;height:114%;opacity:0;transition:opacity .6s';
  wrap.appendChild(cv);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 5.6, 27); camera.lookAt(0, 4.9, 0);

  scene.add(new THREE.HemisphereLight(0xe8fdff, 0x0b2626, 1.25));
  const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(6, 10, 9); scene.add(key);
  const rim = new THREE.DirectionalLight(0x66fcf1, 2.2); rim.position.set(-7, 5, -6); scene.add(rim);
  const rim2 = new THREE.DirectionalLight(0xb9a7ff, 1.2); rim2.position.set(7, 3, -5); scene.add(rim2);

  // ---------- materials (glossy toy plastic) ----------
  const plastic = c => new THREE.MeshPhysicalMaterial({ color: c, roughness: .32, metalness: 0, clearcoat: .7, clearcoatRoughness: .25 });
  const M = { white: plastic(0xf3f6f8), teal: plastic(0x14b8ad), dark: plastic(0x2b3440), grey: plastic(0x9aa7b2), yellow: plastic(0xffc928), violet: plastic(0x8b6cff) };
  const glow = new THREE.MeshBasicMaterial({ color: 0x9ffff8 });

  const brick = (w, h, d, mat, studs = true, r = .12) => {
    const g = new THREE.Group();
    const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), mat); g.add(m);
    if (studs) {
      const nx = Math.max(1, Math.round(w)), nz = Math.max(1, Math.round(d));
      const sg = new THREE.CylinderGeometry(.3, .3, .22, 20);
      for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) {
        const s = new THREE.Mesh(sg, mat);
        s.position.set((i - (nx - 1) / 2) * (w / nx), h / 2 + .11, (k - (nz - 1) / 2) * (d / nz)); g.add(s);
      }
    }
    return g;
  };

  const robot = new THREE.Group(); scene.add(robot);
  const body = new THREE.Group(); robot.add(body);

  // feet + legs
  const legs = [];
  [-0.9, 0.9].forEach(x => {
    const leg = new THREE.Group(); leg.position.set(x, 2.1, 0);
    const l = brick(1.4, 1.5, 1.4, M.white, false); l.position.y = -.8; leg.add(l);
    const f = brick(1.6, .6, 2.0, M.dark, false); f.position.set(0, -1.75, .25); leg.add(f);
    robot.add(leg); legs.push(leg);
  });
  const hip = brick(3.6, .5, 1.8, M.grey, false); hip.position.y = 2.35; body.add(hip);

  // torso
  const torso = brick(3.6, 2.6, 2.0, M.teal, false); torso.position.y = 3.95; body.add(torso);
  const panel = new THREE.Mesh(new RoundedBoxGeometry(2.2, 1.5, .2, 2, .08), M.dark); panel.position.set(0, 4.0, 1.02); body.add(panel);
  const core = new THREE.Mesh(new THREE.CylinderGeometry(.38, .38, .14, 32), glow); core.rotation.x = Math.PI / 2; core.position.set(0, 4.05, 1.16); body.add(core);
  const coreLight = new THREE.PointLight(0x66fcf1, 6, 6); coreLight.position.set(0, 4.05, 2); body.add(coreLight);
  [-.75, .75].forEach(x => { const b = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, .12, 16), M.yellow); b.rotation.x = Math.PI / 2; b.position.set(x, 3.55, 1.16); body.add(b); });
  const shoulders = brick(3.6, .4, 2.0, M.white, true, .08); shoulders.position.y = 5.45; body.add(shoulders);

  // arms (pivot at shoulder)
  const arms = [];
  [-1, 1].forEach(side => {
    const arm = new THREE.Group(); arm.position.set(side * 2.35, 5.1, 0);
    const up = brick(1.0, 2.0, 1.0, M.white, false, .2); up.position.y = -.9; arm.add(up);
    const hand = new THREE.Mesh(new THREE.TorusGeometry(.42, .2, 12, 24, Math.PI * 1.5), M.yellow);
    hand.position.set(0, -2.2, .15); hand.rotation.set(Math.PI / 2, 0, Math.PI * .75); arm.add(hand);
    arm.rotation.z = side * .12;
    body.add(arm); arms.push(arm);
  });

  // head
  const head = new THREE.Group(); head.position.y = 6.0; body.add(head);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .5, 24), M.grey); neck.position.y = .1; head.add(neck);
  const skull = brick(3.4, 2.5, 2.6, M.white, true, .35); skull.position.y = 1.55; head.add(skull);
  [-1, 1].forEach(s => { const e = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .3, 24), M.teal); e.rotation.z = Math.PI / 2; e.position.set(s * 1.82, 1.55, 0); head.add(e); });
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .9, 10), M.grey); ant.position.set(.8, 3.35, 0); head.add(ant);
  const antBall = new THREE.Mesh(new THREE.SphereGeometry(.24, 20, 16), M.violet); antBall.position.set(.8, 3.85, 0); head.add(antBall);
  const antGlow = new THREE.Mesh(new THREE.SphereGeometry(.42, 20, 16), new THREE.MeshBasicMaterial({ color: 0xb9a7ff, transparent: true, opacity: .25 })); antBall.add(antGlow);

  // face screen with drawn expressions
  const fc = document.createElement('canvas'); fc.width = 512; fc.height = 320;
  const fx = fc.getContext('2d');
  const faceTex = new THREE.CanvasTexture(fc); faceTex.colorSpace = THREE.SRGBColorSpace; faceTex.anisotropy = 4;
  const screen = new THREE.Mesh(new RoundedBoxGeometry(2.8, 1.75, .12, 3, .05), [M.dark, M.dark, M.dark, M.dark, new THREE.MeshBasicMaterial({ map: faceTex }), M.dark]);
  screen.position.set(0, 1.5, 1.27); head.add(screen);

  let faceName = 'happy', blink = 0;
  function drawFace(n, closed) {
    fx.fillStyle = '#0b1418'; fx.fillRect(0, 0, 512, 320);
    const g = fx.createRadialGradient(256, 160, 20, 256, 160, 300); g.addColorStop(0, 'rgba(102,252,241,.10)'); g.addColorStop(1, 'rgba(0,0,0,0)'); fx.fillStyle = g; fx.fillRect(0, 0, 512, 320);
    fx.lineCap = 'round'; fx.lineJoin = 'round';
    const col = n === 'love' ? '#ff6f9c' : n === 'hurt' ? '#ff6b81' : '#66fcf1';
    fx.strokeStyle = col; fx.fillStyle = col; fx.shadowColor = col; fx.shadowBlur = 26; fx.lineWidth = 24;
    const E = [[166, 140], [346, 140]];
    if (closed && n !== 'cool') { E.forEach(([x, y]) => { fx.beginPath(); fx.moveTo(x - 38, y); fx.lineTo(x + 38, y); fx.stroke(); }); }
    else if (n === 'happy') { E.forEach(([x, y]) => { fx.beginPath(); fx.arc(x, y + 22, 40, Math.PI * 1.15, Math.PI * 1.85); fx.stroke(); }); }
    else if (n === 'love') {
      E.forEach(([x, y]) => { fx.beginPath(); fx.moveTo(x, y + 44); fx.bezierCurveTo(x - 70, y - 4, x - 34, y - 54, x, y - 18); fx.bezierCurveTo(x + 34, y - 54, x + 70, y - 4, x, y + 44); fx.fill(); });
    } else if (n === 'hurt') {
      E.forEach(([x, y]) => { fx.beginPath(); fx.moveTo(x - 30, y - 30); fx.lineTo(x + 30, y + 30); fx.moveTo(x + 30, y - 30); fx.lineTo(x - 30, y + 30); fx.stroke(); });
    } else if (n === 'cool') {
      fx.shadowBlur = 0; fx.fillStyle = '#020405';
      fx.beginPath(); fx.roundRect(96, 100, 140, 82, [10, 10, 40, 40]); fx.roundRect(276, 100, 140, 82, [10, 10, 40, 40]); fx.fill();
      fx.fillRect(220, 112, 72, 16);
      fx.strokeStyle = '#66fcf1'; fx.lineWidth = 6; fx.shadowColor = '#66fcf1'; fx.shadowBlur = 14;
      fx.beginPath(); fx.roundRect(96, 100, 140, 82, [10, 10, 40, 40]); fx.roundRect(276, 100, 140, 82, [10, 10, 40, 40]); fx.stroke();
      fx.fillStyle = 'rgba(255,255,255,.75)'; fx.shadowBlur = 0; fx.fillRect(116, 114, 34, 10); fx.fillRect(296, 114, 34, 10);
      fx.strokeStyle = col; fx.fillStyle = col;
    }
    // mouth
    fx.lineWidth = 16; fx.shadowBlur = 20; fx.strokeStyle = col; fx.beginPath();
    if (n === 'hurt') { fx.moveTo(206, 262); fx.quadraticCurveTo(256, 226, 306, 262); }
    else if (n === 'cool') { fx.moveTo(206, 236); fx.quadraticCurveTo(270, 276, 316, 228); }
    else { fx.moveTo(214, 236); fx.quadraticCurveTo(256, 278, 298, 236); }
    fx.stroke(); fx.shadowBlur = 0;
    faceTex.needsUpdate = true;
  }
  drawFace('happy');
  let faceTimer = null, baseFace = 'happy';
  const face = (n, ms) => { faceName = n; drawFace(n, false); clearTimeout(faceTimer); if (ms) faceTimer = setTimeout(() => { faceName = baseFace; drawFace(baseFace, false); }, ms); };

  // soft floor shadow
  const sc = document.createElement('canvas'); sc.width = sc.height = 128; const sx = sc.getContext('2d');
  const sg = sx.createRadialGradient(64, 64, 4, 64, 64, 62); sg.addColorStop(0, 'rgba(102,252,241,.45)'); sg.addColorStop(.5, 'rgba(0,0,0,.35)'); sg.addColorStop(1, 'rgba(0,0,0,0)'); sx.fillStyle = sg; sx.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(6.5, 3.2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = .02; scene.add(shadow);

  robot.position.y = -.4;

  // ---------- state & API ----------
  const look = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
  let jumpV = 0, jumpY = 0, shakeT = 0, spinT = 0, wave = 0, dance = false;
  window.bot3d = {
    look(x, y) { look.x = x; look.y = y; },
    face,
    react(t) {
      if (t === 'good') { if (jumpY < .05) jumpV = 7; face('love', 850); wave = 1; }
      else if (t === 'bad') { shakeT = .55; face('hurt', 900); }
      else if (t === 'win') { baseFace = 'cool'; face('cool'); spinT = 1; dance = true; jumpV = 8; }
      else if (t === 'reset') { baseFace = 'happy'; face('happy'); dance = false; }
      else if (t === 'poke') { if (jumpY < .05) jumpV = 6.5; face('happy'); wave = 1; }
    }
  };

  // ---------- sizing / visibility ----------
  const size = () => { const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
  new ResizeObserver(size).observe(wrap); size();
  let visible = true; new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(wrap);

  const clock = new THREE.Clock(); let t = 0, nextBlink = 2.5;
  const tick = () => {
    requestAnimationFrame(tick);
    if (!visible) return;
    const dt = Math.min(clock.getDelta(), .05); t += calm ? 0 : dt;
    cur.x += (look.x - cur.x) * .08; cur.y += (look.y - cur.y) * .08;

    // jump physics
    jumpV -= 30 * dt; jumpY = Math.max(0, jumpY + jumpV * dt); if (jumpY === 0 && jumpV < 0) { jumpV = dance ? 5.5 : 0; }
    const squash = jumpY === 0 && jumpV === 0 ? 1 : 1;
    robot.position.y = -.4 + jumpY + Math.sin(t * 2.2) * .12;
    shadow.scale.setScalar(1 - Math.min(.5, jumpY * .12));

    // body turn & look
    if (spinT > 0) { spinT = Math.max(0, spinT - dt * 1.3); }
    robot.rotation.y = cur.x * .45 + (1 - spinT) * 0 + (spinT > 0 ? (1 - spinT) * Math.PI * 2 : 0);
    robot.rotation.x = cur.y * .08;
    head.rotation.y = cur.x * .45; head.rotation.x = cur.y * .28 + Math.sin(t * 1.3) * .03;
    if (shakeT > 0) { shakeT -= dt; robot.rotation.z = Math.sin(shakeT * 60) * .14 * (shakeT / .55); } else robot.rotation.z = Math.sin(t * 1.1) * .03;

    // arms & legs
    wave = Math.max(0, wave - dt * .9);
    const sw = Math.sin(t * 2.2) * .12;
    if (dance) { arms[0].rotation.z = -2.6 + Math.sin(t * 8) * .4; arms[1].rotation.z = 2.6 - Math.sin(t * 8 + 1) * .4; }
    else {
      arms[0].rotation.z = -.12 - sw * .5; arms[0].rotation.x = sw;
      arms[1].rotation.z = wave > 0 ? 2.4 + Math.sin(t * 14) * .35 * wave : .12 + sw * .5; arms[1].rotation.x = -sw;
    }
    legs[0].rotation.x = jumpY > 0 ? -.35 : 0; legs[1].rotation.x = jumpY > 0 ? .25 : 0;

    // glow pulses
    const p = .5 + .5 * Math.sin(t * 3);
    core.material.color.setHSL(.48, .9, .62 + p * .12); coreLight.intensity = 4 + p * 4;
    antGlow.scale.setScalar(1 + p * .35); antGlow.material.opacity = .15 + p * .25;

    // blink
    if (t > nextBlink && faceName !== 'cool') { blink = .14; nextBlink = t + 2.5 + Math.random() * 2.5; drawFace(faceName, true); }
    if (blink > 0) { blink -= dt; if (blink <= 0) drawFace(faceName, false); }

    renderer.render(scene, camera);
  };
  tick();
  requestAnimationFrame(() => { cv.style.opacity = 1; const img = wrap.querySelector('img'); if (img) img.style.visibility = 'hidden'; });
}
