// Real-time 3D Dubai skyline with FREELANCER built as glass towers.
// Falls back to the 2D canvas animation if WebGL is unavailable.
import * as THREE from 'three';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { Reflector } from 'three/addons/objects/Reflector.js';

const host = document.querySelector('.hero-top');
const base = new URL('.', import.meta.url).href; // .../assets/
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = () => innerWidth < 700;
const CY = 0x66fcf1, VI = 0xb06bff;

function supportsWebGL() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } }
if (host && supportsWebGL()) init().catch(err => { console.warn('3D hero failed, using 2D', err); window.__3d = false; });
else window.__3d = false;

async function init() {
  const font = await new FontLoader().loadAsync(base + 'three/fonts/helvetiker_bold.typeface.json');

  // ---------- renderer / scene / camera ----------
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, small() ? 1.25 : 1.6));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const cv = renderer.domElement; cv.className = 'retro'; cv.setAttribute('aria-hidden', 'true'); cv.style.zIndex = 0; cv.style.opacity = 0; cv.style.transition = 'opacity .8s ease';
  host.prepend(cv);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x05131c, 110, 320);
  scene.background = skyTexture();
  const camera = new THREE.PerspectiveCamera(38, 2, 0.1, 600);

  // ---------- lights ----------
  scene.add(new THREE.HemisphereLight(0xa9d8ff, 0x0b141c, 1.1));
  const moon = new THREE.DirectionalLight(0xdbeeff, 1.4); moon.position.set(40, 70, 50); scene.add(moon);
  
  const front = new THREE.PointLight(CY, 30, 70, 1.6); front.position.set(0, 8, 18); scene.add(front);

  // ---------- textures ----------
  const winTex = windowTexture();
  const mkWin = (rx, ry) => { const t = winTex.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };

  // ---------- sun + stars ----------
  const sun = new THREE.Mesh(new THREE.CircleGeometry(34, 64), new THREE.MeshBasicMaterial({ map: sunTexture(), transparent: true, opacity: .55, fog: false, depthWrite: false }));
  sun.position.set(0, 22, -175); scene.add(sun);
  const starG = new THREE.BufferGeometry(); const sp = [];
  for (let i = 0; i < 700; i++) sp.push((Math.random() - .5) * 600, 40 + Math.random() * 160, -190 - Math.random() * 60);
  starG.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  const stars = new THREE.Points(starG, new THREE.PointsMaterial({ color: 0xbfffff, size: 0.9, transparent: true, opacity: .75, fog: false }));
  scene.add(stars);

  // ---------- ground: reflective water + grid ----------
  let mirror = null;
  if (!small()) {
    mirror = new Reflector(new THREE.PlaneGeometry(500, 500), { textureWidth: 1024, textureHeight: 512, color: 0x5a7f88, clipBias: 0.003 });
    mirror.rotation.x = -Math.PI / 2; mirror.position.y = -0.02; scene.add(mirror);
  }
  const water = new THREE.Mesh(new THREE.PlaneGeometry(500, 500), new THREE.MeshStandardMaterial({ color: 0x03121a, metalness: .2, roughness: .35, transparent: true, opacity: mirror ? .72 : 1 }));
  water.rotation.x = -Math.PI / 2; scene.add(water);
  const grid = new THREE.GridHelper(500, 125, CY, CY); grid.material.transparent = true; grid.material.opacity = .05; grid.position.y = .02; scene.add(grid);

  // ---------- materials ----------
  const glass = (rx = 1, ry = 1, tint = 0x0c1f2a, em = 0xffffff, ei = .55) => (ei *= .6, 0) || new THREE.MeshStandardMaterial({ color: tint, metalness: .55, roughness: .3, emissive: em, emissiveMap: mkWin(rx, ry), emissiveIntensity: ei });
  const lineM = (c, o = .28) => new THREE.LineBasicMaterial({ color: c, transparent: true, opacity: o });
  const upLight = (obj, c, y = 6, i = 40, d = 45) => { const L = new THREE.PointLight(c, i * .4, d, 1.6); L.position.set(0, y, 9); obj.add(L); };
  const edgeMat = new THREE.LineBasicMaterial({ color: 0xbfe9ef, transparent: true, opacity: .18 });
  const outline = (mesh, th = 25, mat = edgeMat) => { const l = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, th), mat); mesh.add(l); return l; };

  // ---------- generic towers (instanced) ----------
  const tGeo = new THREE.BoxGeometry(1, 1, 1); tGeo.translate(0, .5, 0);
  const PAL = [[0x1a1208, 0xffc878, .45], [0x081a24, 0x66fcf1, .4], [0x120a22, 0xb98bff, .45], [0x081428, 0x6fa8ff, .45]];
  const rows = [{ z: -100, step: 8.5, base: 10, peak: 26, w: 6 }, { z: -128, step: 10, base: 16, peak: 38, w: 7.5 }];
  const slots = []; rows.forEach((r, ri) => { for (let x = -150; x <= 150; x += r.step) slots.push({ x: x + (ri ? r.step / 2 : 0), r }); });
  const towerSets = PAL.map(([c, e, i]) => { const m = new THREE.InstancedMesh(tGeo, glass(2, 6, c, e, i), Math.ceil(slots.length / PAL.length) + 1); m.count = 0; scene.add(m); return m; });
  const dummy = new THREE.Object3D(); const towerInfo = [];
  slots.forEach(({ x, r }, i) => {
    const center = Math.exp(-Math.pow(x / 70, 2));            // taller toward the middle
    const h = r.base + (r.peak - r.base) * center + ((i * 37) % 7) - 3;
    const w = r.w * (.8 + ((i * 13) % 5) * .08), d = w;
    const set = towerSets[i % PAL.length], idx = set.count++;
    towerInfo.push({ x, z: r.z, h, w, d, p: 0, delay: .2 + Math.abs(x) / 150 * 1.5, set, idx });
    dummy.position.set(x, 0, r.z); dummy.scale.set(w, .001, d); dummy.updateMatrix(); set.setMatrixAt(idx, dummy.matrix);
  });

  // ---------- Dubai landmarks ----------
  const landmarks = new THREE.Group(); landmarks.scale.set(small() ? 1.1 : 1.35, 1.25, small() ? 1.1 : 1.35); scene.add(landmarks);
  const lmList = [];
  const SPX = small() ? .6 : 1;
  const addLM = (obj, x, z, delay) => { obj.position.set(x * SPX, 0, z); obj.scale.y = .001; obj.userData = { p: 0, delay }; landmarks.add(obj); lmList.push(obj); };

  // Burj Khalifa: stepped hexagonal tiers + spire
  { const g = new THREE.Group(); const tiers = [[4.2, 14], [3.5, 10], [2.8, 9], [2.1, 8], [1.5, 7], [1, 6], [.6, 5]]; let y = 0;
    tiers.forEach(([r, h], i) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r * .92, r, h, 6), glass(3, h / 4, 0x8aa4b4, 0xffe2a8, 1.1)); m.position.y = y + h / 2; m.rotation.y = i * .25; outline(m, 30, lineM(0xfff1c8)); g.add(m); y += h; });
    upLight(g, 0xffd28a, 10, 70, 60);
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(.05, .35, 14, 8), new THREE.MeshStandardMaterial({ color: 0xbfefff, metalness: 1, roughness: .2, emissive: 0x66fcf1, emissiveIntensity: .4 })); spire.position.y = y + 7; g.add(spire);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(.45, 12, 12), new THREE.MeshBasicMaterial({ color: 0xff5c8a })); tip.position.y = y + 14.2; tip.userData.blink = true; g.add(tip);
    addLM(g, 0, -62, .3); }
  // Burj Al Arab: sail
  { const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(-2.5, 14, 6, 26); s.lineTo(7.2, 27.5); s.lineTo(7.2, 0); s.lineTo(0, 0);
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 4, bevelEnabled: false, curveSegments: 18 }), glass(.25, .3, 0xe9eef5, 0xff4fd8, .9)); m.position.z = -2; outline(m, 20, lineM(0xff8af0));
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.8, .3, 24), new THREE.MeshStandardMaterial({ color: 0xdffcff, emissive: CY, emissiveIntensity: .5 })); pad.position.set(6.2, 19, 4); m.add(pad);
    const g = new THREE.Group(); m.position.x = -3.6; g.add(m); g.rotation.y = .25; upLight(g, 0xd94dff, 10, 45, 40); addLM(g, -66, -62, 1.1); }
  // Emirates Towers
  { const g = new THREE.Group(); [[0, 30], [5.5, 25]].forEach(([dx, h]) => { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(4, 0); s.lineTo(4, h); s.lineTo(0, h - 4); s.lineTo(0, 0);
      const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 3.6, bevelEnabled: false }), glass(.3, .3, 0x4f6f66, 0x5cffb0, 1)); m.position.x = dx - 4.7; outline(m, 20, lineM(0x7dffc2)); g.add(m); });
    upLight(g, 0x3dff9e, 6, 50, 45); addLM(g, -46, -62, .8); }
  // Dubai Frame
  { const g = new THREE.Group(); const fm = glass(.6, .3, 0xc9a24a, 0xffc14a, .6); fm.metalness = 1; fm.roughness = .28;
    [[-4, 9, 1.4, 18], [4, 9, 1.4, 18], [0, 18.4, 9.4, 1.8]].forEach(([x, y, w, h]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 1.6), fm); m.position.set(x, y, 0); outline(m, 20, new THREE.LineBasicMaterial({ color: 0xffd27a })); g.add(m); });
    upLight(g, 0xffb640, 6, 60, 40); addLM(g, -24, -62, .5); }
  // Museum of the Future: torus ring
  { const m = new THREE.Mesh(new THREE.TorusGeometry(5, 2.2, 24, 48), new THREE.MeshStandardMaterial({ color: 0xcfe9f2, metalness: 1, roughness: .15, emissive: CY, emissiveIntensity: .45 })); m.scale.set(.8, 1.15, .7); m.position.y = 7.5;
    const base = new THREE.Mesh(new THREE.BoxGeometry(12, 1.6, 6), glass(1, .2)); base.position.y = .8;
    const g = new THREE.Group(); g.add(m, base); outline(m, 40, new THREE.LineBasicMaterial({ color: CY, transparent: true, opacity: .25 })); upLight(g, 0x33e6ff, 4, 70, 40); addLM(g, 24, -62, .5); }
  // Cayan Tower: twisted
  { const geo = new THREE.BoxGeometry(4, 34, 4, 1, 40, 1); geo.translate(0, 17, 0); const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const y = p.getY(i), a = (y / 34) * Math.PI / 2, x = p.getX(i), z = p.getZ(i); p.setXYZ(i, x * Math.cos(a) - z * Math.sin(a), y, x * Math.sin(a) + z * Math.cos(a)); }
    geo.computeVertexNormals(); const m = new THREE.Mesh(geo, glass(1, 6, 0x1b3a7a, 0x5f8dff, 1.2)); outline(m, 30, lineM(0x8fb0ff)); upLight(m, 0x4f7dff, 10, 60, 50); addLM(m, 45, -62, .8); }
  // Ain Dubai: rotating wheel
  let wheel;
  { const g = new THREE.Group(); wheel = new THREE.Group(); wheel.position.y = 14;
    const rimM = new THREE.MeshStandardMaterial({ color: 0xdffcff, metalness: 1, roughness: .2, emissive: CY, emissiveIntensity: .6 });
    wheel.add(new THREE.Mesh(new THREE.TorusGeometry(11, .25, 8, 96), rimM));
    for (let k = 0; k < 24; k++) { const a = k / 24 * Math.PI * 2;
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 11, 4), new THREE.MeshBasicMaterial({ color: CY, transparent: true, opacity: .5 })); spoke.position.set(Math.cos(a) * 5.5, Math.sin(a) * 5.5, 0); spoke.rotation.z = a + Math.PI / 2; wheel.add(spoke);
      const cab = new THREE.Mesh(new THREE.SphereGeometry(.5, 10, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color().setHSL(k / 24, .9, .6) })); cab.position.set(Math.cos(a) * 11, Math.sin(a) * 11, 0); wheel.add(cab); }
    const legM = new THREE.MeshStandardMaterial({ color: 0xbfdfe8, metalness: 1, roughness: .3 });
    [-1, 1].forEach(sx => { const leg = new THREE.Mesh(new THREE.CylinderGeometry(.25, .5, 15, 8), legM); leg.position.set(sx * 3.2, 7, 0); leg.rotation.z = -sx * .22; g.add(leg); });
    g.add(wheel); g.rotation.y = 0; upLight(g, 0xff7ad9, 14, 50, 45); addLM(g, 67, -62, 1.1); }

  // ---------- FREELANCER letters ----------
  const word = 'FREELANCER', size = 9, depth = 2.6, gap = .35;
  const letters = new THREE.Group(); scene.add(letters);
  const lMat = (i) => new THREE.MeshStandardMaterial({ color: 0x9fb3bf, metalness: .85, roughness: .38, emissive: 0xffffff, emissiveMap: mkWin(.11, .11), emissiveIntensity: .28 });
  let x = 0; const letterMeshes = [];
  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    const geo = new TextGeometry(ch, { font, size, height: depth, curveSegments: 6, bevelEnabled: true, bevelThickness: .18, bevelSize: .12, bevelSegments: 2 });
    geo.computeBoundingBox(); const bb = geo.boundingBox; geo.translate(-bb.min.x, -bb.min.y, -depth / 2);
    const m = new THREE.Mesh(geo, lMat(i));
    const edges = outline(m, 30, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: .25 }));
    const pivot = new THREE.Group(); pivot.add(m); pivot.position.x = x; pivot.scale.y = .001;
    pivot.userData = { p: 0, delay: .4 + i * .18, edges, mesh: m }; m.userData.pivot = pivot;
    letters.add(pivot); letterMeshes.push(m);
    x += (bb.max.x - bb.min.x) + gap;
  }
  const wordW = x - gap; letters.position.set(-wordW / 2, 0, 6);
  // floor glow under the word
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(wordW * 1.3, 14), new THREE.MeshBasicMaterial({ map: radialTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .3 }));
  glow.rotation.x = -Math.PI / 2; glow.position.set(0, .05, 7); scene.add(glow);

  // ---------- air taxis (eVTOL) flying in tidy lanes ----------
  const taxis = [];
  const bodyM = new THREE.MeshStandardMaterial({ color: 0xf2f7fa, metalness: .6, roughness: .25 });
  const glassM = new THREE.MeshStandardMaterial({ color: 0x0a2233, metalness: .9, roughness: .1, emissive: 0x2ad4ff, emissiveIntensity: .35 });
  const rotorM = new THREE.MeshBasicMaterial({ color: 0xbffcff, transparent: true, opacity: .35, side: THREE.DoubleSide });
  const lanes = small() ? [[34, 26, .055, 0], [48, 34, -.045, 2.1]] : [[36, 26, .05, 0], [52, 33, -.04, 1.4], [64, 40, .035, 3.1], [44, 46, -.03, 4.6], [28, 30, .06, 5.5]];
  lanes.forEach(([rx, h, sp, ph], li) => {
    const t = new THREE.Group(); const s2 = 1.35;
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(.55, 2.2, 6, 12), bodyM); body.rotation.z = Math.PI / 2; t.add(body);
    const cab = new THREE.Mesh(new THREE.SphereGeometry(.6, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), glassM); cab.position.set(.7, .25, 0); cab.scale.set(1.2, .8, .9); t.add(cab);
    const wing = new THREE.Mesh(new THREE.BoxGeometry(.8, .08, 5.2), bodyM); wing.position.set(.1, .15, 0); t.add(wing);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(.6, .08, 2.4), bodyM); tail.position.set(-1.4, .35, 0); t.add(tail);
    const rotors = [];
    [[.1, 2.5], [.1, -2.5], [-1.4, 1.2], [-1.4, -1.2]].forEach(([x, z]) => { const r = new THREE.Mesh(new THREE.CircleGeometry(.75, 20), rotorM); r.rotation.x = -Math.PI / 2; r.position.set(x, .45, z); t.add(r); rotors.push(r);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .3, 8), bodyM); hub.position.set(x, .3, z); t.add(hub); });
    const navL = new THREE.Mesh(new THREE.SphereGeometry(.13, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff3b5c })); navL.position.set(.1, .15, 2.65);
    const navR = new THREE.Mesh(new THREE.SphereGeometry(.13, 8, 8), new THREE.MeshBasicMaterial({ color: 0x38ff8c })); navR.position.set(.1, .15, -2.65);
    const strobe = new THREE.Mesh(new THREE.SphereGeometry(.16, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffffff })); strobe.position.set(-1.9, .4, 0);
    const under = new THREE.PointLight(0x9ff6ff, 6, 12, 2); under.position.y = -.8;
    t.add(navL, navR, strobe, under); t.scale.setScalar(s2);
    // light trail
    const trailN = 40, trailPos = new Float32Array(trailN * 3);
    const trailG = new THREE.BufferGeometry(); trailG.setAttribute('position', new THREE.BufferAttribute(trailPos, 3));
    const trail = new THREE.Points(trailG, new THREE.PointsMaterial({ color: li % 2 ? 0xb98bff : 0x66fcf1, size: .3, transparent: true, opacity: .3, blending: THREE.AdditiveBlending, depthWrite: false }));
    scene.add(trail);
    t.userData = { rx, h, sp, ph, rotors, strobe, trail, trailPos, trailN, k: 0 };
    scene.add(t); taxis.push(t);
  });

  // ---------- sparks ----------
  const sparkN = 300, sparkPos = new Float32Array(sparkN * 3), sparkVel = new Float32Array(sparkN * 3), sparkLife = new Float32Array(sparkN);
  const sparkGeo = new THREE.BufferGeometry(); sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
  const sparks = new THREE.Points(sparkGeo, new THREE.PointsMaterial({ color: 0xbffcf8, size: .35, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  scene.add(sparks); let sparkIdx = 0;
  const burst = (p, n = 60) => { for (let k = 0; k < n; k++) { const i = sparkIdx++ % sparkN; sparkPos.set([p.x, p.y, p.z], i * 3); sparkVel.set([(Math.random() - .5) * 18, Math.random() * 16 + 4, (Math.random() - .5) * 18], i * 3); sparkLife[i] = 1; } };

  // ---------- post-processing ----------
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), small() ? .28 : .32, .35, .62); composer.addPass(bloom);
  composer.addPass(new OutputPass());

  // ---------- sizing ----------
  let W = 1, H = 1, baseDist = 70;
  const resize = () => {
    W = host.clientWidth; H = host.clientHeight; renderer.setSize(W, H, false); composer.setSize(W, H);
    camera.aspect = W / H;
    const needW = wordW * 1.4, vfov = THREE.MathUtils.degToRad(camera.fov);
    baseDist = Math.max(78, needW / (2 * Math.tan(vfov / 2) * camera.aspect)) * 1.2;
    camera.updateProjectionMatrix();
    if (mirror) mirror.getRenderTarget().setSize(Math.round(W * .6), Math.round(H * .6));
  };
  new ResizeObserver(resize).observe(host); resize();

  // ---------- interaction ----------
  const mouse = new THREE.Vector2(), aim = { x: 0, y: 0 }, cam = { x: 0, y: 0 }; let inside = false, hovered = null;
  const ray = new THREE.Raycaster();
  host.addEventListener('pointermove', e => { const r = host.getBoundingClientRect(); mouse.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); aim.x = mouse.x; aim.y = mouse.y; inside = true; });
  host.addEventListener('pointerleave', () => { aim.x = aim.y = 0; inside = false; });
  host.addEventListener('pointerdown', e => {
    const r = host.getBoundingClientRect(); mouse.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(mouse, camera);
    const hit = ray.intersectObjects(letterMeshes, false)[0];
    if (hit) { const pv = hit.object.userData.pivot; pv.userData.p = 0; pv.userData.delay = 0; burst(hit.point, 90); }
    else { const h2 = ray.intersectObjects([water], false)[0]; letters.children.forEach((pv, i) => { pv.userData.p = 0; pv.userData.delay = i * .08; }); if (h2) burst(h2.point, 80); }
  });

  // ---------- loop ----------
  // A still poster of this exact scene is already on screen, so start fully built (no re-build jump),
  // pre-compile shaders off the critical path, then cross-fade once a few frames have rendered.
  const hasPoster = document.documentElement.classList.contains('nogpu');
  if (hasPoster) {
    towerInfo.forEach(t => { t.p = .999; t.delay = 0; });
    lmList.forEach(o => { o.userData.p = .999; o.userData.delay = 0; });
    letters.children.forEach(pv => { pv.userData.p = .999; pv.userData.delay = 0; });
  }
  try { if (renderer.compileAsync) await renderer.compileAsync(scene, camera); else renderer.compile(scene, camera); } catch (e) {}
  window.__3d = true;
  let shown = 0; const reveal = () => { if (++shown < 6) return requestAnimationFrame(reveal); cv.style.transition = 'opacity .9s ease'; cv.style.opacity = 1; };
  requestAnimationFrame(reveal);
  document.querySelectorAll('#city,#cityF').forEach(c => c.style.display = 'none');
  let visible = true; new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(host);
  const clock = new THREE.Clock(); const tmp = new THREE.Vector3(); const ease = t => 1 - Math.pow(1 - t, 3);
  if (calm) { towerInfo.forEach(t => t.p = 1); lmList.forEach(o => o.userData.p = 1); letters.children.forEach(pv => pv.userData.p = 1); }

  const tick = () => {
    requestAnimationFrame(tick);
    if (!visible) { clock.getDelta(); return; }
    const dt = Math.min(.05, clock.getDelta()), t = clock.elapsedTime;
    // camera parallax + slow breathing
    cam.x += (aim.x - cam.x) * .05; cam.y += (aim.y - cam.y) * .05;
    const dist = baseDist + (calm ? 0 : Math.sin(t * .15) * 2);
    camera.position.set(cam.x * 10, 13 + cam.y * 4, dist);
    camera.lookAt(cam.x * 2, 21 + cam.y * 2, -40);
    // build animations
    const grow = (u, spd) => { if (u.delay > 0) { u.delay -= dt; return u.p; } u.p = Math.min(1, u.p + dt * spd); return u.p; };
    for (let i = 0; i < towerInfo.length; i++) { const ti = towerInfo[i]; if (ti.p < 1) { grow(ti, .5); dummy.position.set(ti.x, 0, ti.z); dummy.scale.set(ti.w, Math.max(.001, ti.h * ease(ti.p)), ti.d); dummy.updateMatrix(); ti.set.setMatrixAt(ti.idx, dummy.matrix); ti.set.instanceMatrix.needsUpdate = true; } }
    lmList.forEach(o => { if (o.userData.p < 1) { grow(o.userData, .35); o.scale.y = Math.max(.001, ease(o.userData.p)); } });
    let building = null;
    letters.children.forEach(pv => { const u = pv.userData; if (u.p < 1) { grow(u, inside ? .9 : .55); pv.scale.y = Math.max(.001, ease(u.p)); if (!building && u.delay <= 0) building = pv; } });
    // hover glow on letters
    if (inside) { ray.setFromCamera(mouse, camera); const h = ray.intersectObjects(letterMeshes, false)[0]; hovered = h ? h.object : null; } else hovered = null;
    letterMeshes.forEach(m => { const on = m === hovered; m.material.emissiveIntensity += ((on ? 1.1 : .28) - m.material.emissiveIntensity) * .15; m.userData.pivot.userData.edges.material.opacity = on ? .8 : .25; });
    // landmarks + details
    if (wheel) wheel.rotation.z += dt * .12;
    scene.traverse(o => { if (o.userData.blink) o.visible = Math.sin(t * 4) > 0; });
    stars.material.opacity = .6 + Math.sin(t * 1.3) * .15;
    // air taxis
    taxis.forEach(tx => { const u = tx.userData, a = t * u.sp + u.ph;
      const x = Math.cos(a) * u.rx, z = -40 + Math.sin(a) * u.rx * .55, y = u.h + Math.sin(t * .6 + u.ph) * 1.2;
      const nx = Math.cos(a + .01 * Math.sign(u.sp)) * u.rx, nz = -40 + Math.sin(a + .01 * Math.sign(u.sp)) * u.rx * .55;
      tx.position.set(x, y, z); tx.rotation.y = Math.atan2(-(nz - z), nx - x); tx.rotation.z = Math.sin(t * .6 + u.ph) * .05;
      u.rotors.forEach((r, i) => r.rotation.z += dt * (30 + i));
      u.strobe.visible = (t * 1.5 + u.ph) % 1 < .12;
      u.trailPos.copyWithin(3, 0, (u.trailN - 1) * 3); u.trailPos[0] = x; u.trailPos[1] = y - .3; u.trailPos[2] = z; u.trail.geometry.attributes.position.needsUpdate = true; });
    // sparks
    for (let i = 0; i < sparkN; i++) { if (sparkLife[i] <= 0) { sparkPos[i * 3 + 1] = -999; continue; } sparkLife[i] -= dt * .9; sparkVel[i * 3 + 1] -= 30 * dt; for (let k = 0; k < 3; k++) sparkPos[i * 3 + k] += sparkVel[i * 3 + k] * dt; }
    sparkGeo.attributes.position.needsUpdate = true;
    front.intensity = 26 + Math.sin(t * 2) * 6;
    composer.render();
  };
  tick();
}

