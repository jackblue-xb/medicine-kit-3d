// Dựng mô hình thủ tục (procedural) — không cần file .glb, tải nhanh, nhẹ cho mobile.
// Mọi item có gốc toạ độ ở TÂM ĐÁY để đặt lên bề mặt dễ dàng.
import * as THREE from 'three';
import { boxNet, bottleLabel, FACES, woodTex, leafTex, camoTex, spiralTex, toTex, canvas } from './textures.js';

export const LQ = { seg: 16 }; // số cạnh hình tròn (mobile giảm)

const M = (o) => new THREE.MeshLambertMaterial(o);
function mesh(geo, mat, cast = true) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = true;
  return m;
}

// Hộp in nhãn 6 mặt, gốc tâm đáy
export function printedBox(dims, faces, bg = '#fff', cell = 256) {
  const [w, h, d] = dims;
  const geo = new THREE.BoxGeometry(w, h, d);
  geo.translate(0, h / 2, 0);
  const net = boxNet(dims, faces, bg, cell);
  net.apply(geo);
  return mesh(geo, M({ map: net.tex }));
}

const keep = (m) => { m.userData.xkeep = true; return m; };
function plainBox(w, h, d, color, x = 0, y = 0, z = 0, mat) {
  const g = new THREE.BoxGeometry(w, h, d);
  const m = mesh(g, mat || M({ color }));
  m.position.set(x, y + h / 2, z);
  return m;
}

// ---------- Chai ----------
const BOTTLE = {
  big: { r: 0.036, body: 0.15, shoulder: 0.172, neckR: 0.014, neckTop: 0.183, labelY: 0.035, labelH: 0.085 },
  small: { r: 0.02, body: 0.055, shoulder: 0.066, neckR: 0.009, neckTop: 0.072, labelY: 0.012, labelH: 0.038 },
  tiny: { r: 0.012, body: 0.033, shoulder: 0.04, neckR: 0.006, neckTop: 0.044, labelY: 0.008, labelH: 0.02 },
};
const geoCache = new Map();
function bottleGeos(size) {
  if (geoCache.has(size)) return geoCache.get(size);
  const b = BOTTLE[size];
  const pts = [
    new THREE.Vector2(0.0001, 0), new THREE.Vector2(b.r * 0.92, 0), new THREE.Vector2(b.r, b.r * 0.12),
    new THREE.Vector2(b.r, b.body), new THREE.Vector2(b.r * 0.8, b.body + (b.shoulder - b.body) * 0.55),
    new THREE.Vector2(b.neckR, b.shoulder), new THREE.Vector2(b.neckR, b.neckTop),
  ];
  const glass = new THREE.LatheGeometry(pts, LQ.seg);
  const label = new THREE.CylinderGeometry(b.r * 1.012, b.r * 1.012, b.labelH, LQ.seg, 1, true);
  label.translate(0, b.labelY + b.labelH / 2, 0);
  // nắp: thân trụ + mỏ nhọn (kiểu nắp nước muối)
  const capBase = new THREE.CylinderGeometry(b.neckR * 1.25, b.neckR * 1.25, b.r * 0.55, LQ.seg);
  capBase.translate(0, b.neckTop + b.r * 0.27, 0);
  const tip = new THREE.CylinderGeometry(b.neckR * 0.25, b.neckR * 0.9, b.r * 0.7, Math.max(8, LQ.seg / 2));
  tip.translate(0, b.neckTop + b.r * 0.55 + b.r * 0.35, 0);
  const g = { glass, label, capBase, tip, b };
  geoCache.set(size, g);
  return g;
}

export function bottle({ size = 'big', label, glass = 0xe8f4ff, glassOpacity = 0.45, cap = 0xffffff, tipCap = true, liquid }) {
  const G = bottleGeos(size);
  const grp = new THREE.Group();
  const gm = M({ color: glass, transparent: true, opacity: glassOpacity, depthWrite: false });
  grp.add(mesh(G.glass, gm, true));
  if (label) grp.add(mesh(G.label, M({ map: bottleLabel(label) })));
  const cm = M({ color: cap });
  grp.add(mesh(G.capBase, cm));
  if (tipCap) grp.add(mesh(G.tip, cm));
  if (liquid) {
    const lq = new THREE.CylinderGeometry(G.b.r * 0.9, G.b.r * 0.9, G.b.body * 0.9, LQ.seg);
    lq.translate(0, G.b.body * 0.47, 0);
    grp.add(mesh(lq, M({ color: liquid, transparent: true, opacity: 0.85 }), false));
  }
  return grp;
}

