# Văn phòng XBrain 3D (gồm tủ y tế)

Website xem 3D tủ y tế văn phòng, dựng lại từ ảnh và video trong `C:\Users\T14S\Downloads\medicine-kit`. Mô hình giữ đúng thứ tự lồng nhau: **Tủ → khoang / tầng → hộp thuốc Inochi → khay trên → từng món → từng gói / viên / chiếc bên trong** (ví dụ hộp khẩu trang → từng chiếc → 4 lớp; vỉ thuốc → viên lẻ; cụm chai → từng chai tách ra). Mỗi món có thông tin: tác dụng, thành phần, cách dùng, lưu ý, vị trí lấy ở đâu và ảnh gốc.

## Chạy

```bash
npm install          # chỉ cần khi build lại
npm run build        # gộp src/ → public/app.min.js (đã build sẵn)
npm run serve        # mở http://localhost:5173
```

Cũng có thể mở thẳng `public/index.html` bằng trình duyệt, không cần server. Muốn đưa lên mạng thì upload nguyên thư mục `public/` lên bất kỳ static host nào (Netlify, Vercel, GitHub Pages, S3…).

## Văn phòng (bản mở rộng)

Dựng từ 151 ảnh trong `new rsrc/`. Thư mục này chỉ để trên máy, đã đưa vào `.gitignore` vì có ảnh chụp mặt người. Danh sách số thứ tự ảnh ứng với tên file nằm trong `tools/photo_index_new.tsv`. Phòng chính là hình chữ nhật đứng (rộng ~12 m, sâu ~21 m từ cửa chính ra vách kính nhìn sông Hàn, hướng cầu Thuận Phước). 5 dãy bàn nằm ngang song song vách kính, mỗi dãy 10 chỗ ngồi đối diện; đầu dãy 2, 3, 4 có tủ gỗ trồng lưỡi hổ chắn ngang (dãy 3 là tủ y tế, 2 tủ còn lại rỗng). Đi từ cửa chính ra vách kính, dọc tường bên lần lượt là tủ điện → tủ trắng k1…k6 → cửa phòng họp → gian bếp mở (đối diện tủ y tế); TV ở góc vách kính cuối lối đi. **Không dựng laptop, màn hình và con người.** Kích thước là ước lượng theo ảnh và video, chưa đo.

| Khu | File | Nội dung |
|---|---|---|
| Vỏ văn phòng | `src/zones/shell.js` | Sàn thảm, tường kiểu nhà búp bê (nhìn từ ngoài thấy được bên trong), trần đen có ống đỏ, vách kính có rèm, cột, quạt, cửa gỗ phòng họp, cửa chính, gian bếp mở, nền cảnh sông và cầu (vẽ minh hoạ) ngoài cửa kính |
| Khu bàn làm việc | `src/zones/desks.js` | 5 dãy × 10 bàn mặt gỗ khung trắng, ghế xoay đen, vách thấp, chậu cây (InstancedMesh); tủ gỗ rỗng đầu dãy 2 và 4 |
| Gian bếp + góc TV | `src/zones/pantry.js` | Tủ bếp cam và gỗ, tủ lạnh, cây nước, lò vi sóng, bàn ăn, ghế cửa kính, TV chân di động |
| Tủ tường cột 1–3 | `src/zones/wc_k123.js` | Thiết bị mạng và cáp, giấy A4, sách (hốc), quà tặng và brand Xbrain |
| Tủ tường cột 4 | `src/zones/wc_k4.js` | Văn phòng phẩm, bình nước Xbrain, ổ cắm |
| Tủ tường cột 5–6 | `src/zones/wc_k56.js` | Túi laptop, chuột, pin, áo đồng phục, thiết bị mạng nhỏ, kỷ niệm chương (hốc) |

- Bố cục và kích thước là **ước lượng theo ảnh ❓**, chưa đo thực tế. Toạ độ chung nằm trong `src/zones/layout.js`; muốn sửa vị trí phòng hoặc tủ thì sửa ở đây.
- Thiết bị mạng chỉ ghi loại chung, không ghi model. Ảnh có mặt người hoặc giấy tờ không đưa lên web.
- **Đi lại:** W/A/S/D hoặc phím mũi tên để đi, Q/E để xoay, giữ Shift để đi nhanh. Nút **👣 Đi dạo** đưa camera xuống tầm mắt 1,6 m, có chặn va chạm tường.
- Thêm khu mới: tạo `src/zones/<khu>.js` theo `tools/ZONE_BRIEF.md`, khai báo trong `src/zones/index.js`, rồi kiểm thử riêng bằng `node tools/zoneshot.mjs <khu> <outDir> <id,...>`.

## Nhận diện XBrain

