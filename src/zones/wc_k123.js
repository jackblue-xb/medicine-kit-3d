// Khu wc_k123: 3 cột tủ âm tường đầu dãy (k1 thiết bị mạng & cáp, k2 giấy A4 & sách, k3 quà tặng & brand).
// Nguồn: ảnh "new rsrc" n032–n066, n150, n151 (xem tools/photo_index_new.tsv). Kích thước đồ vật là ước lượng theo ảnh.
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const OR = '#F97C00';
const C1 = 'Tủ tường – cột 1: thiết bị mạng & cáp';
const C2 = 'Tủ tường – cột 2: giấy A4 & sách';
const C3 = 'Tủ tường – cột 3: quà tặng & brand';
const EMPTY = (col, k) => ({
  name: `Ngăn ${k} (từ dưới lên) – chưa có ảnh`, cat: 'container', unsure: true,
  effect: 'Ngăn này chưa được chụp ảnh nên chưa biết bên trong có gì; mô hình để trống, không đoán nội dung.',
  where: `${col}, ngăn thứ ${k} tính từ dưới lên.`,
});

export const INFO = {
  // ---------------- Cột 1 ----------------
  k1: {
    name: C1, cat: 'furniture',
    effect: 'Cột tủ âm tường trắng 2 cánh, rộng khoảng 1 m, dùng cất thiết bị mạng dự phòng và cáp: hộp cáp UGREEN, hộp bộ phát Wi-Fi gắn trần, router và hộp thiết bị nhà mạng.',
    usage: 'Mở cả hai cánh để xem các ngăn. Thiết bị mạng còn nguyên hộp là đồ dự phòng; lấy ra dùng thì báo người phụ trách IT/văn phòng.',
    where: 'Cột tủ thứ 1 (ngoài cùng bên trái) của dãy tủ âm tường trắng.',
    photos: ['n035', 'n043', 'n048'],
  },
  k1_s1: {
    name: 'Ngăn 1 (sát sàn): hộp cáp UGREEN và hộp bộ phát Wi-Fi', cat: 'container',
    effect: 'Ngăn dưới cùng chứa 2 hộp cáp UGREEN "Deluxe Computer Cable" (nền trắng, cạnh xanh lá) nằm chồng bên trái và chồng hộp giấy kraft in chữ UniFi (bộ phát Wi-Fi gắn trần) bên phải.',
    where: `${C1}, ngăn thứ 1 sát sàn.`, photos: ['n035', 'n043'],
  },
  k1_s2: {
    name: 'Ngăn 2: router và hộp thiết bị nhà mạng', cat: 'container',
    effect: 'Hộp router (giấy kraft có hoạ tiết vuông màu nâu đậm) và hộp giấy kraft in chữ "FPT Telecom" đựng thiết bị chuyển đổi quang điện của nhà mạng.',
    where: `${C1}, ngăn thứ 2 tính từ dưới lên.`, photos: ['n048', 'n039'],
  },
  k1_s3: EMPTY(C1, 3), k1_s4: EMPTY(C1, 4), k1_s5: EMPTY(C1, 5), k1_s6: EMPTY(C1, 6),
  k1_ugreen1: {
    name: 'Hộp cáp HDMI UGREEN 25 m – hộp trên (đã mở)', cat: 'network',
    effect: 'Hộp vuông nền trắng, cạnh xanh lá, in "UGREEN – DELUXE COMPUTER CABLE". Tem dán trên hộp ghi "25M … HDMI Cable … Black", tức cáp HDMI màu đen dài khoảng 25 m, dùng nối laptop/máy tính với TV, máy chiếu hoặc màn hình ở xa.',
    usage: 'Mở hộp để lấy cuộn cáp. Cáp dài nên cuộn lại gọn theo vòng tròn khi cất, tránh gập gãy.',
    qty: '1 hộp (cùng loại với hộp bên dưới)',
    where: `${C1}, ngăn 1 (sát sàn), bên trái, hộp nằm trên.`, photos: ['n034', 'n035'],
  },
  k1_ugreen2: {
    name: 'Hộp cáp UGREEN – hộp dưới (chưa mở)', cat: 'network',
    effect: 'Hộp thứ hai cùng mẫu (trắng, cạnh xanh lá có chữ HDMI). Chưa mở ra xem nên không chắc bên trong có cùng độ dài cáp như hộp trên.',
    qty: '1 hộp', unsure: true,
    where: `${C1}, ngăn 1 (sát sàn), bên trái, hộp nằm dưới.`, photos: ['n035'],
  },
  k1_hdmi_coil: {
    name: 'Cuộn cáp HDMI đen dài (khoảng 25 m)', cat: 'network',
    effect: 'Cuộn cáp đen to, đầu cắm mạ vàng, nằm trong hộp UGREEN. Độ dài 25 m lấy theo tem dán trên hộp. Dùng khi cần kéo tín hiệu hình ảnh đi xa (phòng họp, sự kiện).',
    usage: 'Kiểm tra hai đầu cắm trước khi dùng; cuộn lại theo vòng to, không gập góc nhọn.',
    where: `${C1}, ngăn 1, bên trong hộp UGREEN nằm trên.`, photos: ['n033', 'n034'],
  },
  k1_unifi: {
    name: 'Bộ phát Wi-Fi gắn trần (hộp UniFi)', cat: 'network',
    effect: 'Chồng hộp giấy kraft màu be, mặt hộp in vòng tròn trắng (hình thiết bị phát Wi-Fi gắn trần) và chữ "UniFi" ở cạnh. Đây là thiết bị phát Wi-Fi dự phòng còn nguyên hộp, kèm bộ cấp nguồn PoE trong túi nilon.',
    usage: 'Thiết bị gắn trần cần người phụ trách mạng cấu hình trước khi lắp; không tự ý bóc dùng.',
    qty: 'khoảng 3 hộp (đếm theo ảnh)',
    where: `${C1}, ngăn 1 (sát sàn), bên phải, xếp chồng.`, photos: ['n035', 'n043', 'n044', 'n045'],
  },
  k1_poe: {
    name: 'Bộ cấp nguồn PoE (trong túi nilon)', cat: 'network',
    effect: 'Cục nguồn nhỏ màu xám xanh kèm dây nguồn, đựng trong túi nilon, đi kèm hộp bộ phát Wi-Fi. PoE cấp điện cho bộ phát Wi-Fi qua chính sợi cáp mạng, nên không cần ổ điện trên trần.',
    where: `${C1}, ngăn 1, trong hộp UniFi trên cùng.`, photos: ['n041', 'n042'],
  },
  k1_router: {
    name: 'Router (hộp giấy hoạ tiết)', cat: 'network',
    effect: 'Hộp giấy kraft dài, một đầu in hoạ tiết hình vuông lồng nhau màu nâu đậm. Bên trong là router vỏ xám đen, cục nguồn, sợi cáp mạng xanh, sách hướng dẫn và túi ốc vít.',
    usage: 'Router là thiết bị định tuyến cho mạng văn phòng; cần người phụ trách mạng cấu hình trước khi thay thế hoặc lắp mới.',
    qty: '1 hộp',
    where: `${C1}, ngăn 2, bên trái.`, photos: ['n048', 'n040', 'n046'],
  },
  k1_router_dev: {
    name: 'Router (thân máy, vỏ xám đen)', cat: 'network',
    effect: 'Thân router vỏ nhựa xám đen có khe tản nhiệt, đế cao su 4 góc; trong hộp được quấn sẵn dây nguồn.',
    where: `${C1}, ngăn 2, trong hộp router hoạ tiết.`, photos: ['n040', 'n038', 'n036'],
  },
  k1_router_psu: {
    name: 'Nguồn adapter của router', cat: 'network',
    effect: 'Cục nguồn (adapter) màu đen, chân cắm tròn, dây đầu tròn cắm vào router. Dùng đúng adapter đi kèm để tránh sai điện áp.',
    where: `${C1}, ngăn 2, trong hộp router hoạ tiết.`, photos: ['n040', 'n036', 'n038'],
  },
  k1_lan_blue: {
    name: 'Cáp mạng LAN màu xanh (ngắn)', cat: 'network',
    effect: 'Sợi cáp mạng màu xanh dương, đầu RJ45, dài khoảng 1–1,5 m (ước lượng), đi kèm router, dùng nối router với máy tính hoặc thiết bị mạng khác.',
    where: `${C1}, ngăn 2, trong hộp router hoạ tiết, nằm trên sách hướng dẫn.`, photos: ['n046'],
  },
  k1_fpt: {
    name: 'Hộp thiết bị nhà mạng (FPT Telecom)', cat: 'network',
    effect: 'Hộp giấy kraft in chữ "FPT Telecom". Tem trên hộp ghi loại sản phẩm là thiết bị chuyển đổi quang điện (bộ chuyển cáp quang sang mạng LAN), thành phần đi kèm gồm nguồn 12 V và dây LAN.',
    usage: 'Thiết bị do nhà mạng cấp; khi cần thay hoặc lắp lại nên liên hệ tổng đài nhà mạng ghi trên tem.',
    qty: '1 hộp',
    where: `${C1}, ngăn 2, bên phải.`, photos: ['n039', 'n037'],
  },

  // ---------------- Cột 2 ----------------
  k2: {
    name: C2, cat: 'furniture',
    effect: 'Cột tủ âm tường trắng có hốc trưng bày nền đen ở giữa. Hai ngăn dưới cất thùng và ram giấy A4; hốc đen để sách đứng hàng.',
    usage: 'Mở cánh dưới để lấy giấy in; sách trong hốc lấy trực tiếp, đọc xong để lại đúng chỗ.',
    where: 'Cột tủ thứ 2 của dãy tủ âm tường trắng (có hốc đen).',
    photos: ['n052', 'n053', 'n150'],
  },
  k2_s1: {
    name: 'Ngăn 1 (sát sàn): thùng giấy A4 (đựng túi lưới)', cat: 'container',
    effect: 'Thùng giấy A4 màu xanh nõn chuối đã mở nắp, hiện đang đựng túi/áo lưới màu đỏ và xanh lá kèm dây đeo đỏ.',
    where: `${C2}, ngăn 1 sát sàn.`, photos: ['n049', 'n052'],
  },
  k2_s2: {
    name: 'Ngăn 2: ram giấy A4 IK Plus và xấp giấy hồng', cat: 'container',
    effect: 'Ba ram giấy A4 IK Plus 70 gsm xếp chồng bên phải; bên trái là xấp giấy hồng/cam bọc nilon đặt trên một bìa màu xanh đậm.',
    where: `${C2}, ngăn 2 (ngay dưới hốc đen).`, photos: ['n050', 'n051', 'n052'],
  },
  k2_s3: EMPTY(C2, 3), k2_s4: EMPTY(C2, 4), k2_s5: EMPTY(C2, 5),
  k2_niche: {
    name: 'Hốc trưng bày cột 2: kệ sách', cat: 'container',
    effect: 'Hốc nền đen không cánh, ngang tầm ngực, xếp một hàng sách kỹ năng, kinh doanh và phát triển bản thân (khoảng 14 cuốn).',
    where: `${C2}, hốc đen giữa cột.`, photos: ['n064', 'n150', 'n151'],
  },
  k2_a4carton: {
    name: 'Thùng giấy A4 (đang đựng túi lưới đỏ/xanh lá)', cat: 'container',
    effect: 'Thùng carton giấy A4 màu xanh nõn chuối, in "A4 – 70 GSM – 5x500 SHEETS" và logo APP. Thùng không còn giấy, đang dùng để đựng túi/áo lưới màu đỏ và xanh lá (có dây đeo đỏ).',
    usage: 'Không phải thùng giấy in còn mới; muốn lấy giấy A4 thì xem ram IK Plus ở ngăn 2.',
    where: `${C2}, ngăn 1 (sát sàn), bên phải.`, photos: ['n049', 'n047', 'n052'],
  },
  k2_mesh_red: {
    name: 'Túi/áo lưới màu đỏ có dây đeo', cat: 'other', unsure: true,
    effect: 'Vải lưới màu đỏ kèm dây đeo bản to màu đỏ có móc. Từ ảnh chưa xác định chắc là túi rút hay áo lưới (áo bib) dùng cho hoạt động tập thể.',
    qty: 'chưa đếm được', where: `${C2}, ngăn 1, trong thùng giấy A4.`, photos: ['n047', 'n049'],
  },
  k2_mesh_green: {
    name: 'Túi/áo lưới màu xanh lá', cat: 'other', unsure: true,
    effect: 'Vải lưới màu xanh lá nằm dưới lớp vải đỏ trong thùng. Chưa xác định chắc công dụng (túi hoặc áo lưới cho hoạt động tập thể).',
    qty: 'chưa đếm được', where: `${C2}, ngăn 1, trong thùng giấy A4, lớp dưới.`, photos: ['n047', 'n049'],
  },
  k2_ikplus: {
    name: 'Ram giấy A4 IK Plus 70 gsm', cat: 'stationery',
    effect: 'Ram giấy in A4 hiệu IK Plus, định lượng 70 gsm, vỏ màu xanh nõn chuối và xanh lá đậm. Dùng cho máy in, máy photo văn phòng.',
    usage: 'Lấy từng ram, xé vỏ và nạp vào khay máy in; giấy còn thừa gói lại cho khỏi ẩm.',
    qty: 'khoảng 3 ram',
    where: `${C2}, ngăn 2, bên phải.`, photos: ['n050', 'n051'],
  },
  k2_forms: {
    name: 'Xấp giấy hồng/cam bọc nilon', cat: 'stationery', unsure: true,
    effect: 'Xấp giấy màu hồng có hàng lỗ đục ở mép, kèm tờ màu cam, bọc nilon, đặt trên bìa màu xanh đậm. Có thể là giấy in liên tục hoặc biểu mẫu in sẵn; chưa đọc rõ nhãn.',
    where: `${C2}, ngăn 2, bên trái.`, photos: ['n050', 'n052'],
  },
  k2_books: {
    name: 'Hàng sách kỹ năng & kinh doanh (hốc cột 2)', cat: 'book',
    effect: 'Khoảng 14 cuốn sách đứng hàng, gồm sách tự lực, quản trị, kinh doanh. Đọc được trên gáy: Tinh thần tự lực, The Four – Tứ đại quyền lực, Không giới hạn, 7 thói quen của bạn trẻ thành đạt, Vị tu sĩ bán chiếc Ferrari, Người giàu có nhất thành Babylon, Dấn thân, Nhà lãnh đạo thiền trong khoa học quản trị, Đánh thức con người phi thường trong bạn, Trí tuệ của người xưa, Cổ học tinh hoa, Đúng việc, 20 phút lập kế hoạch kinh doanh.',
    usage: 'Sách chung của văn phòng: mượn đọc tự do, đọc xong trả về đúng hốc.',
    qty: 'khoảng 14 cuốn', where: `${C2}, hốc đen, xếp đứng từ trái sang.`, photos: ['n064', 'n150'],
  },
  k2_book_smiles: { name: 'Sách "Tinh thần tự lực" – Samuel Smiles', cat: 'book', effect: 'Sách kinh điển về tinh thần tự lập, tự học và kiên trì. Gáy màu nâu đen, chữ vàng.', where: `${C2}, hốc đen, cuốn thứ 3 từ trái.`, photos: ['n064'] },
  k2_book_four: { name: 'Sách "The Four – Tứ đại quyền lực" – Scott Galloway', cat: 'book', effect: 'Sách phân tích bốn tập đoàn công nghệ lớn (Amazon, Apple, Facebook, Google). Gáy trắng, chữ "four" nhiều màu.', where: `${C2}, hốc đen, cuốn thứ 4 từ trái.`, photos: ['n064'] },
  k2_book_covey: { name: 'Sách "7 thói quen của bạn trẻ thành đạt" – Sean Covey', cat: 'book', effect: 'Sách kỹ năng sống cho người trẻ dựa trên 7 thói quen hiệu quả. Gáy đỏ, chữ trắng và vàng.', where: `${C2}, hốc đen, giữa hàng sách.`, photos: ['n064'] },
  k2_book_babylon: { name: 'Sách "Người giàu có nhất thành Babylon" – George S. Clason', cat: 'book', effect: 'Sách về quản lý tài chính cá nhân qua các câu chuyện ngụ ngôn. Gáy vàng cam.', where: `${C2}, hốc đen, giữa hàng sách.`, photos: ['n064'] },
  k2_book_robbins: { name: 'Sách "Đánh thức con người phi thường trong bạn" – Anthony Robbins', cat: 'book', effect: 'Sách phát triển bản thân (tên gốc "Awaken the Giant Within"). Gáy đỏ, phần trên xanh đậm.', where: `${C2}, hốc đen, phía phải hàng sách.`, photos: ['n064'] },

  // ---------------- Cột 3 ----------------
  k3: {
    name: C3, cat: 'furniture',
    effect: 'Cột tủ âm tường trắng có hốc đen, cất quà tặng và đồ nhận diện thương hiệu Xbrain: bảng cầm tay chụp ảnh sự kiện, túi giấy, hộp quà (bình giữ nhiệt, sạc dự phòng, quạt cầm tay). Hốc đen để sách và một bông hoa hướng dương.',
    usage: 'Quà tặng và đồ sự kiện: lấy ra dùng cho khách/sự kiện thì báo người phụ trách để cập nhật số lượng.',
    where: 'Cột tủ thứ 3 của dãy tủ âm tường trắng (có hốc đen).',
    photos: ['n065', 'n056', 'n150'],
  },
  k3_s1: {
    name: 'Ngăn 1 (sát sàn): hộp quà đen dạng ngăn kéo', cat: 'container', unsure: true,
    effect: 'Các hộp quà đen dạng ngăn kéo xếp chồng (ảnh n065, phần dưới). Chưa rõ ngăn chính xác và bên trong hộp đã có quà hay còn trống.',
    where: `${C3}, ngăn 1 sát sàn (vị trí ước lượng).`, photos: ['n065'],
  },
  k3_s2: {
    name: 'Ngăn 2: hộp quà đã đóng gói (bình giữ nhiệt, quạt cầm tay)', cat: 'container', unsure: true,
    effect: 'Hai hộp quà đen: một hộp có bình giữ nhiệt cam và sạc dự phòng, một hộp có quạt cầm tay. Ngăn chính xác là ước lượng.',
    where: `${C3}, ngăn 2 (vị trí ước lượng).`, photos: ['n063', 'n059'],
  },
  k3_niche: {
    name: 'Hốc trưng bày cột 3: sách và hoa hướng dương', cat: 'container',
    effect: 'Hốc nền đen không cánh, xếp một hàng sách phát triển bản thân (nhiều cuốn của Rhonda Byrne) kèm một bông hoa hướng dương trang trí phía trước.',
    where: `${C3}, hốc đen giữa cột.`, photos: ['n032', 'n061', 'n150', 'n151'],
  },
  k3_s3: {
    name: 'Ngăn 3: túi giấy đen Xbrain', cat: 'container',
    effect: 'Túi giấy đen quai dây: loại in logo Xbrain màu cam và loại in "Xbrain · aws · techX" chữ trắng.',
    where: `${C3}, ngăn 3 (ngay trên hốc đen).`, photos: ['n060', 'n058'],
  },
  k3_s4: {
    name: 'Ngăn 4: hộp quà đen xếp đứng và túi vải xanh', cat: 'container',
    effect: 'Một hàng hộp quà đen xếp đứng và một túi vải màu xanh dương in hình vẽ.',
    where: `${C3}, ngăn 4.`, photos: ['n065'],
  },
  k3_s5: {
    name: 'Ngăn 5 (trên cùng): bảng cầm tay chụp ảnh sự kiện', cat: 'container',
    effect: 'Chồng bảng cầm tay (bảng formex cắt hình, có tay cầm) nằm phẳng, dùng làm đạo cụ chụp ảnh trong sự kiện.',
    where: `${C3}, ngăn trên cùng.`, photos: ['n056', 'n065'],
  },
  k3_drawerboxes: {
    name: 'Hộp quà đen dạng ngăn kéo', cat: 'brand', unsure: true,
    effect: 'Hộp giấy cứng màu đen nhám, kiểu ngăn kéo trượt, xếp chồng. Chưa mở ra xem nên không biết bên trong có quà hay là hộp trống dự phòng.',
    qty: 'khoảng 3–4 hộp (ước lượng)', where: `${C3}, ngăn 1 sát sàn.`, photos: ['n065'],
  },
  k3_gift_bottle: {
    name: 'Hộp quà: bình giữ nhiệt Xbrain + sạc dự phòng', cat: 'brand',
    effect: 'Hộp quà đen nắp rời, lót xốp đen, bên trong có bình giữ nhiệt màu cam in chữ Xbrain, sạc dự phòng màu đen in Xbrain và một dây sạc USB.',
    usage: 'Quà tặng cho khách, đối tác hoặc nhân sự; lấy ra thì báo người phụ trách quà tặng.',
    where: `${C3}, ngăn 2, bên trái.`, photos: ['n063', 'n066'],
  },
  k3_bottle: {
    name: 'Bình giữ nhiệt cam logo Xbrain', cat: 'brand',
    effect: 'Bình giữ nhiệt thân màu cam, nắp inox có quai xách, in chữ "Xbrain" màu trắng dọc thân bình.',
    usage: 'Dùng đựng nước nóng/lạnh; rửa sạch trước khi dùng lần đầu.',
    where: `${C3}, ngăn 2, trong hộp quà bình giữ nhiệt.`, photos: ['n063', 'n066'],
  },
  k3_powerbank: {
    name: 'Sạc dự phòng USAMS 10000 mAh (in logo Xbrain)', cat: 'brand',
    effect: 'Sạc dự phòng màu đen, mặt trên in chữ Xbrain màu cam, cạnh in "10000" và "Fast charge – Power bank", hãng USAMS. Kèm một dây sạc USB ngắn.',
    usage: 'Sạc đầy trước khi tặng hoặc dùng; không để gần nguồn nhiệt.',
    where: `${C3}, ngăn 2, trong hộp quà bình giữ nhiệt.`, photos: ['n063', 'n066'],
  },
  k3_gift_fan: {
    name: 'Hộp quà: quạt cầm tay Xbrain', cat: 'brand',
    effect: 'Hộp quà đen lót xốp, bên trong có quạt cầm tay (đầu quạt tròn màu trắng xám, thân trắng in chữ Xbrain cam), một dây sạc và tờ hướng dẫn sử dụng. Đi kèm túi giấy đen in "Xbrain · aws · techX".',
    where: `${C3}, ngăn 2, bên phải.`, photos: ['n059', 'n062'],
  },
  k3_fan: {
    name: 'Quạt cầm tay Xbrain', cat: 'brand',
    effect: 'Quạt mini cầm tay, đầu quạt tròn, thân màu trắng có phần đen, in chữ "Xbrain" màu cam; sạc lại bằng dây USB đi kèm.',
    usage: 'Sạc đầy trước khi dùng; đọc tờ hướng dẫn trong hộp.',
    where: `${C3}, ngăn 2, trong hộp quà quạt cầm tay.`, photos: ['n059', 'n062'],
  },
  k3_fan_card: {
    name: 'Dây sạc và tờ hướng dẫn của quạt', cat: 'brand', unsure: true,
    effect: 'Dây sạc USB ngắn màu đen và tờ hướng dẫn sử dụng in trên giấy trắng, đặt trong ô xốp cạnh quạt. Chữ trên tờ hướng dẫn không đọc rõ.',
    where: `${C3}, ngăn 2, trong hộp quà quạt cầm tay.`, photos: ['n059'],
  },
  k3_bag_xbrain: {
    name: 'Túi giấy đen logo Xbrain cam', cat: 'brand',
    effect: 'Túi giấy cứng màu đen nhám, quai dây xoắn đen, mặt trước in logo chữ "Xbrain" màu cam. Dùng đựng quà tặng.',
    qty: 'khoảng 4–6 túi (ước lượng theo ảnh)', where: `${C3}, ngăn 3, bên trái.`, photos: ['n060', 'n056'],
  },
  k3_bag_awstx: {
    name: 'Túi giấy đen "Xbrain · aws · techX"', cat: 'brand',
    effect: 'Túi giấy đen nhám, quai dây xoắn trắng, in chữ trắng "Xbrain  aws  techX" (logo đồng thương hiệu). Dùng đựng hộp quà quạt cầm tay hoặc quà cho đối tác.',
    qty: 'chưa đếm được', where: `${C3}, ngăn 3, bên phải.`, photos: ['n058', 'n062'],
  },
  k3_giftrow: {
    name: 'Hàng hộp quà đen xếp đứng', cat: 'brand', unsure: true,
    effect: 'Khoảng 5–6 hộp giấy cứng màu đen xếp đứng thành hàng. Không có chữ in nhìn thấy được; chưa rõ bên trong.',
    qty: 'khoảng 5–6 hộp', where: `${C3}, ngăn 4, bên trái.`, photos: ['n065'],
  },
  k3_tote: {
    name: 'Túi vải màu xanh dương in hình vẽ', cat: 'brand', unsure: true,
    effect: 'Túi vải viền và quai màu xanh dương, mặt túi trắng in hình vẽ nét xanh, thấy một phần chữ "techX". Chưa đọc được hết chữ trên túi.',
    where: `${C3}, ngăn 4, bên phải.`, photos: ['n065'],
  },
  k3_boards: {
    name: 'Chồng bảng cầm tay chụp ảnh (sự kiện)', cat: 'brand',
    effect: 'Nhiều tấm bảng formex trắng cắt theo hình chữ, in khẩu hiệu sự kiện của Xbrain, xếp chồng nằm phẳng.',
    qty: 'khoảng 8–10 tấm (ước lượng)', where: `${C3}, ngăn trên cùng, bên trái.`, photos: ['n056', 'n057'],
  },
  k3_board_aws: {
    name: 'Bảng cầm tay "Xbrain x AWS Accelerator Internship Program 2026"', cat: 'brand',
    effect: 'Bảng cầm tay nền trắng, in "Xbrain x aws", dải đen chữ "Accelerator", ô cam "2026" và dòng "Intership Program" (trên bảng in đúng như vậy, thiếu chữ n). Dùng chụp ảnh tại chương trình thực tập Accelerator 2026.',
    where: `${C3}, ngăn trên cùng, nằm trên chồng bảng.`, photos: ['n054', 'n057'],
  },
  k3_board_grow: {
    name: 'Bảng cầm tay "Grow with Xbrain"', cat: 'brand',
    effect: 'Bảng cầm tay nền trắng, chữ "Grow with" màu xám đậm, chữ "Xbrain" màu cam, kèm ngôi sao cam và biểu đồ cột tăng trưởng màu hồng tím.',
    where: `${C3}, ngăn trên cùng, bên phải.`, photos: ['n055', 'n057'],
  },
  k3_books: {
    name: 'Hàng sách phát triển bản thân (hốc cột 3)', cat: 'book',
    effect: 'Khoảng 12 cuốn sách đứng hàng. Đọc được trên gáy: Người hùng, Bí mật, The Magic, Sức mạnh (Rhonda Byrne), Nói chuyện là bản năng – giữ miệng là tu dưỡng – im lặng là trí tuệ, Cuộc cách mạng trong chạy bộ, Nghệ thuật Kaizen tuyệt vời của Toyota, Pioneers (Huawei Stories), OSHO – Trưởng thành, Đạo lý người xưa, Hiểu người để dùng người. Có một cuốn gáy đỏ chỉ đọc được một phần tên.',
    usage: 'Sách chung của văn phòng: mượn đọc tự do, đọc xong trả về đúng hốc.',
    qty: 'khoảng 12 cuốn', where: `${C3}, hốc đen.`, photos: ['n032', 'n061'],
  },
  k3_book_hero: { name: 'Sách "Người hùng" – Rhonda Byrne', cat: 'book', effect: 'Sách truyền cảm hứng của tác giả "Bí mật". Bìa và gáy tông đỏ cam, có logo chữ S.', where: `${C3}, hốc đen, cuốn đầu bên trái.`, photos: ['n061', 'n032'] },
  k3_book_talk: { name: 'Sách "Nói chuyện là bản năng, giữ miệng là tu dưỡng, im lặng là trí tuệ" – Trương Tiếu Hằng', cat: 'book', effect: 'Sách kỹ năng giao tiếp. Gáy màu đỏ, chữ trắng.', where: `${C3}, hốc đen, gần đầu hàng.`, photos: ['n061'] },
  k3_book_pioneers: { name: 'Sách "Pioneers" (Huawei Stories) – Tian Tao, Yin Zhifeng', cat: 'book', effect: 'Sách kể chuyện những người đi đầu ở Huawei. Gáy trắng, chữ PIONEERS màu xanh dương.', where: `${C3}, hốc đen, giữa hàng.`, photos: ['n061'] },
  k3_book_osho: { name: 'Sách "Trưởng thành" (Maturity) – OSHO', cat: 'book', effect: 'Sách chiêm nghiệm về sự trưởng thành nội tâm. Gáy trắng, dải xanh ngọc chữ "Maturity".', where: `${C3}, hốc đen, giữa hàng.`, photos: ['n061'] },
  k3_book_secret: { name: 'Sách "Bí mật" – Rhonda Byrne', cat: 'book', effect: 'Sách nổi tiếng về luật hấp dẫn. Gáy nâu sẫm, có logo chữ S.', where: `${C3}, hốc đen, phía phải hàng.`, photos: ['n061', 'n032'] },
  k3_sunflower: {
    name: 'Hoa hướng dương trang trí', cat: 'other', unsure: true,
    effect: 'Một bông hoa hướng dương vàng nhị đen đặt trước hàng sách để trang trí. Nhìn ảnh có vẻ là hoa giả (hoa vải), chưa chắc chắn.',
    where: `${C3}, hốc đen, phía trước hàng sách.`, photos: ['n032', 'n061', 'n150'],
  },
};

