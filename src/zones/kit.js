// Bộ công cụ dựng dùng chung cho các khu (zone). Mọi zone nhận `ctx` từ app.js.
import * as THREE from 'three';
import { COL, COLUMNS, SHELVES_FULL, SHELVES_NICHE, WALL_X } from './layout.js';

const lam = (o) => new THREE.MeshLambertMaterial(o);
export const MAT = {
  white: lam({ color: 0xf4f4f2 }),
  whiteIn: lam({ color: 0xeeeeec }),
  black: lam({ color: 0x1d1f21 }),
  gap: lam({ color: 0x9a9a98 }),
};

export function box(w, h, d, mat, x = 0, y = 0, z = 0, cast = false) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y + h / 2, z);
  m.castShadow = cast; m.receiveShadow = true;
  return m;
}
const keep = (m) => { m.userData.xkeep = true; return m; };

/**
 * Một cột tủ âm tường (2 cánh). Gốc toạ độ cột: sàn, giữa chiều rộng, giữa chiều sâu; mặt trước hướng +z cục bộ (−x thế giới).
 * Tạo node `<id>` (container, mở = 2 cánh mở ra) và các node kệ `<id>_s1..sN` (container, static),
 * cột có hốc còn có node `<id>_niche` (hốc đen, luôn nhìn thấy).
 * Đồ trong các ngăn có cánh chỉ hiện khi cột đang mở (đỡ tốn draw call).
 */
export function wallColumn(ctx, colId, name) {
  const spec = COLUMNS.find((c) => c.id === colId);
  const { w, h, d } = COL, T = 0.018;
  const g = new THREE.Group();
  g.add(keep(box(w, h, T, MAT.whiteIn, 0, 0, -d / 2 + T / 2)));          // hậu
  g.add(box(T, h, d, MAT.white, -w / 2 + T / 2, 0, 0));                    // hông
  g.add(box(T, h, d, MAT.white, w / 2 - T / 2, 0, 0));
  g.add(keep(box(w, T, d, MAT.white, 0, h - T, 0)));                       // nóc
  const ys = spec.niche ? SHELVES_NICHE : SHELVES_FULL;
  for (const y of ys) g.add(keep(box(w - 2 * T, T, d - T, MAT.whiteIn, 0, y - T, T / 2)));
  // Cánh: hốc chia cánh trên/dưới; không hốc thì cánh suốt
  const spans = spec.niche ? [[0, spec.niche.y0], [spec.niche.y1, h]] : [[0, h]];
  if (spec.niche) {
    const nh = spec.niche.y1 - spec.niche.y0;
    g.add(keep(box(w - 2 * T, nh, T, MAT.black, 0, spec.niche.y0, -d / 2 + T * 1.5)));
    g.add(keep(box(w - 2 * T, T, d - T, MAT.black, 0, spec.niche.y0 - T, T / 2)));
    g.add(keep(box(w - 2 * T, T, d - T, MAT.black, 0, spec.niche.y1 - T, T / 2)));
    g.add(box(T * 0.6, nh, d - T, MAT.black, -w / 2 + T * 1.3, spec.niche.y0, T / 2));
    g.add(box(T * 0.6, nh, d - T, MAT.black, w / 2 - T * 1.3, spec.niche.y0, T / 2));
  }
  const doors = [];
  for (const [y0, y1] of spans) {
    for (const side of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(side * w / 2, y0, d / 2);
      const leaf = box(w / 2 - 0.003, y1 - y0 - 0.004, 0.018, MAT.white, -side * (w / 4), 0.002, 0.009);
      pivot.add(leaf);
      pivot.userData.openAngle = side * -1.75;
      g.add(pivot); doors.push(pivot);
    }
  }
  // gắn vào tường bên (x = WALL_X), mặt trước (+z cục bộ) quay ra lối đi (−x); +x cục bộ = phía vách kính (+z)
  g.position.set(WALL_X - d / 2, 0, spec.z); g.rotation.y = -Math.PI / 2;
  const n = ctx.zoneRoot(colId, g, { xray: true, name });
  // Kệ
  const shelfIds = [];
  const shelfNodes = [];
  ys.forEach((y, i) => {
    const sid = `${colId}_s${i + 1}`;
    if (!ctx.INFO[sid]) ctx.INFO[sid] = { name: `Ngăn ${i + 1} (từ dưới lên)`, cat: 'container', where: `${name || colId}, ngăn thứ ${i + 1} tính từ dưới lên.` };
    const sg = new THREE.Group(); sg.position.set(0, y, 0);
    const sn = ctx.node(sid, sg, colId, { container: true, static: true });
    sn.home = { pos: sg.position.clone(), quat: sg.quaternion.clone() }; sn.exp = sn.home; sn.scale0 = sg.scale.clone();
    sn.shelf = { w: w - 0.04, d: d - 0.04, h: (ys[i + 1] || h) - y - 0.03 };
    shelfIds.push(sid); shelfNodes.push(sn);
  });
  if (spec.niche) {
    const sid = `${colId}_niche`;
    if (!ctx.INFO[sid]) ctx.INFO[sid] = { name: 'Hốc trưng bày (nền đen, không cánh)', cat: 'container', where: `${name || colId}, hốc đen ngang tầm ngực.` };
    const sg = new THREE.Group(); sg.position.set(0, spec.niche.y0, 0);
    const sn = ctx.node(sid, sg, colId, { container: true, static: true, niche: true });
    sn.home = { pos: sg.position.clone(), quat: sg.quaternion.clone() }; sn.exp = sn.home; sn.scale0 = sg.scale.clone();
    sn.shelf = { w: w - 0.06, d: d - 0.06, h: spec.niche.y1 - spec.niche.y0 - 0.03 };
    shelfIds.push(sid);
  }
  // Đồ trong ngăn có cánh: chỉ hiện khi cột mở
  const setInside = (on) => { for (const s of shelfNodes) for (const c of s.children) c.obj.visible = on; ctx.dirty(); };
  let closeTimer = 0;
  n.onOpen = () => { clearTimeout(closeTimer); setInside(true); doors.forEach((p, i) => ctx.tweenRotY(p, p.userData.openAngle, 800 + i * 60)); };
  n.onClose = () => { doors.forEach((p) => ctx.tweenRotY(p, 0, 650)); closeTimer = setTimeout(() => { if (!n.exploded) setInside(false); }, 700); };
  n.afterBuild = () => setInside(false);
  return { n, shelfIds, spec };
}
