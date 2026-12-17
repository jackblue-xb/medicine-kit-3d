// Khu wc_k56: tủ tường cột 5 (túi laptop & phụ kiện, ảnh 108–124) và cột 6 (đồng phục, thiết bị mạng nhỏ & kỷ niệm chương, ảnh 125–149).
// Vị trí ngăn là ƯỚC LƯỢNG theo ảnh; chỗ nào chưa chắc thì INFO có unsure: true.
const C5 = 'Tủ tường – cột 5: túi laptop & phụ kiện';
const C6 = 'Tủ tường – cột 6: đồng phục, thiết bị mạng nhỏ & kỷ niệm chương';

export const INFO = {
  // ---------------- Cột 5 ----------------
  k5: {
    name: C5, cat: 'furniture',
    effect: 'Cột tủ âm tường trắng 2 cánh, 6 ngăn, chứa túi/cặp chống sốc laptop, adapter sạc, dây cáp, pin sạc, bàn di chuột còn trong túi và hộp chuột Logitech B100 còn mới.',
    usage: 'Mở 2 cánh tủ rồi chọn từng ngăn. Thứ tự các ngăn là ước lượng theo ảnh, nên kiểm tra lại khi lấy đồ.',
    where: 'Dãy tủ âm tường, cột thứ 5 tính từ trái (giữa cột 4 văn phòng phẩm và cột 6 có hốc đen).',
    photos: ['n108', 'n123'],
  },
  k5_s1: { name: 'Ngăn 1 (dưới cùng): túi laptop', cat: 'container', effect: 'Ngăn sát sàn, đặt túi/cặp chống sốc laptop màu đen.', where: `${C5}, ngăn 1 tính từ dưới lên.`, photos: ['n110', 'n111'] },
  k5_s2: { name: 'Ngăn 2: túi đồ & xấp giấy tờ', cat: 'container', effect: 'Có một túi nilon trắng in hình, một túi nhỏ màu đen và một xấp giấy tờ.', where: `${C5}, ngăn 2 tính từ dưới lên (ước lượng theo ảnh).`, photos: ['n112'], unsure: true },
  k5_s3: { name: 'Ngăn 3: adapter, cáp, pin, bàn di chuột', cat: 'container', effect: 'Ngăn phụ kiện: adapter sạc laptop, bó dây cáp, pin sạc vỏ tím, hai thanh trụ xám, một phụ kiện kim loại màu đồng và chồng bàn di chuột "Arigato" còn trong túi.', where: `${C5}, ngăn 3 tính từ dưới lên (ước lượng theo ảnh).`, photos: ['n113', 'n115', 'n116', 'n117', 'n118', 'n119', 'n123'], unsure: true },
  k5_s4: { name: 'Ngăn 4: hộp chuột Logitech & cáp USB', cat: 'container', effect: 'Khoảng 8 hộp chuột Logitech B100 còn nguyên hộp xếp 2 lớp, cạnh đó là cáp USB đóng túi zip.', where: `${C5}, ngăn 4 tính từ dưới lên (ngay trên ngăn phụ kiện, ước lượng theo ảnh 123).`, photos: ['n123', 'n120', 'n121', 'n122', 'n124'], unsure: true },
  k5_s5: { name: 'Ngăn 5: cuộn ống trắng', cat: 'container', effect: 'Ngăn gần như trống, chỉ có một cuộn/ống màu trắng nằm ngang.', where: `${C5}, ngăn 5 tính từ dưới lên (ước lượng theo ảnh 108).`, photos: ['n108'], unsure: true },
  k5_s6: { name: 'Ngăn 6 (trên cùng): trống', cat: 'container', effect: 'Ngăn trên cùng đang trống (ảnh 108).', where: `${C5}, ngăn trên cùng.`, photos: ['n108'] },

  k5_case: { name: 'Cặp chống sốc laptop (đen, dày)', cat: 'apparel', effect: 'Cặp/túi chống sốc vải đen, khoá kéo chạy quanh viền, dùng để mang laptop đi họp hoặc đi khách.', usage: 'Mượn xong trả lại đúng ngăn.', qty: '1 cái', where: `${C5}, ngăn 1 (dưới cùng), nằm giữa ngăn.`, photos: ['n111'] },
  k5_sleeve: { name: 'Túi chống sốc laptop (đen, mỏng)', cat: 'apparel', effect: 'Túi chống sốc dạng mỏng (sleeve) màu đen, khoá kéo một cạnh, bọc laptop khi bỏ vào balo. Có thể chính là cặp ở ảnh 111 chụp góc khác, chưa chắc là 2 cái riêng.', qty: 'khoảng 1 cái', where: `${C5}, ngăn 1 (dưới cùng), đặt chồng trên cặp dày.`, photos: ['n110'], unsure: true },
  k5_bag: { name: 'Túi nilon trắng in hình (đựng đồ)', cat: 'apparel', effect: 'Túi nilon trắng có in hình nhiều màu, bên trong có đồ nhưng ảnh không cho thấy là gì.', qty: '1 túi', where: `${C5}, ngăn 2, góc trái phía trong.`, photos: ['n112'], unsure: true },
  k5_pouch: { name: 'Túi nhỏ màu đen', cat: 'apparel', effect: 'Túi/bao nhỏ màu đen có quai, có thể đựng phụ kiện. Chưa rõ bên trong có gì.', qty: '1 cái', where: `${C5}, ngăn 2, giữa ngăn phía trong.`, photos: ['n112'], unsure: true },
  k5_papers: { name: 'Xấp giấy tờ', cat: 'stationery', effect: 'Một xấp giấy tờ in sẵn. Không ghi nội dung vì là giấy tờ nội bộ.', qty: 'một xấp', where: `${C5}, ngăn 2, bên phải phía trước.`, photos: [] },

  k5_adapter: { name: 'Adapter sạc laptop (đen) kèm dây', cat: 'network', effect: 'Cục sạc (adapter) laptop màu đen, dây nguồn quấn sẵn. Chưa đọc được hãng và công suất trên nhãn.', usage: 'Kiểm tra đầu cắm có hợp với laptop trước khi mượn.', qty: 'khoảng 1–2 bộ', where: `${C5}, ngăn 3, giữa ngăn phía trong.`, photos: ['n113', 'n115'], unsure: true },
  k5_cables: { name: 'Bó dây cáp, dây nguồn (đóng túi)', cat: 'network', effect: 'Nhiều sợi dây cáp/dây nguồn màu đen cuộn lại, một phần đựng trong túi nilon trong.', qty: 'vài sợi', where: `${C5}, ngăn 3, góc trái phía trong.`, photos: ['n113', 'n118'], unsure: true },
  k5_batt: { name: 'Pin sạc cỡ 18650 (vỏ tím)', cat: 'other', effect: 'Pin sạc hình trụ vỏ màu tím, kích thước trông giống pin 18650. Chưa đọc được nhãn nên loại pin và dung lượng là ước lượng.', usage: 'Không để pin gần nguồn nhiệt; pin phồng hoặc móp thì bỏ riêng.', qty: 'khoảng 4 viên', where: `${C5}, ngăn 3, phía trước giữa ngăn.`, photos: ['n115', 'n116'], unsure: true },
  k5_roller: { name: 'Hai thanh trụ nhựa xám xanh (chưa rõ)', cat: 'other', effect: 'Hai thanh trụ nhựa màu xám xanh, một đầu có nắp xanh ngọc. Chưa xác định được là dụng cụ gì (có thể là con lăn hoặc bộ phận của thiết bị).', qty: '2 thanh', where: `${C5}, ngăn 3, góc trái phía trước.`, photos: ['n115', 'n116'], unsure: true },
  k5_brass: { name: 'Phụ kiện kim loại màu đồng (chưa rõ)', cat: 'other', effect: 'Miếng kim loại nhỏ màu đồng có vít, trông như bản lề hoặc chốt. Chưa rõ công dụng.', qty: '1 cái', where: `${C5}, ngăn 3, cạnh pin sạc.`, photos: ['n115', 'n116'], unsure: true },
  k5_mousepads: { name: 'Bàn di chuột "Arigato" (còn trong túi)', cat: 'network', effect: 'Chồng bàn di chuột còn nguyên túi; đầu túi màu đen in chữ "Arigato", "MOUSEPAD", "MADE IN P.R.C". Có loại mặt đen trơn và loại hoạ tiết xanh lá. (Nhãn đọc trên ảnh là "Arigato", không phải "Angelo".)', usage: 'Lấy cho nhân viên mới hoặc khi bàn di chuột cũ bị hỏng.', qty: 'khoảng 6–8 cái', where: `${C5}, ngăn 3, bên phải.`, photos: ['n113', 'n117', 'n119', 'n123'] },
  k5_mousepad_green: { name: 'Bàn di chuột hoạ tiết xanh lá', cat: 'network', effect: 'Một bàn di chuột trong chồng có mặt đen hoạ tiết xanh lá, vẫn còn trong túi "Arigato MOUSEPAD".', qty: 'khoảng 1 cái', where: `${C5}, ngăn 3, trong chồng bàn di chuột.`, photos: ['n117'] },
  k5_mice: { name: 'Hộp chuột Logitech B100 (chồng)', cat: 'network', effect: 'Các hộp chuột có dây Logitech B100 còn mới, hộp trắng in hình chuột đen; mặt bên hộp có nhãn carbon của Logitech, mặt sau ghi thông tin tương thích (có "works with Chromebook").', usage: 'Chuột dự phòng cho nhân viên; lấy hộp ngoài cùng trước.', qty: 'khoảng 7–8 hộp', where: `${C5}, ngăn 4, xếp 2 lớp bên trái.`, photos: ['n123', 'n121', 'n122', 'n124'] },
  k5_b100: { name: 'Chuột Logitech B100 (1 hộp)', cat: 'network', effect: 'Chuột quang có dây Logitech B100, cổng USB, màu đen. Mặt trước hộp in hình chuột và chữ "B100".', usage: 'Cắm USB là dùng, không cần cài driver.', qty: '1 hộp (trong chồng khoảng 8 hộp)', where: `${C5}, ngăn 4, hộp trên cùng của chồng hộp.`, photos: ['n124', 'n121', 'n122'] },
  k5_usb: { name: 'Cáp USB (đóng túi zip)', cat: 'network', effect: 'Dây cáp USB màu đen còn trong túi zip trong. Chưa đọc rõ loại đầu cắm.', qty: 'khoảng 1–2 sợi', where: `${C5}, ngăn 4, bên phải.`, photos: ['n120'], unsure: true },
  k5_roll: { name: 'Cuộn/ống màu trắng (chưa rõ)', cat: 'other', effect: 'Một cuộn hoặc ống màu trắng nằm ngang trên kệ, có thể là cuộn giấy hoặc ống đựng poster. Chưa xác định được.', qty: '1 cái', where: `${C5}, ngăn 5 (ước lượng), sát mép trước.`, photos: ['n108'], unsure: true },

  // ---------------- Cột 6 ----------------
  k6: {
    name: C6, cat: 'furniture',
    effect: 'Cột tủ âm tường có hốc đen ở giữa. Ngăn trên hốc là chồng áo thun đồng phục Xbrain trắng và đen; ngăn trên nữa là bộ phát Wi-Fi, cáp mạng vàng/cam, bộ chia HDMI; hai ngăn dưới để giấy tờ; hốc đen trưng bày kỷ niệm chương.',
    usage: 'Mở 2 cánh trên để lấy áo và thiết bị mạng; hốc đen không có cánh.',
    where: 'Dãy tủ âm tường, cột thứ 6 tính từ trái, sát cửa gỗ.',
    photos: ['n149', 'n131', 'n127'],
  },
  k6_s1: { name: 'Ngăn 1 (dưới cùng): giấy tờ', cat: 'container', effect: 'Ngăn để xấp giấy tờ, hồ sơ in.', where: `${C6}, ngăn 1 tính từ dưới lên (dưới hốc đen).`, photos: ['n127'] },
  k6_s2: { name: 'Ngăn 2: giấy tờ', cat: 'container', effect: 'Ngăn để xấp giấy tờ, hồ sơ in, có cả phong bì.', where: `${C6}, ngăn 2 tính từ dưới lên (ngay dưới hốc đen).`, photos: ['n127'] },
  k6_niche: { name: 'Hốc đen: kỷ niệm chương', cat: 'container', effect: 'Hốc nền đen không cánh, trưng bày cúp pha lê, kỷ niệm chương pha lê hình giọt nước, khung thư cảm ơn và khung "Special Thanks" của DevDay 2026.', where: `${C6}, hốc đen ngang tầm ngực.`, photos: ['n127', 'n134', 'n137', 'n140'] },
  k6_s3: { name: 'Ngăn 3: áo thun đồng phục Xbrain', cat: 'container', effect: 'Chồng áo thun đồng phục còn trong túi: bên trái áo trắng, bên phải áo đen, đều có logo Xbrain màu cam.', where: `${C6}, ngăn ngay trên hốc đen.`, photos: ['n131', 'n133', 'n130', 'n149'] },
  k6_s4: { name: 'Ngăn 4: thiết bị mạng nhỏ & bộ chia HDMI', cat: 'container', effect: 'Hai bộ phát Wi-Fi gắn trần (đã tháo), cáp mạng vàng và cam cuộn sẵn, hộp bộ chia HDMI UGREEN, bộ cấp nguồn PoE và hộp nối mạng nhỏ màu đen.', where: `${C6}, ngăn thứ 2 trên hốc đen.`, photos: ['n143', 'n142', 'n144', 'n131'] },
  k6_s5: { name: 'Ngăn 5 (trên cùng): trống', cat: 'container', effect: 'Ngăn trên cùng, trong ảnh toàn cảnh không thấy đồ.', where: `${C6}, ngăn trên cùng.`, photos: ['n149'], unsure: true },

  k6_docs_a: { name: 'Xấp giấy tờ, hồ sơ (ngăn 1)', cat: 'stationery', effect: 'Hai xấp giấy tờ in để trong bìa nhựa trong. Không ghi nội dung vì là giấy tờ nội bộ.', qty: 'khoảng 2 xấp', where: `${C6}, ngăn 1 (dưới cùng).`, photos: [] },
  k6_docs_b: { name: 'Xấp giấy tờ & phong bì (ngăn 2)', cat: 'stationery', effect: 'Xấp giấy tờ in và một phong bì có viền sọc màu. Không ghi nội dung.', qty: 'khoảng 2 xấp', where: `${C6}, ngăn 2, ngay dưới hốc đen.`, photos: [] },
  k6_trophy_hex: { name: 'Cúp pha lê (đế xanh dương)', cat: 'award', effect: 'Cúp pha lê trong, dáng lục giác vuốt nhọn, đế màu xanh dương, khắc logo sự kiện và dòng "Presented to …" (không chép tên).', qty: '1 cái', where: `${C6}, hốc đen, bên trái.`, photos: ['n134'] },
  k6_letter: { name: 'Thư cảm ơn (đặt trong khung)', cat: 'award', effect: 'Một thư cảm ơn đặt trong khung mica đứng, tiêu đề "Thư cảm ơn". Không chép nội dung thư.', qty: '1 khung', where: `${C6}, hốc đen, giữa bên trái.`, photos: ['n127'] },
  k6_trophy_drop: { name: 'Kỷ niệm chương pha lê hình giọt nước', cat: 'award', effect: 'Kỷ niệm chương pha lê trong hình giọt nước, in biểu tượng tròn màu đỏ trắng, đế pha lê có dòng chữ nhỏ. Chưa đọc rõ đơn vị trao tặng.', qty: '1 cái', where: `${C6}, hốc đen, giữa bên phải.`, photos: ['n140', 'n137'], unsure: true },
  k6_special: { name: 'Khung "Special Thanks · Xbrain · DevDay 2026"', cat: 'award', effect: 'Khung ảnh viền đen, nền xanh tím, chữ lớn "SPECIAL THANKS", logo Xbrain, lời cảm ơn Xbrain đã đồng hành cùng DevDay 2026 và dòng "DEVDAY 2026 ORGANIZERS" kèm logo các đơn vị tổ chức.', qty: '1 khung', where: `${C6}, hốc đen, bên phải.`, photos: ['n137', 'n138'] },
  k6_shirts_w: { name: 'Áo thun đồng phục Xbrain màu trắng (chồng)', cat: 'apparel', effect: 'Áo thun trắng in logo Xbrain màu cam, gấp sẵn trong túi nilon, xếp thành 2 chồng. Một số túi có nhãn dán ghi cỡ áo.', usage: 'Phát cho nhân viên mới hoặc dùng khi đi sự kiện; chọn đúng cỡ trên nhãn túi.', qty: 'khoảng 15–20 cái', where: `${C6}, ngăn ngay trên hốc đen, nửa bên trái.`, photos: ['n133', 'n131', 'n136', 'n144'] },
  k6_shirt_w1: { name: 'Áo thun trắng Xbrain (1 túi)', cat: 'apparel', effect: 'Một áo thun trắng logo Xbrain cam còn trong túi, có nhãn dán ghi cỡ.', qty: '1 cái', where: `${C6}, ngăn trên hốc đen, trên cùng chồng áo trắng.`, photos: ['n136'] },
  k6_shirts_b: { name: 'Áo thun đồng phục Xbrain màu đen (chồng)', cat: 'apparel', effect: 'Áo thun đen in logo Xbrain màu cam, đóng túi nilon; một số túi là bao bì Coolmate. Xếp thành chồng bên phải ngăn.', usage: 'Chọn đúng cỡ; lấy xong xếp lại cho gọn.', qty: 'khoảng 15–20 cái', where: `${C6}, ngăn ngay trên hốc đen, nửa bên phải.`, photos: ['n130', 'n132', 'n133', 'n131'] },
  k6_shirt_b1: { name: 'Áo thun đen Xbrain (1 túi)', cat: 'apparel', effect: 'Một áo thun đen logo Xbrain màu cam trong túi nilon trong.', qty: '1 cái', where: `${C6}, ngăn trên hốc đen, trên cùng chồng áo đen.`, photos: ['n132', 'n130'] },
  k6_ap1: { name: 'Bộ phát Wi-Fi gắn trần (1)', cat: 'network', effect: 'Bộ phát Wi-Fi gắn trần màu trắng, hình vuông bo góc, đã tháo xuống để dự phòng hoặc chờ lắp.', usage: 'Thiết bị mạng: hỏi người phụ trách IT trước khi lấy dùng.', qty: '1 cái', where: `${C6}, ngăn 4 (thứ 2 trên hốc đen), giữa ngăn, có cuộn cáp vàng đặt lên trên.`, photos: ['n139', 'n143'] },
  k6_ap2: { name: 'Bộ phát Wi-Fi gắn trần (2)', cat: 'network', effect: 'Bộ phát Wi-Fi gắn trần thứ hai, màu trắng, cùng loại với cái bên cạnh.', usage: 'Hỏi người phụ trách IT trước khi lấy dùng.', qty: '1 cái', where: `${C6}, ngăn 4, bên phải, có cuộn cáp cam đặt lên trên.`, photos: ['n143'] },
  k6_cable_y: { name: 'Cáp mạng (LAN) màu vàng, cuộn sẵn', cat: 'network', effect: 'Dây cáp mạng màu vàng, đầu bấm sẵn RJ45, cuộn thành vòng.', usage: 'Dùng nối thiết bị vào mạng LAN; cuộn lại gọn sau khi dùng.', qty: 'khoảng 2–3 sợi', where: `${C6}, ngăn 4, đặt trên bộ phát Wi-Fi.`, photos: ['n143', 'n142', 'n129', 'n131'] },
  k6_cable_o: { name: 'Cáp mạng (LAN) màu cam, cuộn sẵn', cat: 'network', effect: 'Dây cáp mạng màu cam, đầu RJ45, cuộn thành vòng.', qty: 'khoảng 1–2 sợi', where: `${C6}, ngăn 4, bên phải.`, photos: ['n143', 'n144', 'n129'] },
  k6_hdmi: { name: 'Bộ chia HDMI (UGREEN)', cat: 'network', effect: 'Hộp bộ chia HDMI hãng UGREEN, còn nguyên hộp trắng viền xanh lá; chia một nguồn hình ra nhiều màn hình.', usage: 'Dùng khi cần trình chiếu một máy ra nhiều màn hình (họp, sự kiện).', qty: '1 hộp', where: `${C6}, ngăn 4, bên trái, hộp đặt đứng.`, photos: ['n145', 'n141', 'n146', 'n142', 'n144'] },
  k6_poe: { name: 'Bộ cấp nguồn PoE (đen)', cat: 'network', effect: 'Thiết bị nhỏ màu đen có đèn và chữ "POWER", cổng "LAN" và "POE": loại cấp nguồn qua dây mạng cho thiết bị như bộ phát Wi-Fi.', qty: '1 cái', where: `${C6}, ngăn 4 (ước lượng), phía trước.`, photos: ['n128'], unsure: true },
  k6_rj45: { name: 'Hộp nối mạng nhỏ 2 cổng RJ45 (đen)', cat: 'network', effect: 'Hộp nhựa đen nhỏ có 2 cổng mạng RJ45 cạnh nhau. Chưa rõ là đầu nối, bộ cấp nguồn hay thiết bị khác.', qty: '1 cái', where: `${C6}, ngăn 4 (ước lượng), phía trước.`, photos: ['n129'], unsure: true },
};

