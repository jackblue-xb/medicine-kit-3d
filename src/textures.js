// Nhãn & bề mặt vẽ bằng canvas (nhẹ, không cần tải ảnh). Q.scale giảm độ phân giải trên mobile.
import * as THREE from 'three';

export const Q = { scale: 1, aniso: 4 };
const FONT = '"Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

export function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.max(4, Math.round(w * Q.scale));
  c.height = Math.max(4, Math.round(h * Q.scale));
  const x = c.getContext('2d');
  x.scale(Q.scale, Q.scale);
  return [c, x];
}

export function toTex(c, repeat) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = Q.aniso;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  return t;
}

export function txt(x, s, X, Y, o = {}) {
  x.save();
  x.font = `${o.weight || 700} ${o.size || 20}px ${o.family || FONT}`;
  x.fillStyle = o.color || '#222';
  x.textAlign = o.align || 'left';
  x.textBaseline = o.base || 'alphabetic';
  if (o.stroke) { x.lineWidth = o.stroke; x.strokeStyle = o.strokeColor || '#fff'; x.strokeText(s, X, Y, o.maxW); }
  x.fillText(s, X, Y, o.maxW);
  x.restore();
}

export function rrect(x, X, Y, W, H, r) {
  x.beginPath();
  x.moveTo(X + r, Y); x.arcTo(X + W, Y, X + W, Y + H, r); x.arcTo(X + W, Y + H, X, Y + H, r);
  x.arcTo(X, Y + H, X, Y, r); x.arcTo(X, Y, X + W, Y, r); x.closePath();
}

// ---------- Hộp có in 6 mặt trên 1 texture (1 draw call) ----------
// faces: {front, back, top, bottom, right, left}: fn(ctx, W, H). dims=[w,h,d]
const CELL_OF = { right: [1, 1], left: [2, 1], top: [2, 0], bottom: [0, 1], front: [0, 0], back: [1, 0] };
const FACE_ORDER = ['right', 'left', 'top', 'bottom', 'front', 'back']; // thứ tự nhóm của BoxGeometry
export function boxNet(dims, faces, bg = '#fff', C = 256) {
  const [w, h, d] = dims;
  const [c, x] = canvas(3 * C, 2 * C);
  const aspect = { right: d / h, left: d / h, top: w / d, bottom: w / d, front: w / h, back: w / h };
  for (const f of FACE_ORDER) {
    const [cx, cy] = CELL_OF[f];
    x.save();
    x.translate(cx * C, cy * C);
    x.beginPath(); x.rect(0, 0, C, C); x.clip();
    x.fillStyle = bg; x.fillRect(0, 0, C, C);
    const a = aspect[f];
    let W = C, H = C;
    if (a >= 1) { W = C * a; x.scale(1 / a, 1); } else { H = C / a; x.scale(1, a); }
    const fn = faces[f] || (f === 'back' ? faces.front : null) || faces.side;
    if (fn) fn(x, W, H);
    x.restore();
  }
  const tex = toTex(c);
  const pad = 3 / C;
  return {
    tex,
    apply(geo) {
      const uv = geo.attributes.uv;
      for (let fi = 0; fi < 6; fi++) {
        const [cx, cy] = CELL_OF[FACE_ORDER[fi]];
        for (let k = 0; k < 4; k++) {
          const i = fi * 4 + k;
          const u = uv.getX(i), v = uv.getY(i);
          const U = (cx + pad + u * (1 - 2 * pad)) / 3;
          const V = 1 - (cy + pad + (1 - v) * (1 - 2 * pad)) / 2;
          uv.setXY(i, U, V);
        }
      }
      uv.needsUpdate = true;
    },
  };
}

// ---------- Bề mặt ----------
export function woodTex(base = '#d9b98c', line = 'rgba(120,80,40,0.18)', vertical = false) {
  const [c, x] = canvas(256, 256);
  x.fillStyle = base; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 70; i++) {
    x.strokeStyle = line; x.globalAlpha = 0.35 + Math.random() * 0.4; x.lineWidth = Math.random() * 1.2 + 0.3;
    x.beginPath();
    const y = Math.random() * 256;
    x.moveTo(0, y);
    for (let X = 0; X <= 256; X += 32) x.lineTo(X, y + Math.sin(X / 40 + i) * 2.5);
    x.stroke();
  }
  x.globalAlpha = 1;
  const t = toTex(c, [1, 1]);
  if (vertical) t.rotation = Math.PI / 2;
  return t;
}