// ---------- procedural textures ----------
function windowTexture() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, 128, 256);
  for (let y = 6; y < 256; y += 12) for (let x = 6; x < 128; x += 10) {
    const r = Math.random(); if (r > .28) continue;
    g.fillStyle = r < .2 ? 'rgba(255,230,185,.9)' : r < .25 ? 'rgba(190,235,255,.85)' : 'rgba(176,140,255,.7)';
    g.fillRect(x, y, 4, 5);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function skyTexture() {
  const c = document.createElement('canvas'); c.width = 4; c.height = 256; const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#01030a'); gr.addColorStop(.55, '#06182a'); gr.addColorStop(.85, '#082c36'); gr.addColorStop(1, '#0b4450');
  g.fillStyle = gr; g.fillRect(0, 0, 4, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function sunTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#66FCF1'); gr.addColorStop(.6, '#7f8cff'); gr.addColorStop(1, '#b06bff');
  g.fillStyle = gr; g.beginPath(); g.arc(256, 256, 256, 0, Math.PI * 2); g.fill();
  g.globalCompositeOperation = 'destination-out';
  for (let k = 0; k < 7; k++) { const y = 290 + k * 32; g.fillRect(0, y, 512, 4 + k * 3); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function radialTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, 'rgba(102,252,241,.9)'); gr.addColorStop(1, 'rgba(102,252,241,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(c);
}