Áp theo `XBrain_Brand Guidelines.pdf` (bản 12/2025, thư mục `xbrain0brand/Bo nhan dien thuong hieu`):

| Thành phần | Áp dụng | Mục trong Guideline |
|---|---|---|
| Logo | Dùng nguyên file PNG gốc, chỉ cắt viền trong suốt, không vẽ lại, không đổi màu, không hiệu ứng (`public/brand/`) | 2.1 Primary Logo, 2.6 Logo misuse |
| Logo đầy đủ | Màn hình chờ 220 px, thẻ góc dưới trái bản web 200 px, biển ở hông phải tủ 3D. Nền trắng nên dùng bản màu cam | 2.5 Minimum size (200 px), 2.7 nền sáng |
| Biểu tượng X | Thanh trên và favicon (chỗ nhỏ hơn 200 px thì chỉ dùng biểu tượng) | 2.4 Safe Distance (biểu tượng X đứng riêng) |
| Màu | Cam `#F97C00` (nút, điểm nhấn), teal đậm `#425453` (chữ, tooltip), xám `#D3D1CF`, đào `#FBCAAB` | 3.1 Main Colors |
| Màu phân vai trên tủ | Xanh `#007BC1` = nước muối mới, xanh ngọc `#25AC9D` = hộp thuốc, cam `#F97C00` = đang dùng dở | 3.2 Secondary Colors |
| Font | Manrope cho tiêu đề và biển trên tủ, Nunito cho nội dung; tự host trong `public/fonts/` (tiếng Việt và Latin, khoảng 150 KB) | 4.1, 4.2 |
| Hoạ tiết | Mạch lục giác ở màn hình chờ, độ đậm 14% và chừa trống quanh logo | 5.1 Patterns (dưới 30%) |

❓ Bộ nhận diện không kèm file hoạ tiết gốc, nên `public/brand/pattern.svg` là bản vẽ phỏng theo trang 25. Có file gốc thì thay vào. Bộ cũng chưa có bản logo cho cỡ nhỏ (mục 2.5 có nhắc) nên thanh trên dùng biểu tượng X.

## Nhúng vào trang khác (SharePoint, Teams, web)

Bản web có nút **</> Nhúng** trên thanh công cụ. Nút này xuất **link nhúng** và **mã `<iframe>`**. Có thể chọn mở sẵn ở món đang xem, chế độ web hoặc mobile, và chiều cao khung (480, 640 hoặc 800 px).

Ví dụ link: `https://jackblue-xb.github.io/medicine-kit-3d/?embed=1#omron`

| Tham số | Ý nghĩa |
|---|---|
| `embed=1` | Giao diện gọn: ẩn thẻ logo lớn, ẩn nút nhúng, thêm nút "Mở trang đầy đủ ↗". Khi trang nằm trong iframe thì tự bật chế độ này; ghi `embed=0` để tắt |
| `mode=web` hoặc `mode=mobile` | Ép chế độ; bỏ trống thì trang tự nhận theo thiết bị |
| `#<id món>` | Mở sẵn tại món đó, các lớp bên ngoài tự mở |

**Chiều cao gợi ý:** 640 px nếu trang chủ yếu xem trên máy tính, 480 px nếu hay mở trên điện thoại. Trên thiết bị cảm ứng, khung nhúng hiện lớp **"Chạm để xem 3D"**. Chưa chạm thì vuốt vẫn cuộn trang chứa bình thường; chạm vào thì mới xoay được mô hình, và nút **"✓ Xong, cuộn trang"** trả lại thao tác cuộn trang.

**Dán vào SharePoint:** Edit trang → **+** → web part **Embed** → dán mã nhúng → Republish. Nếu SharePoint báo không được phép nhúng, admin vào **Site settings → HTML Field Security** và thêm tên miền `jackblue-xb.github.io`.

## Hai chế độ

Trang tự nhận chế độ theo thiết bị: màn hình cảm ứng hoặc rộng dưới 760 px dùng Mobile. Có thể ép bằng `?mode=web` / `?mode=mobile`, hoặc bấm link "Đổi chế độ" ở cuối màn hình.

| | Mobile (chỉ xem) | Web (khám phá) |
|---|---|---|
| Xoay, phóng to camera | ✔ (1 ngón xoay, 2 ngón phóng) | ✔ (chuột trái xoay, chuột phải dời, cuộn phóng) |
| Chạm để mở và tách từng lớp | ✔ | ✔ |
| Bảng thông tin | Bottom-sheet, chạm thanh kéo để mở rộng | Bảng bên phải |
| Kéo món đồ ra (lấy ra) | | ✔ kéo thả; ra ngoài mép bàn thì rơi xuống sàn |
| Soi kỹ (xoay 360°, phóng) | | ✔ nhấn đúp, hoặc nút "Soi kỹ" |
| X-ray nhìn xuyên vỏ tủ, hộp | | ✔ nút X-ray, phím `X` |
| Danh mục dạng cây + tìm kiếm | | ✔ nút Danh mục, phím `/` |
| Tham quan tự động | ✔ | ✔ |