export function carpetTex() {
  const [c, x] = canvas(256, 256);
  x.fillStyle = '#5b5e63'; x.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 4) {
    for (let X = 0; X < 256; X += 8) {
      const v = 84 + ((Math.sin(X * 0.11 + y * 0.03) + Math.random()) * 9 | 0);
      x.fillStyle = `rgb(${v},${v + 3},${v + 8})`;
      x.fillRect(X, y, 6 + Math.random() * 4, 2);
    }
  }
  return toTex(c, [6, 6]);
}

export function shadowBlobTex() {
  const [c, x] = canvas(128, 128);
  const g = x.createRadialGradient(64, 64, 4, 64, 64, 64);
  g.addColorStop(0, 'rgba(0,0,0,0.55)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  return toTex(c);
}

export function leafTex() {
  const [c, x] = canvas(64, 256);
  x.fillStyle = '#c9c64a'; x.fillRect(0, 0, 64, 256);
  x.fillStyle = '#2f6b33'; x.fillRect(6, 0, 52, 256);
  for (let y = 0; y < 256; y += 14) {
    x.fillStyle = 'rgba(160,200,120,0.45)';
    x.fillRect(6, y + Math.random() * 4, 52, 4);
  }
  return toTex(c);
}

export function camoTex() {
  const [c, x] = canvas(256, 256);
  x.fillStyle = '#e9efe4'; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 60; i++) {
    x.fillStyle = ['#2d6a3e', '#1f4f2c', '#5d8f5a'][i % 3];
    x.save(); x.translate(Math.random() * 256, Math.random() * 256); x.rotate(Math.random() * 6);
    x.beginPath(); x.ellipse(0, 0, 18 + Math.random() * 14, 7 + Math.random() * 5, 0, 0, Math.PI * 2); x.fill(); x.restore();
  }
  x.strokeStyle = 'rgba(30,60,30,0.5)'; x.lineWidth = 3;
  for (let i = 0; i < 256; i += 32) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 256); x.moveTo(0, i); x.lineTo(256, i); x.stroke(); }
  return toTex(c, [2, 2]);
}