export function build(ctx) {
  const { THREE, B, TX, BRAND, HEAD, MOBILE } = ctx;
  const P2 = Math.PI / 2;
  const SEG = MOBILE ? 10 : 18;

  // ---------- helper ----------
  const mats = {};
  const mat = (c, o = {}) => { const k = c + JSON.stringify(o); return mats[k] || (mats[k] = B.lambert({ color: c, ...o })); };
  const glass = () => mat(0xdcefff, { transparent: true, opacity: 0.42, depthWrite: false });
  const clear = () => mat(0xe4ecf0, { transparent: true, opacity: 0.3, depthWrite: false });
  const mesh = (geo, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
    const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz);
    o.castShadow = true; o.receiveShadow = true; return o;
  };
  const geos = {};
  const boxG = (w, h, d) => { const k = `${w}|${h}|${d}`; if (!geos[k]) { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); geos[k] = g; } return geos[k]; };
  const bx = (w, h, d, c, x = 0, y = 0, z = 0) => mesh(boxG(w, h, d), typeof c === 'number' ? mat(c) : c, x, y, z);
  const group = (...ch) => { const g = new THREE.Group(); ch.forEach((c) => g.add(c)); return g; };
  const at = (o, x, y, z, ry = 0) => { o.position.set(x, y, z); o.rotation.y = ry; return o; };
  const put = (id, obj, parent, home, exp, opts) => { const n = ctx.node(id, obj, parent, opts); ctx.place(n, home, exp); return n; };
  const putIn = (...a) => ctx.inner(put(...a));
  const planeTex = (w, h, cw, ch, draw, transparent = false) => {
    const [c, x] = TX.canvas(cw, ch); draw(x, cw, ch);
    return new THREE.Mesh(new THREE.PlaneGeometry(w, h), B.lambert({ map: TX.toTex(c), transparent }));
  };
  // Đồ lặp lại -> InstancedMesh (1 draw call cho cả chồng)
  const instStack = (proto, list) => {
    const im = new THREE.InstancedMesh(proto.geometry, proto.material, list.length);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(1, 1, 1), e = new THREE.Euler();
    list.forEach(([x, y, z, ry], i) => { e.set(0, ry || 0, 0); q.setFromEuler(e); m4.compose(new THREE.Vector3(x, y, z), q, s); im.setMatrixAt(i, m4); });
    im.instanceMatrix.needsUpdate = true; im.computeBoundingBox(); im.computeBoundingSphere();
    im.castShadow = true; im.receiveShadow = true;
    return im;
  };
  // Cuộn dây nằm ngang (1 mesh)
  const coilGeo = (R, loops, tube, seed = 1) => {
    const pts = [], per = MOBILE ? 10 : 14, N = loops * per;
    for (let i = 0; i <= N; i++) {
      const a = (i / per) * Math.PI * 2;
      const r = R * (1 + 0.1 * Math.sin(i * 1.3 + seed) + 0.06 * Math.sin(i * 0.37 * seed));
      pts.push(new THREE.Vector3(Math.cos(a) * r, tube + (i / N) * tube * 2.4 * Math.min(loops, 3), Math.sin(a) * r * 0.8));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), N * 2, tube, MOBILE ? 4 : 6, false);
  };
  const xbrain = (x, cx, cy, size, color = BRAND.orange) => {
    x.save(); x.textBaseline = 'middle'; x.fillStyle = color;
    x.font = `900 ${size * 1.25}px ${HEAD}`; const wX = x.measureText('X').width;
    x.font = `800 ${size}px ${HEAD}`; const wb = x.measureText('brain').width;
    const x0 = cx - (wX + wb) / 2;
    x.font = `900 ${size * 1.25}px ${HEAD}`; x.fillText('X', x0, cy);
    x.font = `800 ${size}px ${HEAD}`; x.fillText('brain', x0 + wX, cy + size * 0.05);
    x.restore();
  };
  const lines = (x, X, Y, W, n, gap, color = '#b9bcc2', th = 3) => { x.fillStyle = color; for (let i = 0; i < n; i++) x.fillRect(X, Y + i * gap, W * (0.65 + 0.35 * ((i * 37) % 10) / 10), th); };

  // =====================================================================
  // CỘT 5
  // =====================================================================
  ctx.wallColumn('k5', C5);

  // --- s1: túi laptop ---
  {
    const zip = 0x3c3c40, metal = 0xb9b9b9;
    const caseObj = group(bx(0.38, 0.07, 0.28, 0x1b1b1d), bx(0.384, 0.006, 0.284, zip, 0, 0.032), bx(0.012, 0.004, 0.03, metal, 0.12, 0.033, 0.15));
    put('k5_case', caseObj, 'k5_s1', [0, 0, -0.02, 0, 0.06, 0], [-0.26, 0, 0.6]);
    const slv = group(bx(0.36, 0.024, 0.26, 0x232325), bx(0.364, 0.005, 0.264, zip, 0, 0.012), bx(0.03, 0.004, 0.012, metal, 0.05, 0.013, 0.135));
    put('k5_sleeve', slv, 'k5_s1', [0.01, 0.071, -0.02, 0, -0.05, 0], [0.26, 0, 0.6]);
  }

  // --- s2: túi nilon, túi đen nhỏ, xấp giấy ---
  {
    const bag = B.printedBox([0.24, 0.17, 0.17], {
      front(x, W, H) {
        x.fillStyle = '#f1f1ef'; x.fillRect(0, 0, W, H);
        x.fillStyle = '#f08a24'; x.beginPath(); x.arc(W * 0.35, H * 0.45, H * 0.18, 0, 7); x.fill();
        x.fillStyle = '#e53935'; x.fillRect(W * 0.5, H * 0.32, W * 0.22, H * 0.12);
        x.fillStyle = '#1e88e5'; x.fillRect(W * 0.52, H * 0.5, W * 0.16, H * 0.08);
        x.fillStyle = '#43a047'; x.beginPath(); x.arc(W * 0.7, H * 0.68, H * 0.07, 0, 7); x.fill();
      },
      side(x, W, H) { x.fillStyle = '#ecebe8'; x.fillRect(0, 0, W, H); },
      top(x, W, H) { x.fillStyle = '#e6e5e1'; x.fillRect(0, 0, W, H); x.fillStyle = '#d3d2ce'; x.fillRect(W * 0.3, 0, W * 0.4, H); },
    }, '#efefed', 128);
    put('k5_bag', bag, 'k5_s2', [-0.28, 0, -0.04, 0, 0.25, 0], [-0.45, 0, 0.55]);
    const strap = mesh(new THREE.TorusGeometry(0.03, 0.004, 6, SEG, Math.PI), mat(0x111111), 0, 0.06, 0);
    put('k5_pouch', group(bx(0.15, 0.06, 0.08, 0x1c1c1c), strap), 'k5_s2', [0.02, 0, -0.12, 0, -0.2, 0], [0, 0, 0.6]);
    const papers = B.printedBox([0.21, 0.025, 0.297], {
      top(x, W, H) { x.fillStyle = '#fbfbf8'; x.fillRect(0, 0, W, H); lines(x, W * 0.12, H * 0.1, W * 0.76, 14, H * 0.055, '#c9ccd2', 3); },
      side(x, W, H) { x.fillStyle = '#f4f4f0'; x.fillRect(0, 0, W, H); lines(x, 0, H * 0.15, W, 6, H * 0.14, '#dcdcd6', 2); },
    }, '#fafaf6', 128);
    put('k5_papers', papers, 'k5_s2', [0.27, 0, 0.03, 0, -0.12, 0], [0.45, 0, 0.6]);
  }

  // --- s3: phụ kiện ---
  {
    // Bàn di chuột Arigato đóng túi: chồng InstancedMesh + 1 cái hoạ tiết xanh (inner)
    const header = (x, W, H) => {
      x.fillStyle = '#0d0d0d'; x.fillRect(0, 0, W, H * 0.24);
      TX.txt(x, 'Arigato', W * 0.06, H * 0.17, { size: H * 0.13, color: '#fff', weight: 800 });
      TX.txt(x, 'MOUSEPAD', W * 0.62, H * 0.12, { size: H * 0.06, color: '#fff', weight: 800 });
      TX.txt(x, 'MADE IN P.R.C', W * 0.62, H * 0.2, { size: H * 0.045, color: '#ddd', weight: 700 });
      x.fillStyle = 'rgba(255,255,255,0.12)'; x.fillRect(W * 0.1, H * 0.35, W * 0.06, H * 0.55);
    };
    const darkSide = (x, W, H) => { x.fillStyle = '#121212'; x.fillRect(0, 0, W, H); };
    const PD = [0.24, 0.012, 0.21];
    const padProto = B.printedBox(PD, { top(x, W, H) { x.fillStyle = '#26272a'; x.fillRect(0, 0, W, H); header(x, W, H); }, side: darkSide }, '#1a1a1a', 128);
    const nPad = MOBILE ? 4 : 6, padT = [];
    for (let i = 0; i < nPad; i++) padT.push([((i * 7) % 5 - 2) * 0.004, i * 0.0125, ((i * 3) % 4 - 1.5) * 0.004, ((i * 5) % 7 - 3) * 0.03]);
    put('k5_mousepads', group(instStack(padProto, padT)), 'k5_s3', [0.32, 0, 0.0], [0.5, 0, 0.6], { container: true });
    const green = B.printedBox(PD, {
      top(x, W, H) {
        x.fillStyle = '#1f2224'; x.fillRect(0, 0, W, H);
        for (let i = 0; i < 22; i++) { x.fillStyle = i % 3 ? '#1fbf5a' : '#0e8c3d'; x.beginPath(); x.ellipse(W * (0.25 + ((i * 41) % 50) / 100), H * (0.35 + ((i * 29) % 55) / 100), W * 0.05, H * 0.02, i, 0, 7); x.fill(); }
        header(x, W, H);
      },
      side: darkSide,
    }, '#1a1a1a', 128);
    putIn('k5_mousepad_green', green, 'k5_mousepads', [0, nPad * 0.0125, 0, 0, 0.08, 0], [0, 0, 0.3, 0.5, 0, 0]);

    // Adapter sạc laptop + dây quấn
    const ad = group(bx(0.12, 0.032, 0.056, 0x151515), mesh(coilGeo(0.045, 3, 0.0028, 2), mat(0x101010), 0.11, 0, 0), bx(0.03, 0.012, 0.012, 0x222222, 0.17, 0, 0.05));
    put('k5_adapter', ad, 'k5_s3', [-0.02, 0, -0.13, 0, 0.3, 0], [-0.15, 0, 0.6]);

    // Bó dây cáp trong túi nilon
    const cab = group(mesh(coilGeo(0.065, 3, 0.003, 3), mat(0x141414)), mesh(coilGeo(0.05, 2, 0.0028, 5), mat(0x2a2a2a), 0.03, 0.012, 0.02), bx(0.2, 0.04, 0.16, clear()));
    put('k5_cables', cab, 'k5_s3', [-0.33, 0, -0.1, 0, 0.2, 0], [-0.5, 0, 0.6]);

    // Pin sạc tím: thân + đầu kim loại, mỗi phần 1 InstancedMesh
    const bG = new THREE.CylinderGeometry(0.009, 0.009, 0.065, MOBILE ? 8 : 14); bG.rotateZ(P2);
    const cG = new THREE.CylinderGeometry(0.0085, 0.0085, 0.004, MOBILE ? 8 : 14); cG.rotateZ(P2);
    const bt = [], ct = [];
    for (let i = 0; i < 4; i++) { bt.push([0, 0.009, i * 0.0185, 0]); ct.push([0.0345, 0.009, i * 0.0185, 0]); }
    const batt = group(instStack({ geometry: bG, material: mat(0x8a55c9) }, bt), instStack({ geometry: cG, material: mat(0xc9c9c9) }, ct));
    put('k5_batt', batt, 'k5_s3', [-0.07, 0, 0.13, 0, 0.15, 0], [0.12, 0, 0.6]);

    // Hai thanh trụ xám xanh (chưa rõ)
    const rG = new THREE.CylinderGeometry(0.013, 0.013, 0.14, SEG); rG.rotateX(P2);
    const tG = new THREE.CylinderGeometry(0.011, 0.011, 0.012, SEG); tG.rotateX(P2);
    const rl = group(mesh(rG, mat(0x8fa2b4), 0, 0.013, 0), mesh(rG, mat(0x8fa2b4), 0.03, 0.013, 0.01), mesh(tG, mat(0x2fb3c6), 0.03, 0.013, 0.086));
    put('k5_roller', rl, 'k5_s3', [-0.3, 0, 0.13, 0, 0.35, 0], [-0.33, 0, 0.85]);

    // Phụ kiện kim loại màu đồng
    const br = group(bx(0.035, 0.004, 0.025, 0xb48b35), bx(0.004, 0.03, 0.025, 0xb48b35, -0.0155, 0.004, 0), bx(0.006, 0.006, 0.006, 0x8a6a25, 0.008, 0.004, 0));
    put('k5_brass', br, 'k5_s3', [0.08, 0, 0.17, 0, 0.5, 0], [0.33, 0, 0.85]);
  }

  // --- s4: hộp chuột Logitech B100 + cáp USB ---
  {
    const mouseFaces = {
      top(x, W, H) {
        x.fillStyle = '#fbfbfb'; x.fillRect(0, 0, W, H);
        TX.txt(x, 'B100', W * 0.1, H * 0.13, { size: H * 0.09, color: '#222', weight: 800 });
        x.fillStyle = '#2b2c2e'; x.beginPath(); x.ellipse(W * 0.5, H * 0.56, W * 0.26, H * 0.27, 0, 0, 7); x.fill();
        x.fillStyle = '#444'; x.fillRect(W * 0.495, H * 0.2, W * 0.01, H * 0.1);
        TX.txt(x, 'logitech', W * 0.5, H * 0.94, { size: H * 0.07, color: '#222', align: 'center', weight: 700 });
      },
      front(x, W, H) {
        x.fillStyle = '#fbfbfb'; x.fillRect(0, 0, W, H);
        TX.txt(x, 'logitech', W * 0.08, H * 0.62, { size: H * 0.3, color: '#222', weight: 700 });
        x.fillStyle = '#333'; for (let i = 0; i < 12; i++) x.fillRect(W * 0.62 + i * W * 0.025, H * 0.3, (i % 3 ? 1 : 2) * W * 0.008, H * 0.4);
      },
      back(x, W, H) { x.fillStyle = '#fbfbfb'; x.fillRect(0, 0, W, H); x.fillStyle = '#333'; for (let i = 0; i < 12; i++) x.fillRect(W * 0.4 + i * W * 0.025, H * 0.3, (i % 3 ? 1 : 2) * W * 0.008, H * 0.4); },
      side(x, W, H) { x.fillStyle = '#f7f7f7'; x.fillRect(0, 0, W, H); x.fillStyle = '#1b1b1b'; x.fillRect(W * 0.7, H * 0.25, W * 0.15, H * 0.5); },
    };
    const D = [0.115, 0.045, 0.16];
    const proto = B.printedBox(D, mouseFaces, '#fbfbfb', 128);
    const xs = [-0.1725, -0.0575, 0.0575, 0.1725], mt = [];
    xs.forEach((x) => mt.push([x, 0, 0, 0]));
    xs.slice(0, 3).forEach((x) => mt.push([x, D[1] + 0.001, 0, 0]));
    put('k5_mice', group(instStack(proto, mt)), 'k5_s4', [-0.22, 0, -0.04], [-0.35, 0, 0.55]);
    put('k5_b100', B.printedBox(D, mouseFaces, '#fbfbfb', 128), 'k5_s4', [-0.22 + 0.1725, D[1] + 0.001, -0.04, 0, 0.04, 0], [0.1, 0, 0.55, P2, 0, 0]);
    const usb = group(bx(0.2, 0.018, 0.14, clear()), mesh(coilGeo(0.05, 2, 0.003, 4), mat(0x121212), -0.02, 0, 0), bx(0.03, 0.01, 0.018, 0x1a1a1a, 0.05, 0.002, 0.03), bx(0.04, 0.008, 0.025, 0x262626, -0.05, 0.002, -0.04));
    put('k5_usb', usb, 'k5_s4', [0.3, 0, 0.02, 0, -0.15, 0], [0.45, 0, 0.6]);
  }

  // --- s5: cuộn/ống trắng ---
  {
    const g = new THREE.CylinderGeometry(0.03, 0.03, 0.4, SEG); g.rotateZ(P2);
    const eg = new THREE.CircleGeometry(0.03, SEG);
    const roll = group(mesh(g, mat(0xf2f2ef), 0, 0.03, 0), mesh(eg, mat(0xcfcfca), 0.2005, 0.03, 0, 0, P2, 0));
    put('k5_roll', roll, 'k5_s5', [-0.05, 0, 0.12, 0, 0.05, 0], [0, 0, 0.55]);
  }

  // =====================================================================
  // CỘT 6
  // =====================================================================
  ctx.wallColumn('k6', C6);

  // --- s1, s2: giấy tờ (chỉ biểu diễn xấp giấy, không nội dung) ---
  {
    const sheet = (h) => B.printedBox([0.22, h, 0.3], {
      top(x, W, H) { x.fillStyle = '#f9f9f6'; x.fillRect(0, 0, W, H); lines(x, W * 0.12, H * 0.12, W * 0.74, 12, H * 0.06, '#cdd0d6', 3); x.fillStyle = 'rgba(180,200,215,0.25)'; x.fillRect(0, 0, W, H); },
      side(x, W, H) { x.fillStyle = '#f1f1ec'; x.fillRect(0, 0, W, H); lines(x, 0, H * 0.2, W, 5, H * 0.17, '#d8d8d2', 2); },
    }, '#f7f7f3', 128);
    put('k6_docs_a', group(sheet(0.03), at(sheet(0.022), 0.25, 0, 0.01, -0.06)), 'k6_s1', [-0.05, 0, 0.0], [0, 0, 0.6]);
    const env = B.printedBox([0.24, 0.006, 0.17], {
      top(x, W, H) { x.fillStyle = '#fbfaf6'; x.fillRect(0, 0, W, H); for (let i = 0; i < 18; i++) { x.fillStyle = i % 2 ? '#e8603c' : '#3b6fb6'; x.fillRect(i * W / 18, 0, W / 36, H * 0.06); x.fillRect(i * W / 18, H * 0.94, W / 36, H * 0.06); } },
    }, '#fbfaf6', 128);
    put('k6_docs_b', group(sheet(0.04), at(env, 0.25, 0, 0.03, 0.05)), 'k6_s2', [-0.05, 0, 0.0], [0, 0, 0.6]);
  }

  // --- hốc đen: kỷ niệm chương ---
  {
    // Cúp pha lê lục giác vuốt nhọn, đế xanh dương
    const sh = new THREE.Shape();
    sh.moveTo(-0.05, 0); sh.lineTo(0.05, 0); sh.lineTo(0.068, 0.13); sh.lineTo(0.03, 0.2); sh.lineTo(0, 0.215); sh.lineTo(-0.035, 0.19); sh.lineTo(-0.066, 0.12); sh.closePath();
    const hexG = new THREE.ExtrudeGeometry(sh, { depth: 0.02, bevelEnabled: false }); hexG.translate(0, 0.034, -0.01);
    const face = planeTex(0.08, 0.1, 160, 200, (x, W, H) => {
      x.clearRect(0, 0, W, H);
      x.fillStyle = 'rgba(40,60,140,0.85)'; x.fillRect(W * 0.3, H * 0.05, W * 0.4, H * 0.16);
      TX.txt(x, 'Presented to', W / 2, H * 0.36, { size: H * 0.07, color: 'rgba(255,255,255,0.9)', align: 'center', weight: 600 });
      x.fillStyle = 'rgba(255,255,255,0.85)'; x.fillRect(W * 0.12, H * 0.42, W * 0.76, H * 0.07);
      lines(x, W * 0.15, H * 0.58, W * 0.7, 5, H * 0.07, 'rgba(255,255,255,0.6)', 3);
    }, true);
    face.position.set(0, 0.13, 0.0105);
    put('k6_trophy_hex', group(bx(0.1, 0.034, 0.05, 0x1d3fa0), mesh(hexG, glass()), face), 'k6_niche', [-0.37, 0, -0.06, 0, 0.12, 0], [-0.5, 0, 0.55]);

    // Thư cảm ơn trong khung mica đứng (không chép nội dung)
    const paper = planeTex(0.16, 0.22, 192, 264, (x, W, H) => {
      x.fillStyle = '#fbfbf9'; x.fillRect(0, 0, W, H);
      x.fillStyle = '#1f4fa8'; x.fillRect(0, 0, W, H * 0.16);
      TX.txt(x, 'THƯ CẢM ƠN', W / 2, H * 0.11, { size: H * 0.065, color: '#fff', align: 'center', weight: 800, family: HEAD });
      lines(x, W * 0.1, H * 0.24, W * 0.8, 11, H * 0.05, '#b4b8c0', 3);
      x.strokeStyle = 'rgba(210,40,40,0.75)'; x.lineWidth = 3; x.beginPath(); x.arc(W * 0.3, H * 0.86, H * 0.06, 0, 7); x.stroke();
    });
    paper.position.set(0, 0.12, 0.0075);
    const panel = group(bx(0.18, 0.24, 0.012, glass()), paper); panel.position.y = 0.012; panel.rotation.x = -0.1;
    const base = bx(0.19, 0.012, 0.06, mat(0xe8eef2, { transparent: true, opacity: 0.55 }));
    put('k6_letter', group(panel, base), 'k6_niche', [-0.14, 0, -0.08], [-0.2, 0, 0.6]);

    // Kỷ niệm chương pha lê hình giọt nước
    const td = new THREE.Shape();
    td.moveTo(0, 0); td.absarc(0, 0.065, 0.065, -P2, Math.PI * 0.85, false); td.quadraticCurveTo(0.0, 0.17, 0.07, 0.2); td.quadraticCurveTo(0.075, 0.12, 0.065, 0.065); td.closePath();
    const dropG = new THREE.ExtrudeGeometry(td, { depth: 0.016, bevelEnabled: false, curveSegments: MOBILE ? 8 : 16 }); dropG.translate(0, 0.022, -0.008);
    const emb = planeTex(0.08, 0.08, 128, 128, (x, W, H) => {
      x.clearRect(0, 0, W, H);
      x.fillStyle = '#d32f2f'; x.beginPath(); x.arc(W / 2, H / 2, W * 0.46, 0, 7); x.fill();
      x.fillStyle = '#ffffff'; x.beginPath(); x.arc(W / 2, H / 2, W * 0.32, 0, 7); x.fill();
      x.fillStyle = '#d32f2f'; x.beginPath(); x.moveTo(W * 0.35, H * 0.7); x.lineTo(W * 0.5, H * 0.28); x.lineTo(W * 0.66, H * 0.66); x.closePath(); x.fill();
    }, true);
    emb.position.set(0, 0.087, 0.0085);
    put('k6_trophy_drop', group(bx(0.09, 0.022, 0.045, glass()), mesh(dropG, glass()), emb), 'k6_niche', [0.1, 0, -0.05, 0, -0.1, 0], [0.18, 0, 0.6]);

    // Khung Special Thanks
    const pic = planeTex(0.19, 0.26, 320, 438, (x, W, H) => {
      const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#20285e'); g.addColorStop(1, '#2d3f93');
      x.fillStyle = g; x.fillRect(0, 0, W, H);
      TX.txt(x, 'SPECIAL THANKS', W / 2, H * 0.11, { size: H * 0.065, color: '#f2f2f2', align: 'center', weight: 800, family: HEAD, maxW: W * 0.9 });
      x.fillStyle = '#f4f4f4'; TX.rrect(x, W * 0.27, H * 0.16, W * 0.46, H * 0.15, 10); x.fill();
      xbrain(x, W / 2, H * 0.235, H * 0.07);
      lines(x, W * 0.12, H * 0.38, W * 0.76, 5, H * 0.04, 'rgba(255,255,255,0.75)', 4);
      TX.txt(x, 'DEVDAY 2026 ORGANIZERS', W / 2, H * 0.74, { size: H * 0.036, color: '#ffffff', align: 'center', weight: 800, family: HEAD });
      x.fillStyle = 'rgba(255,255,255,0.8)'; [0.12, 0.42, 0.7].forEach((p) => x.fillRect(W * p, H * 0.82, W * 0.2, H * 0.04));
    });
    pic.position.set(0, 0.145, 0.0105);
    const frame = group(bx(0.22, 0.29, 0.02, 0x111111), pic);
    frame.rotation.x = -0.12; frame.position.z = 0.02;
    const leg = bx(0.03, 0.2, 0.008, 0x0c0c0c, 0, 0, -0.085); leg.rotation.x = 0.3;
    put('k6_special', group(frame, leg), 'k6_niche', [0.34, 0, -0.06, 0, -0.08, 0], [0.48, 0, 0.6]);
  }

  // --- s3: áo thun đồng phục (2 chồng trắng + 2 chồng đen, mỗi màu 1 InstancedMesh) ---
  {
    const shirtTop = (bg, edge, tag) => (x, W, H) => {
      x.fillStyle = bg; x.fillRect(0, 0, W, H);
      x.fillStyle = 'rgba(255,255,255,0.18)'; x.fillRect(W * 0.08, 0, W * 0.07, H); x.fillRect(W * 0.7, 0, W * 0.04, H);
      x.strokeStyle = edge; x.lineWidth = 2; x.beginPath(); x.moveTo(W * 0.3, H * 0.06); x.quadraticCurveTo(W * 0.5, H * 0.18, W * 0.7, H * 0.06); x.stroke();
      x.save(); x.translate(W * 0.62, H * 0.5); x.rotate(-0.5); xbrain(x, 0, 0, H * 0.075); x.restore();
      if (tag) { x.fillStyle = '#f4e88a'; x.beginPath(); x.arc(W * 0.3, H * 0.7, W * 0.07, 0, 7); x.fill(); TX.txt(x, 'S', W * 0.3, H * 0.73, { size: H * 0.06, color: '#555', align: 'center' }); }
    };
    const faces = (bg, edge, tag) => ({ top: shirtTop(bg, edge, tag), side(x, W, H) { x.fillStyle = bg; x.fillRect(0, 0, W, H); x.fillStyle = edge; x.fillRect(0, H * 0.45, W, H * 0.1); } });
    const SD = [0.21, 0.03, 0.29];
    const wProto = B.printedBox(SD, faces('#f3f3f1', '#d9d9d6'), '#f3f3f1', 128);
    const bProto = B.printedBox(SD, faces('#1f2126', '#33363d'), '#1f2126', 128);
    const per = MOBILE ? 6 : 9, dx = 0.1175;
    const stackT = () => { const t = []; [-dx, dx].forEach((sx, si) => { const n = si ? per - 1 : per; for (let i = 0; i < n; i++) t.push([sx + ((i * 7) % 5 - 2) * 0.004, i * SD[1], ((i * 3) % 5 - 2) * 0.005, ((i * 5) % 7 - 3) * 0.02]); }); return t; };
    put('k6_shirts_w', group(instStack(wProto, stackT())), 'k6_s3', [-0.235, 0, 0.0], [-0.3, 0, 0.62], { container: true });
    put('k6_shirts_b', group(instStack(bProto, stackT())), 'k6_s3', [0.235, 0, 0.0], [0.3, 0, 0.62], { container: true });
    putIn('k6_shirt_w1', B.printedBox(SD, faces('#f5f5f3', '#d9d9d6', true), '#f5f5f3', 128), 'k6_shirts_w', [dx, (per - 1) * SD[1], 0, 0, 0.05, 0], [dx, 0, 0.36, 0.6, 0, 0]);
    putIn('k6_shirt_b1', B.printedBox(SD, faces('#1d1f24', '#33363d'), '#1d1f24', 128), 'k6_shirts_b', [dx, (per - 1) * SD[1], 0, 0, -0.05, 0], [-dx, 0, 0.36, 0.6, 0, 0]);
  }

  // --- s4: thiết bị mạng nhỏ ---
  {
    // Bộ chia HDMI UGREEN (hộp đứng) — chỉ ghi loại + hãng, không ghi mã model
    const green = '#0a8a5c';
    const hd = B.printedBox([0.22, 0.165, 0.06], {
      front(x, W, H) {
        x.fillStyle = '#fbfbfa'; x.fillRect(0, 0, W, H);
        x.fillStyle = green; x.fillRect(W * 0.04, H * 0.06, W * 0.32, H * 0.15);
        TX.txt(x, 'UGREEN', W * 0.2, H * 0.17, { size: H * 0.09, color: '#fff', align: 'center', weight: 800 });
        x.fillStyle = '#2a2b2e'; x.save(); x.translate(W * 0.62, H * 0.6); x.transform(1, -0.12, 0.25, 1, 0, 0); x.fillRect(-W * 0.24, -H * 0.12, W * 0.48, H * 0.2); x.restore();
        x.fillStyle = '#e53935'; x.fillRect(W * 0.72, H * 0.6, W * 0.02, H * 0.03);
        TX.txt(x, 'HDMI Splitter', W * 0.06, H * 0.88, { size: H * 0.065, color: '#222', weight: 800 });
        x.fillStyle = green; x.fillRect(0, H * 0.96, W, H * 0.04);
      },
      back(x, W, H) {
        x.fillStyle = '#fbfbfa'; x.fillRect(0, 0, W, H);
        TX.txt(x, 'UGREEN', W * 0.05, H * 0.12, { size: H * 0.08, color: '#222', weight: 800 });
        lines(x, W * 0.05, H * 0.3, W * 0.85, 10, H * 0.05, '#a9adb3', 2);
        TX.txt(x, 'HDMI', W * 0.05, H * 0.9, { size: H * 0.08, color: '#222', weight: 900 });
        x.fillStyle = green; x.fillRect(0, H * 0.96, W, H * 0.04);
      },
      side(x, W, H) { x.fillStyle = '#f7f7f6'; x.fillRect(0, 0, W, H); lines(x, W * 0.15, H * 0.2, W * 0.7, 6, H * 0.08, '#b5b8bd', 2); x.fillStyle = green; x.fillRect(0, H * 0.94, W, H * 0.06); },
    }, '#fbfbfa', 160);
    put('k6_hdmi', hd, 'k6_s4', [-0.34, 0, -0.06, 0, 0.12, 0], [-0.7, 0, 0.55]);

    // Bộ phát Wi-Fi gắn trần (vuông bo góc, trắng) — không ghi hãng/model
    const rs = new THREE.Shape(), a = 0.085, r = 0.03;
    rs.moveTo(-a + r, -a); rs.lineTo(a - r, -a); rs.quadraticCurveTo(a, -a, a, -a + r); rs.lineTo(a, a - r); rs.quadraticCurveTo(a, a, a - r, a);
    rs.lineTo(-a + r, a); rs.quadraticCurveTo(-a, a, -a, a - r); rs.lineTo(-a, -a + r); rs.quadraticCurveTo(-a, -a, -a + r, -a);
    const apG = new THREE.ExtrudeGeometry(rs, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: MOBILE ? 1 : 2, curveSegments: MOBILE ? 4 : 8 });
    apG.rotateX(-P2); apG.translate(0, 0.006, 0);
    const ap = () => group(mesh(apG, mat(0xf3f3f1)), bx(0.11, 0.006, 0.11, 0xd8d8d5), bx(0.012, 0.002, 0.004, 0x5ec26a, 0, 0.042, 0.07));
    put('k6_ap1', ap(), 'k6_s4', [0.04, 0, -0.06, 0, 0.1, 0], [-0.33, 0, 0.6]);
    put('k6_ap2', ap(), 'k6_s4', [0.3, 0, 0.03, 0, -0.18, 0], [0.0, 0, 0.62]);

    // Cáp mạng cuộn: vàng (trên AP1), cam (trên AP2)
    const plug = () => bx(0.012, 0.01, 0.022, mat(0xdddddd, { transparent: true, opacity: 0.8 }));
    const cy = group(mesh(coilGeo(0.075, 5, 0.0035, 1), mat(0xf2c21b)), mesh(coilGeo(0.06, 3, 0.0035, 7), mat(0xe8b616), 0.02, 0.01, 0.015), at(plug(), 0.1, 0, 0.06));
    put('k6_cable_y', cy, 'k6_s4', [0.04, 0.047, -0.05], [0.33, 0, 0.6]);
    const co = group(mesh(coilGeo(0.06, 4, 0.0035, 3), mat(0xf26b1d)), at(plug(), -0.07, 0, 0.04));
    put('k6_cable_o', co, 'k6_s4', [0.3, 0.047, 0.03], [0.65, 0, 0.6]);

    // Bộ cấp nguồn PoE
    const poe = B.printedBox([0.115, 0.032, 0.065], {
      top(x, W, H) {
        x.fillStyle = '#1b1c1e'; x.fillRect(0, 0, W, H);
        x.strokeStyle = '#3a3c40'; x.lineWidth = 3; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(W * 0.1, H * (0.3 + i * 0.08)); x.lineTo(W * 0.45, H * (0.22 + i * 0.08)); x.lineTo(W * 0.9, H * (0.3 + i * 0.08)); x.stroke(); }
        x.fillStyle = '#3d7bff'; x.beginPath(); x.arc(W * 0.1, H * 0.7, H * 0.04, 0, 7); x.fill();
        TX.txt(x, 'POWER', W * 0.16, H * 0.73, { size: H * 0.1, color: '#eee', weight: 700 });
        TX.txt(x, 'LAN', W * 0.5, H * 0.9, { size: H * 0.1, color: '#eee', weight: 700 });
        TX.txt(x, 'POE', W * 0.75, H * 0.9, { size: H * 0.1, color: '#eee', weight: 700 });
      },
      side(x, W, H) { x.fillStyle = '#18191b'; x.fillRect(0, 0, W, H); },
    }, '#18191b', 128);
    put('k6_poe', poe, 'k6_s4', [-0.15, 0, 0.16, 0, 0.1, 0], [-0.35, 0, 0.9]);

    // Hộp nối mạng 2 cổng RJ45
    const rj = B.printedBox([0.075, 0.032, 0.05], {
      front(x, W, H) {
        x.fillStyle = '#18191b'; x.fillRect(0, 0, W, H);
        x.fillStyle = '#9fa3a8'; x.fillRect(W * 0.1, H * 0.2, W * 0.34, H * 0.6); x.fillRect(W * 0.56, H * 0.2, W * 0.34, H * 0.6);
        x.fillStyle = '#2b2c2f'; x.fillRect(W * 0.14, H * 0.3, W * 0.26, H * 0.42); x.fillRect(W * 0.6, H * 0.3, W * 0.26, H * 0.42);
      },
      side(x, W, H) { x.fillStyle = '#18191b'; x.fillRect(0, 0, W, H); },
    }, '#18191b', 96);
    put('k6_rj45', rj, 'k6_s4', [0.02, 0, 0.17, 0, -0.1, 0], [0.05, 0, 0.9]);
  }
}
