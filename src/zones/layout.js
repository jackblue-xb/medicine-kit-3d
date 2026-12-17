// Bố cục văn phòng XBrain (đơn vị mét). Kích thước là ƯỚC LƯỢNG theo ảnh "new rsrc", chưa đo thực tế (❓).
// Trục: x = dọc theo phòng, z = từ tường tủ (−) ra vách kính (+), y = cao. Tủ y tế đứng ở gốc (0,0,0), cánh hướng +z.
export const ROOM = { x0: -10, x1: 10, z0: -4.6, z1: 5, h: 3.0 };      // phòng làm việc chính
export const WALL_Z = ROOM.z0;                                          // tường có dãy tủ âm tường trắng (mặt tủ hướng +z)
export const WINDOW_Z = ROOM.z1;                                        // vách kính có rèm cuốn
// Gian bếp (pantry): gian riêng cỡ vừa–nhỏ, đối diện khu làm việc, nối bằng lối đi ngắn (❓ vị trí ước lượng)
export const PANTRY = { x0: 11.2, x1: 15.6, z0: -0.5, z1: 5, h: 3.0 };
export const CORRIDOR = { x0: 10, x1: 11.2 };
// 5 dãy bàn (không dựng bàn, chỉ kẻ vị trí trên sàn). Tủ y tế ở đầu dãy thứ 3 (chính giữa).
export const DESK_ROWS = [-5.2, -2.6, 0, 2.6, 5.2].map((x, i) => ({ x, z0: 0.75, z1: 4.4, w: 1.5, n: i + 1 }));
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
export const DOOR_X = { x0: -0.6, x1: 0.35 };              // cửa gỗ cạnh dãy tủ (ảnh 151)
export const TV_CORNER = { x: -8.6, z: 4.1 };              // TV trên chân di động cạnh vách kính (ảnh 014)
// Hướng nhìn ưu tiên khi camera canh vào node (góc quanh trục y, đo từ +z; π/2 = nhìn từ phía +x)
export const VIEW = { tv_corner: Math.PI / 2, pt_dtable: Math.PI / 2 };
