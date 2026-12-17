# Đặc tả dựng một khu (zone) trong văn phòng XBrain 3D

Dự án: `C:\Users\T14S\Downloads\medicine-kit-3d` (three.js r187, bundle bằng esbuild). Văn phòng đã có vỏ, gồm sàn, tường, kính, trần và tủ y tế ở giữa phòng. Mỗi subagent chỉ được tạo hoặc sửa **đúng file zone được giao** trong `src/zones/` (ví dụ `src/zones/wc_k4.js`). **Không sửa file nào khác**: app.js, kit.js, layout.js, shell.js, data.js, index.js, models.js, textures.js. Không chạy `npm run build` và không ghi vào `public/`. Không git commit.

## Nguồn ảnh
- Ảnh gốc nằm ở `C:\Users\T14S\Downloads\medicine-kit-3d\new rsrc\`. Danh sách số thứ tự ứng với tên file nằm trong `tools/photo_index_new.tsv`; ảnh số N có mã `nNNN` (ví dụ ảnh 42 là `n042`).
- Xem ảnh bằng công cụ Read. Muốn nhìn rõ thì cắt hoặc phóng to bằng Python PIL, ghi ra thư mục scratch riêng của bạn, không ghi trong dự án.
- Cột thứ 3 của file TSV ghi ảnh nào "KHÔNG đăng" (có mặt người hoặc giấy tờ). Các ảnh đó **chỉ dùng để tham khảo, không đưa vào `photos`**.

## Module zone phải export
```js
export const INFO = { /* id → thông tin */ };
export function build(ctx) { /* dựng node */ }
```

### INFO (tiếng Việt, đủ ý)
```js
id: {
  name: 'Tên hiển thị',            // bắt buộc
  cat: 'stationery',               // furniture | appliance | network | stationery | brand | book | award | apparel | container | other
  effect: 'Mô tả / công dụng',     // 1–3 câu
  usage: 'Cách dùng / lưu ý',      // tuỳ chọn
  qty: 'Số lượng ước tính',        // tuỳ chọn, ghi "khoảng" nếu đếm ước lượng
  where: 'Lấy ở đâu: tủ nào, ngăn nào, vị trí trong ngăn',
  photos: ['n089', 'n097'],        // chỉ ảnh "đăng được"
  unsure: true,                    // khi chưa đọc rõ nhãn / chưa chắc → UI hiện ❓
}
```
- **Không bịa thông tin.** Chỉ ghi điều nhìn thấy trên ảnh (nhãn, hãng, màu, số lượng ước lượng) và kiến thức phổ thông về công dụng. Chỗ nào không chắc thì đặt `unsure: true` và nói rõ trong `effect`.
- Không ghi tên người, số điện thoại, email, mã serial hay MAC.
- **Thiết bị mạng: không ghi model.** Chỉ ghi loại chung, ví dụ "Router", "Bộ phát Wi-Fi gắn trần", "Bộ chia HDMI", "Hộp thiết bị nhà mạng". Hãng phụ kiện phổ thông như cáp hay chuột thì ghi được.
- Bỏ qua: bàn làm việc, laptop đang dùng, con người.

## ctx (API được cấp)
- `ctx.THREE`: three.js. `ctx.B`: models.js, gồm `printedBox(dims,faces,bg,cell)`, `plainBox(w,h,d,color,x,y,z,mat)`, `lambert(opts)`, `bottle`, `tube`, `roll(r,len)`, `blister`, `sign(w,h,draw)`. Gốc toạ độ của các hàm này là tâm đáy.
- `ctx.TX`: textures.js, gồm `canvas(w,h)` trả về `[canvas, ctx2d]`, `toTex(c)`, `txt(x,s,X,Y,{size,color,align,weight,family,maxW})`, `rrect`, `boxNet`, `woodTex(base,line,vertical)`.
- `ctx.node(id, object3D, parentId, opts)`: tạo node có thể bấm. `opts.container: true` nếu bên trong có node con. `opts.static: true` nếu không di chuyển khi cha mở. `opts.fixed: true` nếu không cho kéo thả. `opts.xray: true` nếu là vỏ cần làm trong suốt khi bật X-ray. Mesh nào cần giữ đặc khi X-ray thì đặt `userData.xkeep = true`.
- `ctx.place(n, home, exp)`: đặt vị trí theo **tâm đáy** của vật. `home` và `exp` là `[x,y,z, rx,ry,rz]` trong hệ toạ độ của node cha. `home` là chỗ nằm thật; `exp` là chỗ vật bay ra khi node cha được "mở/tách" (exploded view).
- `ctx.placeRaw(n, home, exp)`: giống `place` nhưng dùng gốc toạ độ thô của object.
- `ctx.inner(n)`: node chỉ hiện khi cha đang mở. Dùng cho chi tiết bên trong một hộp hay gói, ví dụ từng cây bút trong hộp bút.
- `ctx.zoneRoot(id, obj, opts)`: tạo node gốc của một khu. Đặt sẵn `obj.position` và `obj.rotation` theo toạ độ thế giới trước khi gọi.
- `ctx.wallColumn(colId, name)` → `{ n, shelfIds, spec }`: dựng một cột tủ âm tường trắng 2 cánh, rộng 1.0, cao 2.6, sâu 0.55 m (xem `src/zones/layout.js`).
  - **Toạ độ trong ngăn:** mỗi ngăn là một node container tĩnh `<colId>_sK`, đánh số K=1 từ dưới lên; cột có hốc còn có thêm `<colId>_niche`. Gốc toạ độ của ngăn nằm ở mặt trên tấm kệ, giữa chiều rộng, giữa chiều sâu; trục +z hướng ra phòng (phía cánh tủ). Vùng dùng được: x trong ±0.48, z trong ±0.25, chiều cao lấy từ `nodes[sid].shelf.h` (khoảng 0.40–0.42 m).
  - **Khi mở/đóng:** đồ trong ngăn có cánh tự ẩn khi cột đóng và hiện khi mở; đồ trong hốc luôn hiện.
  - **Đồ bay ra (`exp`):** khi một ngăn được mở, đồ bay ra phía trước, ví dụ z +0.35 đến +0.9, có thể trải rộng x trong ±0.9 và giữ nguyên độ cao y. Không để đồ chồng lên nhau.
  - **INFO bắt buộc:** viết INFO cho `<colId>`, tức tên cột (ví dụ "Tủ tường – cột 4: văn phòng phẩm"), và cho từng ngăn có đồ, mô tả ngăn đó chứa gì.
- `ctx.brandSign(w,h,draw)`: tấm biển vẽ bằng canvas (font Manrope). `ctx.BRAND` chứa mã màu (orange `#F97C00`, teal `#425453`, blue, green). `ctx.HEAD` là tên font tiêu đề.
- `ctx.MOBILE`: true trên điện thoại. Khi true thì giảm chi tiết, ví dụ ít vật lặp lại hơn và ít phân đoạn tròn hơn.
- `ctx.INFO`, `ctx.nodes`, `ctx.tweenRotY(obj, angle, ms)`, `ctx.dirty()`.