// Cụm chai giống nhau -> InstancedMesh (3-4 draw call cho cả cụm)
export function bottleCluster(kind, offsets, fills) {
  const G = bottleGeos('big');
  const grp = new THREE.Group();
  const lq = new THREE.CylinderGeometry(G.b.r * 0.9, G.b.r * 0.9, 1, LQ.seg);
  lq.translate(0, 0.5, 0);
  const parts = [
    [lq, M({ color: 0x8ccbea, transparent: true, opacity: 0.72, depthWrite: false }), true],
    [G.glass, M({ color: 0xe8f4ff, transparent: true, opacity: 0.42, depthWrite: false })],
    [G.label, M({ map: bottleLabel(kind) })],
    [G.capBase, M({ color: 0xffffff })],
    [G.tip, M({ color: 0xffffff })],
  ];
  const m4 = new THREE.Matrix4();
  const hs = offsets.map((o, i) => G.b.body * 0.95 * (fills ? fills[i] : 1));
  for (const [geo, mat, isLiquid] of parts) {
    const im = new THREE.InstancedMesh(geo, mat, offsets.length);
    if (isLiquid) im.userData.h = hs;
    offsets.forEach(([x, z, ry = 0], i) => { m4.makeRotationY(ry); if (isLiquid) m4.scale(new THREE.Vector3(1, hs[i], 1)); m4.setPosition(x, 0.004, z); im.setMatrixAt(i, m4); });
    im.castShadow = true; im.receiveShadow = true;
    im.computeBoundingSphere();
    grp.add(im);
  }
  return grp;
}

export function sprayBottle() {
  const grp = bottle({ size: 'big', label: 'alcohol', tipCap: false });
  const b = BOTTLE.big;
  const white = M({ color: 0xffffff }), red = M({ color: 0xd62828 });
  grp.add(plainBox(0.03, 0.03, 0.055, 0, 0, b.neckTop + b.r * 0.5, 0.008, white));
  const trig = plainBox(0.012, 0.045, 0.012, 0, 0, b.neckTop - 0.01, 0.03, red);
  trig.rotation.x = 0.25; grp.add(trig);
  grp.add(plainBox(0.034, 0.014, 0.02, 0, 0, b.neckTop + b.r * 0.5 + 0.03, 0.03, red));
  return grp;
}

// ---------- Vỉ thuốc ----------
export function blister({ cols, rows, w, d, pill = 'tablet', color = 0xf2f0a0, foil = 'foil' }) {
  const grp = new THREE.Group();
  const plate = printedBox([w, 0.0025, d], { top: FACES.foil.front, side: FACES.foil.side }, '#c9ced5', 128);
  grp.add(plate);
  let geo;
  const cw = w / cols, cd = d / rows;
  const s = Math.min(cw, cd) * 0.36;
  if (pill === 'capsule') {
    geo = new THREE.CapsuleGeometry(s * 0.55, s * 2.2, 4, 10);
    geo.rotateZ(Math.PI / 2);
    geo.scale(Math.min(1, cw / (s * 3.6)), 1, 1);
  } else {
    geo = new THREE.SphereGeometry(s, 12, 8);
    geo.scale(1, 0.45, 1);
  }
  const bub = new THREE.SphereGeometry(s * 1.18, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2);
  bub.scale(pill === 'capsule' ? 1.6 : 1, 0.55, 1);
  const pm = M({ color });
  const bm = M({ color: 0xffffff, transparent: true, opacity: 0.25, depthWrite: false });
  const n = cols * rows;
  const ip = new THREE.InstancedMesh(geo, pm, n), ib = new THREE.InstancedMesh(bub, bm, n);
  const m4 = new THREE.Matrix4();
  let i = 0;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = -w / 2 + cw * (c + 0.5), z = -d / 2 + cd * (r + 0.5);
    m4.makeTranslation(x, 0.0025 + s * 0.3, z); ip.setMatrixAt(i, m4);
    m4.makeTranslation(x, 0.0025, z); ib.setMatrixAt(i, m4); i++;
  }
  ip.castShadow = true; ip.computeBoundingSphere(); ib.computeBoundingSphere();
  grp.add(ip, ib);
  return grp;
}