// ---------- Nhãn chai (dải quấn quanh thân) ----------
export function bottleLabel(kind) {
  const [c, x] = canvas(512, 160);
  if (kind === 'saline') {
    const g = x.createLinearGradient(0, 0, 0, 160); g.addColorStop(0, '#dff2fb'); g.addColorStop(1, '#8fd0ef');
    x.fillStyle = g; x.fillRect(0, 0, 512, 160);
    for (const off of [0, 256]) {
      txt(x, 'Pharmacity', off + 128, 34, { size: 20, color: '#1a7f5a', align: 'center' });
      txt(x, 'NƯỚC MUỐI', off + 128, 78, { size: 36, color: '#0d5aa7', align: 'center', weight: 800 });
      txt(x, 'Natri Clorid 0.9%', off + 128, 112, { size: 22, color: '#0d5aa7', align: 'center' });
      txt(x, '500 ml', off + 128, 142, { size: 18, color: '#335', align: 'center' });
    }
  } else if (kind === 'alcohol') {
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, 512, 160);
    x.fillStyle = '#1565c0'; x.fillRect(0, 96, 512, 64);
    for (const off of [0, 256]) {
      x.fillStyle = '#d62828'; x.beginPath(); x.arc(off + 56, 58, 34, 0, Math.PI * 2); x.fill();
      txt(x, '70°', off + 56, 70, { size: 30, color: '#fff', align: 'center', weight: 800 });
      txt(x, 'CỒN Y TẾ', off + 160, 56, { size: 30, color: '#d62828', align: 'center', weight: 800 });
      txt(x, 'Pharmacity', off + 160, 84, { size: 18, color: '#1a7f5a', align: 'center' });
      txt(x, 'Ethanol 70% · 500 ml', off + 128, 136, { size: 20, color: '#fff', align: 'center' });
    }
  } else if (kind === 'salineB') {
    const g = x.createLinearGradient(0, 0, 0, 160); g.addColorStop(0, '#dff2fb'); g.addColorStop(1, '#8fd0ef');
    x.fillStyle = g; x.fillRect(0, 0, 512, 160);
    for (const off of [0, 256]) {
      txt(x, 'NƯỚC MUỐI', off + 128, 38, { size: 26, color: '#0d5aa7', align: 'center', weight: 800 });
      // decal ghi tên (để trống, không ghi tên thật)
      x.fillStyle = '#fffdf3'; rrect(x, off + 48, 58, 160, 52, 6); x.fill();
      x.strokeStyle = '#c62828'; x.lineWidth = 4; x.beginPath();
      x.moveTo(off + 64, 88); x.bezierCurveTo(off + 90, 70, off + 110, 100, off + 130, 82); x.bezierCurveTo(off + 150, 70, off + 170, 98, off + 190, 84); x.stroke();
      txt(x, '500 ml', off + 128, 142, { size: 18, color: '#335', align: 'center' });
    }
  } else if (kind === 'tomihu') {
    x.fillStyle = '#9fd36a'; x.fillRect(0, 0, 512, 160);
    x.fillStyle = '#ffe14d'; x.fillRect(0, 110, 512, 50);
    for (const off of [0, 256]) {
      txt(x, 'CỒN 70° Y TẾ', off + 128, 40, { size: 26, color: '#c62828', align: 'center', weight: 800 });
      txt(x, 'Tomihu', off + 128, 92, { size: 46, color: '#2b2b7a', align: 'center', weight: 700, family: 'Georgia, serif' });
      txt(x, 'Sát khuẩn dụng cụ', off + 128, 142, { size: 18, color: '#c62828', align: 'center' });
    }
  } else if (kind === 'povidine') {
    x.fillStyle = '#fff'; x.fillRect(0, 0, 512, 160);
    x.fillStyle = '#b3202a'; x.fillRect(0, 52, 512, 64);
    for (const off of [0, 256]) {
      txt(x, 'DANAPHA', off + 128, 40, { size: 26, color: '#b3202a', align: 'center', weight: 800 });
      txt(x, 'PVP-IODINE 10%', off + 128, 96, { size: 30, color: '#fff', align: 'center', weight: 800 });
      txt(x, 'Dùng ngoài', off + 128, 144, { size: 20, color: '#333', align: 'center' });
    }
  } else if (kind === 'vitc') {
    x.fillStyle = '#fff'; x.fillRect(0, 0, 512, 160);
    const g = x.createLinearGradient(0, 0, 512, 0); g.addColorStop(0, '#f05a28'); g.addColorStop(1, '#f7a541');
    x.fillStyle = g; x.fillRect(0, 0, 300, 160);
    for (let i = 0; i < 40; i++) { x.fillStyle = 'rgba(255,255,255,0.35)'; x.beginPath(); x.arc(20 + (i % 10) * 28, 20 + (i / 10 | 0) * 36, 7, 0, 7); x.fill(); }
    txt(x, 'Vitamin C', 150, 66, { size: 44, color: '#fff', align: 'center', weight: 800 });
    txt(x, '1000 mg + Zinc', 150, 112, { size: 30, color: '#fff', align: 'center', weight: 700 });
    txt(x, 'Pharmacity', 410, 70, { size: 28, color: '#1a7f5a', align: 'center', weight: 800 });
    txt(x, '20 viên sủi', 410, 108, { size: 20, color: '#555', align: 'center' });
  } else if (kind === 'bandage') {
    x.fillStyle = '#d7261e'; x.fillRect(0, 0, 512, 160);
    x.fillStyle = '#111'; x.fillRect(0, 0, 512, 22); x.fillRect(0, 138, 512, 22);
    for (const off of [0, 256]) {
      x.strokeStyle = '#fff'; x.lineWidth = 8; x.beginPath(); x.arc(off + 70, 80, 40, 0, Math.PI * 2); x.stroke();
      txt(x, 'M', off + 70, 98, { size: 50, color: '#fff', align: 'center', weight: 900 });
      txt(x, 'BĂNG THUN', off + 180, 70, { size: 24, color: '#fff', align: 'center', weight: 800 });
      txt(x, 'QM 4 inch', off + 180, 104, { size: 22, color: '#fff', align: 'center' });
    }
  } else if (kind === 'marker') {
    x.fillStyle = '#f4f4f4'; x.fillRect(0, 0, 512, 160);
    x.fillStyle = '#d62828'; x.fillRect(0, 60, 512, 40);
    txt(x, 'PERMANENT MARKER', 256, 90, { size: 26, color: '#fff', align: 'center' });
  }
  return toTex(c);
}

export function spiralTex() {
  const [c, x] = canvas(128, 128);
  x.fillStyle = '#e7c9a0'; x.fillRect(0, 0, 128, 128);
  x.strokeStyle = 'rgba(150,110,70,0.6)'; x.lineWidth = 1.5;
  for (let r = 6; r < 64; r += 4) { x.beginPath(); x.arc(64, 64, r, 0, Math.PI * 2); x.stroke(); }
  x.fillStyle = '#fff'; x.beginPath(); x.arc(64, 64, 6, 0, 7); x.fill();
  return toTex(c);
}