**Điện thoại xoay ngang:** không cần ép xoay. Khi màn hình thấp (dưới 500 px, ví dụ điện thoại cầm ngang), thanh trên gộp còn 1 hàng và bảng thông tin chuyển sang cột bên phải. Khi khung dọc nhưng thấp (ví dụ iframe 480 px), trang ẩn hàng đường dẫn vì mục "Lấy ở đâu" đã hiện đường dẫn đó.

**Mỗi người xem một kiểu riêng:**
- Mỗi món có link riêng, ví dụ `…/#efferalgan`, `…/#omron`. Nút "Sao chép link món này" lấy link; người nhận mở ra sẽ thấy đúng món đó, các lớp bên ngoài tự mở sẵn.
- Ở bản web, bố cục sau khi kéo đồ ra được lưu trong `localStorage` của từng trình duyệt. Mỗi người có bố cục riêng. Nút "Xếp gọn" trả mọi món về vị trí trưng bày.

## Hiệu năng (mục tiêu: laptop iGPU và điện thoại tầm trung)

- **Không dùng file 3D nặng.** Mọi vật thể là hình học thủ tục; nhãn sản phẩm vẽ bằng canvas. Gói JS khoảng 214 KB gzip. Ảnh gốc 38 tấm WebP (~1 MB) chỉ tải khi mở bảng thông tin.
- **Chỉ vẽ khi có thay đổi.** Khi đứng yên, GPU gần như không làm việc, nên ít hao pin.
- Các cụm chai giống nhau dùng `InstancedMesh`. Đo trên trình duyệt: web khoảng 100 draw call / dưới 10k tam giác, mobile khoảng 25 draw call.
- Mobile: tắt bóng đổ thật (dùng bóng mờ giả), tắt khử răng cưa, texture 60% độ phân giải, pixel ratio tối đa 1.5.
- Tự hạ độ phân giải nếu đo thấy khung hình chậm (> 26 ms mỗi khung).

## Cấu trúc

```
src/data.js      danh mục: tên, tác dụng, thành phần, lưu ý, vị trí, ảnh nguồn
src/textures.js  nhãn và bề mặt vẽ bằng canvas
src/models.js    dựng tủ, hộp thuốc, chai, vỉ thuốc, hộp sản phẩm…
src/app.js       scene, tách lớp, chọn, kéo thả, soi kỹ, X-ray, UI, 2 chế độ
public/          bản chạy (index.html, style.css, app.min.js, photos/, brand/, fonts/)
tools/           thumbs.py (tạo ảnh), shot.mjs và interact.mjs (kiểm thử headless)
```

## Nguồn thông tin và độ tin cậy

- Thông tin mỗi món được đọc từ nhãn trong ảnh. Bảng thông tin ghi rõ tên file ảnh (ví dụ `22.jpeg` cho thành phần Hoạt Huyết Dưỡng Não, `36.jpeg` cho thông số Omron MC-246).
- Mục đánh dấu **❓** là chưa xác định chắc: xấp giấy, chất liệu từng lớp khẩu trang (dùng cấu tạo phổ biến). Các chai ở khoang phụ là nước muối cá nhân có decal ghi tên; web cố ý không hiển thị tên người.
- Kích thước tủ và hộp là **ước lượng theo tỉ lệ ảnh**, chưa đo thực tế. Số chai là đếm gần đúng theo ảnh 63.
- Phần tác dụng và lưu ý thuốc chỉ để tham khảo. Trước khi dùng thuốc, đọc hướng dẫn sử dụng hoặc hỏi dược sĩ, bác sĩ.

## Kiểm thử

```bash
npm run serve   # ở 1 terminal
node tools/shot.mjs out web          # chụp lần lượt các lớp (web)
node tools/shot.mjs out mobile       # bản mobile
node tools/interact.mjs out          # chạm thật, kéo thả, nhấn đúp, X-ray
node tools/brandshot.mjs out         # màn hình chờ, biển logo, font đã tải
node tools/embedtest.mjs out         # hộp thoại mã nhúng + trang chứa iframe
node tools/resptest.mjs out          # điện thoại dọc, ngang, iframe có lớp "Chạm để xem 3D"
node tools/walktest.mjs out          # đi dạo bằng phím WASD, va chạm tường
node tools/zoneshot.mjs <khu> out <id,...>  # kiểm thử riêng 1 khu
```