// ---------- Món lẻ ----------
export function tube(kind, r, len) {
  const grp = new THREE.Group();
  const body = new THREE.CylinderGeometry(r, r, len, LQ.seg, 1, false);
  body.translate(0, len / 2, 0);
  const lab = bottleLabel(kind);
  const mats = [M({ map: lab }), M({ color: 0xf05a28 }), M({ color: 0xf05a28 })];
  grp.add(mesh(body, mats));
  const cap = new THREE.CylinderGeometry(r * 1.12, r * 1.12, len * 0.16, LQ.seg);
  cap.translate(0, len + len * 0.07, 0);
  grp.add(mesh(cap, M({ color: 0xffffff })));
  return grp;
}

export function roll(r, len) {
  const geo = new THREE.CylinderGeometry(r, r, len, LQ.seg);
  geo.rotateZ(Math.PI / 2);
  geo.translate(0, r, 0);
  const side = M({ map: bottleLabel('bandage') }), end = M({ map: spiralTex() });
  return mesh(geo, [side, end, end]);
}

export function thermometer() {
  const grp = new THREE.Group();
  const pts = [
    new THREE.Vector2(0.0001, 0), new THREE.Vector2(0.0022, 0.0005), new THREE.Vector2(0.0022, 0.012),
    new THREE.Vector2(0.004, 0.03), new THREE.Vector2(0.0085, 0.07), new THREE.Vector2(0.0095, 0.12),
    new THREE.Vector2(0.007, 0.13), new THREE.Vector2(0.0001, 0.132),
  ];
  const g = new THREE.LatheGeometry(pts, LQ.seg);
  g.scale(1, 1, 0.6);
  grp.add(mesh(g, M({ color: 0xf7f7f7 })));
  const tip = new THREE.CylinderGeometry(0.0024, 0.0024, 0.01, 10); tip.translate(0, 0.005, 0);
  grp.add(mesh(tip, M({ color: 0xb8c0c8 })));
  grp.add(plainBox(0.011, 0.022, 0.003, 0, 0, 0.075, 0.005, M({ color: 0x9fb3c8 })));
  grp.add(plainBox(0.008, 0.006, 0.003, 0, 0, 0.108, 0.005, M({ color: 0x1565c0 })));
  return grp;
}

export function marker() {
  const grp = new THREE.Group();
  const body = new THREE.CylinderGeometry(0.008, 0.008, 0.12, 12); body.translate(0, 0.06, 0);
  grp.add(mesh(body, M({ map: bottleLabel('marker') })));
  const cap = new THREE.CylinderGeometry(0.0085, 0.0085, 0.035, 12); cap.translate(0, 0.137, 0);
  grp.add(mesh(cap, M({ color: 0xd62828 })));
  grp.rotation.z = Math.PI / 2;
  const w = new THREE.Group(); w.add(grp); grp.position.set(0.077, 0.0085, 0);
  return w;
}

export function blob(rx, ry, rz, mat) {
  const g = new THREE.SphereGeometry(1, LQ.seg, Math.max(8, LQ.seg / 2));
  g.scale(rx, ry, rz); g.translate(0, ry, 0);
  return mesh(g, mat);
}

// ---------- Hộp thuốc Inochi Okina ----------
const CREAM = 0xefe6d6, BLUE = 0xa9b8d6;
export const KIT = { W: 0.32, D: 0.23, H: 0.13, T: 0.006 };

export function kitBody() {
  const { W, D, H, T } = KIT;
  const grp = new THREE.Group();
  const cm = M({ color: CREAM });
  grp.add(keep(plainBox(W, T, D, 0, 0, 0, 0, cm)));
  grp.add(keep(plainBox(W, H, T, 0, 0, 0, -D / 2 + T / 2, cm)));
  grp.add(plainBox(T, H, D, 0, -W / 2 + T / 2, 0, 0, cm));
  grp.add(plainBox(T, H, D, 0, W / 2 - T / 2, 0, 0, cm));
  // mặt trước có in nhãn Inochi
  const front = printedBox([W, H, T], { front: FACES.kitSticker, back: (x, w, h) => { x.fillStyle = '#efe6d6'; x.fillRect(0, 0, w, h); }, side: (x, w, h) => { x.fillStyle = '#efe6d6'; x.fillRect(0, 0, w, h); } }, '#efe6d6', 320);
  front.position.z = D / 2 - T / 2; grp.add(front);
  // khoá gài 2 bên (vòng xanh)
  const ring = new THREE.TorusGeometry(0.022, 0.0055, 6, 18);
  ring.scale(1, 0.65, 1);
  for (const s of [-1, 1]) {
    const r = mesh(ring, M({ color: BLUE }));
    r.rotation.y = Math.PI / 2; r.position.set(s * (W / 2 + 0.006), H - 0.006, 0);
    grp.add(r);
  }
  return grp;
}

