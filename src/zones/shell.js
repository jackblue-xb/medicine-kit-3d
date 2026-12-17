// Vỏ văn phòng: sàn thảm, tường (kiểu "nhà búp bê": chỉ thấy mặt trong, nhìn từ ngoài vào xuyên được),
// trần đen lộ ống đỏ + đèn panel, vách kính có rèm cuốn, cột, quạt treo tường, cửa gỗ phòng họp, gian bếp mở sau tường tủ,
// nền cảnh sông Hàn + cầu Thuận Phước ngoài vách kính (vẽ minh hoạ, không phải ảnh thật).
// Nguồn tham khảo: ảnh new rsrc 001–005, 014, 017–031, 147–151, video 17/12 và ảnh chụp màn hình khoanh vùng (bố cục và kích thước ƯỚC LƯỢNG ❓).
import * as THREE from 'three';
import { ROOM, PANTRY, DOOR_Z, WALL_X, COLUMNS, COL, PILLARS, PANEL_Z, ENTRY_X } from './layout.js';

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
  const P = PANTRY, pw = P.x1 - P.x0, pd = P.z1 - P.z0, pcx = (P.x0 + P.x1) / 2, pcz = (P.z0 + P.z1) / 2;
  const wallM = lam({ color: 0xf1f0ec });
  const darkM = lam({ color: 0x1c1d20 });

  // --- Sàn: thảm phòng chính, gạch gian bếp, nền ngoài toà nhà
  const floor = plane(W, D, lam({ map: carpet(W / 2.5, D / 2.5) })); floor.rotation.x = -Math.PI / 2; floor.position.set(cx, 0, cz); g.add(floor);
  const pf = plane(pw, pd, lam({ map: tile(pw / 0.6, pd / 0.6) })); pf.rotation.x = -Math.PI / 2;
  pf.position.set(pcx, 0.002, pcz); g.add(pf);
  const ground = plane(80, 80, lam({ color: 0xdedcd8 })); ground.rotation.x = -Math.PI / 2; ground.position.set(cx, -0.02, cz - 2); g.add(ground);

  // --- Tường (mặt trong). Tường cuối (z0, có cửa chính); tường trái (x0); tường bên tủ (x1) chừa lối mở sang bếp; vách kính ở z1
  const wTop = (w, h, x, z, ry, y = h / 2) => { const m = plane(w, h, wallM); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m; };
  wTop(W, H, cx, ROOM.z0, 0);
  wTop(D, H, ROOM.x0, cz, Math.PI / 2);
  wTop(P.z0 - ROOM.z0, H, ROOM.x1, (ROOM.z0 + P.z0) / 2, -Math.PI / 2);
  wTop(ROOM.z1 - P.z1, H, ROOM.x1, (P.z1 + ROOM.z1) / 2, -Math.PI / 2);
  wTop(pd, 0.35, ROOM.x1, pcz, -Math.PI / 2, H - 0.175);           // dầm trên lối vào bếp
  // --- Vách kính + rèm cuốn màu be (ảnh 004, 014, 018, video 17/12)
  const glassM = new THREE.MeshLambertMaterial({ color: 0xa9c8d8, transparent: true, opacity: 0.28, depthWrite: false });
  const blindM = lam({ color: 0xd9ccb1 });
  const mullM = lam({ color: 0x2a2c2f });
  {
    const keepG = g; g = facadeG;
    const x0 = ROOM.x0, x1 = ROOM.x1, z = ROOM.z1, gw = x1 - x0;
    const gm = plane(gw, H - 0.1, glassM); gm.position.set((x0 + x1) / 2, (H - 0.1) / 2, z); gm.rotation.y = Math.PI; g.add(noPick(gm));
    for (let x = x0; x <= x1 + 0.01; x += 1.25) g.add(box(0.05, H, 0.06, mullM, x, 0, z));
    g.add(box(gw, 0.08, 0.06, mullM, (x0 + x1) / 2, 0, z));
    for (let x = x0; x < x1 - 0.1; x += 1.25) g.add(box(1.18, 0.5 + Math.random() * 0.5, 0.02, blindM, x + 0.625, H - 1.0, z - 0.12));
    g = keepG;
  }
  // --- Nền cảnh ngoài cửa sổ: sông Hàn và cầu Thuận Phước (cầu treo dây võng, 2 tháp), vẽ minh hoạ
  const sceneTex = tex(1024, 320, (x, Wc, Hc) => {
    const sky = x.createLinearGradient(0, 0, 0, Hc * 0.62); sky.addColorStop(0, '#9fc3dc'); sky.addColorStop(1, '#e3edf1');
    x.fillStyle = sky; x.fillRect(0, 0, Wc, Hc * 0.62);
    x.fillStyle = '#9db0ae'; x.beginPath(); x.moveTo(0, Hc * 0.6);           // núi Sơn Trà mờ phía xa
    for (let i = 0; i <= 20; i++) x.lineTo(Wc * i / 20, Hc * (0.5 + 0.08 * Math.sin(i * 0.9) + (i > 13 ? -0.05 : 0)));
    x.lineTo(Wc, Hc * 0.62); x.lineTo(0, Hc * 0.62); x.fill();
    x.fillStyle = '#c8cfc9'; for (let i = 0; i < 40; i++) { const bw = 8 + Math.random() * 20, bh = 8 + Math.random() * 30; x.fillRect(Math.random() * Wc, Hc * 0.62 - bh, bw, bh); }
    const river = x.createLinearGradient(0, Hc * 0.62, 0, Hc); river.addColorStop(0, '#7f9fae'); river.addColorStop(1, '#5d7f8f');
    x.fillStyle = river; x.fillRect(0, Hc * 0.62, Wc, Hc * 0.38);
    x.fillStyle = 'rgba(255,255,255,0.18)'; for (let i = 0; i < 60; i++) x.fillRect(Math.random() * Wc, Hc * (0.66 + Math.random() * 0.3), 10 + Math.random() * 30, 1.5);
    // cầu: mặt cầu, 2 tháp, cáp võng, dây treo
    const deckY = Hc * 0.6, tA = Wc * 0.33, tB = Wc * 0.67, topY = Hc * 0.2;
    x.fillStyle = '#5b5e60'; x.fillRect(0, deckY - 5, Wc, 7);
    x.fillStyle = '#e8e4da'; for (const t of [tA, tB]) { x.fillRect(t - 7, topY, 5, deckY - topY + 10); x.fillRect(t + 2, topY, 5, deckY - topY + 10); x.fillRect(t - 7, topY + 20, 14, 4); }
    x.strokeStyle = '#4c5156'; x.lineWidth = 2.2;
    const sag = (xa, ya, xb, yb, s) => (t) => [xa + (xb - xa) * t, ya + (yb - ya) * t + s * 4 * t * (1 - t)];
    const spans = [sag(-Wc * 0.05, deckY - 6, tA, topY, Hc * 0.05), sag(tA, topY, tB, topY, Hc * 0.34), sag(tB, topY, Wc * 1.05, deckY - 6, Hc * 0.05)];
    for (const f of spans) {
      x.beginPath(); for (let i = 0; i <= 40; i++) { const [px, py] = f(i / 40); if (i) x.lineTo(px, py); else x.moveTo(px, py); } x.stroke();
      x.lineWidth = 0.8; for (let i = 1; i < 24; i++) { const [px, py] = f(i / 24); if (py < deckY - 6) { x.beginPath(); x.moveTo(px, py); x.lineTo(px, deckY - 5); x.stroke(); } } x.lineWidth = 2.2;
    }
  });
  const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(64, 20), new THREE.MeshBasicMaterial({ map: sceneTex, fog: false }));
  backdrop.position.set(cx, 4.2, ROOM.z1 + 14); backdrop.rotation.y = Math.PI; g.add(noPick(backdrop));   // mặt cầu ~2.2 m: ngang tầm mắt qua cửa kính

  // --- Trần đen lộ kỹ thuật (nhìn từ dưới lên mới thấy) + ống chữa cháy đỏ + đèn panel vuông
  g = ceilG;
  const ceil = plane(W, D, darkM); ceil.rotation.x = Math.PI / 2; ceil.position.set(cx, H, cz); g.add(noPick(ceil));
  const pc = plane(pw, pd, darkM); pc.rotation.x = Math.PI / 2; pc.position.set(pcx, P.h, pcz); g.add(noPick(pc));
  const pipeM = lam({ color: 0xc8202a });
  for (let z = ROOM.z0 + 2.4; z < ROOM.z1 - 1; z += 4.2) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, W, 8), pipeM); p.rotation.z = Math.PI / 2; p.position.set(cx, H - 0.25, z); g.add(noPick(p)); }
  const panelM = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const panels = [];
  for (let x = ROOM.x0 + 1.4; x < ROOM.x1 - 0.8; x += 2.6) for (let z = ROOM.z0 + 1.6; z < ROOM.z1 - 0.8; z += 3.2) panels.push([x, z]);
  for (let x = P.x0 + 1.2; x < P.x1 - 0.5; x += 2.6) panels.push([x, pcz]);
  const pim = new THREE.InstancedMesh(new THREE.BoxGeometry(0.6, 0.03, 0.6), panelM, panels.length);
  const m4 = new THREE.Matrix4();
  panels.forEach(([x, z], i) => { m4.makeTranslation(x, H - 0.54, z); pim.setMatrixAt(i, m4); });
  g.add(noPick(pim));
  g = root.children[0];
  // --- Cột trắng (ảnh 024, 027, video 17/12)
  for (const [x, z] of PILLARS) g.add(box(0.5, H, 0.5, wallM, x, 0, z));
  // --- Quạt treo tường cam (ảnh 001, 014, 020, video 17/12)
  const fanM = lam({ color: 0xe0642a }), fanD = lam({ color: 0x333333 });
  const fan = (x, z, ry) => {
    const f = new THREE.Group();
    f.add(box(0.12, 0.12, 0.1, fanD, 0, -0.06, 0.05));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.012, 6, 24), fanM); ring.position.set(0, 0, 0.22); f.add(ring);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.06, 12), fanM); hub.rotation.x = Math.PI / 2; hub.position.set(0, 0, 0.2); f.add(hub);
    f.position.set(x, 2.35, z); f.rotation.y = ry; g.add(noPick(f));
  };
  for (const z of [-6, -1, 4]) fan(ROOM.x0 + 0.02, z, Math.PI / 2);
  for (const z of [5.5, 8.4]) fan(ROOM.x1 - 0.02, z, -Math.PI / 2);
  fan(-4, ROOM.z0 + 0.02, 0);
  // --- Cửa gỗ phòng họp ngay sau k6 (ảnh 027, 151) + tủ điện bên trái k1 (ảnh 031, 148)
  const dz = DOOR_Z.z1 - DOOR_Z.z0, dcz = (DOOR_Z.z0 + DOOR_Z.z1) / 2;
  g.add(box(0.04, 2.3, dz + 0.12, lam({ color: 0xc9a46c }), WALL_X - 0.02, 0, dcz));          // khung
  g.add(box(0.05, 2.2, dz, lam({ color: 0xb8915a }), WALL_X - 0.04, 0, dcz));
  g.add(box(0.06, 0.03, 0.03, lam({ color: 0x999999 }), WALL_X - 0.08, 1.0, DOOR_Z.z0 + 0.12));
  g.add(box(0.06, 0.5, 0.35, lam({ color: 0xc9cbc8 }), WALL_X - 0.03, 1.3, PANEL_Z));
  // Ốp trần phía trên dãy tủ (tủ cao 2.6, trần 3.0)
  const k1 = COLUMNS[0], k6 = COLUMNS[COLUMNS.length - 1];
  g.add(box(COL.d, H - COL.h, k6.z - k1.z + COL.w, wallM, WALL_X - COL.d / 2, COL.h, (k1.z + k6.z) / 2));
  // --- Cửa chính (kính khung đen, 2 cánh) ở tường cuối, đầu lối đi (❓ vị trí ước lượng)
  const ew = ENTRY_X.x1 - ENTRY_X.x0, ecx = (ENTRY_X.x0 + ENTRY_X.x1) / 2;
  for (const x of [ENTRY_X.x0, ecx, ENTRY_X.x1]) g.add(box(0.06, 2.35, 0.06, mullM, x, 0, ROOM.z0 + 0.04));
  g.add(box(ew + 0.06, 0.06, 0.06, mullM, ecx, 2.33, ROOM.z0 + 0.04));
  for (const sx of [-1, 1]) { const gl = box(ew / 2 - 0.08, 2.25, 0.02, glassM, ecx + sx * ew / 4, 0.05, ROOM.z0 + 0.06); g.add(noPick(gl)); }
  g.add(box(0.03, 0.6, 0.04, lam({ color: 0xb9bcbf }), ecx - 0.08, 0.8, ROOM.z0 + 0.1));
  g.add(box(0.03, 0.6, 0.04, lam({ color: 0xb9bcbf }), ecx + 0.08, 0.8, ROOM.z0 + 0.1));

  // --- Gian bếp mở: lùi sau tường bên, đi thẳng vào không qua cửa; vách phía cửa kính đối diện, vách phía cửa chính chung với phòng họp
  const pwall = (w, x, z, ry) => { const m = plane(w, P.h, wallM); m.position.set(x, P.h / 2, z); m.rotation.y = ry; g.add(m); };
  pwall(pd, P.x1, pcz, -Math.PI / 2);
  pwall(pw, pcx, P.z0, 0);
  pwall(pw, pcx, P.z1, Math.PI);
  // vách lam gỗ ngăn một phần lối vào bếp, phía phòng họp (ảnh 016, 020)
  const slatM = lam({ map: slatTex() });
  for (let z = P.z0 + 0.06; z < P.z0 + 1.1; z += 0.12) g.add(box(0.05, P.h - 0.05, 0.04, slatM, P.x0 + 0.04, 0, z));

  root.traverse((m) => { if (m.isMesh) { m.castShadow = false; m.userData.shell = true; } });
  ctx.scene.add(root);
  // Gọi mỗi khung hình trước khi vẽ
  root.userData.update = (cam) => {
    ceilG.visible = cam.y < H - 0.05;
    facadeG.visible = cam.z < ROOM.z1 - 0.05;
    backdrop.visible = cam.y < 6 && cam.z < ROOM.z1 + 1;
  };
  return root;
}