// ---------- Mặt hộp sản phẩm ----------
function maskDrawing(x, cx, cy, s) {
  x.save(); x.translate(cx, cy);
  x.fillStyle = '#8fd3f0'; rrect(x, -s, -s * 0.55, s * 2, s * 1.1, s * 0.25); x.fill();
  x.strokeStyle = '#5aa9d0'; x.lineWidth = 2;
  for (let i = -1; i <= 1; i++) { x.beginPath(); x.moveTo(-s, i * s * 0.25); x.lineTo(s, i * s * 0.25); x.stroke(); }
  x.strokeStyle = '#999'; x.beginPath(); x.ellipse(-s * 1.1, 0, s * 0.3, s * 0.4, 0, 0, 7); x.ellipse(s * 1.1, 0, s * 0.3, s * 0.4, 0, 0, 7); x.stroke();
  x.restore();
}

export const FACES = {
  masksA: {
    front(x, W, H) {
      const g = x.createLinearGradient(0, H * 0.45, 0, H); g.addColorStop(0, '#fff'); g.addColorStop(1, '#3d8fd1');
      x.fillStyle = g; x.fillRect(0, 0, W, H);
      txt(x, 'MEDICAL MASKS', W / 2, H * 0.22, { size: H * 0.14, color: '#123d7a', align: 'center', weight: 900 });
      txt(x, '4 LAYERS PREMIUM', W / 2, H * 0.36, { size: H * 0.09, color: '#1e73be', align: 'center' });
      maskDrawing(x, W * 0.5, H * 0.62, H * 0.16);
      txt(x, '50 PCS', W * 0.88, H * 0.92, { size: H * 0.1, color: '#fff', align: 'center', weight: 800 });
    },
    side(x, W, H) { x.fillStyle = '#3d8fd1'; x.fillRect(0, 0, W, H); txt(x, '50', W / 2, H * 0.6, { size: H * 0.3, color: '#fff', align: 'center' }); },
    top(x, W, H) { x.fillStyle = '#f5f9ff'; x.fillRect(0, 0, W, H); txt(x, 'MEDICAL MASKS', W / 2, H * 0.55, { size: H * 0.16, color: '#123d7a', align: 'center', weight: 900 }); },
  },
  masksB: {
    front(x, W, H) {
      x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);
      x.fillStyle = '#4aa3df'; x.fillRect(0, H * 0.7, W, H * 0.3);
      x.fillStyle = '#2e9e4f'; x.beginPath(); x.arc(W * 0.12, H * 0.2, H * 0.09, 0, 7); x.fill();
      txt(x, 'KHẨU TRANG Y TẾ', W / 2, H * 0.36, { size: H * 0.12, color: '#0f4c8a', align: 'center', weight: 900 });
      txt(x, '4 LỚP · 50 cái', W / 2, H * 0.52, { size: H * 0.09, color: '#2e9e4f', align: 'center' });
      maskDrawing(x, W * 0.5, H * 0.84, H * 0.08);
    },
    side(x, W, H) { x.fillStyle = '#e8f4fc'; x.fillRect(0, 0, W, H); txt(x, 'MEDICAL MASKS', W / 2, H * 0.5, { size: Math.min(W * 0.1, H * 0.15), color: '#0f4c8a', align: 'center' }); },
    top(x, W, H) {
      x.fillStyle = '#e9f6fd'; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 4; i++) { x.fillStyle = i % 2 ? '#a9dcf3' : '#8fd0ee'; rrect(x, W * 0.08, H * (0.12 + i * 0.18), W * 0.84, H * 0.22, 8); x.fill(); }
    },
  },
  alcoholPads: {
    front(x, W, H) {
      x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);
      x.fillStyle = '#1b2f80'; x.fillRect(W * 0.62, 0, W * 0.38, H);
      txt(x, 'QUICK-NURSE', W * 0.81, H * 0.4, { size: H * 0.13, color: '#fff', align: 'center', weight: 900, maxW: W * 0.36 });
      txt(x, 'Gạc tẩm cồn', W * 0.31, H * 0.42, { size: H * 0.15, color: '#1b2f80', align: 'center', weight: 800 });
      txt(x, 'Alcohol Prep Pad', W * 0.31, H * 0.62, { size: H * 0.1, color: '#1b2f80', align: 'center' });
    },
    side(x, W, H) { x.fillStyle = '#1b2f80'; x.fillRect(0, 0, W, H); },
  },
  efferalgan: {
    front(x, W, H) {
      const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#e8ebef'); g.addColorStop(0.5, '#b9c0c9'); g.addColorStop(1, '#e3e6ea');
      x.fillStyle = g; x.fillRect(0, 0, W, H);
      txt(x, 'EFFERALGAN', W / 2, H * 0.32, { size: H * 0.17, color: '#1d3f9a', align: 'center', weight: 900 });
      x.fillStyle = '#1d3f9a'; rrect(x, W * 0.55, H * 0.4, W * 0.36, H * 0.16, 6); x.fill();
      txt(x, '500 mg', W * 0.73, H * 0.53, { size: H * 0.12, color: '#fff', align: 'center', weight: 800 });
      txt(x, 'EFFERVESCENT TABLET', W / 2, H * 0.74, { size: H * 0.08, color: '#1d3f9a', align: 'center' });
      txt(x, 'UPSA SAS FRANCE', W / 2, H * 0.9, { size: H * 0.07, color: '#1d3f9a', align: 'center' });
      x.strokeStyle = '#1d3f9a'; x.lineWidth = 3;
      for (const [a, b] of [[0.2, 0.5], [0.27, 0.5], [0.235, 0.44], [0.235, 0.56]]) { x.beginPath(); x.arc(W * a, H * b, H * 0.05, 0, 7); x.stroke(); }
    },
    side(x, W, H) { x.fillStyle = '#c3c9d1'; x.fillRect(0, 0, W, H); },
  },
  decolgenStrip: {
    front(x, W, H) {
      x.fillStyle = '#f3f6f4'; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 4; i++) {
        const X = W * (0.12 + i * 0.25);
        txt(x, 'Decolgen ND', X, H * 0.35, { size: H * 0.13, color: '#0f6e4a', align: 'center', weight: 900 });
        txt(x, 'Acetaminophen 500 mg', X, H * 0.55, { size: H * 0.07, color: '#333', align: 'center' });
        txt(x, 'Phenylephrine HCl 10 mg', X, H * 0.68, { size: H * 0.07, color: '#333', align: 'center' });
      }
      txt(x, 'RELIEF OF COLD SYMPTOMS', W / 2, H * 0.92, { size: H * 0.08, color: '#0f6e4a', align: 'center' });
    },
    side(x, W, H) { x.fillStyle = '#dfe5e1'; x.fillRect(0, 0, W, H); },
  },
  foil: {
    front(x, W, H) {
      const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#d9dde2'); g.addColorStop(0.5, '#9ea6b0'); g.addColorStop(1, '#d6dae0');
      x.fillStyle = g; x.fillRect(0, 0, W, H);
    },
    side(x, W, H) { x.fillStyle = '#aab1ba'; x.fillRect(0, 0, W, H); },
  },
  omron: {
    front(x, W, H) {
      x.fillStyle = '#f2d9a6'; x.fillRect(0, 0, W, H);
      x.fillStyle = '#1565c0'; x.beginPath(); x.moveTo(0, 0); x.lineTo(W, 0); x.lineTo(W, H * 0.6); x.quadraticCurveTo(W * 0.5, H * 0.7, 0, H * 0.62); x.fill();
      txt(x, 'OMRON', W / 2, H * 0.08, { size: W * 0.2, color: '#fff', align: 'center', weight: 900 });
      x.fillStyle = '#fff'; rrect(x, W * 0.42, H * 0.12, W * 0.16, H * 0.44, W * 0.08); x.fill();
      x.fillStyle = '#9fb3c8'; x.fillRect(W * 0.45, H * 0.17, W * 0.1, H * 0.06);
      txt(x, 'Digital Thermometer', W / 2, H * 0.72, { size: W * 0.09, color: '#123', align: 'center' });
      txt(x, 'MC-246', W / 2, H * 0.8, { size: W * 0.17, color: '#123', align: 'center', weight: 500 });
      for (let i = 0; i < 3; i++) { x.fillStyle = '#1565c0'; x.beginPath(); x.arc(W * (0.3 + i * 0.2), H * 0.9, W * 0.06, 0, 7); x.fill(); }
    },
    back(x, W, H) {
      x.fillStyle = '#f7f7f7'; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 18; i++) { x.fillStyle = '#999'; x.fillRect(W * 0.1, H * (0.1 + i * 0.04), W * (0.4 + (i * 37 % 40) / 100), H * 0.012); }
      x.fillStyle = '#111'; x.fillRect(W * 0.3, H * 0.84, W * 0.4, W * 0.4 > H * 0.12 ? H * 0.12 : W * 0.4);
    },
    side(x, W, H) { x.fillStyle = '#1565c0'; x.fillRect(0, 0, W, H * 0.6); x.fillStyle = '#f2d9a6'; x.fillRect(0, H * 0.6, W, H * 0.4); },
  },
  cxh: {
    front(x, W, H) {
      x.fillStyle = '#f7fbef'; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 26; i++) {
        x.fillStyle = ['#5aa832', '#7cc243', '#3f8f2a'][i % 3];
        x.save(); x.translate(W * (0.1 + Math.random() * 0.8), H * (0.45 + Math.random() * 0.5)); x.rotate(Math.random() * 6);
        x.beginPath(); x.ellipse(0, 0, W * 0.09, W * 0.04, 0, 0, 7); x.fill(); x.restore();
      }
      txt(x, '10 vỉ x 10 viên nang cứng', W * 0.08, H * 0.08, { size: W * 0.055, color: '#2c6e1f', weight: 600 });
      txt(x, 'CẢM XUYÊN HƯƠNG', W / 2, H * 0.24, { size: W * 0.11, color: '#d8341c', align: 'center', weight: 900, stroke: 5, maxW: W * 0.92 });
      x.fillStyle = '#ffd400'; rrect(x, W * 0.48, H * 0.28, W * 0.4, H * 0.07, 6); x.fill();
      txt(x, 'YÊN BÁI', W * 0.68, H * 0.335, { size: W * 0.07, color: '#d8341c', align: 'center', weight: 900 });
      txt(x, 'TÂN HÀN', W * 0.74, H * 0.5, { size: W * 0.07, color: '#2c6e1f', align: 'center', weight: 800 });
      txt(x, 'GIẢI BIỂU', W * 0.74, H * 0.58, { size: W * 0.07, color: '#2c6e1f', align: 'center', weight: 800 });
    },
    side(x, W, H) { x.fillStyle = '#7cc243'; x.fillRect(0, 0, W, H); txt(x, 'CẢM XUYÊN HƯƠNG', W / 2, H / 2, { size: Math.min(W, H) * 0.12, color: '#fff', align: 'center', weight: 900, maxW: W * 0.95 }); },
    top(x, W, H) { x.fillStyle = '#7cc243'; x.fillRect(0, 0, W, H); },
  },
  hhdn: {
    front(x, W, H) {
      const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#9be15d'); g.addColorStop(1, '#3fae49');
      x.fillStyle = g; x.fillRect(0, 0, W, H);
      txt(x, 'HOẠT HUYẾT DƯỠNG NÃO', W * 0.05, H * 0.26, { size: H * 0.13, color: '#e0251b', weight: 900, maxW: W * 0.9, stroke: 4 });
      txt(x, 'Hộp 5 vỉ x 20 viên bao phim', W * 0.05, H * 0.38, { size: H * 0.06, color: '#1d4d1d', weight: 600 });
      x.strokeStyle = '#2e7d32'; x.lineWidth = 4; x.beginPath(); x.arc(W * 0.2, H * 0.6, H * 0.13, 0, 7); x.stroke();
      txt(x, 'Traphaco', W * 0.06, H * 0.9, { size: H * 0.11, color: '#fff', weight: 800 });
      x.fillStyle = '#1e5a22';
      for (let i = 0; i < 14; i++) { x.beginPath(); x.ellipse(W * (0.72 + Math.sin(i) * 0.12), H * (0.45 + (i % 5) * 0.08), W * 0.05, H * 0.035, i, 0, 7); x.fill(); }
      x.fillStyle = '#5b3b1f'; x.fillRect(W * 0.71, H * 0.7, W * 0.025, H * 0.25);
    },
    side(x, W, H) { x.fillStyle = '#3fae49'; x.fillRect(0, 0, W, H); txt(x, 'Traphaco', W / 2, H * 0.6, { size: Math.min(W * 0.18, H * 0.4), color: '#fff', align: 'center', weight: 800 }); },
  },
  cotton: {
    front(x, W, H) {
      x.fillStyle = '#ffffff'; x.fillRect(0, 0, W, H);
      x.fillStyle = '#1b2f80'; x.beginPath(); x.moveTo(0, H * 0.45); x.quadraticCurveTo(W * 0.5, H * 0.3, W, H * 0.5); x.lineTo(W, H); x.lineTo(0, H); x.fill();
      x.fillStyle = '#1b2f80'; x.beginPath(); x.arc(W * 0.25, H * 0.2, H * 0.12, 0, 7); x.fill();
      txt(x, '25 g', W * 0.25, H * 0.24, { size: H * 0.1, color: '#fff', align: 'center', weight: 800 });
      txt(x, 'Absorbent Cotton', W * 0.62, H * 0.3, { size: H * 0.08, color: '#1b2f80', align: 'center' });
      txt(x, 'QUICK-', W * 0.5, H * 0.66, { size: H * 0.18, color: '#fff', align: 'center', weight: 900 });
      txt(x, 'NURSE', W * 0.5, H * 0.86, { size: H * 0.18, color: '#fff', align: 'center', weight: 900 });
    },
    side(x, W, H) { x.fillStyle = '#e9edf7'; x.fillRect(0, 0, W, H); },
  },
  gauze: {
    top(x, W, H) {
      x.fillStyle = '#fbfbfb'; x.fillRect(0, 0, W, H);
      x.strokeStyle = '#7db6dd'; x.lineWidth = 3; x.beginPath(); x.ellipse(W * 0.5, H * 0.28, W * 0.32, H * 0.18, 0, 0, 7); x.stroke();
      txt(x, 'BẢO THẠCH', W * 0.5, H * 0.18, { size: H * 0.06, color: '#c62828', align: 'center' });
      txt(x, 'BÔNG GẠC ĐẮP VẾT THƯƠNG', W * 0.5, H * 0.3, { size: H * 0.08, color: '#c62828', align: 'center', weight: 900, maxW: W * 0.6 });
      txt(x, 'Tiệt trùng (Sterilized)', W * 0.5, H * 0.52, { size: H * 0.065, color: '#1565c0', align: 'center' });
      txt(x, 'KT (Size): 8cm x 17cm', W * 0.5, H * 0.66, { size: H * 0.09, color: '#1565c0', align: 'center', weight: 800 });
      for (let i = 0; i < 5; i++) { x.fillStyle = '#9db8d0'; x.fillRect(W * 0.2, H * (0.74 + i * 0.045), W * 0.6, H * 0.012); }
      x.fillStyle = '#1565c0'; x.fillRect(W * 0.03, H * 0.1, W * 0.01, H * 0.8);
    },
    side(x, W, H) { x.fillStyle = '#eef2f5'; x.fillRect(0, 0, W, H); },
  },
  labelSheet: {
    top(x, W, H) {
      x.fillStyle = '#f6efb4'; x.fillRect(0, 0, W, H);
      for (let r = 0; r < 6; r++) for (let k = 0; k < 2; k++) { x.fillStyle = '#fffdf0'; rrect(x, W * (0.06 + k * 0.46), H * (0.05 + r * 0.155), W * 0.42, H * 0.13, 6); x.fill(); }
    },
    side(x, W, H) { x.fillStyle = '#efe7a8'; x.fillRect(0, 0, W, H); },
  },
  papers: {
    top(x, W, H) {
      x.fillStyle = '#fafafa'; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 16; i++) { x.fillStyle = '#b5b5b5'; x.fillRect(W * 0.1, H * (0.08 + i * 0.055), W * (0.5 + (i * 29 % 30) / 100), H * 0.015); }
    },
    side(x, W, H) { x.fillStyle = '#eee'; x.fillRect(0, 0, W, H); },
  },
  padSachet(x, W, H) {
    x.fillStyle = '#f4f6fb'; x.fillRect(0, 0, W, H);
    x.fillStyle = '#1b2f80'; x.fillRect(0, 0, W, H * 0.34);
    txt(x, 'QUICK-NURSE', W / 2, H * 0.24, { size: H * 0.13, color: '#fff', align: 'center', weight: 900 });
    txt(x, 'Gạc tẩm cồn', W / 2, H * 0.55, { size: H * 0.13, color: '#1b2f80', align: 'center', weight: 800 });
    txt(x, 'Alcohol Prep Pad', W / 2, H * 0.72, { size: H * 0.09, color: '#1b2f80', align: 'center' });
    x.strokeStyle = '#c6ccd8'; x.lineWidth = 4; x.strokeRect(4, 4, W - 8, H - 8);
  },
  effSachet(x, W, H) {
    const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#e8ebef'); g.addColorStop(0.5, '#b9c0c9'); g.addColorStop(1, '#e3e6ea');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    txt(x, 'EFFERALGAN', W / 2, H * 0.3, { size: H * 0.15, color: '#1d3f9a', align: 'center', weight: 900 });
    x.fillStyle = '#1d3f9a'; rrect(x, W * 0.3, H * 0.4, W * 0.4, H * 0.15, 6); x.fill();
    txt(x, '500 mg', W / 2, H * 0.52, { size: H * 0.11, color: '#fff', align: 'center', weight: 800 });
    txt(x, 'EFFERVESCENT TABLET', W / 2, H * 0.72, { size: H * 0.07, color: '#1d3f9a', align: 'center' });
    txt(x, 'UPSA SAS FRANCE', W / 2, H * 0.87, { size: H * 0.065, color: '#1d3f9a', align: 'center' });
    x.setLineDash([6, 5]); x.strokeStyle = '#7f8894'; x.lineWidth = 2; x.strokeRect(6, 6, W - 12, H - 12); x.setLineDash([]);
  },
  kitSticker(x, W, H) {
    // nhãn Inochi trên thân hộp (mặt trước)
    x.fillStyle = '#efe6d6'; x.fillRect(0, 0, W, H);
    x.fillStyle = '#f7f9fb'; rrect(x, W * 0.12, H * 0.18, W * 0.76, H * 0.6, 18); x.fill();
    x.fillStyle = '#9fd0d6'; rrect(x, W * 0.15, H * 0.22, W * 0.11, H * 0.08, 10); x.fill();
    txt(x, 'inochi', W * 0.205, H * 0.285, { size: H * 0.06, color: '#fff', align: 'center' });
    txt(x, 'Hộp đựng thuốc', W * 0.15, H * 0.39, { size: H * 0.07, color: '#223', weight: 800 });
    txt(x, 'gia đình Okina', W * 0.15, H * 0.47, { size: H * 0.07, color: '#223', weight: 800 });
    txt(x, 'Okina Family Medicine Box', W * 0.15, H * 0.54, { size: H * 0.04, color: '#556' });
    for (let i = 0; i < 9; i++) { x.fillStyle = '#c3c8cf'; x.fillRect(W * 0.42, H * (0.27 + i * 0.045), W * 0.3, H * 0.012); }
    shiba(x, W * 0.78, H * 0.72, H * 0.12);
  },
  kitTop(x, W, H) {
    x.fillStyle = '#efe6d6'; x.fillRect(0, 0, W, H);
    x.fillStyle = '#f6f2ea'; x.beginPath(); x.arc(W * 0.24, H * 0.68, H * 0.17, 0, 7); x.fill();
    shiba(x, W * 0.21, H * 0.7, H * 0.11);
    x.fillStyle = '#d62828'; heart(x, W * 0.3, H * 0.74, H * 0.07);
    txt(x, 'Cùng Inochi khoẻ mạnh nhé!', W * 0.24, H * 0.54, { size: H * 0.035, color: '#7a4a2a', align: 'center' });
    txt(x, 'inochi', W * 0.6, H * 0.8, { size: H * 0.05, color: 'rgba(0,0,0,0.12)', align: 'center' });
  },
};

