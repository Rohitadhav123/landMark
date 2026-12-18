import * as THREE from 'three';
import type { Kind } from '../config';

interface Part { p: [number, number, number]; s: [number, number, number]; ry: number; rx?: number; k: number; d: number; c: string; grow: 'up' | 'pop' }
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const smooth = (t: number) => t * t * (3 - 2 * t);

export interface CityHandle { show(i: number): void; setCardMode(on: boolean): void; setNight(on: boolean): void; setPointer(x: number, y: number): void; setActive(on: boolean): void; dispose(): void }

export function createCity(canvas: HTMLCanvasElement, kinds: Kind[], col: { bone: string; mist: string; moss: string; brass: string; ink: string; sky: string; ground: string; pad: string; context: string; glass: string }, still: boolean): CityHandle {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(col.sky, 90, 190);
  const camera = new THREE.PerspectiveCamera(30, 1, 1, 400);
  const hemi = new THREE.HemisphereLight('#f6f3ec', '#8d918c', 1.6);
  const sun = new THREE.DirectionalLight('#ffd9a8', 2.6);
  sun.position.set(-40, 55, 30); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.04;
  Object.assign(sun.shadow.camera, { left: -45, right: 45, top: 50, bottom: -40, near: 1, far: 160 });
  scene.add(hemi, sun);

  const solid: Part[] = [], glass: Part[] = [], leaf: Part[] = [], disc: Part[] = [];
  const add = (L: Part[], k: number, d: number, p: Part['p'], s: Part['s'], c: string, ry = 0, grow: Part['grow'] = 'up', rx = 0) => L.push({ p, s, ry, k, d, c, grow, rx });
  const rot = (x: number, z: number, a: number): [number, number] => [x * Math.cos(a) + z * Math.sin(a), -x * Math.sin(a) + z * Math.cos(a)];
  const B = col.bone, M = col.mist;

  const tower = (k: number, cx: number, cz: number, floors: number, w: number, twist: number, d0 = 0, span = 0.8) => {
    const fh = 1.15;
    for (let i = 0; i < floors; i++) {
      const y = 2.4 + i * fh, a = i * twist, d = d0 + (i / floors) * span;
      add(solid, k, d, [cx, y, cz], [w + 0.7, 0.16, w + 0.7], B, a);
      add(glass, k, d + 0.01, [cx, y + 0.16, cz], [w, fh - 0.16, w], String(((i * 7) % 11) / 10), a);
      for (let f = -2; f <= 2; f++) for (const side of [-1, 1]) {
        const [x, z] = rot(f * w / 5, side * (w / 2 + 0.18), a);
        add(solid, k, d + 0.02, [cx + x, y + 0.16, cz + z], [0.12, fh - 0.16, 0.36], M, a);
      }
    }
    const top = 2.4 + floors * fh, a = floors * twist;
    add(solid, k, d0 + span + 0.02, [cx, top, cz], [w + 0.7, 1.6, w + 0.7], col.moss, a);
    add(solid, k, d0 + span + 0.05, [cx, top + 1.6, cz], [w * 0.5, 2.2, w * 0.5], B, a);
    return top;
  };
  const podium = (k: number, w: number, dz: number, h = 2.4) => {
    add(solid, k, 0, [0, 0, 0], [w, h, dz], M);
    add(glass, k, 0.02, [0, 0.4, dz / 2 + 0.02], [w - 1, h - 0.9, 0.1], '0.2');
  };
  const oasis = (k: number) => {
    const fh = 1.3, n = 10, cw = 5.2, sw = 4.2, dep = 9;
    add(solid, k, 0, [0, 0, 0], [20, 0.5, 13], M);
    add(glass, k, 0.02, [0, 0.5, 1.8], [17, 3.2, 8.6], '0.15');
    for (const x of [-8.6, -4.3, 0, 4.3, 8.6]) add(solid, k, 0.03, [x, 0.5, 6.2], [0.35, 3.2, 0.35], B);
    add(solid, k, 0.05, [0, 3.7, 0.8], [20.4, 0.45, 12.2], B);
    for (let i = 0; i < n; i++) {
      const y = 4.15 + i * fh, d = 0.08 + (i / n) * 0.78;
      add(solid, k, d, [0, y, 0], [cw + sw * 2, 0.16, dep], B);
      add(glass, k, d + 0.01, [0, y + 0.16, 0.2], [cw, fh - 0.16, dep - 0.6], String(((i * 7) % 11) / 10));
      for (const s of [-1, 1]) {
        const x = s * (cw / 2 + sw / 2);
        add(solid, k, d + 0.01, [x, y + 0.16, -0.6], [sw, fh - 0.16, dep - 1.6], B);
        add(disc, k, d + 0.04, [x * 0.86, y + fh * 0.55, dep / 2 - 1.35], [0.44, 0.06, 0.44], '#3b4246', 0, 'pop', Math.PI / 2);
        const bx = s * (cw / 2 + sw + 1.0);
        add(solid, k, d + 0.03, [bx - s * 0.6, y, 0.2], [2.2, 0.2, dep - 2.4], B);
        add(disc, k, d + 0.04, [bx + s * 0.5, y, dep / 2 - 2.3], [1.0, 0.2, 1.0], B, 0, 'up');
        add(disc, k, d + 0.04, [bx + s * 0.5, y, -dep / 2 + 2.7], [1.0, 0.2, 1.0], B, 0, 'up');
        add(solid, k, d + 0.03, [bx + s * 0.5, y, 0.2], [2.0, 0.2, dep - 5], B);
        add(glass, k, d + 0.05, [bx + s * 1.45, y + 0.2, 0.2], [0.06, 0.9, dep - 5], '0.9');
        add(glass, k, d + 0.02, [x + s * 1.2, y + 0.16, 0.2], [1.6, fh - 0.3, dep - 2], String(((i * 5 + 3) % 11) / 10));
      }
    }
    const top = 4.15 + n * fh;
    add(solid, k, 0.9, [0, top, 0], [cw + sw * 2 + 3.6, 0.5, dep - 1.4], B);
    for (const s of [-1, 1]) add(disc, k, 0.92, [s * (cw / 2 + sw + 1.5), top, 0], [2.2, 0.5, (dep - 1.4) / 2], B, 0, 'up');
  };
  const plots = (k: number) => {
    add(solid, k, 0, [0, 0, 0], [3, 0.08, 34], '#b9bab4');
    add(solid, k, 0, [0, 0, 0], [34, 0.08, 3], '#b9bab4');
    for (let gx = 0; gx < 4; gx++) for (let gz = 0; gz < 4; gz++) {
      const x = (gx < 2 ? -1 : 1) * (3 + (gx % 2) * 7 + 3.5) , z = (gz < 2 ? -1 : 1) * (3 + (gz % 2) * 7 + 3.5), d = (gx + gz) / 6 * 0.6;
      const sold = (gx * 3 + gz) % 5 === 1;
      add(solid, k, d, [x, 0.02, z], [6.4, 0.1, 6.4], sold ? '#d9c486' : '#c9cbbf', 0, 'pop');
      for (const [ox, oz, sx, sz] of [[0, 3.2, 6.4, 0.08], [0, -3.2, 6.4, 0.08], [3.2, 0, 0.08, 6.4], [-3.2, 0, 0.08, 6.4]] as const)
        add(solid, k, d + 0.05, [x + ox, 0.12, z + oz], [sx, 0.08, sz], '#ffffff');
      for (const c of [[-3.2, -3.2], [3.2, 3.2], [3.2, -3.2], [-3.2, 3.2]]) add(solid, k, d + 0.08, [x + c[0], 0, z + c[1]], [0.22, 0.6, 0.22], col.brass);
    }
    for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; add(leaf, k, 0.7 + i * 0.01, [Math.cos(a) * 19, 1.1, Math.sin(a) * 19], [1, 1.2, 1], i % 2 ? '#6d8a55' : '#58744a', 0, 'pop'); }
    add(solid, k, 0.85, [-2, 0, 17.5], [0.6, 3.6, 0.6], B); add(solid, k, 0.85, [2, 0, 17.5], [0.6, 3.6, 0.6], B); add(solid, k, 0.88, [0, 3.6, 17.5], [5, 0.6, 0.8], col.brass);
  };
  kinds.forEach((kind, k) => {
    if (kind === 'oasis') oasis(k);
    if (kind === 'plots') plots(k);
    if (kind === 'crescent') {
      const R = 13, segs = 9, span = Math.PI * 0.95, floors = 9, fh = 1.2, depth = 5.2;
      for (let i = 0; i < segs; i++) {
        const a = -span / 2 + (i + 0.5) * span / segs, len = 2 * R * Math.sin(span / segs / 2) + 0.15;
        const x = Math.sin(a) * R, z = Math.cos(a) * R - 6;
        add(solid, k, i * 0.02, [x, 0, z], [len, 0.6, depth + 1], M, a);
        for (let f = 0; f < floors; f++) {
          const y = 0.6 + f * fh, d = 0.06 + (f / floors) * 0.75 + i * 0.008;
          add(solid, k, d, [x, y, z], [len, 0.16, depth + 1.1], B, a);
          add(glass, k, d + 0.01, [x, y + 0.16, z], [len - 0.05, fh - 0.16, depth], String(((f * 3 + i * 5) % 11) / 10), a);
          if (i % 2) { const [ox, oz] = rot(0, -(depth / 2 + 0.5), a); add(solid, k, d + 0.02, [x + ox, y + 0.16, z + oz], [0.18, fh - 0.16, 0.9], col.brass, a); }
        }
        add(solid, k, 0.86 + i * 0.008, [x, 0.6 + floors * fh, z], [len, 0.5, depth + 1.3], B, a);
      }
      for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; add(leaf, k, 0.9 + i * 0.008, [Math.sin(a) * 4.5, 1, Math.cos(a) * 4.5 - 6 + 6], [1, 1.1, 1], i % 2 ? '#6d8a55' : '#58744a', 0, 'pop'); }
      add(solid, k, 0.88, [0, 0, 0], [5, 0.12, 5], '#8fb3b8', 0, 'pop');
    }
    if (kind === 'tower') { podium(k, 18, 18); tower(k, 0, 0, 32, 10, 0.03, 0.06); }
    if (kind === 'twin') {
      podium(k, 28, 12);
      tower(k, -7.5, 0, 24, 8, 0, 0.06, 0.7); tower(k, 7.5, 0, 24, 8, 0, 0.1, 0.7);
      const y = 2.4 + 17 * 1.15;
      add(solid, k, 0.82, [0, y, 0], [7, 0.3, 4.2], B); add(glass, k, 0.84, [0, y + 0.3, 0], [7, 2, 3.8], '0.1');
      add(solid, k, 0.86, [0, y + 2.3, 0], [7.2, 0.3, 4.4], B);
      for (let i = 0; i < 5; i++) add(leaf, k, 0.9 + i * 0.01, [-2.8 + i * 1.4, y + 2.9, 0], [0.6, 0.5, 0.6], '#4f6b45', 0, 'pop');
    }
    if (kind === 'villas') {
      for (let gx = 0; gx < 4; gx++) for (let gz = 0; gz < 4; gz++) {
        const x = -10.5 + gx * 7, z = -10.5 + gz * 7, d = (gx + gz) / 7 * 0.7;
        add(solid, k, d, [x, 0, z - 0.5], [4.2, 2.6, 3.6], B);
        add(solid, k, d + 0.03, [x + 0.8, 2.6, z - 0.8], [3, 2.2, 2.8], M);
        add(solid, k, d + 0.06, [x, 4.8, z - 0.6], [4.8, 0.2, 4.4], col.moss);
        add(glass, k, d + 0.05, [x - 0.3, 0.3, z + 1.32], [3, 2, 0.08], '0.3');
        add(solid, k, d + 0.08, [x - 0.6, 0, z + 2.4], [2.6, 0.12, 1.4], '#6fa7b0', 0, 'pop');
        add(leaf, k, d + 0.12, [x + 2.6, 1.4, z + 2.3], [0.9, 1.1, 0.9], gz % 2 ? '#516e45' : '#6b8b4f', 0, 'pop');
      }
    }
    if (kind === 'commercial') {
      for (let l = 0; l < 5; l++) {
        const w = 26 - l * 3.2, dz = 18 - l * 2.4, y = l * 3, d = l * 0.1;
        add(solid, k, d, [0, y, 1], [w, 0.4, dz], B);
        add(glass, k, d + 0.02, [0, y + 0.4, 1], [w - 1.2, 2.6, dz - 1.2], String(0.15 + l * 0.12));
        for (let t = 0; t < Math.floor(w / 3); t++) add(leaf, k, d + 0.08, [-w / 2 + 1.5 + t * 3, y + 3.3, 1 + dz / 2 - 0.4], [0.5, 0.45, 0.5], '#58764a', 0, 'pop');
      }
      tower(k, 0, -4, 12, 9, 0, 0.5, 0.35);
    }
  });
  // context city, always there
  const ctx: Part[] = [];
  for (let i = 0; i < 70; i++) {
    const a = (i / 70) * Math.PI * 2 + Math.sin(i * 7.3), r = 42 + ((i * 37) % 30);
    const h = 2 + ((i * 53) % 9);
    ctx.push({ p: [Math.cos(a) * r, 0, Math.sin(a) * r], s: [3 + (i % 3) * 1.5, h, 3 + (i % 4)], ry: a, k: -1, d: 0, c: col.context, grow: 'up' });
  }

  const box = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
  const mk = (L: Part[], geo: THREE.BufferGeometry, mat: THREE.Material) => {
    const m = new THREE.InstancedMesh(geo, mat, Math.max(L.length, 1));
    m.castShadow = m.receiveShadow = true; m.frustumCulled = false;
    L.forEach((p, i) => m.setColorAt(i, new THREE.Color(L === glass ? `rgb(${Math.round(+p.c * 255)},0,0)` : p.c)));
    scene.add(m); return m;
  };
  const night = { value: 0 };
  const glassMat = new THREE.MeshStandardMaterial({ roughness: 0.15, metalness: 0.3 });
  glassMat.onBeforeCompile = sh => {
    sh.uniforms.uNight = night; sh.uniforms.uGlass = { value: new THREE.Color(col.glass) };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <project_vertex>', '#include <project_vertex>\nvW = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uNight; uniform vec3 uGlass; varying vec3 vW;')
      .replace('#include <color_fragment>', 'float seed = vColor.r; diffuseColor.rgb = uGlass;')
      .replace('#include <emissivemap_fragment>', `float cell = fract(sin(dot(vec2(floor(vW.x * 1.6) + floor(vW.z * 1.6) * 7.0, floor(vW.y / 1.15)) + seed * 3.0, vec2(12.9898, 78.233))) * 43758.5453);
        totalEmissiveRadiance += step(0.64, cell) * uNight * mix(vec3(1.0,0.55,0.22), vec3(1.0,0.74,0.42), cell) * 0.75;`);
  };
  const meshes = [
    [mk(solid, box, new THREE.MeshStandardMaterial({ roughness: 0.8 })), solid],
    [mk(glass, box, glassMat), glass],
    [mk(leaf, new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ roughness: 0.9, flatShading: true })), leaf],
    [mk(disc, new THREE.CylinderGeometry(1, 1, 1, 32).translate(0, 0.5, 0), new THREE.MeshStandardMaterial({ roughness: 0.6 })), disc]
  ] as [THREE.InstancedMesh, Part[]][];
  const ctxMesh = mk(ctx, box, new THREE.MeshStandardMaterial({ roughness: 0.95 }));
  const E = new THREE.Euler(), M4 = new THREE.Matrix4(), V = new THREE.Vector3(), S = new THREE.Vector3(), Q = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0);
  ctx.forEach((p, i) => ctxMesh.setMatrixAt(i, M4.compose(V.set(...p.p), Q.setFromAxisAngle(UP, p.ry), S.set(...p.s))));
  const ground = new THREE.Mesh(new THREE.CircleGeometry(95, 64).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: col.ground, roughness: 1 }));
  ground.receiveShadow = true; scene.add(ground);
  const pad = new THREE.Mesh(new THREE.CircleGeometry(24, 64).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: col.pad, roughness: 1 }));
  pad.position.y = 0.02; pad.receiveShadow = true; scene.add(pad);
  const ring = new THREE.Mesh(new THREE.RingGeometry(23.6, 24, 96).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: col.brass }));
  ring.position.y = 0.04; scene.add(ring);

  const frame: Record<Kind, [number, number]> = { tower: [46, 22], twin: [33, 26], villas: [7, 22], commercial: [18, 21], oasis: [19, 17], plots: [4, 25], crescent: [12, 20] };
  const pr = kinds.map(() => 0); let active = 0, wanted = 0;
  let nightT = 0, nightV = 0, px = 0, py = 0, cx = 0, cy = 0, ang = 0.7, raf = 0, on = true, last = performance.now(), W = 0, H = 0;
  let card = false, offY = 0;
  let camH = frame[kinds[0]][0], camR = frame[kinds[0]][1];

  const apply = () => {
    for (const [m, L] of meshes) {
      L.forEach((p, i) => {
        const t = ease(clamp((pr[p.k] - p.d) / 0.14));
        if (t <= 0.001) { m.setMatrixAt(i, M4.makeScale(0, 0, 0)); return; }
        V.set(...p.p); S.set(...p.s);
        if (p.grow === 'pop') S.multiplyScalar(t); else { S.y *= t; V.y += (1 - t) * 1.2; }
        m.setMatrixAt(i, M4.compose(V, Q.setFromEuler(E.set(p.rx ?? 0, p.ry, 0)), S));
      });
      m.instanceMatrix.needsUpdate = true;
    }
  };
  const tick = (now: number) => {
    raf = 0;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    let moving = false;
    // the old building comes down first, then the new one goes up
    const othersDown = pr.every((v, k) => k === wanted || v <= 0);
    if (othersDown) active = wanted;
    pr.forEach((v, k) => {
      const up = k === active && othersDown;
      const nv = up ? Math.min(1.2, still ? 1.2 : v + dt / 2.6) : Math.max(0, still ? 0 : v - dt / 0.7);
      if (nv !== v) moving = true;
      pr[k] = nv;
    });
    const [h, r] = frame[kinds[active]];
    camH += (h - camH) * 0.05; camR += (r - camR) * 0.05;
    nightV += (nightT - nightV) * 0.06; night.value = nightV;
    if (Math.abs(nightT - nightV) > 0.002 || Math.abs(h - camH) > 0.05) moving = true;
    sun.intensity = 2.8 - nightV * 2.2; sun.color.setHSL(0.08 + nightV * 0.5, 0.6, 0.82 - nightV * 0.15);
    hemi.intensity = 1.6 - nightV * 1.05; scene.fog!.color.set(nightV > .5 ? '#2b3034' : col.sky); ring.material.color.set(col.brass);
    if (!still) ang += dt * 0.06;
    cx += (px - cx) * 0.05; cy += (py - cy) * 0.05;
    apply();
    const portrait = H > W;
    const radius = Math.hypot(camH * 0.6, camR) * (portrait ? 1.5 : 1.05);
    const dist = radius / Math.sin((camera.fov * Math.PI) / 360);
    (scene.fog as THREE.Fog).near = dist * 1.1; (scene.fog as THREE.Fog).far = dist * 2.6;
    const a = ang + cx * 0.25;
    camera.position.set(Math.sin(a) * dist, camH * 0.55 + dist * (0.32 - cy * 0.06), Math.cos(a) * dist);
    camera.lookAt(0, camH * 0.42, 0);
    offY += ((card ? 0.27 : -0.17) - offY) * 0.08; if (Math.abs((card ? 0.27 : -0.17) - offY) > 0.002) moving = true;
    if (portrait) camera.setViewOffset(W, H, 0, H * offY, W, H); else camera.setViewOffset(W, H, -W * 0.25, 0, W, H);
    renderer.render(scene, camera);
    if (on && (!still || moving)) raf = requestAnimationFrame(tick);
  };
  const wake = () => { if (!raf && on) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const ro = new ResizeObserver(() => {
    const b = canvas.getBoundingClientRect(); if (!b.width) return;
    W = b.width; H = b.height; renderer.setPixelRatio(Math.min(devicePixelRatio, W < 700 ? 1.6 : 2)); renderer.setSize(W, H, false);
    camera.aspect = W / H; camera.updateProjectionMatrix(); wake();
  });
  ro.observe(canvas);
  return {
    show(i) { wanted = i; wake(); },
    setCardMode(v) { card = v; wake(); },
    setNight(v) { nightT = v ? 1 : 0; wake(); },
    setPointer(x, y) { px = x; py = y; wake(); },
    setActive(v) { on = v; if (v) wake(); else { cancelAnimationFrame(raf); raf = 0; } },
    dispose() { cancelAnimationFrame(raf); ro.disconnect(); renderer.dispose(); }
  };
}
