// Khu bàn làm việc: 5 dãy bàn nằm ngang (song song vách kính), mỗi dãy 10 chỗ ngồi đối diện (5 mỗi bên).
// Nguồn: video 17/12 và ảnh 021–027 (chỉ tham khảo, KHÔNG đăng vì có mặt người); số dãy/chỗ theo mô tả của văn phòng.
// Kích thước bàn ghế là ƯỚC LƯỢNG (❓ chưa đo). Laptop, màn hình, đồ cá nhân không dựng.
// Hiệu năng: mỗi dãy dùng InstancedMesh (mặt bàn, khung chân, ghế) nên 50 bộ bàn ghế chỉ tốn ~8 lệnh vẽ mỗi dãy.
import { DESK, DESK_X, DESK_ROWS, END_CABS } from './layout.js';

const ROW_INFO = (n) => ({
  name: `Dãy bàn ${n}${n === 3 ? ' (cạnh tủ y tế)' : ''}`,
  cat: 'furniture',
  effect: 'Dãy bàn làm việc dài, mặt gỗ sáng, khung chân sắt sơn trắng, ngồi đối diện hai bên; giữa hai hàng có vách thấp và vài chậu cây nhỏ. Mỗi người một bàn, ghế xoay văn phòng màu đen.',
  qty: '10 chỗ (5 mỗi bên)',
  where: n === 3 ? 'Dãy giữa trong 5 dãy; tủ y tế chắn ngang đầu dãy, quay ra lối đi, đối diện gian bếp.' : `Dãy thứ ${n} tính từ cửa chính ra vách kính.${END_CABS.includes(n) ? ' Đầu dãy có tủ gỗ trồng lưỡi hổ (bên trong rỗng).' : ''}`,
  usage: 'Chỗ ngồi tự do theo sắp xếp của văn phòng (❓). Cuối ngày dọn mặt bàn, đẩy ghế vào.',
  photos: [],
  unsure: true,
});

export const INFO = {
  desks: {
    name: 'Khu bàn làm việc (5 dãy)', cat: 'furniture',
    effect: 'Khu làm việc chính: 5 dãy bàn nằm ngang song song vách kính, mỗi dãy 10 chỗ (5 mỗi bên ngồi đối diện), tổng khoảng 50 chỗ. Cửa kính nhìn ra sông Hàn, hướng cầu Thuận Phước.',
    usage: 'Bấm vào từng dãy để xem. Bố cục 3D là ước lượng theo video và ảnh, chưa đo thực tế.',
    where: 'Giữa phòng, từ dãy tủ âm tường ra tới vách kính.',
    photos: [], unsure: true,
  },
  ...Object.fromEntries(DESK_ROWS.map((r) => [`desk_r${r.n}`, ROW_INFO(r.n)])),
  ...Object.fromEntries(END_CABS.map((n) => [`desk_cab${n}`, {
    name: `Tủ gỗ đầu dãy ${n} (trồng lưỡi hổ)`, cat: 'furniture',
    effect: 'Tủ gỗ 2 cánh cùng kiểu với tủ y tế, chắn ngang đầu dãy bàn, trên nóc là bồn trồng lưỡi hổ. Bên trong để trống.',
    where: `Đầu dãy bàn ${n}, phía lối đi dọc tủ trắng.`, usage: 'Bấm "Mở" để xem bên trong (đang trống).',
    photos: [],
  }])),
};

