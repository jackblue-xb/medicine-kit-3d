// Khu wc_k4: Tủ tường – cột 4 (văn phòng phẩm, bình giữ nhiệt Xbrain, ổ cắm điện). Ảnh nguồn 067–108 (109 chỉ tham khảo).
// Xếp tầng theo ảnh 109 + 073 (từ dưới lên): s1 thùng carton + ổ cắm dự trữ · s2 chồng bìa trắng phẳng · s3 ổ cắm/dây điện
// trong túi đỏ · s4 bình giữ nhiệt Xbrain · s5 văn phòng phẩm · s6 cuộn giấy trắng.
const COLNAME = 'Tủ tường – cột 4: văn phòng phẩm';
const W4 = 'Tủ tường cột 4 (văn phòng phẩm)';

export const INFO = {
  k4: {
    name: COLNAME, cat: 'furniture',
    effect: 'Cột tủ âm tường trắng 2 cánh, 6 ngăn, chứa văn phòng phẩm dùng chung, bình giữ nhiệt Xbrain, ổ cắm và dây điện nối dài, cáp và phụ kiện trình chiếu.',
    usage: 'Từ dưới lên: ngăn 1 thùng carton phụ kiện + ổ cắm dự trữ; ngăn 2 chồng bìa trắng; ngăn 3 ổ cắm, dây điện; ngăn 4 bình giữ nhiệt Xbrain; ngăn 5 văn phòng phẩm; ngăn 6 cuộn giấy. Lấy xong nhớ đóng cánh.',
    where: 'Dãy tủ âm tường trắng, cột thứ 4 tính từ trái (giữa cột giấy/quà tặng và cột túi laptop/cáp).',
    photos: ['n108', 'n079', 'n075'],
  },
  k4_s1: {
    name: 'Ngăn 1 (dưới cùng): thùng phụ kiện + ổ cắm dự trữ', cat: 'container',
    effect: 'Một thùng carton đựng cáp đen dài, bộ chuyển USB-C UGREEN và bút trình chiếu Logitech còn nguyên vỉ; bên cạnh là ổ cắm điện trắng và dây điện dự trữ.',
    where: `${W4}, ngăn dưới cùng sát sàn.`,
    photos: ['n073', 'n076', 'n070'],
  },
  k4_s2: {
    name: 'Ngăn 2: chồng bìa giấy trắng', cat: 'container',
    effect: 'Hai chồng bìa/hộp giấy trắng gấp phẳng xếp kín ngăn. Chưa rõ đây là hộp chưa dựng hay bìa đựng tài liệu (❓).',
    where: `${W4}, ngăn thứ 2 tính từ dưới lên.`,
    photos: ['n073', 'n072'], unsure: true,
  },
  k4_s3: {
    name: 'Ngăn 3: ổ cắm điện & dây điện', cat: 'container',
    effect: 'Ổ cắm điện nối dài màu trắng (mặt ổ màu đỏ), cuộn dây điện trắng và nhiều ổ cắm còn trong túi nilon đỏ.',
    usage: 'Mượn ổ cắm cho phòng họp/sự kiện thì lấy cái còn trong túi đỏ trước; trả lại thì cuộn gọn dây.',
    where: `${W4}, ngăn thứ 3 tính từ dưới lên (ngay dưới ngăn bình nước).`,
    photos: ['n074', 'n075', 'n071'],
  },
  k4_s4: {
    name: 'Ngăn 4: bình giữ nhiệt Xbrain', cat: 'container',
    effect: 'Một hàng bình giữ nhiệt in logo Xbrain màu trắng và màu cam (quà tặng/đồ brand), xen giữa có bình gốm trắng trang trí.',
    where: `${W4}, ngăn thứ 4 tính từ dưới lên (ngang tầm ngực).`,
    photos: ['n079', 'n080', 'n075'],
  },
  k4_s5: {
    name: 'Ngăn 5: văn phòng phẩm', cat: 'container',
    effect: 'Hộp cắm bút (bút bi, bút lông bảng, kéo), băng keo, pin Panasonic, mực bút lông bảng Thiên Long, kẹp giấy, bút trình chiếu, xấp thẻ Xbrain, vài hộp đỏ và gậy tripod.',
    usage: 'Lấy dùng xong để lại đúng chỗ; hết mực/pin thì báo người phụ trách văn phòng phẩm.',
    where: `${W4}, ngăn thứ 5 tính từ dưới lên (trên tầm mắt, cần với tay).`,
    photos: ['n090', 'n088', 'n084', 'n077'],
  },
  k4_s6: {
    name: 'Ngăn 6 (trên cùng): cuộn giấy', cat: 'container',
    effect: 'Ngăn gần như trống, chỉ có một cuộn giấy trắng nằm ngang.',
    where: `${W4}, ngăn trên cùng, cần ghế hoặc thang nhỏ.`,
    photos: ['n108'],
  },

  // ---- Ngăn 6
  k4_paper_roll: {
    name: 'Cuộn giấy trắng', cat: 'stationery',
    effect: 'Cuộn giấy trắng khổ rộng nằm ngang trên ngăn trên cùng. Chưa rõ là giấy gì (giấy vẽ, giấy bọc hay giấy dán) (❓).',
    qty: '1 cuộn', where: `${W4}, ngăn trên cùng, nằm ngang sát trong.`,
    photos: ['n108'], unsure: true,
  },

  // ---- Ngăn 5: văn phòng phẩm
  k4_tripod: {
    name: 'Gậy tripod / gậy chụp ảnh màu đen', cat: 'appliance',
    effect: 'Gậy kéo dài màu đen, đầu dưới có 3 chân gập (nút "PUSH"), dùng làm chân đứng cho điện thoại hoặc gậy chụp ảnh khi quay sự kiện.',
    usage: 'Bấm nút PUSH để bung chân; thu gọn lại trước khi cất.',
    qty: '1 cái', where: `${W4}, ngăn 5, nằm ngang phía trước bên trái.`,
    photos: ['n078', 'n081', 'n082', 'n080'],
  },
  k4_gold_box: {
    name: 'Hộp vàng + túi nilon (chưa rõ bên trong)', cat: 'container',
    effect: 'Hộp giấy màu vàng kim, phía trên đặt một túi nilon trong đựng đồ giấy. Chưa thấy nhãn nên chưa rõ bên trong là gì (❓).',
    qty: '1 hộp', where: `${W4}, ngăn 5, góc trong bên trái.`,
    photos: ['n077'], unsure: true,
  },
  k4_red_box_1: {
    name: 'Hộp đỏ (dưới)', cat: 'container',
    effect: 'Hộp cứng màu đỏ, nắp đậy, không thấy nhãn. Chưa rõ bên trong (có thể là hộp quà) (❓).',
    qty: 'khoảng 2–3 hộp đỏ xếp chồng', where: `${W4}, ngăn 5, giữa bên trái, hộp nằm dưới.`,
    photos: ['n077', 'n084', 'n091'], unsure: true,
  },
  k4_red_box_2: {
    name: 'Hộp đỏ (trên)', cat: 'container',
    effect: 'Hộp cứng màu đỏ xếp chồng lên hộp đỏ phía dưới, không thấy nhãn, chưa rõ bên trong (❓).',
    qty: 'khoảng 2–3 hộp đỏ xếp chồng', where: `${W4}, ngăn 5, giữa bên trái, hộp nằm trên.`,
    photos: ['n077', 'n097'], unsure: true,
  },
  k4_clip_bag: {
    name: 'Túi kẹp bướm đen', cat: 'stationery',
    effect: 'Túi nilon xanh đựng kẹp bướm (binder clip) màu đen loại nhỏ, dùng kẹp xấp giấy. Chưa đọc được nhãn túi (❓).',
    qty: '1 túi', where: `${W4}, ngăn 5, trước hộp đỏ.`,
    photos: ['n095', 'n099', 'n100'], unsure: true,
  },
  k4_xb_cards: {
    name: 'Xấp thẻ giấy in logo Xbrain', cat: 'brand',
    effect: 'Hai xấp thẻ giấy màu cam/hồng đào in logo "Xbrain – powered by techX", buộc dây thun. Chưa rõ là thẻ ghi chú, thẻ tên hay thiệp (❓).',
    qty: '2 xấp', where: `${W4}, ngăn 5, sát vách trong, giữa ngăn.`,
    photos: ['n084', 'n085', 'n086'], unsure: true,
  },
  k4_battery: {
    name: 'Pin Panasonic AA (vỉ)', cat: 'stationery',
    effect: 'Vỉ pin kiềm Panasonic cỡ AA (nhãn "Alkaline", "12x longer lasting"), dùng cho bút trình chiếu, chuột không dây, điều khiển.',
    usage: 'Pin cũ bỏ riêng, không bỏ chung rác thường.',
    qty: '1 vỉ (khoảng 2 viên)', where: `${W4}, ngăn 5, dựng sau hộp cắm bút.`,
    photos: ['n089', 'n088'],
  },
  k4_pen_cup: {
    name: 'Hộp cắm bút mica xanh', cat: 'container',
    effect: 'Hộp cắm bút bằng mica xanh trong, mặt trước có tấm thẻ hình. Đựng bút bi xanh, bút lông bảng, bút màu vàng và kéo.',
    qty: '1 hộp', where: `${W4}, ngăn 5, giữa ngăn, phía trước.`,
    photos: ['n087', 'n088', 'n090'],
  },
  k4_pens: {
    name: 'Bút bi xanh (Thiên Long?)', cat: 'stationery',
    effect: 'Bút bi bấm thân trắng trong, đầu bấm và kẹp màu xanh dương, mực xanh. Kiểu dáng giống bút bi Thiên Long (❓ chưa đọc rõ hãng, mã).',
    qty: 'khoảng 15–20 cây', where: `${W4}, ngăn 5, trong hộp cắm bút mica xanh.`,
    photos: ['n087', 'n088'], unsure: true,
  },
  k4_markers: {
    name: 'Bút lông bảng (đen, đỏ)', cat: 'stationery',
    effect: 'Bút lông viết bảng trắng, nắp đen và nắp đỏ. Bơm thêm bằng mực Thiên Long WBI-01 để cùng ngăn.',
    qty: 'khoảng 3–4 cây', where: `${W4}, ngăn 5, trong hộp cắm bút, hàng trước.`,
    photos: ['n087'],
  },
  k4_highlighter: {
    name: 'Bút màu vàng (bút dạ quang?)', cat: 'stationery',
    effect: 'Cây bút to thân vàng cam, nắp đen. Có thể là bút dạ quang hoặc bút lông dầu, chưa đọc được nhãn (❓).',
    qty: '1 cây', where: `${W4}, ngăn 5, trong hộp cắm bút.`,
    photos: ['n087'], unsure: true,
  },
  k4_scissors: {
    name: 'Kéo văn phòng cán đen', cat: 'stationery',
    effect: 'Kéo cắt giấy lưỡi thép, cán nhựa đen.',
    usage: 'Cắm mũi kéo xuống dưới khi cất.',
    qty: '1 cái', where: `${W4}, ngăn 5, cắm trong hộp bút mica xanh, phía sau.`,
    photos: ['n088', 'n090'],
  },
  k4_tapes: {
    name: 'Băng keo trong & băng keo viền đỏ', cat: 'stationery',
    effect: 'Chồng cuộn băng keo: băng keo trong khổ lớn (đóng thùng) và cuộn băng keo lõi viền đỏ (có thể là băng keo 2 mặt ❓).',
    qty: 'khoảng 4–6 cuộn', where: `${W4}, ngăn 5, góc trong bên phải, xếp chồng.`,
    photos: ['n083', 'n085', 'n086'],
  },
  k4_ink: {
    name: 'Mực bút lông bảng Thiên Long WBI-01', cat: 'stationery',
    effect: 'Hộp mực bơm cho bút lông viết bảng Thiên Long WBI-01, 25 ml, có các màu xanh, đen, đỏ (chữ "ink" to trên hộp). Mặt bên có hướng dẫn bơm mực.',
    usage: 'Bút lông bảng nhạt màu thì bơm mực theo hướng dẫn trên hộp, đúng màu bút.',
    qty: 'khoảng 3–4 hộp', where: `${W4}, ngăn 5, phía trước hộp cắm bút.`,
    photos: ['n091', 'n092', 'n095', 'n099', 'n100', 'n101', 'n102'],
  },
  k4_datos: {
    name: 'Kẹp bướm DATOS 25 mm', cat: 'stationery',
    effect: 'Hộp kẹp giấy (binder clips) hãng DATOS Stationery, cỡ 25 mm, 12 cái/hộp (mã BC25-K).',
    qty: '1 hộp', where: `${W4}, ngăn 5, phía trước bên phải.`,
    photos: ['n097'],
  },
  k4_tray: {
    name: 'Khay mica chia ngăn', cat: 'container',
    effect: 'Khay mica trong chia ngăn, đựng bút trình chiếu và vài đồ lặt vặt (miếng bìa, kệ mica nhỏ).',
    qty: '1 khay', where: `${W4}, ngăn 5, bên phải, sát cánh tủ.`,
    photos: ['n090', 'n093', 'n106'],
  },
  k4_presenter_baseus: {
    name: 'Bút trình chiếu Baseus (đen)', cat: 'appliance',
    effect: 'Bút trình chiếu không dây hãng Baseus, thân đen, nút tròn cam và nút chuyển trang, dùng chuyển slide khi thuyết trình.',
    usage: 'Cắm đầu thu USB vào laptop; tắt sau khi dùng để đỡ hao pin.',
    qty: '1 cái', where: `${W4}, ngăn 5, dựng trong khay mica bên phải.`,
    photos: ['n104', 'n103', 'n105'],
  },
  k4_presenter_xb: {
    name: 'Bút trình chiếu xám dán chữ XBRAIN', cat: 'appliance',
    effect: 'Bút trình chiếu màu xám, 3 nút tròn, dán nhãn trắng viết tay "XBRAIN". Kiểu dáng giống Logitech R500 (❓ chưa thấy nhãn hãng).',
    usage: 'Đồ dùng chung của công ty, mượn xong trả lại khay.',
    qty: '1 cái', where: `${W4}, ngăn 5, dựng trong khay mica bên phải.`,
    photos: ['n107', 'n106', 'n103'], unsure: true,
  },

  // ---- Ngăn 4: bình nước
  k4_bottle_white: {
    name: 'Bình giữ nhiệt Xbrain (trắng)', cat: 'brand',
    effect: 'Bình giữ nhiệt thân trắng, in chữ "Xbrain" màu cam dọc thân, nắp sẫm. Quà tặng/đồ brand của công ty.',
    qty: 'khoảng 8–10 chiếc (đếm ước lượng)', where: `${W4}, ngăn 4, xếp 2 hàng đứng.`,
    photos: ['n079', 'n080', 'n075'],
  },
  k4_bottle_orange: {
    name: 'Bình giữ nhiệt Xbrain (cam)', cat: 'brand',
    effect: 'Bình giữ nhiệt thân cam, in chữ "Xbrain" màu trắng dọc thân, nắp sẫm. Quà tặng/đồ brand của công ty.',
    qty: 'khoảng 4–5 chiếc (đếm ước lượng)', where: `${W4}, ngăn 4, xen giữa các bình trắng.`,
    photos: ['n079', 'n080', 'n081'],
  },
  k4_vase: {
    name: 'Bình gốm trắng trang trí', cat: 'other',
    effect: 'Bình gốm trắng dáng cổ cao đứng giữa hàng bình nước, có lẽ dùng cắm hoa trang trí (❓).',
    qty: '1 cái', where: `${W4}, ngăn 4, giữa hàng bình nước.`,
    photos: ['n079'], unsure: true,
  },
  k4_jug: {
    name: 'Bình gốm trắng lớn', cat: 'other',
    effect: 'Bình gốm trắng dáng cao, miệng loe, đặt sát vách phải. Chưa rõ công dụng (bình hoa hoặc đồ trang trí) (❓).',
    qty: '1 cái', where: `${W4}, ngăn 4, sát vách phải.`,
    photos: ['n079'], unsure: true,
  },

  // ---- Ngăn 3: ổ cắm
  k4_strips: {
    name: 'Ổ cắm điện nối dài (trắng, mặt đỏ)', cat: 'appliance',
    effect: 'Ổ cắm điện nối dài thân trắng, mặt ổ màu đỏ có nhiều lỗ cắm và công tắc. Dùng cấp điện cho laptop, màn hình ở phòng họp, sự kiện.',
    usage: 'Không cắm nối tiếp nhiều ổ; rút phích khi không dùng.',
    qty: 'khoảng 4–6 cái (đã bóc)', where: `${W4}, ngăn 3, nửa trái, lẫn với dây điện.`,
    photos: ['n074', 'n075', 'n072'],
  },
  k4_cords: {
    name: 'Cuộn dây điện trắng', cat: 'appliance',
    effect: 'Dây điện của ổ cắm màu trắng cuộn lại, nằm chồng lên các ổ cắm.',
    qty: 'nhiều cuộn (chưa đếm)', where: `${W4}, ngăn 3, nửa trái, phía trước.`,
    photos: ['n074', 'n073', 'n075'],
  },
  k4_red_bags: {
    name: 'Ổ cắm còn trong túi đỏ', cat: 'appliance',
    effect: 'Ổ cắm/dây nối còn đóng trong túi nilon đỏ in chữ trắng (chưa đọc rõ hãng trên túi ❓). Hàng dự trữ chưa bóc.',
    qty: 'khoảng 8–10 túi', where: `${W4}, ngăn 3, nửa phải, xếp chồng.`,
    photos: ['n074', 'n075', 'n081'], unsure: true,
  },

  // ---- Ngăn 2
  k4_flat_stack: {
    name: 'Chồng bìa/hộp giấy trắng gấp phẳng', cat: 'other',
    effect: 'Hai chồng tấm bìa giấy trắng có tai gài, xếp phẳng. Có thể là hộp giấy chưa dựng (hộp quà/hộp đựng) (❓).',
    qty: 'khoảng 60–80 tấm (ước lượng)', where: `${W4}, ngăn 2, kín cả ngăn.`,
    photos: ['n073', 'n072', 'n071'], unsure: true,
  },

  // ---- Ngăn 1
  k4_carton: {
    name: 'Thùng carton phụ kiện trình chiếu & cáp', cat: 'container',
    effect: 'Thùng carton mở nắp, đựng cáp đen dài, bộ chuyển USB-C UGREEN và bút trình chiếu Logitech còn nguyên vỉ.',
    usage: 'Kéo cả thùng ra ngoài để lấy đồ, lấy xong đẩy lại vào ngăn.',
    qty: '1 thùng', where: `${W4}, ngăn dưới cùng, bên trái.`,
    photos: ['n076', 'n070', 'n073'],
  },
  k4_cable_black: {
    name: 'Cáp đen dài (bọc dù)', cat: 'appliance',
    effect: 'Cuộn cáp đen dài, vỏ bọc dù, đầu cắm có viền xanh lá. Chưa đọc được loại cáp (HDMI/USB) (❓).',
    usage: 'Dùng nối laptop với màn hình/TV ở xa; cuộn tròn buộc dây khi cất.',
    qty: 'khoảng 1–2 cuộn', where: `${W4}, ngăn dưới cùng, trong thùng carton.`,
    photos: ['n070', 'n071', 'n072'], unsure: true,
  },
  k4_ugreen_hub: {
    name: 'Bộ chuyển USB-C UGREEN (hub)', cat: 'appliance',
    effect: 'Bộ chuyển đổi đa năng USB-C hãng UGREEN (hộp ghi "USB-C Multifunction Adapter"), kèm túi zip UGREEN. Dùng thêm cổng HDMI/USB cho laptop.',
    usage: 'Mượn xong cất lại vào túi zip, để chung thùng.',
    qty: '1 bộ (kèm túi và hộp)', where: `${W4}, ngăn dưới cùng, trong thùng carton.`,
    photos: ['n067', 'n069'],
  },
  k4_logi_r500: {
    name: 'Bút trình chiếu Logitech R500 (nguyên vỉ)', cat: 'appliance',
    effect: 'Bút trình chiếu laser Logitech R500 ("Laser Presentation Remote"), màu xám, còn trong vỉ nhựa nền vàng.',
    qty: '1 cái', where: `${W4}, ngăn dưới cùng, trong thùng carton.`,
    photos: ['n068'],
  },
  k4_strips_low: {
    name: 'Ổ cắm điện dự trữ (ngăn dưới)', cat: 'appliance',
    effect: 'Thêm vài ổ cắm nối dài trắng mặt đỏ và dây điện trắng, cùng loại với ngăn 3.',
    qty: 'khoảng 3–4 cái', where: `${W4}, ngăn dưới cùng, bên phải thùng carton.`,
    photos: ['n073'],
  },
};

