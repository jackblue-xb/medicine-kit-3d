// Bố cục văn phòng XBrain (đơn vị mét). Kích thước là ƯỚC LƯỢNG theo ảnh "new rsrc" và video 17/12, chưa đo thực tế (❓).
// Trục: x = ngang phòng, z = từ cửa chính (−) ra vách kính (+, hướng sông Hàn / cầu Thuận Phước), y = cao.
// Tủ y tế ở gốc (0,0,0): chắn ngang đầu dãy bàn 3, cánh quay ra lối đi (+x).
//
// Nhìn từ trên xuống (vách kính ở trên):
//   ┌──────────────────────────────┐
//   │                         [TV] │
//   │ ═══ dãy 5 ═══               │
//   │ ═══ dãy 4 ═══[▭]  lối đi    │
//   │ ═══ dãy 3 ═══[✚]  ←→  BẾP   │ (gian mở, đối diện tủ y tế)
//   │ ═══ dãy 2 ═══[▭]   cửa phòng họp
//   │ ═══ dãy 1 ═══      k6 … k1  │ (tủ trắng âm tường)
//   │                    tủ điện  │
//   └──────────────── cửa chính ───┘
// Đi từ cửa chính ra vách kính: dọc tường bên lần lượt tủ điện → k1…k6 → cửa phòng họp → bếp (ảnh 027, 148, 151; mô tả của văn phòng).
export const ROOM = { x0: -8.9, x1: 2.9, z0: -11.6, z1: 10, h: 3.0 };
export const WALL_X = ROOM.x1;                                          // tường bên có dãy tủ âm tường (mặt tủ hướng −x)
export const WINDOW_Z = ROOM.z1;                                        // vách kính có rèm cuốn
// Dãy tủ âm tường: mỗi cột 2 cánh, rộng 1.0 m, cao 2.6 m, sâu 0.55 m. Cột có "niche" = hốc đen để trưng bày (không cánh).
// Đứng ở lối đi nhìn vào tủ: k1 bên trái (phía cửa chính) → k6 bên phải (phía vách kính).
export const COL = { w: 1.0, h: 2.6, d: 0.55 };
export const COLUMNS = [
  { id: 'k1', z: -9.6, niche: null },                     // thiết bị mạng (ảnh 033–048)
  { id: 'k2', z: -8.6, niche: { y0: 0.95, y1: 1.4 } },    // giấy A4 + sách (049–053), hốc: sách
  { id: 'k3', z: -7.6, niche: { y0: 0.95, y1: 1.4 } },    // quà tặng & brand (054–066), hốc: sách + hoa
  { id: 'k4', z: -6.6, niche: null },                     // văn phòng phẩm, bình nước, ổ cắm (067–109)
  { id: 'k5', z: -5.6, niche: null },                     // túi laptop, cáp, pin, chuột (110–124)
  { id: 'k6', z: -4.6, niche: { y0: 0.95, y1: 1.4 } },    // áo đồng phục, thiết bị mạng nhỏ (125–146), hốc: kỷ niệm chương
];
// Kệ (mặt trên của tấm kệ, tính từ sàn). Cột không có hốc: 6 ngăn; cột có hốc: 2 ngăn dưới + hốc + 3 ngăn trên.
export const SHELVES_FULL = [0.06, 0.5, 0.95, 1.4, 1.85, 2.25];
export const SHELVES_NICHE = [0.06, 0.5, 1.4, 1.85, 2.25];
export const PANEL_Z = -10.45;                              // tủ điện bên trái k1 (ảnh 031, 148)
export const DOOR_Z = { z0: -3.85, z1: -2.9 };              // cửa gỗ phòng họp, ngay sau k6 (ảnh 027, 151)
export const ENTRY_X = { x0: 0.6, x1: 2.3 };                // cửa chính ở tường cuối, đầu lối đi (❓ vị trí ước lượng)
// Gian bếp: gian mở (không cửa) lùi vào sau tường bên, sát vách phòng họp, đối diện tủ y tế. rot: hướng xoay khối đồ bếp
// (mặt trước dãy bếp quay ra lối đi, tức −x).
export const PANTRY = { x0: ROOM.x1, x1: ROOM.x1 + 5.0, z0: -2.5, z1: 2.5, h: 3.0, rot: -Math.PI / 2 };
// Dãy bàn: chạy theo trục x (song song vách kính), tâm dãy ở z; đầu dãy phía lối đi có tủ gỗ chắn ngang (dãy 2, 3, 4).
export const DESK = { n: 5, w: 1.44, d: 0.7, h: 0.74 };                // mỗi bên 5 bàn, mỗi bàn rộng 1.44, sâu 0.7
export const DESK_X = { x0: -0.35 - DESK.n * DESK.w, x1: -0.35 };      // -7.55 → -0.35
export const DESK_ROWS = [-6.4, -3.2, 0, 3.2, 6.4].map((z, i) => ({ z, n: i + 1 }));
export const END_CABS = [2, 4];                             // dãy có tủ gỗ rỗng ở đầu (dãy 3 là tủ y tế)
export const PILLARS = [[-8.3, -4.8], [-8.3, 4.8]];         // cột trắng (ảnh 024, 026) ❓ vị trí ước lượng
export const TV_CORNER = { x: 1.9, z: 9.0, ry: Math.PI + 0.6 }; // TV chân di động ở góc vách kính phía tường bên (ảnh 013, video 17/12)
// Hướng nhìn ưu tiên khi camera canh vào node (góc quanh trục y, đo từ +z; π/2 = nhìn từ phía +x)
export const VIEW = { ...Object.fromEntries(COLUMNS.map((c) => [c.id, -Math.PI / 2])), cabinet: Math.PI / 2, tv_corner: TV_CORNER.ry, pt_dtable: 0, desk_cab2: Math.PI / 2, desk_cab4: Math.PI / 2 };