export function kitLid() {
  const { W, D, H } = KIT;
  const grp = new THREE.Group();
  const top = printedBox([W + 0.008, 0.028, D + 0.008], { top: FACES.kitTop, side: (x, w, h) => { x.fillStyle = '#efe6d6'; x.fillRect(0, 0, w, h); } }, '#efe6d6', 320);
  top.position.y = H; grp.add(top);
  const pts = [
    [-0.168, H + 0.01, 0], [-0.168, H + 0.03, 0.05], [-0.14, H + 0.032, 0.095],
    [0.14, H + 0.032, 0.095], [0.168, H + 0.03, 0.05], [0.168, H + 0.01, 0],
  ].map((p) => new THREE.Vector3(...p));
  const path = new THREE.CatmullRomCurve3(pts);
  const handle = new THREE.TubeGeometry(path, 40, 0.0075, 6, false);
  grp.add(mesh(handle, M({ color: BLUE })));
  return grp;
}

export const TRAY = { W: 0.296, D: 0.206, H: 0.045 };
export function trayBody() {
  const { W, D, H } = TRAY; const t = 0.004;
  const grp = new THREE.Group();
  const cm = M({ color: 0xf3ece0 });
  grp.add(keep(plainBox(W, t, D, 0, 0, 0, 0, cm)));
  grp.add(plainBox(W, H, t, 0, 0, 0, -D / 2, cm));
  grp.add(plainBox(W, H, t, 0, 0, 0, D / 2, cm));
  grp.add(plainBox(t, H, D, 0, -W / 2, 0, 0, cm));
  grp.add(plainBox(t, H, D, 0, W / 2, 0, 0, cm));
  grp.add(plainBox(W, H * 0.9, t, 0, 0, 0, 0.015, cm)); // vách dọc chia trước/sau
  grp.add(plainBox(t, H * 0.9, D / 2 - 0.015, 0, 0, 0, 0.015 + (D / 2 - 0.015) / 2, cm)); // vách chia 2 ngăn trước
  // tai cầm
  for (const s of [-1, 1]) grp.add(plainBox(0.012, 0.008, 0.05, 0, s * (W / 2 + 0.004), H - 0.008, 0, cm));
  return grp;
}

// ---------- Tủ gỗ + bồn cây ----------
export const CAB = { W: 1.2, D: 0.5, H: 0.72, T: 0.018, plinth: 0.04, shelfY: 0.37, divX: 0.2 };

export function cabinetBody() {
  const { W, D, H, T, plinth, shelfY, divX } = CAB;
  const grp = new THREE.Group();
  const inner = M({ map: woodTex('#dcc29a'), color: 0xffffff });
  const outer = M({ map: woodTex('#cfae80', 'rgba(110,70,30,0.22)') });
  grp.add(keep(plainBox(W - 0.04, plinth, D - 0.06, 0, 0, 0, -0.01, M({ color: 0x3b3b3b }))));
  grp.add(keep(plainBox(W, T, D, 0, 0, plinth, 0, inner)));               // đáy
  grp.add(plainBox(W, T, D, 0, 0, H - T, 0, outer));                       // nóc
  grp.add(plainBox(T, H - plinth, D, 0, -W / 2 + T / 2, plinth, 0, outer)); // hông trái
  grp.add(plainBox(T, H - plinth, D, 0, W / 2 - T / 2, plinth, 0, outer));  // hông phải
  grp.add(keep(plainBox(W, H - plinth, T, 0, 0, plinth, -D / 2 + T / 2, inner))); // hậu
  grp.add(plainBox(T, H - plinth - T, D - T, 0, divX, plinth + T, T / 2, inner)); // vách ngăn
  const lw = divX + W / 2 - T * 1.5, rw = W / 2 - divX - T * 1.5;
  grp.add(keep(plainBox(lw, T, D - T * 2, 0, (-W / 2 + T + divX) / 2, shelfY, T / 2, inner)));
  grp.add(keep(plainBox(rw, T, D - T * 2, 0, (divX + W / 2 - T) / 2, shelfY, T / 2, inner)));
  return grp;
}