export function build(ctx) {
  const { THREE, B, TX, MOBILE } = ctx;
  const L = B.lambert, P2 = Math.PI / 2;
  const SEG = MOBILE ? 12 : 18;
  const t = TX.txt;
  const mk = (geo, mat, cast = true) => { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = true; return m; };
  const cyl = (rt, rb, h, seg = SEG, open = false) => { const g = new THREE.CylinderGeometry(rt, rb, h, seg, 1, open); g.translate(0, h / 2, 0); return g; };
  const tex = (w, h, draw) => { const [c, x] = TX.canvas(w, h); draw(x, w, h); return TX.toTex(c); };
  const grp = (...ms) => { const g = new THREE.Group(); ms.forEach((m) => g.add(m)); return g; };
  const at = (m, x, y, z, rx = 0, ry = 0, rz = 0) => { m.position.set(x, y, z); m.rotation.set(rx, ry, rz); return m; };
  // Hộp hở miệng: bỏ mặt trên khỏi index, gộp còn 1 nhóm (1 draw call)
  const openBox = (w, h, d, mat) => {
    const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0);
    const idx = Array.from(g.index.array); idx.splice(12, 6);
    g.setIndex(idx); g.clearGroups();
    const m = mk(g, mat); mat.side = THREE.DoubleSide; return m;
  };
  const inst = (geo, mat, mats) => {
    const m = new THREE.InstancedMesh(geo, mat, mats.length);
    mats.forEach((mx, i) => m.setMatrixAt(i, mx));
    m.instanceMatrix.needsUpdate = true; m.castShadow = true; m.receiveShadow = true;
    m.computeBoundingBox(); m.computeBoundingSphere();
    return m;
  };
  const M4 = (x, y, z, rx = 0, ry = 0, rz = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(1, 1, 1));
  const { node, place, placeRaw, inner } = ctx;
  const pl = (n, h, e) => { place(n, h, e); return n; };

  const col = ctx.wallColumn('k4', COLNAME);
  const [S1, S2, S3, S4, S5, S6] = col.shelfIds;

  // ================= Ngăn 6: cuộn giấy =================
  {
    const g = new THREE.CylinderGeometry(0.042, 0.042, 0.62, SEG); g.rotateZ(P2);
    const side = L({ map: tex(128, 64, (x, w, h) => { x.fillStyle = '#f6f6f3'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(0,0,0,0.05)'; for (let i = 0; i < w; i += 8) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); } }) });
    const end = L({ map: tex(64, 64, (x) => { x.fillStyle = '#ecebe6'; x.fillRect(0, 0, 64, 64); x.strokeStyle = 'rgba(0,0,0,0.12)'; for (let r = 6; r < 32; r += 4) { x.beginPath(); x.arc(32, 32, r, 0, 7); x.stroke(); } x.fillStyle = '#b9a98c'; x.beginPath(); x.arc(32, 32, 7, 0, 7); x.fill(); }) });
    place(node('k4_paper_roll', mk(g, [side, end, end]), S6), [0.04, 0, -0.06], [0, 0, 0.45]);
  }

  // ================= Ngăn 5: văn phòng phẩm =================
  // Gậy tripod đen
  {
    const blk = L({ color: 0x1c1d1f });
    const body = new THREE.CylinderGeometry(0.017, 0.017, 0.26, SEG); body.rotateZ(P2);
    const legs = new THREE.CylinderGeometry(0.022, 0.02, 0.07, 3); legs.rotateZ(P2); legs.translate(-0.165, 0, 0);
    const band = new THREE.CylinderGeometry(0.0185, 0.0185, 0.012, SEG); band.rotateZ(P2); band.translate(0.08, 0, 0);
    const g = grp(mk(body, blk), mk(legs, blk), mk(band, L({ color: 0x55585c })));
    place(node('k4_tripod', g, S5), [-0.29, 0, 0.18, 0, 0.06, 0], [-0.68, 0, 0.45]);
  }
  // Hộp vàng + túi nilon
  {
    const gold = B.printedBox([0.2, 0.045, 0.12], { side: (x, w, h) => { x.fillStyle = '#d9b24a'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,0.25)'; x.fillRect(0, 0, w, h * 0.25); } }, '#d9b24a', 128);
    const bag = mk(puffyBox(THREE, 0.19, 0.06, 0.11), L({ color: 0xe9e2dc, transparent: true, opacity: 0.55 }));
    bag.position.set(0, 0.075, 0);
    const paper = B.plainBox(0.15, 0.03, 0.08, 0xf1d6c8, 0, 0.048, 0);
    place(node('k4_gold_box', grp(gold, paper, bag), S5), [-0.33, 0, -0.1, 0, 0.04, 0], [-0.36, 0, 0.45]);
  }
  // Hộp đỏ x2
  {
    const redF = (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#d8262c'); gr.addColorStop(1, '#b3151b'); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(0,0,0,0.18)'; x.fillRect(0, h * 0.28, w, 3); };
    const r1 = B.printedBox([0.18, 0.07, 0.13], { side: redF, top: (x, w, h) => { x.fillStyle = '#d42a2f'; x.fillRect(0, 0, w, h); } }, '#c81e25', 128);
    const r2 = B.printedBox([0.17, 0.065, 0.125], { side: redF, top: (x, w, h) => { x.fillStyle = '#da3034'; x.fillRect(0, 0, w, h); } }, '#c81e25', 128);
    place(node('k4_red_box_1', r1, S5), [-0.11, 0, -0.09], [-0.1, 0, 0.45]);
    place(node('k4_red_box_2', r2, S5), [-0.105, 0.07, -0.085, 0, -0.05, 0], [0.15, 0, 0.45]);
  }
  // Túi kẹp bướm đen
  {
    const bag = mk(new THREE.BoxGeometry(0.1, 0.03, 0.07).translate(0, 0.015, 0), L({ color: 0x6f9be0, transparent: true, opacity: 0.6 }));
    const clips = B.plainBox(0.075, 0.022, 0.05, 0x151618, 0, 0.002, 0);
    place(node('k4_clip_bag', grp(clips, bag), S5), [-0.06, 0, 0.11, 0, 0.2, 0], [-0.72, 0, 0.8]);
  }
  // Xấp thẻ Xbrain
  {
    const card = (bg) => (x, w, h) => {
      x.fillStyle = bg; x.fillRect(0, 0, w, h);
      x.save(); x.translate(w / 2, h / 2); x.rotate(-0.25);
      t(x, 'X', -46, 6, { size: 46, color: '#fff', weight: 800 }); t(x, 'brain', -14, 6, { size: 34, color: '#fff', weight: 700 });
      t(x, 'powered by techX', -30, 26, { size: 11, color: '#fff', weight: 600 });
      x.restore();
    };
    const sideF = (x, w, h) => { x.fillStyle = '#f2ece6'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(200,120,90,0.5)'; for (let i = 2; i < h; i += 5) { x.beginPath(); x.moveTo(0, i); x.lineTo(w, i); x.stroke(); } };
    const a = B.printedBox([0.09, 0.04, 0.06], { top: card('#f08a3c'), side: sideF }, '#f2ece6', 128);
    const b = B.printedBox([0.09, 0.03, 0.06], { top: card('#f3a98a'), side: sideF }, '#f2ece6', 128);
    a.position.set(-0.05, 0, 0); b.position.set(0.052, 0, 0.004); b.rotation.y = 0.05;
    place(node('k4_xb_cards', grp(a, b), S5), [0.15, 0, -0.18], [0.42, 0, 0.45]);
  }
  // Pin Panasonic AA
  {
    const face = (x, w, h) => {
      x.fillStyle = '#d4202a'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#fff'; x.fillRect(0, h * 0.12, w, h * 0.16);
      t(x, 'Panasonic', w / 2, h * 0.24, { size: 40, color: '#1a1a1a', align: 'center', weight: 800, maxW: w * 0.9 });
      t(x, 'AA  ALKALINE', w / 2, h * 0.09, { size: 22, color: '#fff', align: 'center', maxW: w * 0.9 });
      t(x, '12x', w * 0.18, h * 0.42, { size: 40, color: '#ffd23a', align: 'center', weight: 900 });
      t(x, 'LONGER LASTING', w * 0.62, h * 0.4, { size: 18, color: '#fff', align: 'center', maxW: w * 0.6 });
      for (let i = 0; i < 2; i++) {
        x.fillStyle = '#c9c9c9'; x.fillRect(w * 0.14, h * (0.55 + i * 0.16), w * 0.72, h * 0.11);
        x.fillStyle = '#e03238'; x.fillRect(w * 0.14, h * (0.55 + i * 0.16), w * 0.18, h * 0.11);
        t(x, 'Panasonic', w * 0.58, h * (0.63 + i * 0.16), { size: 18, color: '#222', align: 'center' });
      }
    };
    place(node('k4_battery', B.printedBox([0.075, 0.115, 0.012], { front: face, back: (x, w, h) => { x.fillStyle = '#eee'; x.fillRect(0, 0, w, h); } }, '#eee', 256), S5), [0.02, 0, -0.07, 0, 0.1, 0], [-0.45, 0, 0.8]);
  }
  // Hộp cắm bút mica xanh + bút con
  {
    const cupMat = L({ color: 0x2a6fd6, transparent: true, opacity: 0.5 });
    const cup = openBox(0.1, 0.09, 0.08, cupMat); cup.castShadow = false;
    const card = mk(new THREE.PlaneGeometry(0.094, 0.07), L({ map: tex(192, 144, (x, w, h) => {
      x.fillStyle = '#fafafa'; x.fillRect(0, 0, w, h);
      const cs = ['#e8b04a', '#7cb36b', '#d9534f', '#5b8fd8', '#c98a5a', '#8bc4c9'];
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { x.fillStyle = cs[(r * 4 + c) % 6]; x.fillRect(8 + c * 46, 8 + r * 45, 38, 37); }
    }) }));
    card.position.set(0, 0.045, 0.038);
    const cupN = node('k4_pen_cup', grp(cup, card), S5, { container: true });
    place(cupN, [0.1, 0, 0.03], [-0.15, 0, 0.8]);
    // Bút bi xanh (InstancedMesh)
    const nP = MOBILE ? 6 : 12, pb = [], pc = [];
    for (let i = 0; i < nP; i++) {
      const x = -0.035 + (i % 6) * 0.014, z = -0.025 + Math.floor(i / 6) * 0.016, tilt = (i % 3 - 1) * 0.06;
      pb.push(M4(x, 0.004, z, 0, 0, tilt)); pc.push(M4(x - Math.sin(tilt) * 0.11, 0.004 + 0.11, z, 0, 0, tilt));
    }
    const pens = grp(inst(cyl(0.0052, 0.0052, 0.11, 8), L({ color: 0xeef2f6 }), pb), inst(cyl(0.006, 0.0055, 0.035, 8), L({ color: 0x1d4fc4 }), pc));
    inner(placeRaw(node('k4_pens', pens, 'k4_pen_cup'), [0, 0, 0], [-0.16, 0, 0.1]));
    // Bút lông bảng
    const mb = cyl(0.0075, 0.0075, 0.1, 10), mc = cyl(0.008, 0.008, 0.035, 10);
    const white = L({ color: 0xf4f4f4 });
    const mrk = grp(at(mk(mb, white), -0.012, 0, 0), at(mk(mc, L({ color: 0x1a1a1a })), -0.012, 0.1, 0), at(mk(mb, white), 0.008, 0, 0.004), at(mk(mc, L({ color: 0xcf2027 })), 0.008, 0.1, 0.004));
    inner(placeRaw(node('k4_markers', mrk, 'k4_pen_cup'), [-0.015, 0.004, 0.022], [-0.06, 0, 0.14]));
    // Bút vàng
    const hl = grp(mk(cyl(0.011, 0.011, 0.1, 10), L({ color: 0xf5b521 })), at(mk(cyl(0.0115, 0.0115, 0.04, 10), L({ color: 0x1a1a1a })), 0, 0.1, 0));
    inner(placeRaw(node('k4_highlighter', hl, 'k4_pen_cup'), [0.03, 0.004, 0.02], [0.03, 0, 0.15]));
    // Kéo
    const ring = new THREE.TorusGeometry(0.016, 0.004, 6, 14);
    const blade = new THREE.BoxGeometry(0.008, 0.11, 0.003); blade.translate(0, 0.055, 0);
    const sc = grp(mk(blade, L({ color: 0xb9bec4 })), at(mk(ring, L({ color: 0x141414 })), -0.014, 0.125, 0), at(mk(ring, L({ color: 0x141414 })), 0.014, 0.125, 0));
    inner(placeRaw(node('k4_scissors', sc, 'k4_pen_cup'), [0.035, 0.004, -0.02, 0, 0, -0.08], [0.13, 0, 0.12]));
  }
  // Băng keo
  {
    const top = L({ map: tex(128, 128, (x) => { x.fillStyle = '#e9e3c9'; x.fillRect(0, 0, 128, 128); x.strokeStyle = 'rgba(160,140,90,0.35)'; for (let r = 30; r < 64; r += 5) { x.beginPath(); x.arc(64, 64, r, 0, 7); x.stroke(); } x.fillStyle = '#f7f4ea'; x.beginPath(); x.arc(64, 64, 34, 0, 7); x.fill(); x.fillStyle = '#ddd'; x.beginPath(); x.arc(64, 64, 26, 0, 7); x.fill(); }) });
    const clear = L({ color: 0xe6dfc0 });
    const tg = cyl(0.05, 0.05, 0.048);
    const red = L({ color: 0xc7202a });
    // cuộn trên cùng có in vân mặt cuộn; các cuộn dưới 1 màu (đỡ draw call)
    const g = grp(mk(tg, clear), at(mk(cyl(0.05, 0.05, 0.02), red), 0, 0.048, 0), at(mk(tg, clear), 0, 0.068, 0), at(mk(cyl(0.04, 0.04, 0.04), [L({ color: 0xf2efe6 }), top, top]), 0, 0.116, 0));
    place(node('k4_tapes', g, S5), [0.405, 0, -0.17], [0.75, 0, 0.45]);
  }
  // Mực Thiên Long WBI-01
  {
    const inkFace = (col) => (x, w, h) => {
      x.fillStyle = '#fbfbfb'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#1f4fae'; x.beginPath(); x.moveTo(0, 0); x.lineTo(w, 0); x.lineTo(w, h * 0.1); x.lineTo(0, h * 0.14); x.fill();
      t(x, 'THIÊN LONG', w / 2, h * 0.08, { size: 30, color: '#fff', align: 'center', weight: 800, maxW: w * 0.85 });
      t(x, 'MỰC BÚT LÔNG BẢNG', w / 2, h * 0.21, { size: 24, color: '#1f2b52', align: 'center', weight: 800, maxW: w * 0.9 });
      t(x, 'WBI-01 | 25 ml', w / 2, h * 0.27, { size: 24, color: '#1f2b52', align: 'center', weight: 700, maxW: w * 0.9 });
      t(x, 'ink', w / 2, h * 0.7, { size: 150, color: col, align: 'center', weight: 900, family: 'Georgia, serif', maxW: w * 0.95 });
      t(x, 'TẶNG', w * 0.08, h * 0.92, { size: 24, color: '#d42027', weight: 800 });
    };
    const sideF = (x, w, h) => { x.fillStyle = '#f7f7f7'; x.fillRect(0, 0, w, h); x.fillStyle = '#1f4fae'; x.fillRect(0, 0, w, h * 0.1); x.fillStyle = '#999'; for (let i = 0; i < 6; i++) x.fillRect(w * 0.15, h * (0.2 + i * 0.11), w * 0.7, h * 0.07); };
    const cols = ['#1b4fc2', '#1a1a1a', '#d32030'];
    const g = new THREE.Group();
    cols.forEach((c, i) => g.add(at(B.printedBox([0.05, 0.09, 0.04], { front: inkFace(c), side: sideF, top: (x, w, h) => { x.fillStyle = '#1f4fae'; x.fillRect(0, 0, w, h); } }, '#fff', 192), (i - 1) * 0.056, 0, 0, 0, (i - 1) * -0.08, 0)));
    place(node('k4_ink', g, S5), [0.15, 0, 0.175], [0.12, 0, 0.8]);
  }
  // Kẹp bướm DATOS
  {
    const face = (x, w, h) => {
      const gr = x.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#1e88e5'); gr.addColorStop(1, '#0d47a1'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
      t(x, 'B', w * 0.02, h * 0.95, { size: h * 1.0, color: 'rgba(255,255,255,0.15)', weight: 900 });
      t(x, 'DATOS', w * 0.42, h * 0.28, { size: 46, color: '#fff', weight: 900, maxW: w * 0.55 });
      t(x, 'STATIONERY', w * 0.42, h * 0.42, { size: 22, color: '#fff', weight: 700, maxW: w * 0.55 });
      t(x, 'BINDER CLIPS', w * 0.42, h * 0.58, { size: 20, color: '#dbe9ff', weight: 600, maxW: w * 0.55 });
      t(x, '25mm 12PCS', w * 0.42, h * 0.72, { size: 18, color: '#fff', weight: 600, maxW: w * 0.55 });
      x.fillStyle = '#4fc3f7'; TX.rrect(x, w * 0.42, h * 0.78, w * 0.3, h * 0.12, 10); x.fill();
      t(x, 'BC25-K', w * 0.57, h * 0.87, { size: 16, color: '#0d47a1', align: 'center', weight: 800 });
    };
    place(node('k4_datos', B.printedBox([0.115, 0.07, 0.03], { front: face, side: (x, w, h) => { x.fillStyle = '#1565c0'; x.fillRect(0, 0, w, h); } }, '#1565c0', 256), S5), [0.36, 0, 0.205, 0, -0.06, 0], [0.78, 0, 0.8]);
  }
  // Khay mica + bút trình chiếu
  {
    const acr = L({ color: 0xdfeef5, transparent: true, opacity: 0.3 });
    const tray = openBox(0.22, 0.06, 0.12, acr); tray.castShadow = false;
    const div = mk(new THREE.BoxGeometry(0.003, 0.055, 0.115).translate(0, 0.0275, 0), acr, false);
    const div2 = div.clone(); div.position.x = -0.03; div2.position.x = 0.04;
    const trayN = node('k4_tray', grp(tray, div, div2), S5, { container: true });
    place(trayN, [0.33, 0, 0.065], [0.45, 0, 0.8]);
    const baseus = B.printedBox([0.13, 0.016, 0.032], { top: (x, w, h) => {
      x.fillStyle = '#2c2f33'; x.fillRect(0, 0, w, h);
      t(x, 'Baseus', w * 0.35, h * 0.62, { size: 34, color: '#8a8f96', align: 'center', weight: 600 });
      x.fillStyle = '#ef5a1f'; x.beginPath(); x.arc(w * 0.68, h / 2, h * 0.22, 0, 7); x.fill();
      x.strokeStyle = '#555'; x.lineWidth = 4; x.beginPath(); x.arc(w * 0.82, h / 2, h * 0.24, 0, 7); x.stroke();
    }, side: (x, w, h) => { x.fillStyle = '#2c2f33'; x.fillRect(0, 0, w, h); } }, '#2c2f33', 256);
    inner(pl(node('k4_presenter_baseus', baseus, 'k4_tray'), [-0.07, 0.003, 0.0, 0, P2, P2], [-0.08, 0, 0.13]));
    const xb = B.printedBox([0.12, 0.016, 0.036], { top: (x, w, h) => {
      x.fillStyle = '#6d7075'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#fafafa'; x.fillRect(w * 0.04, h * 0.18, w * 0.36, h * 0.64);
      t(x, 'XBRAIN', w * 0.22, h * 0.64, { size: 40, color: '#222', align: 'center', weight: 800, family: '"Comic Sans MS", cursive', maxW: w * 0.33 });
      x.fillStyle = '#e4e4e4'; [0.56, 0.72, 0.88].forEach((u, i) => { x.beginPath(); x.arc(w * u, h / 2, h * (i === 1 ? 0.3 : 0.2), 0, 7); x.fill(); });
    }, side: (x, w, h) => { x.fillStyle = '#6d7075'; x.fillRect(0, 0, w, h); } }, '#6d7075', 256);
    inner(pl(node('k4_presenter_xb', xb, 'k4_tray'), [0.075, 0.003, 0.0, 0, P2, P2], [0.08, 0, 0.13]));
  }

  // ================= Ngăn 4: bình giữ nhiệt Xbrain =================
  {
    const logo = (bg, fg, x2) => tex(256, 256, (x, w, h) => {
      x.fillStyle = bg; x.fillRect(0, 0, w, h);
      x.save(); x.translate(w * 0.5, h * 0.92); x.rotate(-P2);
      t(x, 'X', 0, 14, { size: 54, color: x2, weight: 900 });
      t(x, 'brain', 40, 12, { size: 40, color: fg, weight: 700 });
      x.restore();
      x.fillStyle = 'rgba(0,0,0,0.08)'; x.fillRect(0, 0, w, 4);
    });
    const body = cyl(0.033, 0.033, 0.2); body.rotateY(Math.PI);
    const capG = cyl(0.031, 0.033, 0.034);
    const capM = L({ color: 0x2d2f33 });
    const rim = L({ color: 0xe8e8e8 });
    const W = L({ map: logo('#f7f7f5', '#f08a24', '#f08a24') }), O = L({ map: logo('#f0821f', '#ffffff', '#ffffff') });
    // hàng trước (z 0.12) và hàng sau (z -0.07); 'w' trắng, 'o' cam
    const front = [[-0.42, 'w'], [-0.345, 'o'], [-0.07, 'w'], [0.005, 'w'], [0.08, 'w'], [0.155, 'o'], [0.235, 'w']];
    const back = MOBILE ? [] : [[-0.4, 'o'], [-0.32, 'w'], [-0.24, 'w'], [-0.08, 'o'], [0.0, 'w'], [0.08, 'w'], [0.16, 'o'], [0.24, 'w']];
    const sets = { w: [], o: [] };
    front.forEach(([x, c]) => sets[c].push([x, 0.12])); back.forEach(([x, c]) => sets[c].push([x, -0.07]));
    const mkSet = (arr, mat) => grp(
      inst(body, [mat, rim, rim], arr.map(([x, z], i) => M4(x, 0, z, 0, (i % 3 - 1) * 0.25, 0))),
      inst(capG, capM, arr.map(([x, z]) => M4(x, 0.2, z))),
    );
    placeRaw(node('k4_bottle_white', mkSet(sets.w, W), S4), [0, 0, 0], [0, 0, 0.45]);
    placeRaw(node('k4_bottle_orange', mkSet(sets.o, O), S4), [0, 0, 0], [0, 0, 0.78]);
    // Bình gốm
    const ceramic = L({ color: 0xf1efea });
    const vp = [[0.0001, 0], [0.042, 0], [0.05, 0.05], [0.05, 0.13], [0.036, 0.19], [0.018, 0.225], [0.016, 0.255], [0.022, 0.262]].map(([a, b]) => new THREE.Vector2(a, b));
    place(node('k4_vase', mk(new THREE.LatheGeometry(vp, SEG), ceramic), S4), [-0.2, 0, 0.11], [-0.78, 0, 0.5]);
    const jp = [[0.0001, 0], [0.055, 0], [0.062, 0.06], [0.05, 0.18], [0.035, 0.26], [0.045, 0.31], [0.05, 0.315]].map(([a, b]) => new THREE.Vector2(a, b));
    const jg = new THREE.LatheGeometry(jp, SEG); jg.scale(1, 1, 0.8);
    place(node('k4_jug', mk(jg, ceramic), S4), [0.39, 0, 0.05], [0.78, 0, 0.5]);
  }

  // ================= Ngăn 3: ổ cắm & dây điện =================
  // Ổ cắm: 1 hộp in nhãn (1 draw call), các bản sao dùng chung geometry + material
  const stripProto = B.printedBox([0.3, 0.04, 0.065], { top: (x, w, h) => {
    x.fillStyle = '#f5f5f3'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#d0202a'; TX.rrect(x, w * 0.03, h * 0.12, w * 0.94, h * 0.76, 10); x.fill();
    for (let i = 0; i < 4; i++) { x.fillStyle = '#f2f2f2'; TX.rrect(x, w * (0.06 + i * 0.2), h * 0.25, w * 0.15, h * 0.5, 8); x.fill(); x.fillStyle = '#333'; x.fillRect(w * (0.09 + i * 0.2), h * 0.38, w * 0.02, h * 0.22); x.fillRect(w * (0.15 + i * 0.2), h * 0.38, w * 0.02, h * 0.22); }
    x.fillStyle = '#ff3b30'; TX.rrect(x, w * 0.86, h * 0.3, w * 0.08, h * 0.4, 6); x.fill();
  } }, '#f2f2f0', 192);
  const coilGeo = new THREE.TorusGeometry(0.065, 0.0035, 5, MOBILE ? 16 : 24); coilGeo.rotateX(P2);
  const cordMat = L({ color: 0xf4f4f2 });
  const stripGroup = (n) => { const g = new THREE.Group(); for (let i = 0; i < n; i++) g.add(at(stripProto.clone(), (i % 2) * 0.015, i * 0.04, (i - 1) * 0.07, 0, (i - 1) * 0.12, 0)); return g; };
  {
    place(node('k4_strips', stripGroup(3), S3), [-0.24, 0, -0.03], [-0.55, 0, 0.5]);
    const cm = [];
    for (let i = 0; i < (MOBILE ? 3 : 5); i++) cm.push(M4(-0.09 + (i % 3) * 0.09, 0.004 + i * 0.012, (i % 2) * 0.05, (i % 3 - 1) * 0.12, i, 0));
    placeRaw(node('k4_cords', grp(inst(coilGeo, cordMat, cm)), S3), [-0.2, 0.12, 0.1], [0.0, 0, 0.62]);
    // Túi đỏ
    const bagTex = L({ map: tex(256, 160, (x, w, h) => {
      x.fillStyle = '#d91f26'; x.fillRect(0, 0, w, h);
      x.fillStyle = 'rgba(255,255,255,0.85)'; x.fillRect(0, h * 0.62, w, h * 0.16);
      x.fillStyle = '#fff'; x.beginPath(); x.arc(w * 0.18, h * 0.32, 22, 0, 7); x.fill();
      x.fillStyle = 'rgba(255,255,255,0.35)'; x.fillRect(w * 0.35, h * 0.2, w * 0.5, h * 0.25);
    }) });
    const bagGeo = new THREE.BoxGeometry(0.17, 0.045, 0.12).translate(0, 0.0225, 0);
    const bm = [];
    const n = MOBILE ? 5 : 8;
    for (let i = 0; i < n; i++) bm.push(M4((i % 2) * 0.17 - 0.085, Math.floor(i / 2) * 0.046, (i % 3 - 1) * 0.05, 0, (i % 3 - 1) * 0.15, (i % 2 ? 0.04 : -0.03)));
    placeRaw(node('k4_red_bags', grp(inst(bagGeo, bagTex, bm)), S3), [0.27, 0.005, -0.02], [0.55, 0.005, 0.5]);
  }

  // ================= Ngăn 2: chồng bìa trắng =================
  {
    const sideF = (x, w, h) => {
      x.fillStyle = '#f2f1ec'; x.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 4) { x.fillStyle = y % 8 ? 'rgba(150,140,120,0.35)' : 'rgba(120,100,80,0.25)'; x.fillRect(0, y, w, 1); }
      x.fillStyle = 'rgba(170,140,100,0.5)'; for (let i = 0; i < 6; i++) x.fillRect(w * (0.1 + i * 0.15), 0, w * 0.035, h);
    };
    const topF = (x, w, h) => { x.fillStyle = '#f7f6f2'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(0,0,0,0.12)'; x.lineWidth = 3; x.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84); x.beginPath(); x.moveTo(w / 2, h * 0.08); x.lineTo(w / 2, h * 0.92); x.stroke(); };
    const a = B.printedBox([0.42, 0.2, 0.4], { top: topF, side: sideF }, '#f2f1ec', 160);
    const b = B.printedBox([0.44, 0.23, 0.42], { top: topF, side: sideF }, '#f2f1ec', 160);
    const g = grp(at(a, -0.23, 0, 0, 0, 0.03, 0), at(b, 0.23, 0, 0, 0, -0.02, 0));
    place(node('k4_flat_stack', g, S2), [0, 0, -0.01], [0, 0, 0.5]);
  }

  // ================= Ngăn 1: thùng carton + ổ cắm dự trữ =================
  {
    const kraft = L({ map: tex(128, 128, (x) => { x.fillStyle = '#c49a64'; x.fillRect(0, 0, 128, 128); x.fillStyle = 'rgba(90,60,30,0.15)'; for (let i = 0; i < 128; i += 6) x.fillRect(0, i, 128, 2); }) });
    const box = openBox(0.32, 0.26, 0.3, kraft);
    const flap = mk(new THREE.BoxGeometry(0.32, 0.004, 0.12).translate(0, 0, 0.06), kraft);
    flap.position.set(0, 0.26, 0.15); flap.rotation.x = 0.9;
    const flap2 = mk(new THREE.BoxGeometry(0.004, 0.11, 0.3).translate(0, 0.055, 0), kraft);
    flap2.position.set(-0.16, 0.26, 0); flap2.rotation.z = 0.5;
    const carton = node('k4_carton', grp(box, flap, flap2), S1, { container: true });
    place(carton, [-0.22, 0, -0.04], [-0.45, 0, 0.55]);
    // Cáp đen
    const blk = L({ color: 0x18191b });
    const coil = new THREE.TorusGeometry(0.085, 0.009, 6, MOBILE ? 18 : 28); coil.rotateX(P2);
    const conn = B.plainBox(0.035, 0.014, 0.018, 0, 0.07, 0.02, 0.06, L({ color: 0x1b1b1b }));
    const ring = B.plainBox(0.006, 0.016, 0.02, 0, 0.052, 0.019, 0.06, L({ color: 0x2ecc71 }));
    const cb = grp(at(mk(coil, blk), 0, 0.009, 0), at(mk(coil, blk), 0.01, 0.026, 0.008, 0, 0.4, 0), conn, ring);
    inner(pl(node('k4_cable_black', cb, 'k4_carton'), [0, 0.005, 0], [-0.3, 0, 0.3]));
    // UGREEN hub
    const pouch = B.printedBox([0.2, 0.012, 0.25], { top: (x, w, h) => {
      x.fillStyle = '#f1f1ef'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#16a05d'; x.fillRect(w * 0.08, h * 0.03, w * 0.3, h * 0.12);
      t(x, 'UGREEN', w * 0.23, h * 0.11, { size: 28, color: '#fff', align: 'center', weight: 800, maxW: w * 0.27 });
      x.strokeStyle = '#555'; x.lineWidth = 6; x.beginPath(); x.moveTo(w * 0.2, h * 0.75); x.bezierCurveTo(w * 0.1, h * 0.3, w * 0.6, h * 0.45, w * 0.75, h * 0.3); x.stroke();
      x.fillStyle = '#555'; TX.rrect(x, w * 0.12, h * 0.72, w * 0.3, h * 0.12, 8); x.fill();
    } }, '#f1f1ef', 256);
    const hubBox = B.printedBox([0.07, 0.025, 0.16], { top: (x, w, h) => {
      x.fillStyle = '#fff'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#7d8187'; TX.rrect(x, w * 0.3, h * 0.2, w * 0.4, h * 0.55, 10); x.fill();
      x.fillStyle = '#16a05d'; x.fillRect(0, h * 0.9, w, h * 0.1);
      x.save(); x.translate(w * 0.15, h * 0.5); x.rotate(-P2); t(x, 'USB-C Multifunction Adapter', 0, 0, { size: 16, color: '#333', align: 'center', maxW: h * 0.8 }); x.restore();
      t(x, 'UGREEN', w / 2, h * 0.975, { size: 18, color: '#fff', align: 'center', weight: 800, maxW: w * 0.9 });
    }, side: (x, w, h) => { x.fillStyle = '#16a05d'; x.fillRect(0, 0, w, h); } }, '#fff', 256);
    hubBox.position.set(0.06, 0.012, 0.02); hubBox.rotation.y = 0.2;
    inner(pl(node('k4_ugreen_hub', grp(pouch, hubBox), 'k4_carton'), [-0.07, 0.01, 0, 0, 0, 1.3], [0.02, 0, 0.36]));
    // Logitech R500 nguyên vỉ
    const card = B.printedBox([0.1, 0.012, 0.16], { top: (x, w, h) => {
      x.fillStyle = '#e8e600'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#1b1b1b'; x.fillRect(0, h * 0.72, w, h * 0.28);
      t(x, 'R500 LASER', w / 2, h * 0.8, { size: 26, color: '#fff', align: 'center', weight: 800, maxW: w * 0.9 });
      t(x, 'PRESENTATION REMOTE', w / 2, h * 0.88, { size: 20, color: '#fff', align: 'center', weight: 700, maxW: w * 0.9 });
      x.fillStyle = '#8e9196'; TX.rrect(x, w * 0.3, h * 0.08, w * 0.4, h * 0.6, w * 0.2); x.fill();
      t(x, 'logi', w / 2, h * 0.2, { size: 30, color: '#fff', align: 'center', weight: 700 });
      x.fillStyle = '#e8e8e8'; [0.36, 0.46, 0.56].forEach((v) => { x.beginPath(); x.arc(w / 2, h * v, w * 0.08, 0, 7); x.fill(); });
    } }, '#e8e600', 256);
    const shell = mk(new THREE.BoxGeometry(0.104, 0.03, 0.164).translate(0, 0.015, 0), L({ color: 0xffffff, transparent: true, opacity: 0.22 }), false);
    inner(pl(node('k4_logi_r500', grp(card, shell), 'k4_carton'), [0.07, 0.01, 0.02, -1.3, 0, 0], [0.32, 0, 0.3]));
    // Ổ cắm dự trữ ngăn dưới
    const sg = stripGroup(2);
    sg.add(at(mk(coilGeo, cordMat), 0.02, 0.085, 0.03)); sg.add(at(mk(coilGeo, cordMat), -0.04, 0.09, -0.05, 0.1, 0, 0));
    place(node('k4_strips_low', sg, S1), [0.26, 0, 0], [0.45, 0, 0.55]);
  }
}

// Túi nilon: hộp nhiều phân đoạn, mặt trên/dưới phồng ở giữa, xẹp ở mép
function puffyBox(THREE, w, h, d) {
  const g = new THREE.BoxGeometry(w, h, d, 4, 2, 4);
  const p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const k = 1 - 0.25 * ((Math.abs(v.x) / (w / 2)) ** 2 + (Math.abs(v.z) / (d / 2)) ** 2) / 2;
    p.setY(i, v.y * k);
  }
  g.computeVertexNormals();
  return g;
}
