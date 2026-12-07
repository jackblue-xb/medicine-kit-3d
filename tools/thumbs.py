# Tạo ảnh thu nhỏ WebP cho bảng thông tin từ thư mục ảnh gốc.
# python -I tools/thumbs.py "C:/Users/T14S/Downloads/medicine-kit" public/photos
import sys, os
from PIL import Image, ImageOps

src, out = sys.argv[1], sys.argv[2]
ids = "1 4 5 12 13 14 17 19 21 22 24 27 28 29 30 31 32 34 36 37 38 39 40 41 43 49 51 55 56 57 61 63 64 66 69 72 75 76".split()
os.makedirs(out, exist_ok=True)
total = 0
for i in ids:
    im = ImageOps.exif_transpose(Image.open(os.path.join(src, f"{i}.jpeg"))).convert("RGB")
    im.thumbnail((720, 720))
    p = os.path.join(out, f"{i}.webp")
    im.save(p, "WEBP", quality=68, method=6)
    total += os.path.getsize(p)
print(len(ids), "photos", total // 1024, "KB")
