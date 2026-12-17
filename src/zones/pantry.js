// Khu pantry (gian bếp) + góc TV.
// Nguồn ảnh: new rsrc 013, 015, 016, 018, 019 (đăng được); 014, 017, 020 chỉ tham khảo bố cục (KHÔNG đăng).
// Gian bếp là gian mở sau tường tủ, sát phòng họp (theo khoanh vùng của văn phòng). Bố cục trong gian là ƯỚC LƯỢNG theo ảnh (❓ chưa đo thực tế): dãy tủ bếp chạy dọc tường sau (z0); đầu dãy phía vách lam
// là bình chữa cháy rồi cây nước (ảnh 017), cuối dãy là tủ lạnh trong hốc cam (ảnh 019); ghế băng tựa vách kính (018). Bàn ăn gỗ (016) tựa tường cạnh lối vào, máy hút bụi ở góc kính (018).
import { PANTRY, TV_CORNER } from './layout.js';

export const INFO = {
  pantry: { name: 'Gian bếp (pantry)', cat: 'other', effect: 'Gian bếp chung của văn phòng: pha đồ uống, hâm nóng đồ ăn, ăn trưa và nghỉ ngắn bên cửa kính.', usage: 'Dùng xong lau mặt đá, rửa và úp ly lên khay. Bố cục 3D là ước lượng theo ảnh, chưa đo thực tế.', where: 'Gian mở lùi vào sau tường bên, ngay sau vách phòng họp (đi từ cửa chính ra vách kính: tủ trắng → cửa phòng họp → bếp). Đối diện tủ y tế ở đầu dãy bàn 3. Đi thẳng vào, không có cửa.', photos: ['n019', 'n018', 'n016'], unsure: true },
  pt_lower: { name: 'Dãy tủ bếp dưới (gỗ sáng)', cat: 'furniture', effect: 'Tủ bếp dưới màu gỗ sáng, đầu dãy có 3 ngăn kéo, phần còn lại là 4 cánh mở. Ảnh không thấy bên trong nên chưa biết tủ đựng gì (❓), mô hình để trống.', usage: 'Bấm "Mở / tách ra" để mở cánh tủ.', where: 'Dọc tường trong cùng của pantry, dưới mặt đá trắng, từ cây nước tới hốc tủ lạnh.', photos: ['n019', 'n015'], unsure: true },
  pt_upper: { name: 'Tủ bếp trên (màu cam)', cat: 'furniture', effect: 'Dãy 6 cánh tủ treo màu cam, không tay nắm (nhấn mở). Ảnh không thấy bên trong nên chưa biết đựng gì (❓), mô hình để trống.', usage: 'Bấm "Mở / tách ra" để mở cánh tủ.', where: 'Treo trên tường, phía trên mặt đá và cây nước.', photos: ['n019', 'n013'], unsure: true },
  pt_counter: { name: 'Mặt bếp đá trắng', cat: 'furniture', effect: 'Mặt đá trắng vân xám, ốp tường đá trắng phía sau. Trên mặt đá có lò vi sóng, máy nướng bánh mì, ấm siêu tốc, bình thuỷ tinh, khay ly cốc và ổ cắm nối dài.', usage: 'Bấm "Mở / tách ra" để tách các thiết bị trên mặt đá ra xem từng món.', where: 'Trên dãy tủ bếp dưới.', photos: ['n013', 'n019'] },
  pt_microwave: { name: 'Lò vi sóng SHARP (đen, nhãn đỏ)', cat: 'appliance', effect: 'Lò vi sóng màu đen hãng SHARP (chữ trên thân và nhãn đỏ dán cửa), 2 núm vặn bên phải. Dùng hâm nóng đồ ăn. Công suất và model chưa đọc rõ (❓).', usage: 'Không cho hộp kim loại, giấy bạc vào lò; dùng hộp chịu nhiệt.', where: 'Trên mặt đá, gần đầu dãy phía cây nước; máy nướng bánh mì đặt trên nóc lò.', photos: ['n013', 'n015', 'n019'], unsure: true },
  pt_toaster: { name: 'Máy nướng bánh mì Electrolux', cat: 'appliance', effect: 'Máy nướng bánh mì 2 khe màu đen, chữ Electrolux ở mặt trước, có khung nướng trên nóc.', usage: 'Rút điện sau khi dùng; đổ vụn bánh định kỳ.', where: 'Đặt trên nóc lò vi sóng.', photos: ['n013', 'n019'] },
  pt_kettle: { name: 'Ấm siêu tốc (đen/inox)', cat: 'appliance', effect: 'Ấm đun nước siêu tốc thân đen, nắp inox. Chữ hãng ở chân ấm chỉ đọc được một phần (…APIDO, có thể là Rapido ❓).', usage: 'Không đun quá vạch tối đa; rút điện sau khi đun.', where: 'Trên mặt đá, bên phải lò vi sóng.', photos: ['n013'], unsure: true },
  pt_pitcher: { name: 'Bình thuỷ tinh đựng nước', cat: 'container', effect: 'Bình/ca thuỷ tinh trong, hơi ngả màu hổ phách, dùng rót nước.', where: 'Trên mặt đá, cạnh ấm siêu tốc.', photos: ['n013'] },
  pt_mugs: { name: 'Khay úp ly cốc', cat: 'container', effect: 'Khay nhựa xám để úp ly; phần lớn là cốc sứ thân đen viền vàng, quai trắng, có vài cốc trắng.', qty: 'Khoảng 8–10 cốc', usage: 'Rửa xong úp lại lên khay cho ráo.', where: 'Trên mặt đá, đoạn giữa dãy.', photos: ['n013', 'n019'], unsure: true },
  pt_mug: { name: 'Cốc sứ đen viền vàng', cat: 'container', effect: 'Cốc sứ thân đen, viền miệng vàng, quai trắng; dùng chung cho cà phê, trà.', where: 'Trên khay úp ly, mặt đá pantry.', photos: ['n013'] },
  pt_power: { name: 'Ổ cắm nối dài (công tắc đỏ)', cat: 'appliance', effect: 'Ổ cắm nối dài màu trắng có công tắc đỏ, cấp điện cho lò vi sóng và máy nướng.', usage: 'Không cắm thêm thiết bị công suất lớn vào cùng ổ.', where: 'Trên mặt đá, sát tường, đầu dãy cạnh cây nước.', photos: ['n013', 'n015'] },
  pt_water: { name: 'Cây nước nóng lạnh TOSHIBA', cat: 'appliance', effect: 'Cây nước nóng lạnh thân đen, chữ TOSHIBA ở mặt trước, dùng bình nước xanh úp trên nóc. Có vòi nóng, vòi lạnh và khay hứng nước.', usage: 'Vòi nóng có khoá an toàn; hết nước thì thay bình mới (bình nặng, nên nhờ thêm người).', where: 'Góc trong cùng của pantry, đầu dãy tủ bếp, dưới tủ cam.', photos: ['n015', 'n019'] },
  pt_water_jug: { name: 'Bình nước uống (xanh, loại lớn)', cat: 'container', effect: 'Bình nhựa xanh dung tích lớn (thường khoảng 19–20 lít ❓) úp ngược trên cây nước. Hãng nước chưa đọc được.', where: 'Úp trên nóc cây nước TOSHIBA.', photos: ['n015', 'n013'], unsure: true },
  pt_fridge: { name: 'Tủ lạnh đen (trong hốc tủ cam)', cat: 'appliance', effect: 'Tủ lạnh 2 cánh màu đen mặt bóng, đặt trong hốc tủ cao màu cam ở cuối dãy bếp. Hãng chưa đọc được (❓); ảnh không thấy bên trong nên không dựng đồ trong tủ.', usage: 'Đồ cá nhân nên ghi tên, dọn đồ hết hạn định kỳ.', where: 'Cuối dãy tủ bếp (đầu xa phía vách lam), trong hốc tủ cao màu cam.', photos: ['n019'], unsure: true },
  pt_dtable: { name: 'Bàn ăn gỗ chân sắt đen (tựa tường)', cat: 'furniture', effect: 'Bàn dài hẹp mặt gỗ màu óc chó, chân sắt đen gấp được, kê sát tường. Trên bàn có ống đũa, hộp nhựa và lọ nhỏ nắp đỏ.', usage: 'Bấm "Mở / tách ra" để xem từng món trên bàn.', where: 'Sát tường cạnh lối vào pantry (vị trí 3D ước lượng ❓).', photos: ['n016'] },
  pt_dbench: { name: 'Ghế băng gỗ (bàn ăn)', cat: 'furniture', effect: 'Ghế băng dài mặt gỗ óc chó, chân sắt đen, đi cùng bàn ăn tựa tường.', where: 'Trước bàn ăn gỗ tựa tường.', photos: ['n016'] },
  pt_chopsticks: { name: 'Ống đũa nhựa (đũa gỗ)', cat: 'container', effect: 'Ống đựng đũa bằng nhựa màu xanh nhạt có lỗ thoát nước, cắm nhiều đôi đũa gỗ.', qty: 'Khoảng 15–20 đôi', where: 'Trên bàn ăn gỗ tựa tường, gần đầu bàn.', photos: ['n016'], unsure: true },
  pt_foodbox: { name: 'Hộp nhựa trong có nắp', cat: 'container', effect: 'Hộp nhựa trong, nắp viền xám đặt nghiêng. Ảnh không rõ bên trong đựng gì (❓).', where: 'Trên bàn ăn gỗ, cạnh ống đũa.', photos: ['n016'], unsure: true },
  pt_jar: { name: 'Lọ nhỏ nắp đỏ', cat: 'container', effect: 'Lọ nhựa nhỏ nắp đỏ, có thể là lọ tăm (❓ chưa đọc được nhãn).', where: 'Trên bàn ăn gỗ, ở đầu bàn; một lọ tương tự đặt trên bàn cạnh cửa kính.', photos: ['n016', 'n018'], unsure: true },
  pt_window_seat: { name: 'Ghế băng dài tựa cửa kính', cat: 'furniture', effect: 'Bệ ngồi dài chạy dọc vách kính, thân gỗ sáng, đệm ngồi xám đen. Dùng để ngồi ăn hoặc nghỉ, nhìn ra ngoài.', where: 'Ảnh 018 cho thấy bệ ngồi tựa cửa kính; vị trí cửa kính của gian bếp chưa xác định nên mô hình tạm đặt ở mép gian, quay vào trong (❓).', unsure: true, photos: ['n018', 'n019'] },
  pt_bar_table: { name: 'Bàn chữ nhật chân trụ đen', cat: 'furniture', effect: 'Bàn mặt gỗ sáng hình chữ nhật, chân trụ đen đế tròn, đặt trước ghế băng tựa kính.', where: 'Sát ghế băng tựa cửa kính.', photos: ['n018', 'n019'] },
  pt_round_table: { name: 'Bàn tròn nhỏ chân trụ đen', cat: 'furniture', effect: 'Bàn tròn nhỏ mặt gỗ sáng, chân trụ đen, đặt cạnh bàn chữ nhật bên cửa kính.', where: 'Sát ghế băng tựa cửa kính, cạnh bàn chữ nhật.', photos: ['n018'] },
  pt_bench2: { name: 'Ghế băng gỗ (khu cửa kính)', cat: 'furniture', effect: 'Ghế băng mặt gỗ óc chó, chân sắt đen, đặt đối diện các bàn bên cửa kính.', where: 'Giữa gian, trước bàn cạnh cửa kính.', photos: ['n018', 'n019'] },
  pt_vacuum: { name: 'Máy hút bụi (đen–đỏ)', cat: 'appliance', effect: 'Máy hút bụi dạng thùng màu đen, đế đỏ, có ống mềm và cần hút. Chữ hãng trên thân chưa đọc rõ (❓).', usage: 'Dùng xong cuộn ống gọn, để lại góc.', where: 'Góc pantry sát vách kính, cạnh đầu ghế băng.', photos: ['n018'], unsure: true },
  pt_extinguisher: { name: 'Bình chữa cháy (2 bình đỏ)', cat: 'other', effect: 'Hai bình chữa cháy màu đỏ đặt dưới sàn. Loại bình (bột hay CO2) chưa đọc được nhãn (❓).', usage: 'Khi có cháy: rút chốt, hướng vòi vào gốc lửa, bóp cò. Không kê đồ che bình.', qty: '2 bình', where: 'Dưới sàn, góc giữa vách lam gỗ và cây nước, đầu dãy bếp (vị trí 3D ước lượng ❓).', photos: ['n015'], unsure: true },
  pt_bin: { name: 'Hộp đen có khe trên nắp', cat: 'other', effect: 'Hộp màu đen có khe trên nắp, đặt cạnh bình chữa cháy; có thể là thùng rác (❓ chưa rõ công dụng).', where: 'Dưới sàn, cạnh bình chữa cháy (vị trí 3D ước lượng ❓).', photos: [], unsure: true },
  tv_corner: { name: 'Góc TV (chân di động)', cat: 'other', effect: 'TV màn hình lớn trên chân di động có bánh xe, kê sát vách kính, dùng trình chiếu khi họp nhanh hoặc xem chung.', usage: 'Đẩy chân TV tới chỗ cần dùng rồi khoá bánh xe.', where: 'Góc phòng làm việc chính, sát vách kính phía tường bên (cuối lối đi dọc tủ trắng), gần quạt treo tường cam (ảnh 013, video 17/12).', photos: [] },
  tv_screen: { name: 'TV màn hình lớn', cat: 'appliance', effect: 'TV màn hình lớn viền mỏng (ước chừng 75 inch ❓). Hãng và model chưa đọc được.', usage: 'Cách kết nối (HDMI hay trình chiếu không dây) chưa xác nhận (❓).', where: 'Gắn trên chân di động ở góc TV.', photos: [], unsure: true },
  tv_stand: { name: 'Chân TV di động có bánh xe', cat: 'furniture', effect: 'Chân TV 2 trụ đen, đế chữ H có 4 bánh xe, có thanh ngang đặt thiết bị nhỏ.', usage: 'Khoá bánh xe sau khi đặt; không tựa người vào TV.', where: 'Góc TV cạnh vách kính.', photos: [] },
};

