// Brick-built 3D robot mascot for the hero stage.
// Exposes window.bot3d = { look(x,y), react(type), face(name, ms) }.
import * as THREE from 'three';
import { makeBot, addLights, pulse } from './brickbot.js';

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

  addLights(scene);
  const B = makeBot(); const { robot, head, arms, legs, core, coreLight, antGlow, shadow } = B;
  scene.add(robot); scene.add(shadow);
  let faceName = 'happy', blink = 0, faceTimer = null, baseFace = 'happy';
  const drawFace = (n, closed) => B.face(n, closed);
  const face = (n, ms) => { faceName = n; drawFace(n, false); clearTimeout(faceTimer); if (ms) faceTimer = setTimeout(() => { faceName = baseFace; drawFace(baseFace, false); }, ms); };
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
    pulse(B, t);

    // blink
    if (t > nextBlink && faceName !== 'cool') { blink = .14; nextBlink = t + 2.5 + Math.random() * 2.5; drawFace(faceName, true); }
    if (blink > 0) { blink -= dt; if (blink <= 0) drawFace(faceName, false); }

    renderer.render(scene, camera);
  };
  tick();
  requestAnimationFrame(() => { cv.style.opacity = 1; const img = wrap.querySelector('img'); if (img) img.style.visibility = 'hidden'; });
}