## Quy ước id
Dùng tiền tố riêng để không đụng khu khác: pantry `pt_` / `tv_`; cột 1–3 `k1_` `k2_` `k3_`; cột 4 `k4_`; cột 5–6 `k5_` `k6_`. Id chỉ gồm chữ thường, số và dấu `_`.

## Chất lượng và hiệu năng (bắt buộc)
- Hình học thủ tục, không tải file .glb. Mỗi vật tối đa khoảng 6 mesh. Dùng chung geometry và material khi có thể. Đồ lặp lại nhiều (chồng áo, chồng hộp, bút) thì dùng `InstancedMesh`, hoặc một khối có texture vẽ sẵn.
- Texture canvas ≤ 512 px; dùng `TX.canvas` (tự giảm độ phân giải trên mobile). Nhãn hay logo vẽ bằng chữ trên canvas cho giống ảnh (màu, chữ chính), **không** dùng ảnh chụp làm texture.
- Toàn khu được giao không quá khoảng 150 draw call khi mở hết; khi đóng thì ít nhất có thể.
- Mỗi khu khoảng 25–60 node có thể bấm. Ưu tiên món dễ nhận ra và hữu ích ("lấy ở đâu"). Chi tiết con (dùng `inner`) cho vài món tiêu biểu.
- Kích thước theo đời thực, đơn vị mét.

## Kiểm thử (bắt buộc, lặp lại tới khi đạt)
Server đã chạy ở `http://localhost:5173`. Chạy trong thư mục dự án:
```
node tools/zoneshot.mjs <tên-file-zone> <thư-mục-scratch-của-bạn> <id1,id2,...> [web|mobile]
```
- Công cụ build bản chỉ có khu của bạn, chụp toàn cảnh rồi chụp từng id (dùng navigateTo). Nó in ra số node, render info, các node thiếu INFO và lỗi console.
- Mở ảnh chụp bằng Read để tự kiểm tra: đồ nằm đúng trong ngăn, không xuyên qua kệ, `exp` không chồng nhau, nhãn đọc được.
- **Phải đạt:** không còn lỗi console hay lỗi build, không node nào thiếu INFO. Thử thêm một lần với `mobile`.

## Báo cáo cuối (ngắn)
1. Danh sách node đã dựng: id, tên, ảnh nguồn.
2. Những gì chưa chắc (❓).
3. Số draw call và triangles đo được khi mở khu.
4. Ảnh chụp nào nên xem (đường dẫn).