function heart(x, cx, cy, s) {
  x.beginPath(); x.moveTo(cx, cy + s * 0.9);
  x.bezierCurveTo(cx - s * 1.4, cy, cx - s * 0.7, cy - s * 1.0, cx, cy - s * 0.3);
  x.bezierCurveTo(cx + s * 0.7, cy - s * 1.0, cx + s * 1.4, cy, cx, cy + s * 0.9); x.fill();
}
function shiba(x, cx, cy, s) {
  x.fillStyle = '#d99a52';
  x.beginPath(); x.moveTo(cx - s * 0.8, cy - s * 0.6); x.lineTo(cx - s * 0.5, cy - s * 1.3); x.lineTo(cx - s * 0.2, cy - s * 0.7); x.fill();
  x.beginPath(); x.moveTo(cx + s * 0.8, cy - s * 0.6); x.lineTo(cx + s * 0.5, cy - s * 1.3); x.lineTo(cx + s * 0.2, cy - s * 0.7); x.fill();
  x.beginPath(); x.ellipse(cx, cy - s * 0.3, s * 0.85, s * 0.7, 0, 0, 7); x.fill();
  x.beginPath(); x.ellipse(cx, cy + s * 0.6, s * 0.7, s * 0.6, 0, 0, 7); x.fill();
  x.fillStyle = '#fff3e0'; x.beginPath(); x.ellipse(cx, cy - s * 0.1, s * 0.45, s * 0.35, 0, 0, 7); x.fill();
  x.fillStyle = '#3a2a1a'; x.beginPath(); x.arc(cx - s * 0.3, cy - s * 0.4, s * 0.07, 0, 7); x.arc(cx + s * 0.3, cy - s * 0.4, s * 0.07, 0, 7); x.fill();
  x.fillStyle = '#d62828'; heart(x, cx, cy + s * 0.55, s * 0.4);
}