export function cabinetDoors() {
  const { W, D, H, T, plinth } = CAB;
  const doorM = M({ map: woodTex('#8f8b85', 'rgba(40,40,40,0.25)', true) });
  const hingeM = M({ color: 0xb8bcc2 });
  const dw = W / 3 - 0.003, dh = H - plinth - 0.012;
  const specs = [
    { hinge: -W / 2, dir: 1, open: -1.85 },
    { hinge: -W / 2 + W * 2 / 3, dir: -1, open: 1.85 },
    { hinge: W / 2, dir: -1, open: 1.85 },
  ];
  return specs.map((s) => {
    const pivot = new THREE.Group();
    pivot.position.set(s.hinge, plinth + 0.006, D / 2 + T / 2);
    const door = plainBox(dw, dh, T, 0, s.dir * dw / 2, 0, 0, doorM);
    pivot.add(door);
    for (const y of [0.08, dh - 0.1]) pivot.add(plainBox(0.03, 0.04, 0.012, 0, s.dir * 0.03, y, -0.012, hingeM));
    pivot.userData.openAngle = s.open;
    return pivot;
  });
}

export function planter() {
  const { W, D, H } = CAB;
  const grp = new THREE.Group();
  const h = 0.3;
  const geo = new THREE.CylinderGeometry(1.1, 1, h, 4, 1, true);
  geo.rotateY(Math.PI / 4);
  geo.scale((W / 2) / Math.SQRT1_2, 1, (D / 2) / Math.SQRT1_2);
  geo.translate(0, H + h / 2, 0);
  const wood = M({ map: woodTex('#e0c49a'), side: THREE.DoubleSide });
  grp.add(mesh(geo, wood));
  const soil = new THREE.PlaneGeometry(W * 1.05, D * 1.05); soil.rotateX(-Math.PI / 2); soil.translate(0, H + h - 0.05, 0);
  grp.add(mesh(soil, M({ color: 0x3d2b1f }), false));
  // lá lưỡi hổ: 1 InstancedMesh
  const leaf = new THREE.PlaneGeometry(0.05, 0.5, 1, 6);
  const p = leaf.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i) + 0.25; const k = 1 - (y / 0.5) * 0.92;
    p.setX(i, p.getX(i) * k); p.setZ(i, Math.pow(y / 0.5, 2) * 0.06);
  }
  leaf.translate(0, 0.25, 0); leaf.computeVertexNormals();
  const lm = M({ map: leafTex(), side: THREE.DoubleSide });
  const N = 26;
  const im = new THREE.InstancedMesh(leaf, lm, N);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3();
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < N; i++) {
    const cx = i < N / 2 ? -0.32 : 0.32;
    e.set((rnd() - 0.5) * 0.35, rnd() * Math.PI * 2, (rnd() - 0.5) * 0.35);
    q.setFromEuler(e); const s = 0.75 + rnd() * 0.55; sc.set(s, s, s);
    m4.compose(new THREE.Vector3(cx + (rnd() - 0.5) * 0.12, H + h - 0.05, (rnd() - 0.5) * 0.1), q, sc);
    im.setMatrixAt(i, m4);
  }
  im.castShadow = true; im.computeBoundingSphere();
  grp.add(im);
  return grp;
}

