// Bố cục văn phòng XBrain (đơn vị mét). Kích thước là ƯỚC LƯỢNG theo ảnh "new rsrc", chưa đo thực tế (❓).
// Trục: x = dọc theo phòng, z = từ tường tủ (−) ra vách kính (+), y = cao. Tủ y tế đứng ở gốc (0,0,0), cánh hướng +z.
// Phòng làm việc chính: hình chữ nhật đứng (rộng ~16 m dọc tường tủ, sâu ~20 m ra vách kính hướng cầu Thuận Phước).
// 5 dãy bàn nằm ngang (song song vách kính), mỗi dãy 10 chỗ (5 mỗi bên, ngồi đối diện), đủ ~50 người (theo mô tả, ❓ chưa đo).
export const ROOM = { x0: -9.3, x1: 6.5, z0: -10, z1: 10, h: 3.0 };
export const WALL_Z = ROOM.z0;                                          // tường có dãy tủ âm tường trắng (mặt tủ hướng +z)
export const WINDOW_Z = ROOM.z1;                                        // vách kính có rèm cuốn
// Gian bếp (pantry): gian mở (không cửa) lùi sau tường tủ, sát vách phòng họp (cửa gỗ là cửa phòng họp). ❓ kích thước ước lượng
export const PANTRY = { x0: 0.9, x1: 5.9, z0: ROOM.z0 - 5.0, z1: ROOM.z0, h: 3.0 };
// Dãy bàn: chạy theo trục x, tâm dãy ở z. Tủ y tế (gốc 0,0,0) đứng ở đầu dãy 3 (chính giữa).
export const DESK = { n: 5, w: 1.44, d: 0.7, h: 0.74 };                // mỗi bên 5 bàn, mỗi bàn rộng 1.44, sâu 0.7
export const DESK_X = { x0: -8.0, x1: -8.0 + DESK.n * DESK.w };          // -8.0 → -0.8
export const DESK_ROWS = [-6.4, -3.2, 0, 3.2, 6.4].map((z, i) => ({ z, n: i + 1 }));
// Dãy tủ âm tường: mỗi cột 2 cánh, rộng 1.0 m, cao 2.6 m, sâu 0.55 m. Cột có "niche" = hốc đen để trưng bày (không cánh).
export const COL = { w: 1.0, h: 2.6, d: 0.55 };
export const COLUMNS = [
  { id: 'k1', x: -6.5, niche: null },                     // thiết bị mạng (ảnh 033–048)
  { id: 'k2', x: -5.5, niche: { y0: 0.95, y1: 1.4 } },    // giấy A4 + sách (049–053), hốc: sách
  { id: 'k3', x: -4.5, niche: { y0: 0.95, y1: 1.4 } },    // quà tặng & brand (054–066), hốc: sách + hoa
  { id: 'k4', x: -3.5, niche: null },                     // văn phòng phẩm, bình nước, ổ cắm (067–109)
  { id: 'k5', x: -2.5, niche: null },                     // túi laptop, cáp, pin, chuột (110–124)
  { id: 'k6', x: -1.5, niche: { y0: 0.95, y1: 1.4 } },    // áo đồng phục, thiết bị mạng nhỏ (125–146), hốc: kỷ niệm chương
];
// Kệ (mặt trên của tấm kệ, tính từ sàn). Cột không có hốc: 6 ngăn; cột có hốc: 2 ngăn dưới + hốc + 3 ngăn trên.
export const SHELVES_FULL = [0.06, 0.5, 0.95, 1.4, 1.85, 2.25];
export const SHELVES_NICHE = [0.06, 0.5, 1.4, 1.85, 2.25];
export const DOOR_X = { x0: -0.6, x1: 0.35 };              // cửa gỗ phòng họp cạnh dãy tủ (ảnh 151)
export const TV_CORNER = { x: 5.7, z: 8.9 };               // TV trên chân di động, góc vách kính cạnh cột (ảnh 014, video 17/12)
export const PILLARS = [[5.6, 5.6], [-8.7, 4.8]];          // cột trắng (ảnh 024, 027)
// Hướng nhìn ưu tiên khi camera canh vào node (góc quanh trục y, đo từ +z; π/2 = nhìn từ phía +x)
export const VIEW = { tv_corner: -Math.PI / 2, pt_dtable: Math.PI / 2 };