export function build(ctx) {
  const { THREE, B, TX, MOBILE } = ctx;
  const SEG = MOBILE ? 10 : 18;
  const P2 = Math.PI / 2;
  const L = (c, o = {}) => B.lambert({ color: c, ...o });
  const mesh = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m; };
  const bx = (w, h, d, mat, x = 0, y = 0, z = 0) => mesh(new THREE.BoxGeometry(w, h, d), mat, x, y + h / 2, z);
  const cyl = (rt, rb, h, mat, x = 0, y = 0, z = 0, seg = SEG) => mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat, x, y + h / 2, z);
  const texMat = (w, h, draw, opts = {}) => { const [c, x] = TX.canvas(w, h); draw(x, w, h); return L(0xffffff, { map: TX.toTex(c, opts.repeat), ...(opts.mat || {}) }); };
  const node = (id, obj, parent, home, opts = {}) => { const n = ctx.node(id, obj, parent, opts); ctx.placeRaw(n, home); return n; };
  const fill = (c) => (x, W, H) => { x.fillStyle = c; x.fillRect(0, 0, W, H); };

  // ---------- Vật liệu dùng chung ----------
  const M = {
    orange: L(0xe8641e),
    woodLight: L(0xffffff, { map: TX.woodTex('#e4cc9c', 'rgba(150,110,60,0.16)', true) }),
    maple: L(0xffffff, { map: TX.woodTex('#ead6aa', 'rgba(150,110,60,0.14)') }),
    walnut: L(0xffffff, { map: TX.woodTex('#7a5236', 'rgba(40,20,10,0.35)') }),
    black: L(0x1c1d1f), dark: L(0x2b2d30), steel: L(0xb9bcbf), red: L(0xc8202a),
    inside: L(0xf0e6d0), white: L(0xf4f3ef),
  };
  const marble = texMat(256, 256, (x, W, H) => {
    x.fillStyle = '#f3f3f1'; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 9; i++) {
      x.strokeStyle = `rgba(150,150,150,${0.15 + Math.random() * 0.2})`; x.lineWidth = 0.6 + Math.random() * 1.4;
      x.beginPath(); let px = Math.random() * W, py = 0; x.moveTo(px, py);
      while (py < H) { px += (Math.random() - 0.4) * 30; py += 12 + Math.random() * 20; x.lineTo(px, py); }
      x.stroke();
    }
  });

  // ---------- Gốc khu pantry: tâm gian, mặt sàn ----------
  const pcx = (PANTRY.x0 + PANTRY.x1) / 2, pcz = (PANTRY.z0 + PANTRY.z1) / 2;
  const hx = (PANTRY.x1 - PANTRY.x0) / 2, hz = (PANTRY.z1 - PANTRY.z0) / 2; // 2.2, 2.75
  const root = new THREE.Group(); root.position.set(pcx, 0, pcz); root.rotation.y = PANTRY.rot || 0; // dãy bếp quay mặt ra lối đi
  ctx.zoneRoot('pantry', root, { name: INFO.pantry.name });
  const FX = { static: true, fixed: true };
  // Khung các món tựa tường sau (z0): +x cục bộ chạy dọc tường, +z hướng vào phòng (ra phía vách kính).
  // Camera của app luôn nhìn từ phía vách kính (+z), nên dãy bếp đặt dọc tường sau để nhìn thấy mặt trước.

  // ---------- Cánh tủ bản lề dọc (mặt trước +z) ----------
  function doorLeaf(g, mat, x0, x1, y0, h, zf, doors, hingeLow) {
    const w = x1 - x0;
    const p = new THREE.Group(); p.position.set(hingeLow ? x0 : x1, y0, zf);
    p.add(bx(w - 0.004, h - 0.004, 0.018, mat, hingeLow ? w / 2 : -w / 2, 0.002, 0.009));
    p.userData.openAngle = hingeLow ? -1.6 : 1.6;
    g.add(p); doors.push(p);
  }
  const hookDoors = (n, doors) => {
    n.onOpen = () => doors.forEach((p, i) => ctx.tweenRotY(p, p.userData.openAngle, 750 + i * 60));
    n.onClose = () => doors.forEach((p) => ctx.tweenRotY(p, 0, 600));
  };

  // ---------- Tủ bếp dưới: dài 2.62 dọc tường, sâu 0.6, cao tới 0.88 ----------
  const LEN = 2.62, X0 = -1.45, CX = X0 + LEN / 2, CZ = -hz + 0.3; // tâm dãy (toạ độ cục bộ pantry)
  {
    const g = new THREE.Group(), doors = [];
    const H0 = 0.1, H = 0.78, D = 0.6;
    const back = bx(LEN, H, 0.018, M.inside, 0, H0, -D / 2 + 0.009); back.userData.xkeep = true; g.add(back);
    g.add(bx(LEN, 0.018, D - 0.02, M.inside, 0, H0, 0));
    g.add(bx(LEN - 0.62, 0.018, D - 0.06, M.inside, 0.3, H0 + 0.38, -0.01));
    g.add(bx(0.018, H, D, M.woodLight, -LEN / 2 + 0.009, H0, 0));
    g.add(bx(0.018, H, D, M.woodLight, LEN / 2 - 0.009, H0, 0));
    g.add(bx(LEN, H0, 0.02, M.dark, 0, 0, D / 2 - 0.06));
    // 3 ngăn kéo ở đầu dãy (phía cây nước); 4 cánh còn lại mở được
    const dw = 0.6;
    for (let i = 0; i < 3; i++) g.add(bx(dw - 0.004, H / 3 - 0.006, 0.018, M.woodLight, -LEN / 2 + dw / 2, H0 + i * H / 3 + 0.003, D / 2 + 0.009));
    const dx0 = -LEN / 2 + dw, dW = (LEN - dw) / 4;
    for (let i = 0; i < 4; i++) doorLeaf(g, M.woodLight, dx0 + i * dW, dx0 + (i + 1) * dW, H0, H, D / 2, doors, i % 2 === 0);
    const n = node('pt_lower', g, 'pantry', [CX, 0, CZ, 0, 0, 0], { container: true, xray: true, ...FX });
    hookDoors(n, doors);
  }

  // ---------- Mặt đá + ốp tường; thiết bị trên mặt đá là con ----------
  const TOP = 0.9;
  {
    const g = new THREE.Group();
    g.add(bx(LEN + 0.02, 0.025, 0.63, marble, 0, TOP - 0.025, 0.015));
    const sp = mesh(new THREE.PlaneGeometry(LEN, 0.6), marble, 0, TOP + 0.3, -0.298); sp.castShadow = false; g.add(sp);
    node('pt_counter', g, 'pantry', [CX, 0, CZ, 0, 0, 0], { container: true, ...FX });
  }
  const onTop = (id, obj, home, exp, opts) => { const n = ctx.node(id, obj, 'pt_counter', opts); ctx.place(n, home, exp); return n; };
  const EZ = 0.72; // khi tách: đồ bay ra phía trước mặt đá

  // Lò vi sóng SHARP
  const MW = [0.45, 0.26, 0.36];
  onTop('pt_microwave', B.printedBox(MW, {
    front: (x, W, H) => {
      x.fillStyle = '#121212'; x.fillRect(0, 0, W, H);
      x.fillStyle = '#060606'; x.fillRect(W * 0.04, H * 0.14, W * 0.68, H * 0.74);
      x.strokeStyle = '#333'; x.lineWidth = 3; x.strokeRect(W * 0.04, H * 0.14, W * 0.68, H * 0.74);
      x.fillStyle = '#c8202a'; x.fillRect(W * 0.07, H * 0.46, W * 0.42, H * 0.38);
      TX.txt(x, 'SHARP', W * 0.1, H * 0.6, { size: H * 0.11, color: '#fff', weight: 900 });
      x.fillStyle = '#f2c14e'; x.fillRect(W * 0.1, H * 0.66, W * 0.1, H * 0.12);
      x.fillStyle = '#e8d6b8'; x.fillRect(W * 0.23, H * 0.66, W * 0.1, H * 0.12); x.fillRect(W * 0.36, H * 0.66, W * 0.1, H * 0.12);
      TX.txt(x, 'SHARP', W * 0.05, H * 0.1, { size: H * 0.07, color: '#ddd', weight: 800 });
      for (const y of [0.42, 0.72]) { x.fillStyle = '#9a9da0'; x.beginPath(); x.arc(W * 0.86, H * y, H * 0.085, 0, 7); x.fill(); x.fillStyle = '#222'; x.beginPath(); x.arc(W * 0.86, H * y, H * 0.05, 0, 7); x.fill(); }
      x.fillStyle = '#e0562a'; x.beginPath(); x.arc(W * 0.79, H * 0.2, H * 0.07, 0, 7); x.fill();
    },
    side: fill('#18191a'), back: fill('#18191a'),
  }, '#18191a', 160), [-0.75, TOP, -0.07], [-0.75, TOP, EZ]);
  // Máy nướng bánh mì Electrolux (trên nóc lò)
  {
    const g = new THREE.Group();
    g.add(B.printedBox([0.28, 0.19, 0.17], {
      front: (x, W, H) => { x.fillStyle = '#151617'; x.fillRect(0, 0, W, H); x.fillStyle = '#4a4d50'; x.fillRect(0, 0, W * 0.06, H); x.fillRect(W * 0.94, 0, W * 0.06, H); TX.txt(x, 'Electrolux', W / 2, H * 0.85, { size: H * 0.09, color: '#ddd', align: 'center', weight: 600 }); },
      top: (x, W, H) => { x.fillStyle = '#151617'; x.fillRect(0, 0, W, H); x.fillStyle = '#000'; x.fillRect(W * 0.12, H * 0.25, W * 0.76, H * 0.15); x.fillRect(W * 0.12, H * 0.6, W * 0.76, H * 0.15); },
      side: fill('#3a3c3f'),
    }, '#151617', 128));
    g.add(bx(0.24, 0.012, 0.13, M.steel, 0, 0.215, 0));
    onTop('pt_toaster', g, [-0.78, TOP + MW[1], -0.1], [-0.3, TOP, EZ]);
  }
  // Ấm siêu tốc
  {
    const g = new THREE.Group();
    g.add(cyl(0.085, 0.085, 0.015, M.dark));
    g.add(cyl(0.065, 0.075, 0.2, M.black, 0, 0.015, 0));
    g.add(cyl(0.066, 0.066, 0.02, M.steel, 0, 0.215, 0));
    g.add(bx(0.03, 0.15, 0.025, M.black, 0, 0.05, -0.085));
    onTop('pt_kettle', g, [-0.38, TOP, -0.14], [0.02, TOP, EZ]);
  }
  // Bình thuỷ tinh
  onTop('pt_pitcher', cyl(0.06, 0.05, 0.2, L(0xd9b46a, { transparent: true, opacity: 0.45, depthWrite: false })), [-0.24, TOP, 0.05], [0.28, TOP, EZ]);
  // Ổ cắm nối dài
  onTop('pt_power', B.printedBox([0.3, 0.045, 0.06], {
    top: (x, W, H) => { x.fillStyle = '#f5f5f3'; x.fillRect(0, 0, W, H); for (let i = 0; i < 4; i++) { x.fillStyle = '#c8202a'; x.fillRect(W * (0.06 + i * 0.24), H * 0.2, W * 0.05, H * 0.6); x.fillStyle = '#555'; x.beginPath(); x.arc(W * (0.18 + i * 0.24), H / 2, H * 0.22, 0, 7); x.fill(); } },
  }, '#f5f5f3', 96), [-1.14, TOP, -0.22], [-1.14, TOP, EZ]);
  // Khay ly cốc (InstancedMesh) + 1 cốc tiêu biểu (inner)
  const mugMat = texMat(64, 64, (x, W, H) => { x.fillStyle = '#151515'; x.fillRect(0, 0, W, H); x.fillStyle = '#e9c43a'; x.fillRect(0, 0, W, H * 0.2); });
  const mugGeo = new THREE.CylinderGeometry(0.04, 0.037, 0.095, SEG); mugGeo.translate(0, 0.0475, 0);
  const hGeo = new THREE.TorusGeometry(0.024, 0.006, 6, 10, Math.PI);
  const hq = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -P2, -P2));
  {
    const g = new THREE.Group();
    const TW = 0.62, TD = 0.2;
    g.add(bx(TW, 0.022, TD, L(0x3c4244)));
    const cols = MOBILE ? 3 : 5, rows = 2, N = cols * rows;
    const body = new THREE.InstancedMesh(mugGeo, mugMat, N), hand = new THREE.InstancedMesh(hGeo, M.white, N);
    const m4 = new THREE.Matrix4(), one = new THREE.Vector3(1, 1, 1);
    let k = 0;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const px = -TW / 2 + 0.06 + c * ((TW - 0.12) / (cols - 1)), pz = r ? 0.045 : -0.045;
      m4.makeTranslation(px, 0.022, pz); body.setMatrixAt(k, m4);
      m4.compose(new THREE.Vector3(px + 0.04, 0.07, pz), hq, one); hand.setMatrixAt(k, m4); k++;
    }
    body.castShadow = true; g.add(body, hand);
    onTop('pt_mugs', g, [0.2, TOP, -0.12], [0.8, TOP, EZ], { container: true });
    const mg = new THREE.Group(); mg.add(new THREE.Mesh(mugGeo, mugMat));
    const hm = new THREE.Mesh(hGeo, M.white); hm.quaternion.copy(hq); hm.position.set(0.04, 0.048, 0); mg.add(hm);
    const mn = ctx.node('pt_mug', mg, 'pt_mugs');
    ctx.place(mn, [-0.25, 0.022, 0.06], [0, 0.04, 0.3]);
    ctx.inner(mn);
  }

  // ---------- Tủ bếp trên màu cam (treo, 6 cánh), che cả phía trên cây nước ----------
  {
    const UL = 3.0, D = 0.35, Y0 = 1.52, H = 0.88;
    const g = new THREE.Group(), doors = [];
    const back = bx(UL, H, 0.018, M.inside, 0, Y0, -D / 2 + 0.009); back.userData.xkeep = true; g.add(back);
    g.add(bx(UL, 0.018, D, M.orange, 0, Y0, 0));
    g.add(bx(UL, 0.018, D, M.orange, 0, Y0 + H - 0.018, 0));
    g.add(bx(UL - 0.04, 0.016, D - 0.04, M.inside, 0, Y0 + H / 2, -0.01));
    g.add(bx(0.018, H, D, M.orange, -UL / 2 + 0.009, Y0, 0));
    g.add(bx(0.018, H, D, M.orange, UL / 2 - 0.009, Y0, 0));
    const dW = UL / 6;
    for (let i = 0; i < 6; i++) doorLeaf(g, M.orange, -UL / 2 + i * dW, -UL / 2 + (i + 1) * dW, Y0, H, D / 2, doors, i % 2 === 0);
    const n = node('pt_upper', g, 'pantry', [X0 + LEN - UL / 2, 0, -hz + D / 2, 0, 0, 0], { container: true, xray: true, ...FX });
    hookDoors(n, doors);
  }

  // ---------- Tủ lạnh đen trong hốc cam ----------
  {
    const g = new THREE.Group();
    const HW = 0.82, D = 0.7, HH = 2.4;
    g.add(bx(0.03, HH, D, M.orange, -HW / 2 + 0.015, 0, 0));
    g.add(bx(0.03, HH, D, M.orange, HW / 2 - 0.015, 0, 0));
    g.add(bx(HW, HH - 1.86, D, M.orange, 0, 1.86, 0));
    const fr = B.printedBox([0.66, 1.8, 0.66], {
      front: (x, W, H) => {
        const gr = x.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, '#0f1012'); gr.addColorStop(0.6, '#2a2d31'); gr.addColorStop(1, '#101113');
        x.fillStyle = gr; x.fillRect(0, 0, W, H);
        x.fillStyle = '#5a5e63'; x.fillRect(0, H * 0.34, W, 3); x.fillRect(W * 0.05, H * 0.2, 4, H * 0.3);
      },
      side: fill('#16171a'), back: fill('#16171a'),
    }, '#16171a', 160);
    fr.position.set(0, 0, 0.02); g.add(fr);
    node('pt_fridge', g, 'pantry', [X0 + LEN + HW / 2, 0, -hz + D / 2, 0, 0, 0], FX);
  }

  // ---------- Cây nước TOSHIBA + bình xanh ----------
  {
    const g = new THREE.Group();
    g.add(B.printedBox([0.32, 1.0, 0.33], {
      front: (x, W, H) => {
        x.fillStyle = '#17181a'; x.fillRect(0, 0, W, H);
        x.fillStyle = '#2a2c2f'; x.fillRect(W * 0.28, H * 0.075, W * 0.44, H * 0.04);
        TX.txt(x, 'TOSHIBA', W / 2, H * 0.105, { size: W * 0.09, color: '#eee', align: 'center', weight: 800 });
        x.fillStyle = '#0a0a0b'; x.fillRect(W * 0.12, H * 0.17, W * 0.76, H * 0.48);
        x.fillStyle = '#26282b'; x.fillRect(W * 0.12, H * 0.17, W * 0.76, H * 0.12);
        x.fillStyle = '#c8202a'; x.fillRect(W * 0.38, H * 0.16, W * 0.06, H * 0.01); x.fillStyle = '#3f8fe0'; x.fillRect(W * 0.56, H * 0.16, W * 0.06, H * 0.01);
        x.fillStyle = '#f2f2f2'; x.fillRect(W * 0.18, H * 0.47, W * 0.18, H * 0.06); x.fillRect(W * 0.55, H * 0.46, W * 0.27, H * 0.06);
        x.fillStyle = '#3a3c3f'; for (let i = 0; i < 8; i++) x.fillRect(W * (0.16 + i * 0.09), H * 0.6, W * 0.05, H * 0.03);
        x.fillStyle = '#26282b'; x.fillRect(W * 0.12, H * 0.68, W * 0.76, 3);
      },
      side: fill('#1b1c1e'),
    }, '#1b1c1e', 160));
    node('pt_water', g, 'pantry', [X0 - 0.19, 0, -hz + 0.25, 0, 0, 0], { container: true, ...FX });
    const prof = [[0, 0], [0.12, 0], [0.135, 0.025], [0.135, 0.34], [0.1, 0.41], [0.04, 0.44], [0.035, 0.49], [0, 0.49]].map(([r, y]) => new THREE.Vector2(r, y));
    const jug = mesh(new THREE.LatheGeometry(prof, SEG), L(0x3f8fe0, { transparent: true, opacity: 0.6, depthWrite: false }));
    jug.rotation.x = Math.PI;
    const jg = new THREE.Group(); jg.add(jug);
    ctx.place(ctx.node('pt_water_jug', jg, 'pt_water'), [0, 1.0, 0], [0, 1.0, 0.55]);
  }

  // ---------- Bình chữa cháy (2) + hộp đen ----------
  {
    const g = new THREE.Group();
    for (const dx of [-0.09, 0.09]) {
      g.add(cyl(0.075, 0.075, 0.42, M.red, dx, 0, 0, 12));
      g.add(cyl(0.025, 0.035, 0.1, M.black, dx, 0.42, 0, 8));
    }
    node('pt_extinguisher', g, 'pantry', [-hx + 0.2, 0, -hz + 0.15, 0, 0, 0], FX);
    node('pt_bin', B.printedBox([0.32, 0.55, 0.25], {
      top: (x, W, H) => { x.fillStyle = '#1a1b1d'; x.fillRect(0, 0, W, H); x.fillStyle = '#000'; x.fillRect(W * 0.15, H * 0.4, W * 0.7, H * 0.2); },
      side: fill('#1a1b1d'),
    }, '#1a1b1d', 96), 'pantry', [-hx + 0.16, 0, -hz + 0.62, 0, P2, 0], FX);
  }

  // ---------- Bàn ăn gỗ chân đen (tựa tường cạnh lối vào) + ghế băng ----------
  // Khung tường x0 (ry = +90°): +z cục bộ hướng vào phòng, +x cục bộ hướng về phía lối vào
  const legFrame = (g, len, h, d, inset = 0.12) => {
    for (const s of [-1, 1]) g.add(bx(0.04, h - 0.03, d * 0.75, M.black, s * (len / 2 - inset), 0, 0));
  };
  {
    const g = new THREE.Group(), len = 1.4, d = 0.4, h = 0.75;
    g.add(bx(len, 0.03, d, M.walnut, 0, h - 0.03, 0));
    legFrame(g, len, h, d);
    node('pt_dtable', g, 'pantry', [-hx + d / 2, 0, 1.5, 0, P2, 0], { container: true, ...FX });
    const wz = -0.1;
    // ống đũa
    const cg = new THREE.Group();
    cg.add(cyl(0.05, 0.045, 0.13, L(0xb9cfd6), 0, 0, 0, 12));
    const sticks = new THREE.InstancedMesh(new THREE.BoxGeometry(0.006, 0.24, 0.006), L(0xa8794d), MOBILE ? 8 : 16);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1);
    for (let i = 0; i < sticks.count; i++) {
      const a = i * 2.4, r = 0.025 * Math.sqrt((i + 1) / sticks.count);
      q.setFromEuler(new THREE.Euler(Math.sin(a) * 0.12, 0, Math.cos(a) * 0.12));
      m4.compose(new THREE.Vector3(Math.cos(a) * r, 0.14, Math.sin(a) * r), q, one); sticks.setMatrixAt(i, m4);
    }
    cg.add(sticks);
    ctx.place(ctx.node('pt_chopsticks', cg, 'pt_dtable'), [-0.42, h, wz], [-0.3, h, 0.5]);
    const fb = new THREE.Group();
    fb.add(bx(0.17, 0.09, 0.12, L(0xe8eef0, { transparent: true, opacity: 0.55, depthWrite: false })));
    const lid = bx(0.17, 0.01, 0.12, L(0x5d6063), 0, 0.075, -0.03); lid.rotation.x = -0.6; fb.add(lid);
    ctx.place(ctx.node('pt_foodbox', fb, 'pt_dtable'), [-0.22, h, wz], [0.05, h, 0.5]);
    const jar = new THREE.Group();
    jar.add(cyl(0.02, 0.02, 0.06, L(0xe2d2b4, { transparent: true, opacity: 0.8 }), 0, 0, 0, 10));
    jar.add(cyl(0.022, 0.022, 0.025, M.red, 0, 0.06, 0, 10));
    ctx.place(ctx.node('pt_jar', jar, 'pt_dtable'), [-0.6, h, wz], [-0.6, h, 0.5]);

    const b = new THREE.Group();
    b.add(bx(1.4, 0.03, 0.3, M.walnut, 0, 0.42, 0)); legFrame(b, 1.4, 0.45, 0.3, 0.1);
    node('pt_dbench', b, 'pantry', [-hx + 0.75, 0, 1.5, 0, P2, 0], FX);
  }

  // ---------- Ghế băng tựa kính + bàn chữ nhật + bàn tròn + ghế băng gỗ ----------
  {
    const g = new THREE.Group(), len = 3.1, d = 0.45;
    g.add(bx(len, 0.4, d, M.maple));
    g.add(bx(len - 0.02, 0.06, d - 0.03, L(0x3a3d41), 0, 0.4, 0.01));
    node('pt_window_seat', g, 'pantry', [0.05, 0, hz - d / 2 - 0.03, 0, Math.PI, 0], FX);
  }
  const pedestal = (g, h) => { g.add(cyl(0.04, 0.04, h - 0.05, M.black, 0, 0.02, 0, 10)); g.add(cyl(0.22, 0.24, 0.025, M.black, 0, 0, 0, SEG)); };
  {
    const g = new THREE.Group();
    g.add(bx(1.1, 0.03, 0.6, M.maple, 0, 0.72, 0)); pedestal(g, 0.75);
    node('pt_bar_table', g, 'pantry', [-0.6, 0, 1.95, 0, 0, 0], FX);
    const r = new THREE.Group();
    r.add(cyl(0.3, 0.3, 0.03, M.maple, 0, 0.72, 0, MOBILE ? 16 : 28)); pedestal(r, 0.75);
    node('pt_round_table', r, 'pantry', [0.6, 0, 2.0, 0, 0, 0], FX);
    const b = new THREE.Group();
    b.add(bx(1.6, 0.03, 0.3, M.walnut, 0, 0.42, 0)); legFrame(b, 1.6, 0.45, 0.3, 0.12);
    b.add(bx(1.3, 0.03, 0.03, M.black, 0, 0.12, 0));
    node('pt_bench2', b, 'pantry', [-0.25, 0, 1.25, 0, 0, 0], FX);
  }

  // ---------- Máy hút bụi ----------
  {
    const g = new THREE.Group();
    g.add(cyl(0.17, 0.17, 0.08, L(0x7a1a22)));
    g.add(cyl(0.16, 0.17, 0.25, M.black, 0, 0.08, 0));
    g.add(cyl(0.15, 0.16, 0.04, L(0x4d6d8e), 0, 0.33, 0));
    const curve = new THREE.CatmullRomCurve3([[0, 0.3, 0.15], [0.2, 0.36, 0.12], [0.29, 0.16, 0], [0.21, 0.03, -0.15], [0, 0.03, -0.25]].map((p) => new THREE.Vector3(...p)));
    g.add(mesh(new THREE.TubeGeometry(curve, MOBILE ? 12 : 24, 0.018, 6), L(0x4a4c50)));
    const wand = cyl(0.014, 0.014, 0.9, M.steel, 0, 0, 0, 8); wand.position.set(-0.05, 0.47, -0.2); wand.rotation.x = -0.15; g.add(wand);
    node('pt_vacuum', g, 'pantry', [-hx + 0.3, 0, hz - 0.28, 0, 0.6, 0], FX);
  }

  // ================= Góc TV (phòng làm việc chính) =================
  const tg = new THREE.Group();
  tg.position.set(TV_CORNER.x, 0, TV_CORNER.z); tg.rotation.y = TV_CORNER.ry; // mặt TV nhìn chéo vào phòng, lưng quay về góc vách kính
  ctx.zoneRoot('tv_corner', tg, { name: INFO.tv_corner.name });
  {
    const s = new THREE.Group();
    for (const dx of [-0.3, 0.3]) s.add(bx(0.06, 1.62, 0.04, M.black, dx, 0.08, -0.06));
    s.add(bx(0.75, 0.05, 0.05, M.black, 0, 0.95, -0.06));
    s.add(bx(0.5, 0.025, 0.22, M.dark, 0, 0.6, 0.0));
    for (const dx of [-0.32, 0.32]) s.add(bx(0.06, 0.04, 0.75, M.black, dx, 0.07, 0));
    s.add(bx(0.7, 0.04, 0.06, M.black, 0, 0.07, -0.06));
    const wheels = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.035, 0.035, 0.03, 10), M.dark, 4);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, P2)), one = new THREE.Vector3(1, 1, 1);
    let k = 0; for (const dx of [-0.32, 0.32]) for (const dz of [-0.33, 0.33]) { m4.compose(new THREE.Vector3(dx, 0.035, dz), q, one); wheels.setMatrixAt(k++, m4); }
    s.add(wheels);
    node('tv_stand', s, 'tv_corner', [0, 0, 0, 0, 0, 0], FX);
    const tv = B.printedBox([1.68, 0.97, 0.06], {
      front: (x, W, H) => {
        const gr = x.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#2a2c30'); gr.addColorStop(0.5, '#141518'); gr.addColorStop(1, '#0c0d0f');
        x.fillStyle = '#050505'; x.fillRect(0, 0, W, H); x.fillStyle = gr; x.fillRect(W * 0.01, H * 0.015, W * 0.98, H * 0.97);
        x.fillStyle = 'rgba(255,255,255,0.06)'; x.fillRect(W * 0.08, H * 0.06, W * 0.35, H * 0.03);
      },
      side: fill('#1a1b1d'), back: fill('#2a2b2e'),
    }, '#1a1b1d', 160);
    node('tv_screen', tv, 'tv_corner', [0, 1.0, 0, 0, 0, 0], FX);
  }
}