export function platform() {
  const shape = new THREE.Shape();
  const w = 1.86, d = 0.96, r = 0.08;
  shape.moveTo(-w / 2 + r, -d / 2); shape.lineTo(w / 2 - r, -d / 2); shape.quadraticCurveTo(w / 2, -d / 2, w / 2, -d / 2 + r);
  shape.lineTo(w / 2, d / 2 - r); shape.quadraticCurveTo(w / 2, d / 2, w / 2 - r, d / 2); shape.lineTo(-w / 2 + r, d / 2);
  shape.quadraticCurveTo(-w / 2, d / 2, -w / 2, d / 2 - r); shape.lineTo(-w / 2, -d / 2 + r); shape.quadraticCurveTo(-w / 2, -d / 2, -w / 2 + r, -d / 2);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.02, bevelEnabled: false, curveSegments: 4 });
  geo.rotateX(Math.PI / 2); geo.translate(0, 0.445, 0);
  const m = mesh(geo, M({ color: 0xf6f3ee, transparent: true, opacity: 0.92 }), false);
  m.position.set(0.025, 0, 0.85);
  const leg = new THREE.CylinderGeometry(0.02, 0.02, 0.42, 8); leg.translate(0, 0.21, 0);
  const legM = M({ color: 0xc9c4bc });
  for (const [x, z] of [[-0.85, -0.4], [0.85, -0.4], [-0.85, 0.4], [0.85, 0.4]]) { const l = mesh(leg, legM); l.position.set(x, 0, z); m.add(l); }
  return m;
}

export function floor(tex) {
  const g = new THREE.PlaneGeometry(14, 14); g.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(g, M({ map: tex })); m.receiveShadow = true;
  return m;
}

export function camoMat() { return M({ map: camoTex() }); }
export function bagMat() { return M({ color: 0xa8d5c2, transparent: true, opacity: 0.88 }); }
export { M as lambert, plainBox, toTex, canvas };

// ================= Chi tiết bên trong (v2) =================
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// Khẩu trang: tấm có 3 nếp gấp + cong nhẹ, nằm phẳng (mặt ngoài hướng lên)
const MASK = { w: 0.175, h: 0.095 };
let maskGeo = null;
export function maskLayerGeo() {
  if (maskGeo) return maskGeo;
  const g = new THREE.PlaneGeometry(MASK.w, MASK.h, 20, 24);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i);
    const t = (y / MASK.h + 0.5) * 3;            // 3 nếp
    const saw = (t - Math.floor(t)) * 0.004;     // răng cưa nếp gấp
    const curve = (1 - Math.pow(x / (MASK.w / 2), 2)) * 0.012;
    p.setZ(i, saw + curve);
  }
  g.rotateX(-Math.PI / 2);
  g.computeVertexNormals();
  maskGeo = g;
  return g;
}
export function maskLayer(color, opacity = 1, map) {
  const m = mesh(maskLayerGeo(), M({ color, map, side: THREE.DoubleSide, transparent: opacity < 1, opacity }));
  return m;
}
export function maskFrame() {
  // phần không tách: nẹp mũi, viền 2 bên, 2 quai đeo
  const grp = new THREE.Group();
  const white = M({ color: 0xffffff });
  grp.add(plainBox(MASK.w * 0.55, 0.002, 0.005, 0, 0, 0.014, -MASK.h / 2 + 0.006, M({ color: 0xdfe6ea })));
  for (const s of [-1, 1]) {
    grp.add(plainBox(0.006, 0.004, MASK.h, 0, s * (MASK.w / 2 - 0.003), 0.001, 0, white));
    const pts = [];
    for (let k = 0; k <= 24; k++) {
      const a = (k / 24) * Math.PI * 2;
      pts.push(new THREE.Vector3(s * (MASK.w / 2 + 0.028 + Math.cos(a) * 0.03), 0.003, Math.sin(a) * 0.042));
    }
    const loop = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 32, 0.0012, 4, true);
    grp.add(mesh(loop, white, false));
  }
  return grp;
}
export function maskTex() {
  const [c, x] = canvas(256, 128);
  x.fillStyle = '#ffffff'; x.fillRect(0, 0, 256, 128);
  for (let i = 0; i < 3; i++) { x.fillStyle = 'rgba(0,0,0,0.10)'; x.fillRect(0, 8 + i * 42, 256, 5); }
  x.strokeStyle = 'rgba(0,0,0,0.12)'; x.lineWidth = 2;
  for (let X = 0; X < 256; X += 6) { x.beginPath(); x.moveTo(X, 0); x.lineTo(X, 4); x.moveTo(X, 124); x.lineTo(X, 128); x.stroke(); }
  return toTex(c);
}
export function dotsTex() {
  const [c, x] = canvas(128, 128);
  x.fillStyle = '#ffffff'; x.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 500; i++) { x.fillStyle = `rgba(0,0,0,${Math.random() * 0.12})`; x.fillRect(Math.random() * 128, Math.random() * 128, 1.5, 1.5); }
  return toTex(c, [2, 1]);
}

