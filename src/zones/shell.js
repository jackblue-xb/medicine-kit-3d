// Vỏ văn phòng: sàn thảm, tường (kiểu "nhà búp bê": chỉ thấy mặt trong, nhìn từ ngoài vào xuyên được),
// trần đen lộ ống đỏ + đèn panel, vách kính có rèm cuốn, cột, quạt treo tường, vạch vị trí 5 dãy bàn, cửa gỗ, lối đi, gian bếp.
// Nguồn tham khảo: ảnh new rsrc 001–005, 014, 017–031, 147–151 (bố cục và kích thước ƯỚC LƯỢNG ❓).
import * as THREE from 'three';
import { ROOM, PANTRY, CORRIDOR, DESK_ROWS, DOOR_X, WALL_Z, COLUMNS, COL } from './layout.js';

const lam = (o) => new THREE.MeshLambertMaterial(o);

function tex(w, h, draw, rx = 1, ry = 1) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 4;
  return t;
}
// Thảm xám đậm hoạ tiết vạch ngắn (ảnh 021, 025)
function carpet(rx, ry) {
  return tex(256, 256, (x, W, H) => {
    x.fillStyle = '#5c6064'; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 900; i++) {
      const v = 70 + Math.random() * 60;
      x.fillStyle = `rgba(${v},${v + 3},${v + 6},0.55)`;
      x.fillRect(Math.random() * W, Math.random() * H, 6 + Math.random() * 14, 2);
    }
  }, rx, ry);
}
// Sàn bếp: gạch xám nhạt vân đá (ảnh 016–019)
function tile(rx, ry) {
  return tex(256, 256, (x, W, H) => {
    x.fillStyle = '#a9aba9'; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 400; i++) { x.fillStyle = `rgba(255,255,255,${Math.random() * 0.08})`; x.fillRect(Math.random() * W, Math.random() * H, 8, 8); }
    x.strokeStyle = 'rgba(80,80,80,0.25)'; x.lineWidth = 2; x.strokeRect(0, 0, W, H);
  }, rx, ry);
}
function slatTex() {
  return tex(64, 256, (x, W, H) => { x.fillStyle = '#d8b88a'; x.fillRect(0, 0, W, H); x.fillStyle = 'rgba(120,80,40,.18)'; for (let i = 0; i < 6; i++) x.fillRect(Math.random() * W, 0, 2, H); });
}

function plane(w, h, mat, side = THREE.FrontSide) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  if (side !== THREE.FrontSide) { m.material = mat.clone(); m.material.side = side; }
  m.receiveShadow = true;
  return m;
}
function box(w, h, d, mat, x, y, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y + h / 2, z); m.receiveShadow = true;
  return m;
}
const noPick = (o) => { o.traverse((m) => { m.raycast = () => {}; }); return o; };