export function build(ctx) {
  const { THREE, B, MOBILE } = ctx;
  const L = (c) => B.lambert({ color: c });
  const M = { top: L(0xe3c99a), white: L(0xf2f2ef), divider: L(0xdcdcd6), chair: L(0x1f2023), mesh: L(0x2e3034), pot: L(0xf4f3ef), leaf: L(0x4f7d3a) };
  const unit = new THREE.BoxGeometry(1, 1, 1); unit.translate(0, 0.5, 0);       // hộp đơn vị, đáy ở y=0
  const cylU = new THREE.CylinderGeometry(0.5, 0.5, 1, MOBILE ? 6 : 10); cylU.translate(0, 0.5, 0);
  const baseG = new THREE.CylinderGeometry(0.3, 0.3, 0.04, 5); baseG.translate(0, 0.06, 0);  // chân sao 5 cánh (giản lược)
  const leafG = new THREE.ConeGeometry(0.09, 0.32, 6); leafG.translate(0, 0.16, 0);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s = new THREE.Vector3(), E = new THREE.Euler();
  const im = (geo, mat, list) => {
    const m = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach((mx, i) => m.setMatrixAt(i, mx));
    m.castShadow = false; m.receiveShadow = true;
    return m;
  };
  const mat = (x, y, z, sx, sy, sz, ry = 0) => { q.setFromEuler(E.set(0, ry, 0)); return new THREE.Matrix4().compose(v.set(x, y, z), q, s.set(sx, sy, sz)); };

  const root = new THREE.Group();
  ctx.zoneRoot('desks', root, { name: INFO.desks.name });
  const L0 = DESK_X.x1 - DESK_X.x0, cxRow = (DESK_X.x0 + DESK_X.x1) / 2;
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  // Tủ gỗ rỗng đầu dãy (cùng mẫu tủ y tế: thân, 2 cánh, bồn lưỡi hổ), chắn ngang đầu dãy, cánh quay ra lối đi (+x)
  for (const rn of END_CABS) {
    const r = DESK_ROWS.find((d) => d.n === rn);
    const cg = new THREE.Group();
    cg.add(B.cabinetBody(), B.planter());
    const doors = B.cabinetDoors(); doors.forEach((d) => cg.add(d));
    cg.traverse((o) => { if (o.isMesh) o.castShadow = false; });
    const n = ctx.node(`desk_cab${rn}`, cg, 'desks', { container: true, fixed: true });
    ctx.placeRaw(n, [0, 0, r.z, 0, Math.PI / 2, 0]);
    n.onOpen = () => doors.forEach((d, i) => ctx.tweenRotY(d, d.userData.openAngle, 900 + i * 120));
    n.onClose = () => doors.forEach((d) => ctx.tweenRotY(d, 0, 700));
  }

  for (const r of DESK_ROWS) {
    const g = new THREE.Group();
    const tops = [], frame = [], seats = [], backs = [], posts = [], bases = [], pots = [], leaves = [];
    const H = DESK.h, D = DESK.d;
    // mặt bàn: 5 bàn mỗi bên, khe nhỏ giữa các bàn
    for (const side of [-1, 1]) for (let i = 0; i < DESK.n; i++) {
      const x = -L0 / 2 + DESK.w * (i + 0.5);
      tops.push(mat(x, H - 0.025, side * D / 2, DESK.w - 0.01, 0.025, D - 0.01));
    }
    // khung chân trắng: tại mỗi mối nối có 2 chân + xà ngang dưới mặt + thanh đế
    for (let i = 0; i <= DESK.n; i++) {
      const x = -L0 / 2 + DESK.w * i + (i === 0 ? 0.04 : i === DESK.n ? -0.04 : 0);
      for (const z of [-D + 0.05, D - 0.05]) frame.push(mat(x, 0, z, 0.05, H - 0.025, 0.05));
      frame.push(mat(x, H - 0.07, 0, 0.04, 0.04, 2 * D - 0.1));
      frame.push(mat(x, 0, 0, 0.06, 0.025, 2 * D - 0.02));
    }
    // vách thấp giữa hai hàng + chậu cây nhỏ
    const div = new THREE.Mesh(unit, M.divider); div.scale.set(L0 - 0.1, 0.3, 0.025); div.position.set(0, H, 0); g.add(div);
    for (let i = 0; i < DESK.n; i += 2) {
      const x = -L0 / 2 + DESK.w * (i + 0.5) + 0.35, z = (i % 4 ? -1 : 1) * 0.12;
      pots.push(mat(x, H, z, 0.12, 0.13, 0.12));
      for (let k = 0; k < 3; k++) leaves.push(mat(x + (k - 1) * 0.03, H + 0.11, z, 0.5, 0.7 + k * 0.2, 0.5, k));
    }
    // ghế xoay đen: xoay mặt vào bàn, lệch nhẹ ngẫu nhiên cho tự nhiên
    for (const side of [-1, 1]) for (let i = 0; i < DESK.n; i++) {
      const cx = -L0 / 2 + DESK.w * (i + 0.5) + (rnd() - 0.5) * 0.25;
      const cz = side * (D + 0.42 + rnd() * 0.15);
      const yaw = (side > 0 ? Math.PI : 0) + (rnd() - 0.5) * 0.5;
      const C = new THREE.Matrix4().compose(v.set(cx, 0, cz), q.setFromEuler(E.set(0, yaw, 0)), s.set(1, 1, 1));
      const part = (x, y, z, sx, sy, sz) => C.clone().multiply(new THREE.Matrix4().compose(v.set(x, y, z), q.identity(), s.set(sx, sy, sz)));
      // hướng "trước" của ghế là −z cục bộ khi yaw=0 → ghế bên z<0 nhìn về +z: đặt lưng ở −z cục bộ
      seats.push(part(0, 0.44, 0, 0.48, 0.07, 0.46));
      backs.push(part(0, 0.56, -0.24, 0.44, 0.52, 0.05));
      posts.push(part(0, 0.06, 0, 0.06, 0.38, 0.06));
      bases.push(C.clone());
    }
    g.add(im(unit, M.top, tops), im(unit, M.white, frame), im(unit, M.chair, seats), im(unit, M.mesh, backs),
      im(cylU, M.white, posts), im(baseG, M.chair, bases), im(cylU, M.pot, pots), im(leafG, M.leaf, leaves));
    g.traverse((o) => { if (o.isMesh) o.castShadow = false; });
    const n = ctx.node(`desk_r${r.n}`, g, 'desks', { static: true, fixed: true });
    ctx.placeRaw(n, [cxRow, 0, r.z, 0, 0, 0]);
  }
}