// =====================================================================
export function build(ctx) {
  const { THREE, B, TX, MOBILE } = ctx;
  const HEAD = ctx.HEAD;
  const SEG = MOBILE ? 10 : 18;
  const T = (x, s, X, Y, o) => TX.txt(x, s, X, Y, o);
  const mat = (o) => B.lambert(o);
  const pb = (dims, faces, bg, cell = 256) => B.printedBox(dims, faces, bg, MOBILE ? Math.min(cell, 128) : cell);
  const solid = (W, H, x, c) => { x.fillStyle = c; x.fillRect(0, 0, W, H); };
  const P = Math.PI, P2 = P / 2;
  const add = (id, obj, parent, home, exp, opts) => { const n = ctx.node(id, obj, parent, opts); ctx.place(n, home, exp); return n; };
  const group = (...ms) => { const g = new THREE.Group(); ms.forEach((m) => g.add(m)); return g; };

  // Các cột
  ctx.wallColumn('k1', C1);
  ctx.wallColumn('k2', C2);
  ctx.wallColumn('k3', C3);

  // ================= Cột 1: thiết bị mạng & cáp =================
  const ugreenFaces = {
    top: (x, W, H) => {
      solid(W, H, x, '#f6f6f2');
      x.fillStyle = '#0b7a3e'; x.fillRect(0, H * 0.94, W, H * 0.06);
      T(x, 'UGREEN', W / 2, H * 0.24, { size: W * 0.09, color: '#0b6a36', align: 'center' });
      T(x, 'DELUXE COMPUTER', W / 2, H * 0.48, { size: W * 0.06, weight: 500, color: '#1f4a33', align: 'center' });
      T(x, 'CABLE', W / 2, H * 0.64, { size: W * 0.16, weight: 800, color: '#0b6a36', align: 'center' });
      x.fillStyle = '#ece8dc'; x.fillRect(W * 0.06, H * 0.05, W * 0.24, H * 0.12);
      T(x, '25M HDMI', W * 0.18, H * 0.13, { size: W * 0.035, color: '#333', align: 'center' });
    },
    side: (x, W, H) => {
      solid(W, H, x, '#f6f6f2'); x.fillStyle = '#0b7a3e'; x.fillRect(0, H * 0.45, W, H * 0.55);
      T(x, 'HDMI', W * 0.06, H * 0.86, { size: H * 0.32, color: '#fff' });
      T(x, 'UGREEN', W * 0.94, H * 0.36, { size: H * 0.26, color: '#0b6a36', align: 'right' });
    },
  };
  const UG = [0.33, 0.09, 0.33];
  add('k1_ugreen2', pb(UG, ugreenFaces, '#f6f6f2'), 'k1_s1', [-0.27, 0, -0.02], [-0.62, 0, 0.6, 0, 0.15, 0]);
  add('k1_ugreen1', pb(UG, ugreenFaces, '#f6f6f2'), 'k1_s1', [-0.27, 0.09, -0.02, 0, 0.04, 0], [-0.2, 0, 0.62, 0, -0.1, 0], { container: true });
  const coil = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.022, 8, SEG * 2), mat({ color: 0x1b1b1d }));
  coil.rotation.x = P2;
  ctx.inner(add('k1_hdmi_coil', group(coil), 'k1_ugreen1', [0, 0.02, 0], [0, 0, 0.36]));

  const unifiFaces = {
    top: (x, W, H) => {
      solid(W, H, x, '#d9c9a8');
      x.fillStyle = '#f7f5f0'; x.beginPath(); x.arc(W / 2, H / 2, W * 0.34, 0, 7); x.fill();
      x.strokeStyle = '#c9ae7c'; x.lineWidth = W * 0.02; x.beginPath(); x.arc(W / 2, H / 2, W * 0.12, 0, 7); x.stroke();
    },
    side: (x, W, H) => {
      solid(W, H, x, '#d9c9a8');
      T(x, 'UniFi', W * 0.5, H * 0.7, { size: H * 0.5, weight: 600, color: '#ffffff', align: 'center', family: HEAD });
    },
  };
  const UNI = [0.24, 0.065, 0.24];
  const uniTop = pb(UNI, unifiFaces, '#d9c9a8');
  const uniLow = new THREE.Mesh(uniTop.geometry, uniTop.material);
  const uniMid = new THREE.Mesh(uniTop.geometry, uniTop.material);
  uniLow.position.set(0.005, 0, 0.004); uniMid.position.set(-0.004, 0.065, -0.003); uniTop.position.set(0, 0.13, 0);
  add('k1_unifi', group(uniLow, uniMid, uniTop), 'k1_s1', [0.22, 0, -0.03], [0.42, 0, 0.6, 0, -0.2, 0], { container: true });
  const poeFaces = {
    top: (x, W, H) => { solid(W, H, x, '#aebdcc'); T(x, 'PoE', W * 0.12, H * 0.62, { size: H * 0.35, color: '#5e6f80' }); x.fillStyle = 'rgba(255,255,255,0.35)'; x.fillRect(0, 0, W, H * 0.18); },
    side: (x, W, H) => solid(W, H, x, '#aebdcc'),
  };
  ctx.inner(add('k1_poe', pb([0.11, 0.032, 0.06], poeFaces, '#aebdcc', 128), 'k1_unifi', [0, 0.14, 0], [0, 0, 0.3, 0, 0.2, 0]));

  const kraft = '#c69c6d';
  const meander = (x, X0, W, H, s) => {
    x.strokeStyle = '#3d2c1f'; x.lineWidth = s * 0.14; x.fillStyle = '#3d2c1f';
    for (let gx = X0; gx < X0 + W; gx += s) for (let gy = 0; gy < H; gy += s) {
      x.strokeRect(gx + s * 0.15, gy + s * 0.15, s * 0.7, s * 0.7);
      x.fillRect(gx + s * 0.4, gy + s * 0.4, s * 0.2, s * 0.2);
    }
  };
  const routerFaces = {
    top: (x, W, H) => {
      solid(W, H, x, kraft); meander(x, W * 0.64, W * 0.36, H, H / 5);
      x.fillStyle = '#3d2c1f'; x.fillRect(W * 0.05, H * 0.72, H * 0.12, H * 0.12);
      T(x, 'mikrotik', W * 0.05 + H * 0.16, H * 0.83, { size: H * 0.13, color: '#3d2c1f' });
    },
    side: (x, W, H) => { solid(W, H, x, kraft); meander(x, W * 0.64, W * 0.36, H, H / 2); },
  };
  add('k1_router', pb([0.3, 0.055, 0.15], routerFaces, kraft), 'k1_s2', [-0.24, 0, 0.02, 0, 0.05, 0], [-0.4, 0, 0.6, 0, 0.1, 0], { container: true });
  const devFaces = {
    top: (x, W, H) => {
      solid(W, H, x, '#3c3f43');
      x.fillStyle = '#2a2c2f'; for (let i = 0; i < 9; i++) x.fillRect(W * (0.06 + i * 0.1), H * 0.04, W * 0.05, H * 0.08);
      x.strokeStyle = '#555a60'; x.lineWidth = W * 0.01; x.strokeRect(W * 0.2, H * 0.25, W * 0.72, H * 0.6);
    },
    side: (x, W, H) => { solid(W, H, x, '#33363a'); x.fillStyle = '#1e2022'; for (let i = 0; i < 6; i++) x.fillRect(W * (0.1 + i * 0.13), H * 0.3, W * 0.08, H * 0.4); },
  };
  ctx.inner(add('k1_router_dev', pb([0.17, 0.03, 0.115], devFaces, '#3c3f43', 128), 'k1_router', [0.05, 0.01, 0], [-0.14, 0, 0.3]));
  ctx.inner(add('k1_router_psu', group(B.plainBox(0.055, 0.04, 0.07, 0x1c1c1e)), 'k1_router', [-0.1, 0.01, 0], [0.06, 0, 0.3, 0, 0.3, 0]));
  const lan = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.004, 5, SEG * 2), mat({ color: 0x1f6fd6 }));
  lan.rotation.x = P2;
  ctx.inner(add('k1_lan_blue', group(lan), 'k1_router', [0.03, 0.04, 0], [0.22, 0, 0.3]));

  const fptFaces = {
    top: (x, W, H) => {
      solid(W, H, x, '#b98d5f');
      x.save(); x.translate(W * 0.2, H * 0.66); x.transform(1, 0, -0.25, 1, 0, 0);
      T(x, 'FPT', 0, 0, { size: H * 0.42, weight: 900, color: '#1d1d1d', family: HEAD }); x.restore();
      T(x, 'Telecom', W * 0.63, H * 0.66, { size: H * 0.16, weight: 600, color: '#1d1d1d' });
      x.fillStyle = '#f4f1ea'; x.fillRect(W * 0.04, H * 0.08, W * 0.1, H * 0.84);
    },
    side: (x, W, H) => solid(W, H, x, '#b98d5f'),
  };
  add('k1_fpt', pb([0.21, 0.065, 0.13], fptFaces, '#b98d5f'), 'k1_s2', [0.2, 0, 0.03, 0, -0.06, 0], [0.4, 0, 0.62, 0, -0.1, 0]);

  // ================= Cột 2: giấy A4 + sách =================
  const lime = '#bcd63a', dkg = '#1f5d3a';
  const cartonFaces = {
    top: (x, W, H) => {
      solid(W, H, x, '#a9c232');
      x.fillStyle = '#a7d36b'; x.beginPath(); x.ellipse(W * 0.4, H * 0.78, W * 0.34, H * 0.18, -0.1, 0, 7); x.fill();
      x.fillStyle = '#d23a2a'; x.beginPath(); x.ellipse(W * 0.48, H * 0.42, W * 0.36, H * 0.3, 0.2, 0, 7); x.fill();
      x.strokeStyle = '#b02a20'; x.lineWidth = W * 0.02; x.beginPath(); x.moveTo(W * 0.3, H * 0.5); x.quadraticCurveTo(W * 0.7, H * 0.3, W * 0.9, H * 0.7); x.stroke();
    },
    front: (x, W, H) => {
      solid(W, H, x, lime);
      T(x, 'APP', W * 0.06, H * 0.55, { size: H * 0.12, weight: 800, color: dkg });
      x.fillStyle = dkg; x.beginPath(); x.moveTo(W * 0.6, H); x.lineTo(W * 0.72, H * 0.5); x.lineTo(W, H * 0.5); x.lineTo(W, H); x.fill();
      T(x, 'A4', W * 0.86, H * 0.44, { size: H * 0.18, weight: 800, color: dkg, align: 'center' });
      T(x, '70', W * 0.86, H * 0.8, { size: H * 0.22, weight: 800, color: '#fff', align: 'center' });
      T(x, 'GSM · 5x500 SHEETS', W * 0.86, H * 0.93, { size: H * 0.06, color: '#fff', align: 'center' });
    },
    side: (x, W, H) => { solid(W, H, x, lime); T(x, 'A4', W * 0.5, H * 0.6, { size: H * 0.25, weight: 800, color: dkg, align: 'center' }); },
  };
  add('k2_a4carton', pb([0.43, 0.27, 0.3], cartonFaces, lime), 'k2_s1', [0.2, 0, 0, 0, -0.05, 0], [0.3, 0, 0.62], { container: true });
  ctx.inner(add('k2_mesh_red', group(B.blob(0.12, 0.05, 0.09, mat({ color: 0xd8322a }))), 'k2_a4carton', [0.05, 0.2, 0], [-0.14, 0, 0.36]));
  ctx.inner(add('k2_mesh_green', group(B.blob(0.12, 0.04, 0.08, mat({ color: 0x9fd05a }))), 'k2_a4carton', [-0.05, 0.15, 0], [0.16, 0, 0.36]));

  const reamBand = (x, Y, W, h) => {
    x.fillStyle = lime; x.fillRect(0, Y, W, h);
    x.fillStyle = dkg; x.fillRect(W * 0.72, Y, W * 0.28, h);
    x.strokeStyle = 'rgba(0,0,0,0.25)'; x.lineWidth = 2; x.strokeRect(0, Y, W, h);
    T(x, 'IK plus', W * 0.12, Y + h * 0.72, { size: h * 0.55, weight: 800, color: dkg });
    T(x, 'A4 70', W * 0.86, Y + h * 0.7, { size: h * 0.42, weight: 800, color: '#fff', align: 'center' });
  };
  const ikFaces = {
    front: (x, W, H) => { for (let i = 0; i < 3; i++) reamBand(x, i * H / 3, W, H / 3); },
    top: (x, W, H) => {
      solid(W, H, x, lime); x.fillStyle = dkg; x.fillRect(W * 0.72, 0, W * 0.28, H);
      T(x, 'IK plus', W * 0.36, H * 0.6, { size: H * 0.3, weight: 800, color: dkg, align: 'center' });
      T(x, '70', W * 0.86, H * 0.6, { size: H * 0.28, weight: 800, color: '#fff', align: 'center' });
    },
    side: (x, W, H) => { for (let i = 0; i < 3; i++) { x.fillStyle = i % 2 ? '#c6de4a' : lime; x.fillRect(0, i * H / 3, W, H / 3); } T(x, 'IK plus', W * 0.5, H * 0.6, { size: H * 0.2, color: dkg, align: 'center' }); },
  };
  add('k2_ikplus', pb([0.297, 0.15, 0.21], ikFaces, lime), 'k2_s2', [0.24, 0, 0.0, 0, -0.04, 0], [0.38, 0, 0.62, 0, -0.15, 0]);
  const formFaces = {
    top: (x, W, H) => {
      solid(W, H, x, '#f2c4cf');
      x.fillStyle = '#ef7d2d'; x.fillRect(0, H * 0.82, W, H * 0.18);
      x.fillStyle = '#ffffff'; for (let i = 0; i < 18; i++) { x.beginPath(); x.arc(W * 0.03, H * (0.04 + i * 0.044), W * 0.01, 0, 7); x.fill(); x.beginPath(); x.arc(W * 0.97, H * (0.04 + i * 0.044), W * 0.01, 0, 7); x.fill(); }
      x.strokeStyle = '#c98a99'; x.lineWidth = 1.5; for (let i = 1; i < 12; i++) { x.beginPath(); x.moveTo(W * 0.1, H * i * 0.065); x.lineTo(W * 0.9, H * i * 0.065); x.stroke(); }
    },
    side: (x, W, H) => { solid(W, H, x, '#f2c4cf'); x.fillStyle = '#ef7d2d'; x.fillRect(0, H * 0.6, W, H * 0.4); },
  };
  const forms = pb([0.3, 0.035, 0.24], formFaces, '#f2c4cf', 192); forms.position.y = 0.012;
  add('k2_forms', group(B.plainBox(0.31, 0.012, 0.25, 0x1e2f5c), forms), 'k2_s2', [-0.22, 0, 0.0, 0, 0.08, 0], [-0.35, 0, 0.62]);

  // ---------- Sách: atlas gáy sách (1 texture/hốc), hàng sách gộp 1 mesh, vài cuốn tiêu biểu tách riêng ----------
  function bookShelf(prefix, niche, list, x0, zFront) {
    const N = list.length, W = 512, H = 512, SW = W / N;
    const [c, x] = TX.canvas(W, H);
    x.fillStyle = '#efe6cf'; x.fillRect(0, 0, W, H);
    list.forEach((b, i) => {
      const X = i * SW;
      x.fillStyle = b.bg; x.fillRect(X, 0, SW, 492);
      if (b.band) { x.fillStyle = b.band; x.fillRect(X, b.bandY || 0, SW, b.bandH || 90); }
      x.save(); x.translate(X + SW / 2, 10); x.rotate(P2);
      const fs = Math.min(SW * 0.55, 22);
      if (b.a) T(x, b.a, 4, 0, { size: fs * 0.6, weight: 600, color: b.afg || b.fg, base: 'middle', maxW: 110 });
      T(x, b.t, b.a ? 122 : 12, 0, { size: fs, weight: 800, color: b.fg, base: 'middle', maxW: b.a ? 330 : 440, family: HEAD });
      x.restore();
    });
    const m = mat({ map: TX.toTex(c) });
    const geoOf = (b, i) => {
      const g = new THREE.BoxGeometry(b.w, b.h, b.d);
      g.translate(0, b.h / 2, 0);
      const uv = g.attributes.uv;
      const rect = (fi, X0, Y0, X1, Y1) => { for (let k = 0; k < 4; k++) uv.setXY(fi * 4 + k, ((k & 1) ? X1 : X0) / W, 1 - ((k < 2) ? Y0 : Y1) / H); };
      const X0 = i * SW + 1, X1 = (i + 1) * SW - 1;
      rect(4, X0, 0, X1, 470);                                   // gáy (+z)
      rect(0, X0, 474, X1, 488); rect(1, X0, 474, X1, 488);     // bìa hai bên
      rect(2, X0, 498, X1, 510); rect(3, X0, 498, X1, 510); rect(5, X0, 498, X1, 510); // ruột giấy
      return g;
    };
    const rowGeos = [], feats = [];
    let xc = x0;
    list.forEach((b, i) => {
      const cx = xc + b.w / 2; xc += b.w + 0.002;
      const g = geoOf(b, i);
      const z = zFront - b.d / 2;
      if (b.id) feats.push({ b, g, cx, z });
      else { g.translate(cx, 0, z); rowGeos.push(g); }
    });
    const row = new THREE.Mesh(mergeGeometries(rowGeos), m);
    row.castShadow = true; row.receiveShadow = true; row.userData.xkeep = true;
    const rn = ctx.node(`${prefix}_books`, group(row), niche, { container: true });
    ctx.placeRaw(rn, [0, 0, 0], [0, 0, 0]);
    const nf = feats.length;
    feats.forEach((f, k) => {
      const bm = new THREE.Mesh(f.g, m); bm.castShadow = true; bm.userData.xkeep = true;
      const bn = ctx.node(f.b.id, group(bm), `${prefix}_books`);
      const ex = (k - (nf - 1) / 2) * 0.17;
      ctx.placeRaw(bn, [f.cx, 0, f.z], [ex, 0.06, 0.45, 0, -ex * 0.6, 0]);
    });
  }
  // k2: ảnh n064 (thứ tự từ trái sang theo ảnh)
  bookShelf('k2', 'k2_niche', [
    { t: 'NGƯỜI DÁM CHO ĐI', a: 'Bob Burg', bg: '#1f5a3c', fg: '#f4f0e0', w: 0.022, h: 0.205, d: 0.14 },
    { t: 'đúng việc', a: 'Giản Tư Trung', bg: '#f4f2ec', fg: '#2a2a2a', w: 0.03, h: 0.235, d: 0.155 },
    { id: 'k2_book_smiles', t: 'TINH THẦN TỰ LỰC', a: 'SAMUEL SMILES', bg: '#3a2d29', fg: '#f2c230', afg: '#fff', w: 0.032, h: 0.24, d: 0.16 },
    { id: 'k2_book_four', t: 'the four · TỨ ĐẠI QUYỀN LỰC', a: 'Scott Galloway', bg: '#f3f1ec', fg: '#2a2a2a', w: 0.03, h: 0.235, d: 0.155, band: '#1d6fc9', bandY: 440, bandH: 40 },
    { t: 'KHÔNG GIỚI HẠN', a: 'Joe Vitale', bg: '#1f5450', fg: '#ffffff', w: 0.024, h: 0.205, d: 0.14 },
    { id: 'k2_book_covey', t: '7 THÓI QUEN CỦA BẠN TRẺ THÀNH ĐẠT', a: 'SEAN COVEY', bg: '#d8392b', fg: '#ffffff', w: 0.028, h: 0.205, d: 0.14 },
    { t: 'VỊ TU SĨ bán chiếc Ferrari', a: 'ROBIN SHARMA', bg: '#f4f3ef', fg: '#c0392b', afg: '#ffffff', w: 0.025, h: 0.205, d: 0.14, band: '#4f8fa8', bandY: 0, bandH: 120 },
    { id: 'k2_book_babylon', t: 'Người giàu có nhất thành Babylon', a: 'GEORGE S. CLASON', bg: '#f2b533', fg: '#3a2a10', w: 0.022, h: 0.2, d: 0.14 },
    { t: 'DẤN THÂN', a: 'SHERYL SANDBERG', bg: '#f4f2ee', fg: '#c0392b', afg: '#444', w: 0.022, h: 0.2, d: 0.14 },
    { t: '20 PHÚT · Lập kế hoạch kinh doanh', bg: '#ef6b2a', fg: '#ffffff', w: 0.016, h: 0.19, d: 0.13 },
    { t: 'NHÀ LÃNH ĐẠO THIỀN', bg: '#f5f2ec', fg: '#333333', w: 0.03, h: 0.235, d: 0.155, band: '#c48fb0', bandY: 440, bandH: 50 },
    { id: 'k2_book_robbins', t: 'ĐÁNH THỨC CON NGƯỜI PHI THƯỜNG', a: 'ANTHONY ROBBINS', bg: '#d83a26', fg: '#ffffff', w: 0.034, h: 0.235, d: 0.155, band: '#1f2c4a', bandY: 0, bandH: 120 },
    { t: 'TRÍ TUỆ CỦA NGƯỜI XƯA', a: 'Dương Thu Ái', bg: '#e1c08e', fg: '#5b3b1a', w: 0.024, h: 0.215, d: 0.145 },
    { t: 'CỔ HỌC TINH HOA', a: 'Ôn Như N.V. Ngọc', bg: '#2a4f9a', fg: '#ffffff', w: 0.028, h: 0.22, d: 0.145 },
  ], -0.43, 0.16);

  // k3: ảnh n032/n061 (từ trái sang)
  bookShelf('k3', 'k3_niche', [
    { id: 'k3_book_hero', t: 'NGƯỜI HÙNG', a: 'RHONDA BYRNE', bg: '#c9461f', fg: '#ffffff', w: 0.03, h: 0.215, d: 0.15 },
    { t: 'Sách gáy đỏ', bg: '#e2412b', fg: '#ffffff', w: 0.02, h: 0.205, d: 0.14 },
    { id: 'k3_book_talk', t: 'NÓI CHUYỆN LÀ BẢN NĂNG…', a: 'TRƯƠNG TIẾU HẰNG', bg: '#cf2f2c', fg: '#ffffff', w: 0.028, h: 0.215, d: 0.145 },
    { t: 'CUỘC CÁCH MẠNG TRONG CHẠY BỘ', a: 'N. ROMANOV', bg: '#8d8a86', fg: '#ffffff', w: 0.026, h: 0.235, d: 0.155 },
    { t: 'NGHỆ THUẬT KAIZEN CỦA TOYOTA', a: 'Y. WAKAMATSU', bg: '#f3f1ef', fg: '#333333', afg: '#ffffff', w: 0.022, h: 0.24, d: 0.155, band: '#6c5fbf', bandY: 0, bandH: 120 },
    { id: 'k3_book_pioneers', t: 'PIONEERS', a: 'HUAWEI STORIES', bg: '#f5f6f8', fg: '#1f78c8', afg: '#666', w: 0.026, h: 0.235, d: 0.155 },
    { id: 'k3_book_osho', t: 'Maturity · Trưởng thành', a: 'OSHO', bg: '#f5f5f2', fg: '#ffffff', afg: '#222', w: 0.022, h: 0.215, d: 0.145, band: '#1f9bb0', bandY: 110, bandH: 330 },
    { id: 'k3_book_secret', t: 'BÍ MẬT', a: 'RHONDA BYRNE', bg: '#3b2a26', fg: '#f0e6d0', w: 0.022, h: 0.205, d: 0.14 },
    { t: 'The MAGIC', a: 'RHONDA BYRNE', bg: '#6b3a26', fg: '#f6e7c8', w: 0.024, h: 0.205, d: 0.14 },
    { t: 'SỨC MẠNH', a: 'RHONDA BYRNE', bg: '#c8282c', fg: '#ffffff', w: 0.02, h: 0.205, d: 0.14 },
    { t: 'ĐẠO LÝ NGƯỜI XƯA', a: 'Dương Thu Ái', bg: '#4a2a2c', fg: '#e8d9c8', w: 0.024, h: 0.21, d: 0.145, band: '#e0722e', bandY: 0, bandH: 70 },
    { t: 'HIỂU NGƯỜI ĐỂ DÙNG NGƯỜI', a: 'Dương Thu Ái', bg: '#38383a', fg: '#ececec', w: 0.022, h: 0.215, d: 0.145 },
  ], -0.36, 0.14);

  // Hoa hướng dương (trước hàng sách, mặt hướng ra phòng)
  const [fc, fx] = TX.canvas(256, 256);
  fx.translate(128, 128);
  for (let i = 0; i < 22; i++) {
    fx.save(); fx.rotate(i * P * 2 / 22);
    fx.fillStyle = i % 2 ? '#f6c512' : '#ffd61f';
    fx.beginPath(); fx.ellipse(0, -78, 20, 48, 0, 0, 7); fx.fill(); fx.restore();
  }
  fx.fillStyle = '#2f2614'; fx.beginPath(); fx.arc(0, 0, 50, 0, 7); fx.fill();
  fx.fillStyle = '#5d7d2a'; fx.beginPath(); fx.arc(0, 0, 22, 0, 7); fx.fill();
  const flower = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.13), mat({ map: TX.toTex(fc), transparent: true, alphaTest: 0.3, side: THREE.DoubleSide }));
  flower.position.set(0, 0.075, 0); flower.rotation.x = -0.35; flower.userData.xkeep = true;
  const stem = B.plainBox(0.006, 0.02, 0.06, 0x3f6b2a); stem.userData.xkeep = true;
  add('k3_sunflower', group(stem, flower), 'k3_niche', [0.24, 0, 0.09, 0, -0.3, 0], [0.3, 0, 0.42, 0, -0.2, 0]);

  // ================= Cột 3: quà tặng & brand =================
  const blk = mat({ color: 0x1f2022 });
  const dGeo = new THREE.BoxGeometry(0.3, 0.1, 0.22); dGeo.translate(0, 0.05, 0);
  const d1 = new THREE.Mesh(dGeo, blk), d2 = new THREE.Mesh(dGeo, blk), d3 = new THREE.Mesh(dGeo, blk);
  d1.position.set(-0.16, 0, 0); d2.position.set(0.16, 0, 0.01); d3.position.set(-0.02, 0.1, -0.005);
  add('k3_drawerboxes', group(d1, d2, d3), 'k3_s1', [0, 0, 0], [0, 0, 0.6]);

  const lidFaces = {
    top: (x, W, H) => { solid(W, H, x, '#1e1f21'); x.strokeStyle = '#34353a'; x.lineWidth = W * 0.02; x.strokeRect(W * 0.03, H * 0.04, W * 0.94, H * 0.92); },
    side: (x, W, H) => { solid(W, H, x, '#1e1f21'); x.fillStyle = '#2c2d31'; x.fillRect(0, 0, W, H * 0.35); },
  };
  add('k3_gift_bottle', pb([0.32, 0.1, 0.24], lidFaces, '#1e1f21', 128), 'k3_s2', [-0.24, 0, 0.0], [-0.42, 0, 0.62], { container: true });
  const [bc, bx] = TX.canvas(256, 256);
  bx.fillStyle = '#f07a18'; bx.fillRect(0, 0, 256, 256);
  bx.save(); bx.translate(128, 40); bx.rotate(P2);
  T(bx, 'Xbrain', 0, 0, { size: 44, weight: 800, color: '#ffffff', base: 'middle', family: HEAD }); bx.restore();
  const bGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.2, SEG);
  bGeo.rotateY(P); bGeo.rotateZ(P2); bGeo.translate(0, 0.036, 0);
  const bottle = new THREE.Mesh(bGeo, mat({ map: TX.toTex(bc) }));
  const capGeo = new THREE.CylinderGeometry(0.026, 0.03, 0.035, SEG); capGeo.rotateZ(P2); capGeo.translate(-0.1175, 0.036, 0);
  const cap = new THREE.Mesh(capGeo, mat({ color: 0xbfc3c7 }));
  ctx.inner(add('k3_bottle', group(bottle, cap), 'k3_gift_bottle', [0, 0.02, -0.05], [-0.12, 0, 0.34, 0, 0.1, 0]));
  const pbFaces = {
    top: (x, W, H) => {
      solid(W, H, x, '#232427');
      T(x, 'Xbrain', W * 0.08, H * 0.42, { size: H * 0.3, weight: 800, color: OR, family: HEAD });
      T(x, 'USAMS', W * 0.92, H * 0.4, { size: H * 0.14, color: '#8a8c90', align: 'right' });
      T(x, '10000', W * 0.92, H * 0.88, { size: H * 0.24, weight: 800, color: '#6a6c70', align: 'right' });
    },
    side: (x, W, H) => solid(W, H, x, '#232427'),
  };
  ctx.inner(add('k3_powerbank', pb([0.14, 0.026, 0.07], pbFaces, '#232427', 128), 'k3_gift_bottle', [0, 0.02, 0.06], [0.14, 0, 0.34]));

  add('k3_gift_fan', pb([0.3, 0.08, 0.2], lidFaces, '#1e1f21', 128), 'k3_s2', [0.24, 0, 0.0, 0, -0.05, 0], [0.42, 0, 0.62], { container: true });
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.028, SEG), mat({ color: 0xcfd2d4 }));
  head.position.set(-0.08, 0.014, 0);
  const hFaces = {
    top: (x, W, H) => { solid(W, H, x, '#f3f3f1'); x.fillStyle = '#1e1f21'; x.fillRect(0, 0, W * 0.4, H); T(x, 'Xbrain', W * 0.95, H * 0.7, { size: H * 0.55, weight: 800, color: OR, align: 'right', family: HEAD }); },
    side: (x, W, H) => solid(W, H, x, '#f3f3f1'),
  };
  const handle = pb([0.12, 0.026, 0.035], hFaces, '#f3f3f1', 128); handle.position.set(0.03, 0, 0);
  ctx.inner(add('k3_fan', group(head, handle), 'k3_gift_fan', [0, 0.02, -0.02], [-0.1, 0, 0.32, 0, 0.15, 0]));
  const card = B.plainBox(0.07, 0.003, 0.09, 0xf5f2ec);
  const cbl = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.0025, 4, 12), mat({ color: 0x151515 }));
  cbl.rotation.x = P2; cbl.position.set(-0.06, 0.004, 0);
  ctx.inner(add('k3_fan_card', group(card, cbl), 'k3_gift_fan', [0.05, 0.02, 0.04], [0.14, 0, 0.32]));

  // Túi giấy đen
  const ropeMat = { dark: mat({ color: 0x111111 }), light: mat({ color: 0xeeeeee }) };
  const bagMesh = (faces, rope) => {
    const body = pb([0.24, 0.3, 0.1], faces, '#202124', 192);
    const h = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.003, 4, 12, P), rope);
    h.position.set(0, 0.3, 0.035);
    return group(body, h);
  };
  const bagSide = (x, W, H) => solid(W, H, x, '#202124');
  const xbFaces = { front: (x, W, H) => { solid(W, H, x, '#202124'); T(x, 'Xbrain', W / 2, H * 0.62, { size: W * 0.2, weight: 800, color: OR, align: 'center', family: HEAD }); }, side: bagSide, top: bagSide };
  const axFaces = {
    front: (x, W, H) => {
      solid(W, H, x, '#202124');
      T(x, 'Xbrain', W * 0.27, H * 0.42, { size: W * 0.1, weight: 800, color: '#fff', align: 'center', family: HEAD });
      T(x, 'aws', W * 0.52, H * 0.42, { size: W * 0.085, weight: 700, color: '#fff', align: 'center' });
      x.strokeStyle = '#fff'; x.lineWidth = W * 0.008; x.beginPath(); x.arc(W * 0.52, H * 0.4, W * 0.055, 0.5, P - 0.5); x.stroke();
      T(x, 'techX', W * 0.76, H * 0.42, { size: W * 0.1, weight: 800, color: '#fff', align: 'center' });
    }, side: bagSide, top: bagSide,
  };
  add('k3_bag_xbrain', bagMesh(xbFaces, ropeMat.dark), 'k3_s3', [-0.22, 0, 0.0], [-0.3, 0, 0.6]);
  add('k3_bag_awstx', bagMesh(axFaces, ropeMat.light), 'k3_s3', [0.2, 0, 0.0, 0, -0.06, 0], [0.3, 0, 0.6]);

  // Hàng hộp quà đen xếp đứng + túi vải xanh
  const lines = (x, W, H) => { x.fillStyle = '#0c0c0d'; for (let i = 1; i < 6; i++) x.fillRect(W * i / 6 - W * 0.006, 0, W * 0.012, H); };
  const rowFaces = {
    front: (x, W, H) => { solid(W, H, x, '#1d1e20'); lines(x, W, H); },
    top: (x, W, H) => { solid(W, H, x, '#26272a'); lines(x, W, H); },
    side: (x, W, H) => solid(W, H, x, '#1d1e20'),
  };
  add('k3_giftrow', pb([0.54, 0.3, 0.22], rowFaces, '#1d1e20', 192), 'k3_s4', [-0.18, 0, -0.01], [-0.3, 0, 0.62]);
  const toteFaces = {
    front: (x, W, H) => {
      solid(W, H, x, '#1f4fa0'); x.fillStyle = '#f4f6fa'; x.fillRect(W * 0.1, H * 0.12, W * 0.8, H * 0.82);
      x.strokeStyle = '#2a5db0'; x.lineWidth = W * 0.012;
      for (let i = 0; i < 6; i++) x.strokeRect(W * (0.18 + (i % 3) * 0.24), H * (0.38 + Math.floor(i / 3) * 0.27), W * 0.12, H * 0.14);
      T(x, 'techX', W * 0.7, H * 0.3, { size: W * 0.12, weight: 800, color: '#1f4fa0', align: 'center' });
    },
    side: (x, W, H) => solid(W, H, x, '#1f4fa0'), top: (x, W, H) => solid(W, H, x, '#1f4fa0'),
  };
  const tote = pb([0.22, 0.22, 0.09], toteFaces, '#1f4fa0', 192);
  const toteH = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.006, 4, 12, P), mat({ color: 0x1f4fa0 }));
  toteH.position.set(0, 0.22, 0);
  add('k3_tote', group(tote, toteH), 'k3_s4', [0.28, 0, 0.0, 0, -0.1, 0], [0.35, 0, 0.62]);

  // Bảng cầm tay: nằm phẳng trên ngăn trên cùng; khi mở ngăn thì dựng đứng cho dễ đọc
  add('k3_boards', group(B.plainBox(0.42, 0.045, 0.3, 0xe9e6ef)), 'k3_s5', [-0.2, 0, -0.02], [-0.05, 0, 0.6]);
  const boardMat = mat({ color: 0xf7f7f7 });
  const board = (w, h, draw) => {
    const back = B.plainBox(w, h, 0.005, 0, 0, 0.22, 0, boardMat);
    const face = ctx.brandSign(w, h, draw); face.position.set(0, 0.22 + h / 2, 0.0032);
    const stick = B.plainBox(0.035, 0.24, 0.005, 0, 0, 0, 0, boardMat);
    return group(stick, back, face);
  };
  const outline = (x, W, H) => { x.fillStyle = '#ffffff'; TX.rrect(x, 4, 4, W - 8, H - 8, H * 0.16); x.fill(); x.strokeStyle = '#e2e2e2'; x.lineWidth = 4; x.stroke(); };
  const awsDraw = (x, W, H) => {
    outline(x, W, H);
    T(x, 'Xbrain', W * 0.06, H * 0.27, { size: H * 0.17, weight: 800, color: OR, family: HEAD });
    T(x, 'x aws', W * 0.52, H * 0.27, { size: H * 0.15, weight: 700, color: '#232f3e', family: HEAD });
    T(x, '+ +', W * 0.82, H * 0.2, { size: H * 0.12, weight: 800, color: OR });
    x.fillStyle = '#1d1f26'; TX.rrect(x, W * 0.06, H * 0.36, W * 0.62, H * 0.2, H * 0.1); x.fill();
    T(x, 'Accelerator', W * 0.37, H * 0.51, { size: H * 0.13, weight: 800, color: '#fff', align: 'center', family: HEAD });
    x.fillStyle = OR; TX.rrect(x, W * 0.71, H * 0.36, W * 0.23, H * 0.2, H * 0.1); x.fill();
    T(x, '2026', W * 0.825, H * 0.51, { size: H * 0.13, weight: 800, color: '#fff', align: 'center', family: HEAD });
    x.strokeStyle = OR; x.lineWidth = 3; TX.rrect(x, W * 0.1, H * 0.63, W * 0.8, H * 0.22, H * 0.11); x.stroke();
    T(x, 'Intership Program', W * 0.5, H * 0.79, { size: H * 0.12, weight: 700, color: '#1d1f26', align: 'center', family: HEAD });
  };
  const growDraw = (x, W, H) => {
    outline(x, W, H);
    T(x, 'Grow with', W * 0.08, H * 0.42, { size: H * 0.26, weight: 800, color: '#3b4746', family: HEAD });
    T(x, 'Xbrain', W * 0.2, H * 0.8, { size: H * 0.32, weight: 800, color: OR, family: HEAD });
    ['#f06a8a', '#e0559c', '#c44bb0', '#9b4cc8'].forEach((c, i) => { x.fillStyle = c; const bh = H * (0.12 + i * 0.07); x.fillRect(W * (0.76 + i * 0.05), H * 0.82 - bh, W * 0.035, bh); });
    x.fillStyle = OR; x.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? H * 0.03 : H * 0.08, a = i * P / 4; x.lineTo(W * 0.1 + r * Math.sin(a), H * 0.68 - r * Math.cos(a)); } x.fill();
  };
  add('k3_board_aws', board(0.36, 0.26, awsDraw), 'k3_s5', [-0.2, 0.045, -0.02, -P2, 0, P2], [-0.45, 0, 0.75, 0, 0.15, 0]);
  add('k3_board_grow', board(0.36, 0.2, growDraw), 'k3_s5', [0.22, 0, -0.02, -P2, 0, P2], [0.4, 0, 0.75, 0, -0.15, 0]);
}