export function buildShell(ctx) {
  const root = new THREE.Group();
  let g = new THREE.Group(); root.add(g);
  // Nhóm tự ẩn khi camera ở ngoài: trần (khi camera cao hơn trần), mặt kính (khi camera ở ngoài vách kính)
  const ceilG = new THREE.Group(), facadeG = new THREE.Group();
  root.add(ceilG, facadeG);
  const H = ROOM.h, W = ROOM.x1 - ROOM.x0, D = ROOM.z1 - ROOM.z0, cx = (ROOM.x0 + ROOM.x1) / 2, cz = (ROOM.z0 + ROOM.z1) / 2;
  const wallM = lam({ color: 0xf1f0ec });
  const darkM = lam({ color: 0x1c1d20 });

  // --- Sàn
  const floor = plane(W, D, lam({ map: carpet(W / 2.5, D / 2.5) })); floor.rotation.x = -Math.PI / 2; floor.position.set(cx, 0, cz); g.add(floor);
  const cor = plane(CORRIDOR.x1 - CORRIDOR.x0 + 0.02, PANTRY.z1 - PANTRY.z0, lam({ map: carpet(1, 3) })); cor.rotation.x = -Math.PI / 2;
  cor.position.set((CORRIDOR.x0 + CORRIDOR.x1) / 2, 0.001, (PANTRY.z0 + PANTRY.z1) / 2); g.add(cor);
  const pw = PANTRY.x1 - PANTRY.x0, pd = PANTRY.z1 - PANTRY.z0;
  const pf = plane(pw, pd, lam({ map: tile(pw / 0.6, pd / 0.6) })); pf.rotation.x = -Math.PI / 2;
  pf.position.set((PANTRY.x0 + PANTRY.x1) / 2, 0.002, (PANTRY.z0 + PANTRY.z1) / 2); g.add(pf);
  // Nền ngoài toà nhà (xám nhạt, để không lơ lửng)
  const ground = plane(60, 60, lam({ color: 0xdedcd8 })); ground.rotation.x = -Math.PI / 2; ground.position.set(3, -0.02, 0); g.add(ground);

  // --- Vạch 5 dãy bàn (không dựng bàn, theo yêu cầu): viền mờ + số dãy
  const rowM = new THREE.MeshBasicMaterial({ color: 0xF97C00, transparent: true, opacity: 0.16, depthWrite: false });
  for (const r of DESK_ROWS) {
    const m = plane(r.w, r.z1 - r.z0, rowM); m.rotation.x = -Math.PI / 2; m.position.set(r.x, 0.004, (r.z0 + r.z1) / 2); g.add(m);
    const lbl = ctx.brandSign(0.9, 0.22, (x, Wc, Hc) => {
      ctx.TX.txt(x, `DÃY BÀN ${r.n}${r.n === 3 ? ' · TỦ Y TẾ' : ''}`, Wc / 2, Hc * 0.68, { size: Hc * 0.42, color: '#F97C00', align: 'center', weight: 800, family: ctx.HEAD, maxW: Wc - 10 });
    });
    lbl.rotation.x = -Math.PI / 2; lbl.position.set(r.x, 0.006, r.z1 - 0.2); g.add(lbl);
  }

  // --- Tường (mặt trong). Tường tủ (z0), 2 đầu hồi (x0, x1); vách kính ở z1
  const wTop = (w, h, x, z, ry) => { const m = plane(w, h, wallM); m.position.set(x, h / 2, z); m.rotation.y = ry; g.add(m); return m; };
  wTop(W, H, cx, ROOM.z0, 0);
  wTop(D, H, ROOM.x0, cz, Math.PI / 2);
  // đầu hồi x1: chừa lối đi sang bếp (z từ PANTRY.z0+0.6 tới +2.2)
  const gap0 = 1.0, gap1 = 2.6;
  wTop(gap0 - ROOM.z0, H, ROOM.x1, (ROOM.z0 + gap0) / 2, -Math.PI / 2);
  wTop(ROOM.z1 - gap1, H, ROOM.x1, (gap1 + ROOM.z1) / 2, -Math.PI / 2);
  // --- Vách kính + rèm cuốn màu be (ảnh 004, 014, 018)
  const glassM = new THREE.MeshLambertMaterial({ color: 0xa9c8d8, transparent: true, opacity: 0.28, depthWrite: false });
  const blindM = lam({ color: 0xd9ccb1 });
  const mullM = lam({ color: 0x2a2c2f });
  const glassRun = (x0, x1, z) => {
    const keepG = g; g = facadeG;
    const gw = x1 - x0; const gm = plane(gw, H - 0.1, glassM); gm.position.set((x0 + x1) / 2, (H - 0.1) / 2, z); gm.rotation.y = Math.PI; g.add(noPick(gm));
    for (let x = x0; x <= x1 + 0.01; x += 1.25) g.add(box(0.05, H, 0.06, mullM, x, 0, z));
    g.add(box(gw, 0.08, 0.06, mullM, (x0 + x1) / 2, 0, z));
    for (let x = x0; x < x1 - 0.1; x += 1.25) g.add(box(1.18, 0.5 + Math.random() * 0.5, 0.02, blindM, x + 0.625, H - 1.0, z - 0.12));
    g = keepG;
  };
  glassRun(ROOM.x0, ROOM.x1, ROOM.z1);
  // --- Trần đen lộ kỹ thuật (nhìn từ dưới lên mới thấy) + ống chữa cháy đỏ + đèn panel vuông + đèn rọi
  g = ceilG;
  const ceil = plane(W, D, darkM); ceil.rotation.x = Math.PI / 2; ceil.position.set(cx, H, cz); g.add(noPick(ceil));
  const pipeM = lam({ color: 0xc8202a });
  for (const z of [-2.6, 0.6, 3.4]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, W, 8), pipeM); p.rotation.z = Math.PI / 2; p.position.set(cx, H - 0.25, z); g.add(noPick(p)); }
  const panelM = new THREE.MeshBasicMaterial({ color: 0xffffff });
  for (let x = ROOM.x0 + 1.8; x < ROOM.x1 - 1; x += 2.6) for (const z of [-1.6, 1.6, 3.9]) g.add(noPick(box(0.6, 0.03, 0.6, panelM, x, H - 0.55, z)));
  g = root.children[0];
  // --- Cột trắng (ảnh 024, 027)
  for (const x of [-7.8, 7.8]) g.add(box(0.5, H, 0.5, wallM, x, 0, -1.2));
  // --- Quạt treo tường cam (ảnh 001, 014, 020)
  const fanM = lam({ color: 0xe0642a }), fanD = lam({ color: 0x333333 });
  const fan = (x, z, ry) => {
    const f = new THREE.Group();
    f.add(box(0.12, 0.12, 0.1, fanD, 0, -0.06, 0.05));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.012, 6, 24), fanM); ring.position.set(0, 0, 0.22); f.add(ring);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.06, 12), fanM); hub.rotation.x = Math.PI / 2; hub.position.set(0, 0, 0.2); f.add(hub);
    f.position.set(x, 2.35, z); f.rotation.y = ry; g.add(noPick(f));
  };
  fan(ROOM.x0 + 0.02, -2, Math.PI / 2); fan(ROOM.x0 + 0.02, 3, Math.PI / 2); fan(ROOM.x1 - 0.02, 3.6, -Math.PI / 2); fan(2.5, ROOM.z0 + 0.02, 0);
  // --- Cửa gỗ cạnh dãy tủ (ảnh 151) + tủ điện (ảnh 031)
  const doorM = lam({ color: 0xc9a46c });
  g.add(box(DOOR_X.x1 - DOOR_X.x0, 2.2, 0.05, doorM, (DOOR_X.x0 + DOOR_X.x1) / 2, 0, ROOM.z0 + 0.03));
  g.add(box(0.03, 0.03, 0.06, lam({ color: 0x999999 }), DOOR_X.x0 + 0.12, 1.0, ROOM.z0 + 0.07));
  const k1 = COLUMNS[0];
  g.add(box(0.35, 0.5, 0.06, lam({ color: 0xc9cbc8 }), k1.x - COL.w / 2 - 0.35, 1.3, ROOM.z0 + 0.03));
  // Ốp trần phía trên dãy tủ (tủ cao 2.6, trần 3.0)
  const k6 = COLUMNS[COLUMNS.length - 1];
  g.add(box(k6.x - k1.x + COL.w, H - COL.h, COL.d, wallM, (k1.x + k6.x) / 2, COL.h, WALL_Z + COL.d / 2));

  // --- Lối đi + gian bếp (tường mặt trong, vách lam gỗ hướng ra lối đi, cửa sổ phía vách kính)
  const P = PANTRY, pcx = (P.x0 + P.x1) / 2, pcz = (P.z0 + P.z1) / 2;
  const pc = plane(pw, pd, darkM); pc.rotation.x = Math.PI / 2; pc.position.set(pcx, P.h, pcz); ceilG.add(noPick(pc));
  const pwall = (w, x, z, ry) => { const m = plane(w, P.h, wallM); m.position.set(x, P.h / 2, z); m.rotation.y = ry; g.add(m); };
  pwall(pw, pcx, P.z0, 0);
  pwall(pd, P.x1, pcz, -Math.PI / 2);
  // tường phía lối đi: nửa là vách lam gỗ (ảnh 017, 020) chừa cửa vào
  pwall(P.z1 - 3.0, P.x0, (3.0 + P.z1) / 2, Math.PI / 2);
  const slatM = lam({ map: slatTex() });
  for (let z = P.z0 + 0.05; z < 1.8; z += 0.12) g.add(box(0.04, P.h - 0.05, 0.05, slatM, P.x0, 0, z));
  glassRun(P.x0, P.x1, P.z1);
  // tường lối đi phía tủ (để lối đi có hình)
  const cw = plane(CORRIDOR.x1 - CORRIDOR.x0, H, wallM); cw.position.set((CORRIDOR.x0 + CORRIDOR.x1) / 2, H / 2, P.z0); g.add(cw);

  root.traverse((m) => { if (m.isMesh) { m.castShadow = false; m.userData.shell = true; } });
  ctx.scene.add(root);
  // Gọi mỗi khung hình trước khi vẽ
  root.userData.update = (cam) => {
    ceilG.visible = cam.y < H - 0.05;
    facadeG.visible = cam.z < ROOM.z1 - 0.05;
  };
  return root;
}