// Gói nhỏ (sachet) in nhãn mặt trên
export function sachet(w, d, faceTop, bg = '#fff') {
  return printedBox([w, 0.003, d], { top: faceTop, side: (x, W, H) => { x.fillStyle = bg; x.fillRect(0, 0, W, H); } }, bg, 192);
}

// Viên thuốc lẻ (tâm ở giữa, nằm phẳng trong mặt XZ)
export function pill(kind, color) {
  let g;
  if (kind === 'capsule') { g = new THREE.CapsuleGeometry(0.0038, 0.012, 4, 10); g.rotateZ(Math.PI / 2); }
  else if (kind === 'effer') { g = new THREE.CylinderGeometry(0.0125, 0.0125, 0.005, 20); }
  else { g = new THREE.SphereGeometry(0.0045, 14, 10); g.scale(1, 0.5, 1); }
  const grp = new THREE.Group();
  grp.add(mesh(g, M({ color })));
  if (kind === 'effer') { grp.add(plainBox(0.022, 0.0006, 0.0012, 0, 0, 0.0025, 0, M({ color: 0xd8d8d8 }))); }
  return grp;
}

export function gauzePad() {
  const [c, x] = canvas(128, 256);
  x.fillStyle = '#fbfbf7'; x.fillRect(0, 0, 128, 256);
  x.strokeStyle = 'rgba(160,160,150,0.35)'; x.lineWidth = 1;
  for (let i = 0; i < 128; i += 4) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 256); x.stroke(); }
  for (let i = 0; i < 256; i += 4) { x.beginPath(); x.moveTo(0, i); x.lineTo(128, i); x.stroke(); }
  const g = new RoundedBoxGeometry(0.08, 0.008, 0.17, 2, 0.003);
  g.translate(0, 0.004, 0);
  return mesh(g, M({ map: toTex(c) }));
}

export function cottonTuft() {
  const grp = new THREE.Group();
  const m = M({ color: 0xfdfdfd });
  const g = new THREE.IcosahedronGeometry(1, 1);
  for (const [x, z, s] of [[0, 0, 0.022], [0.02, 0.01, 0.017], [-0.018, 0.008, 0.016], [0.004, -0.018, 0.015]]) {
    const b = mesh(g, m); b.scale.set(s, s * 0.7, s); b.position.set(x, s * 0.7, z); grp.add(b);
  }
  return grp;
}

export function bandageClips() {
  const grp = new THREE.Group();
  const metal = M({ color: 0xc3c7cc }), band = M({ color: 0xe7c9a0 });
  for (let i = 0; i < 3; i++) {
    const g = new THREE.Group();
    g.add(plainBox(0.022, 0.002, 0.012, 0, 0, 0, 0, band));
    for (const s of [-1, 1]) g.add(plainBox(0.004, 0.003, 0.016, 0, s * 0.012, 0.0005, 0, metal));
    g.position.set((i - 1) * 0.035, 0, 0); g.rotation.y = (i - 1) * 0.3;
    grp.add(g);
  }
  return grp;
}

// Chăn gấp vuông vắn: 4 lớp gấp chồng nhau
export function foldedBlanket() {
  const grp = new THREE.Group();
  const mat = M({ map: camoTex() });
  const lw = 0.2, ld = 0.15, lh = 0.017;
  for (let i = 0; i < 4; i++) {
    const g = new RoundedBoxGeometry(lw, lh, ld, 2, 0.007);
    const m = mesh(g, mat);
    m.position.set((i % 2 ? 0.003 : -0.002), lh / 2 + i * (lh - 0.002), (i % 2 ? -0.002 : 0.002));
    grp.add(m);
  }
  return grp;
}

// Biển nhãn dán trên tủ (mặt phẳng in chữ)
export function sign(w, h, draw, xkeep = false) {
  const [c, x] = canvas(512, Math.round(512 * h / w));
  draw(x, 512, Math.round(512 * h / w));
  const g = new THREE.PlaneGeometry(w, h);
  const m = new THREE.Mesh(g, M({ map: toTex(c), transparent: true }));
  if (xkeep) m.userData.xkeep = true;
  return m;
}
