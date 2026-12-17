import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { INFO, CATS, TOUR } from './data.js';
import * as TX from './textures.js';
import * as B from './models.js';
import LOGO_URL from '../public/brand/xbrain-logo-480.png';
import { ZONES } from './zones/index.js';
import { buildShell } from './zones/shell.js';
import { wallColumn } from './zones/kit.js';
import { ROOM, PANTRY, VIEW, DESK, DESK_X, DESK_ROWS, PILLARS, COL } from './zones/layout.js';

const { Vector3: V3, Quaternion: Q4, Euler, Box3 } = THREE;
const $ = (s) => document.querySelector(s);

// ================= Chế độ & chất lượng =================
const params = new URLSearchParams(location.search);
const forced = params.get('mode');
const coarse = matchMedia('(pointer: coarse)').matches;
const MOBILE = forced ? forced === 'mobile' : (coarse || innerWidth < 760);
TX.Q.scale = MOBILE ? 0.6 : 1;
TX.Q.aniso = MOBILE ? 2 : 4;
B.LQ.seg = MOBILE ? 12 : 18;
document.body.classList.add(MOBILE ? 'is-mobile' : 'is-web');
// Nhúng: ?embed=1, hoặc tự nhận khi trang nằm trong iframe (SharePoint, Teams…)
let inFrame = false; try { inFrame = window.self !== window.top; } catch (e) { inFrame = true; }
const EMBED = params.get('embed') === '1' || (inFrame && params.get('embed') !== '0');
if (EMBED) document.body.classList.add('is-embed');
// Link công khai để nhúng: bản đang mở nếu là https, ngược lại dùng bản GitHub Pages
// Nhúng trên thiết bị cảm ứng: chặn thao tác 3D cho tới khi người xem chạm, để vuốt vẫn cuộn được trang chứa
const GATE = EMBED && coarse;
const root = document.documentElement;
if (GATE) root.classList.add('gated');
// Mobile xoay ngang / màn hình thấp: bảng thông tin nằm bên phải thay vì trượt từ dưới
const LAND = matchMedia('(orientation: landscape) and (max-height: 500px)');
const PUBLIC_URL = location.protocol === 'https:' ? location.origin + location.pathname : 'https://jackblue-xb.github.io/medicine-kit-3d/';

const canvasEl = $('#c');
const renderer = new THREE.WebGLRenderer({ canvas: canvasEl, antialias: !MOBILE, powerPreference: 'high-performance' });
let DPR = Math.min(devicePixelRatio || 1, MOBILE ? 1.5 : 1.75);
renderer.setPixelRatio(DPR);
const SHADOWS = !MOBILE;
if (SHADOWS) {
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
}

const scene = new THREE.Scene();
// Nền trung tính theo Brand Guideline XBrain mục 3.1 (trắng / xám #D3D1CF)
scene.background = new THREE.Color(0xeceae7);
scene.fog = new THREE.Fog(0xeceae7, 36, 80);
const camera = new THREE.PerspectiveCamera(40, 1, 0.02, 120);
// Toàn cảnh văn phòng nhìn từ phía vách kính, trên cao (tường kiểu nhà búp bê nên nhìn xuyên được)
const HOME_CAM = MOBILE ? { pos: new V3(-2.5, 28, 24), target: new V3(0.4, 0, -1.4) } : { pos: new V3(-7.5, 19, 21), target: new V3(-1.2, 0, -1.6) };
const CAB_CAM = { pos: new V3(1.75, 1.75, 2.95), target: new V3(0, 0.62, 0.1) };
camera.position.set(-9, 24, 27);

const controls = new OrbitControls(camera, canvasEl);
controls.enableDamping = true;
controls.dampingFactor = 0.09;
controls.minDistance = 0.12;
controls.maxDistance = 42;
controls.maxPolarAngle = Math.PI * 0.495;
controls.target.copy(HOME_CAM.target);
controls.zoomToCursor = !MOBILE;

scene.add(new THREE.HemisphereLight(0xffffff, 0x9a8f80, 1.9));
const sun = new THREE.DirectionalLight(0xffffff, 1.6);
// tủ y tế quay mặt ra +x (lối đi) nên nắng chiếu từ phía +x
sun.position.set(3.2, 4, -2.2);
sun.target.position.set(0.4, 0.4, 0);
scene.add(sun, sun.target);
if (SHADOWS) {
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -1.6, right: 1.6, top: 1.6, bottom: -1.6, near: 0.5, far: 9 });
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.015;
}

if (!SHADOWS) {
  const blobGeo = new THREE.PlaneGeometry(1.7, 0.95); blobGeo.rotateX(-Math.PI / 2);
  const blobM = new THREE.Mesh(blobGeo, new THREE.MeshBasicMaterial({ map: TX.shadowBlobTex(), transparent: true, depthWrite: false }));
  blobM.position.set(0, 0.002, 0); scene.add(blobM);
}
const plat = B.platform();
// bàn trưng bày nằm trước mặt tủ y tế: xoay cùng tủ (tủ quay mặt ra +x)
plat.position.applyAxisAngle(new V3(0, 1, 0), Math.PI / 2); plat.rotation.y += Math.PI / 2;
plat.scale.set(1, 0.001, 1); plat.visible = false;
scene.add(plat);

const world = new THREE.Group();
scene.add(world);

// ================= Nút (node) & bố cục =================
const nodes = {};
let needs = true;
const dirty = () => { needs = true; };

function node(id, obj, parentId, opts = {}) {
  const parent = parentId ? nodes[parentId] : null;
  const n = { id, obj, parent, children: [], info: INFO[opts.infoKey || id] || { name: id }, exploded: false, ...opts };
  obj.userData.nodeId = id;
  nodes[id] = n;
  if (parent) { parent.children.push(n); parent.obj.add(obj); }
  return n;
}

function localBox(obj) {
  const p = obj.parent;
  const pos = obj.position.clone(), q = obj.quaternion.clone(), s = obj.scale.clone();
  if (p) p.remove(obj);
  obj.position.set(0, 0, 0); obj.quaternion.identity(); obj.scale.set(1, 1, 1);
  obj.updateMatrixWorld(true);
  const b = new Box3().setFromObject(obj);
  obj.position.copy(pos); obj.quaternion.copy(q); obj.scale.copy(s);
  if (p) p.add(obj);
  return b;
}

// Trả về pose sao cho tâm-đáy của vật (sau khi xoay) nằm tại p
function pose(n, a, raw = false) {
  const [x, y, z, rx = 0, ry = 0, rz = 0, order = 'XYZ'] = a;
  const quat = new Q4().setFromEuler(new Euler(rx, ry, rz, order));
  if (raw) return { pos: new V3(x, y, z), quat };
  const b = n.box || (n.box = localBox(n.obj));
  const mn = new V3(Infinity, Infinity, Infinity), mx = new V3(-Infinity, -Infinity, -Infinity), c = new V3();
  for (let i = 0; i < 8; i++) {
    c.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).applyQuaternion(quat);
    mn.min(c); mx.max(c);
  }
  return { pos: new V3(x - (mn.x + mx.x) / 2, y - mn.y, z - (mn.z + mx.z) / 2), quat };
}

function place(n, home, exp, rawHome = false, rawExp = false) {
  n.home = pose(n, home, rawHome);
  n.exp = exp ? pose(n, exp, rawExp) : n.home;
  n.obj.position.copy(n.home.pos);
  n.obj.quaternion.copy(n.home.quat);
  n.scale0 = n.obj.scale.clone();
}
const placeRaw = (n, home, exp) => { place(n, home, exp, true, true); return n; };

// ================= Dựng thế giới =================
const { CAB, KIT, TRAY } = B;
const FL = CAB.plinth + CAB.T;          // mặt sàn trong tủ
const SH = CAB.shelfY + CAB.T;          // mặt kệ
const PL = 0.445;                       // mặt bàn trưng bày
const P2 = Math.PI / 2;

// --- Tủ ---
const cabObj = new THREE.Group();
cabObj.add(B.cabinetBody());
const doors = B.cabinetDoors();
doors.forEach((d) => cabObj.add(d));
cabObj.rotation.y = P2;   // chắn ngang đầu dãy bàn 3, cánh quay ra lối đi (+x), đối diện gian bếp
world.add(cabObj);
const cab = node('cabinet', cabObj, null, { container: true });
cab.home = { pos: new V3(), quat: cabObj.quaternion.clone() }; cab.exp = cab.home; cab.scale0 = new V3(1, 1, 1);
cab.onOpen = () => doors.forEach((d, i) => tweenRotY(d, d.userData.openAngle, 900 + i * 120));
cab.onClose = () => doors.forEach((d) => tweenRotY(d, 0, 700));

// ---- Nhận diện XBrain trong cảnh 3D ----
// Màu phân vai: Brand Guideline mục 3.2 Secondary Colors (dùng để phân biệt vai trò); cam chính mục 3.1.
const BRAND = { orange: '#F97C00', teal: '#425453', blue: '#007BC1', green: '#25AC9D' };
const HEAD = '"Manrope", "Segoe UI", Roboto, Arial, sans-serif';
// Biển vẽ bằng canvas: vẽ ngay, rồi vẽ lại khi font Manrope tải xong
function brandSign(w, h, draw, xkeep) {
  const m = B.sign(w, h, draw, xkeep);
  const redraw = () => {
    const tex = m.material.map, c = tex.image, x = c.getContext('2d');
    x.clearRect(0, 0, c.width, c.height); draw(x, c.width, c.height); tex.needsUpdate = true; dirty();
  };
  if (document.fonts) document.fonts.load(`800 20px ${HEAD}`).then(redraw, () => {});
  m.userData.redraw = redraw;
  return m;
}
// Nhãn trên tủ: 2/3 trái = đồ mới chưa dùng, 1/3 phải = chai đang dùng dở (chai cá nhân)
function plaque(title, sub, color) {
  return (x, W, H) => {
    x.fillStyle = '#ffffff'; TX.rrect(x, 4, 4, W - 8, H - 8, 18); x.fill();
    x.fillStyle = color; TX.rrect(x, 4, 4, W - 8, H * 0.5, 18); x.fill(); x.fillRect(4, H * 0.3, W - 8, H * 0.24);
    TX.txt(x, title, W / 2, H * 0.38, { size: H * 0.24, color: '#fff', align: 'center', weight: 800, maxW: W - 30, family: HEAD });
    TX.txt(x, sub, W / 2, H * 0.8, { size: H * 0.17, color: BRAND.teal, align: 'center', weight: 700, maxW: W - 30, family: HEAD });
  };
}
const DOOR_SIGNS = [
  plaque('NƯỚC MUỐI MỚI', 'Chai chưa dùng · lấy ở đây', BRAND.blue),
  plaque('HỘP THUỐC · KHẨU TRANG', 'Cồn · gạc · khẩu trang mới', BRAND.green),
  plaque('ĐANG DÙNG DỞ', 'Chai cá nhân có dán tên', BRAND.orange),
];
doors.forEach((d, i) => {
  const s = brandSign(0.3, 0.09, DOOR_SIGNS[i]);
  const dir = i === 0 ? 1 : -1, dw = CAB.W / 3 - 0.003;
  s.position.set(dir * dw / 2, 0.5, CAB.T / 2 + 0.0008);
  d.add(s);
});
function strip(text, color) {
  return (x, W, H) => { x.fillStyle = color; x.fillRect(0, 0, W, H); TX.txt(x, text, W / 2, H * 0.74, { size: H * 0.62, color: '#fff', align: 'center', weight: 800, maxW: W - 10, family: HEAD }); };
}
const shelfL = brandSign(0.42, 0.016, strip('▲ NƯỚC MUỐI MỚI – CHƯA DÙNG', BRAND.blue), true);
shelfL.position.set(-0.17, CAB.shelfY + CAB.T / 2, CAB.D / 2 - CAB.T / 2 + 0.0012);
const shelfR = brandSign(0.3, 0.016, strip('▲ ĐANG DÙNG DỞ – CHAI CÓ TÊN', BRAND.orange), true);
shelfR.position.set(0.4, CAB.plinth + CAB.T / 2, CAB.D / 2 + 0.0012);
cabObj.add(shelfL, shelfR);

// Biển tài sản ở hông phải tủ: logo XBrain bản màu chính trên nền trắng (mục 2.7, trường hợp 2),
// đúng file logo gốc, không đổi màu/không hiệu ứng (mục 2.6), chừa vùng trống quanh logo (mục 2.4).
const logoImg = new Image();
function assetTag(x, W, H) {
  x.fillStyle = '#ffffff'; TX.rrect(x, 3, 3, W - 6, H - 6, 22); x.fill();
  x.fillStyle = BRAND.orange; x.fillRect(3, H - 14, W - 6, 11);
  const lw = W * 0.62, lh = lw / 3.39;
  if (logoImg.complete && logoImg.naturalWidth) x.drawImage(logoImg, (W - lw) / 2, H * 0.14, lw, lh);
  TX.txt(x, 'TỦ Y TẾ VĂN PHÒNG', W / 2, H * 0.8, { size: H * 0.13, color: BRAND.teal, align: 'center', weight: 800, maxW: W - 40, family: HEAD });
}
const tag = brandSign(0.24, 0.12, assetTag);
tag.position.set(CAB.W / 2 + 0.0008, 0.5, 0.02);
tag.rotation.y = Math.PI / 2;
cabObj.add(tag);
logoImg.onload = () => tag.userData.redraw();
logoImg.src = LOGO_URL;

const planterN = node('planter', B.planter(), 'cabinet', { static: true });
place(planterN, [0, 0, 0], null, true);

// --- tiện ích cho chi tiết bên trong ---
// inner: chỉ hiện khi container cha được mở (tiết kiệm draw call khi đóng)
function inner(n) { n.inner = true; n.obj.visible = false; n.obj.scale.setScalar(0.001); return n; }
function clusterNode(id, kind, offs, spread, home, exp, fills) {
  const obj = B.bottleCluster(kind, offs, fills);
  const n = node(id, obj, 'cabinet', { container: true });
  place(n, home, exp);
  const ims = obj.children, m4 = new THREE.Matrix4();
  const setK = (k) => {
    offs.forEach((o, i) => {
      const t = spread[i];
      ims.forEach((im) => {
        m4.makeRotationY(o[2] + (t[2] - o[2]) * k);
        if (im.userData.h) m4.scale(new V3(1, im.userData.h[i], 1));
        m4.setPosition(o[0] + (t[0] - o[0]) * k, 0.004, o[1] + (t[1] - o[1]) * k);
        im.setMatrixAt(i, m4);
      });
    });
    ims.forEach((im) => { im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); im.computeBoundingBox(); });
  };
  n.cluster = { setK, k: 0 };
  const go = (to, dur) => {
    const k0 = n.cluster.k; kill(n.cluster.tw);
    n.cluster.tw = tween(dur, (t) => { n.cluster.k = k0 + (to - k0) * ease(t); setK(n.cluster.k); });
  };
  n.onOpen = () => go(1, 850);
  n.onClose = () => go(0, 650);
  return n;
}

// --- Kệ trên, khoang chính ---
const salOffs = [], salSpread = [];
for (let i = 0; i < 7; i++) { salOffs.push([-0.225 + i * 0.075, -0.0375, i * 0.7]); salSpread.push([-0.3 + i * 0.1, -0.065, 0]); }
for (let i = 0; i < 6; i++) { salOffs.push([-0.1875 + i * 0.075, 0.0375, i * 1.3]); salSpread.push([-0.25 + i * 0.1, 0.065, 0]); }
clusterNode('saline_a', 'saline', salOffs, salSpread, [-0.13, SH, -0.13], [-0.42, PL, 0.56]);

// Hộp gạc tẩm cồn -> từng gói
const pads = node('alcohol_pads', B.printedBox([0.1, 0.045, 0.05], TX.FACES.alcoholPads), 'cabinet', { container: true });
place(pads, [-0.31, SH, -0.03], [0.62, PL, 0.86]);
for (let i = 0; i < 3; i++) {
  const s = node(`pad_s${i + 1}`, B.sachet(0.06, 0.06, TX.FACES.padSachet, '#f4f6fb'), 'alcohol_pads', { infoKey: 'pad_sachet' });
  place(s, [0, 0.01 + i * 0.004, 0], [-0.075 + i * 0.075, 0, 0.12, 0, (i - 1) * 0.15, 0], true, false);
  inner(s);
}
const padOpen = node('pad_open', B.plainBox(0.055, 0.002, 0.045, 0xf6f6f0), 'alcohol_pads', { infoKey: 'pad_open' });
place(padOpen, [0, 0.01, 0], [0, 0, 0.21, 0, 0.3, 0], true, false); inner(padOpen);

// Hộp khẩu trang -> từng chiếc; chiếc đầu tiên tách được 4 lớp
const maskT = B.maskTex(), dotT = B.dotsTex();
function maskBox(boxId, faces, color, home, exp) {
  const box = node(boxId, B.printedBox([0.19, 0.1, 0.095], faces), 'cabinet', { container: true });
  place(box, home, exp);
  for (let i = 0; i < 3; i++) {
    const id = `${boxId}_m${i + 1}`, first = i === 0;
    const obj = new THREE.Group(); obj.add(B.maskFrame());
    if (!first) obj.add(B.maskLayer(color, 1, maskT));
    const m = node(id, obj, boxId, { container: first, infoKey: first ? 'mask_split' : 'mask_unit' });
    if (first) {
      [['mask_l4', 0xffffff, maskT], ['mask_l3', 0xe6ebef, dotT], ['mask_l2', 0xf2f6f9, dotT], ['mask_l1', color, maskT]].forEach(([key, c, map], j) => {
        const l = node(`${id}_${key}`, B.maskLayer(c, 1, map), id, { infoKey: key });
        place(l, [0, 0.0006 * j, 0], [0, 0.03 + j * 0.036, 0], true, true);
      });
    }
    place(m, [0, 0.012 + i * 0.006, 0], [0.12, 0, 0.17 + i * 0.125, 0, -0.08, 0], true, false);
    inner(m);
  }
}
maskBox('masks_a', TX.FACES.masksA, 0x7cc6ec, [-0.46, SH, 0.06, 0, 0.06, 0], [-0.66, PL, 0.86]);
place(node('label_sheet', B.printedBox([0.15, 0.002, 0.2], TX.FACES.labelSheet, '#f6efb4', 192), 'cabinet'), [-0.24, SH, 0.13, 0, -0.08, 0], [-0.62, PL, 1.13]);
place(node('alcohol_spray', B.sprayBottle(), 'cabinet'), [-0.08, SH, 0.07, 0, 0.4, 0], [0.74, PL, 0.58, 0, -0.5, 0]);
place(node('marker', B.marker(), 'cabinet'), [-0.12, SH, 0.18, 0, 0.5, 0], [-0.36, PL, 1.16, 0, 0.3, 0]);
maskBox('masks_b', TX.FACES.masksB, 0x8fd3f0, [0.08, SH, 0.06], [0.3, PL, 0.86]);

// --- Hộp thuốc (dựng con trước rồi mới đặt hộp) ---
const kitObj = new THREE.Group();
kitObj.add(B.kitBody());
const kit = node('kit', kitObj, 'cabinet', { container: true, xray: true });

const lid = node('kit_lid', B.kitLid(), 'kit', { xray: true });
place(lid, [0, 0, 0], null, true);
lid.exp = pose(lid, [0, 0.24, -0.08, 0.6, 0, 0]);

// Khay trên
const trayObj = new THREE.Group();
trayObj.add(B.trayBody());
const tray = node('tray', trayObj, 'kit', { container: true, xray: true });

const eff = node('efferalgan', new THREE.Group(), 'tray', { container: true });
for (let i = 0; i < 3; i++) {
  const s = node(`eff_s${i + 1}`, B.printedBox([0.065, 0.004, 0.06], { top: TX.FACES.effSachet, side: TX.FACES.efferalgan.side }, '#c3c9d1', 192), 'efferalgan', { infoKey: 'eff_sachet' });
  place(s, [(i - 1) * 0.008, i * 0.004, (i - 1) * 0.006, 0, (i - 1) * 0.12, 0], [(i - 1) * 0.08, 0, 0], true, true);
}
inner(placeRaw(node('eff_tab', B.pill('effer', 0xf7f7f2), 'efferalgan'), [0, 0.006, 0], [0, 0.0025, 0.075]));
place(eff, [-0.075, 0.004, 0.06], [-0.13, 0, 0.3]);

const dec = node('decolgen', new THREE.Group(), 'tray', { container: true });
placeRaw(node('dec_blister', B.blister({ cols: 5, rows: 2, w: 0.11, d: 0.05, color: 0xeef0a8 }), 'decolgen'), [0, 0, 0], [0, 0, 0.075]);
placeRaw(node('dec_strip', B.printedBox([0.14, 0.002, 0.06], { top: TX.FACES.decolgenStrip.front, side: TX.FACES.decolgenStrip.side }, '#f3f6f4', 256), 'decolgen'), [0.004, 0.0105, 0.003, 0, 0.05, 0], [0, 0, 0]);
place(dec, [0.075, 0.004, 0.06], [0.21, 0, 0.3]);

const vitc = node('vitc', B.tube('vitc', 0.0145, 0.155), 'tray', { container: true });
for (let i = 0; i < 2; i++) inner(placeRaw(node(`vitc_tab${i + 1}`, B.pill('effer', 0xf6a04d), 'vitc', { infoKey: 'vitc_tab' }), [0, 0.05, 0], [0.045, 0.05 + i * 0.04, 0.012, P2, 0, 0]));
place(vitc, [0, 0.004, -0.075, 0, 0, P2], [-0.03, 0, 0.3, P2, 0, 0]);

const omObj = new THREE.Group();
omObj.add(B.printedBox([0.045, 0.17, 0.022], TX.FACES.omron, '#f2d9a6', 256));
const omron = node('omron', omObj, 'tray', { container: true });
inner(placeRaw(node('thermometer', B.thermometer(), 'omron'), [0, 0.02, 0], [-0.062, 0.02, 0]));
place(omron, [0, 0.004, -0.03, -P2, P2, 0, 'YXZ'], [0.075, 0, 0.3, -P2, 0, 0]);

place(tray, [0, KIT.H - TRAY.H + 0.002, 0], [0.42, 0, 0.02], true, false);

// Thùng dưới
const gz = node('gauze', new THREE.Group(), 'kit', { container: true });
const gzExp = [[-0.11, -0.12], [0.11, -0.12], [-0.11, 0]];
for (let i = 0; i < 3; i++) {
  const g = B.printedBox([0.19, 0.006, 0.085], { top: TX.FACES.gauze.top, side: TX.FACES.gauze.side }, '#fbfbfb', 256);
  placeRaw(node(`gauze_p${i + 1}`, g, 'gauze', { infoKey: 'gauze_pack' }), [i * 0.006, i * 0.006, -i * 0.004, 0, (i - 1) * 0.04, 0], [gzExp[i][0], 0, gzExp[i][1]]);
}
inner(placeRaw(node('gauze_pad', B.gauzePad(), 'gauze'), [0, 0.004, 0], [0.11, 0, 0, 0, P2, 0]));
place(gz, [-0.06, KIT.T, 0.055], [-0.17, 0, 0.46]);

const bd = node('bandage', new THREE.Group(), 'kit', { container: true });
[-0.03, 0.03].forEach((z, i) => placeRaw(node(`bandage_r${i + 1}`, B.roll(0.028, 0.1), 'bandage', { infoKey: 'bandage_roll' }), [0, 0, z], [i ? 0.075 : -0.075, 0, 0]));
inner(placeRaw(node('bandage_clips', B.bandageClips(), 'bandage'), [0, 0.02, 0], [0, 0, 0.09]));
place(bd, [0.095, KIT.T, 0.05], [0.2, 0, 0.3]);

const cxhObj = new THREE.Group();
cxhObj.add(B.printedBox([0.07, 0.095, 0.06], TX.FACES.cxh, '#f7fbef', 256));
const cxh = node('cxh', cxhObj, 'kit', { container: true });
inner(placeRaw(node('cxh_blister', B.blister({ cols: 2, rows: 5, w: 0.05, d: 0.085, pill: 'capsule', color: 0x1f9a46 }), 'cxh'), [0, 0.0475, 0, P2, 0, 0], [0.072, 0.0475, -0.026, P2, 0, 0]));
inner(placeRaw(node('cxh_cap', B.pill('capsule', 0x1f9a46), 'cxh'), [0, 0.04, 0], [0.0, -0.03, -0.026, P2, 0, 0]));
place(cxh, [-0.115, KIT.T, -0.055, -P2, 0, 0], [-0.27, 0, 0.3, -P2, 0, 0]);

const hhObj = new THREE.Group();
hhObj.add(B.printedBox([0.12, 0.075, 0.03], TX.FACES.hhdn, '#3fae49', 256));
const hhdn = node('hhdn', hhObj, 'kit', { container: true });
inner(placeRaw(node('hhdn_blister', B.blister({ cols: 5, rows: 4, w: 0.1, d: 0.065, color: 0x2b2b2e }), 'hhdn'), [0, 0.0375, 0, P2, 0, 0], [0, -0.045, -0.012, P2, 0, 0]));
inner(placeRaw(node('hhdn_tab', B.pill('tablet', 0x2b2b2e), 'hhdn'), [0, 0.03, 0], [0.075, -0.045, -0.0128, P2, 0, 0]));
place(hhdn, [-0.01, KIT.T, -0.06, -P2, 0, 0], [-0.11, 0, 0.3, -P2, 0, 0]);

const cot = node('cotton', B.printedBox([0.09, 0.07, 0.06], TX.FACES.cotton, '#fff', 256), 'kit', { container: true });
inner(placeRaw(node('cotton_tuft', B.cottonTuft(), 'cotton'), [0, 0.005, 0], [0.1, 0, 0]));
place(cot, [0.105, KIT.T, -0.06], [0.05, 0, 0.3]);
place(node('tomihu', B.bottle({ size: 'small', label: 'tomihu', glass: 0xf4f4f0, glassOpacity: 0.6, cap: 0xf4f4f0 }), 'kit'), [-0.03, KIT.T + 0.018, 0.05, 0, 0, P2], [0.03, 0, 0.46]);
place(node('povidine', B.bottle({ size: 'tiny', label: 'povidine', glass: 0xc98a1b, glassOpacity: 0.95, cap: 0x111111, tipCap: false }), 'kit'), [0.03, KIT.T, 0, 0, 0, 0], [0.12, 0, 0.46]);

place(kit, [-0.38, FL, 0], [-0.14, PL, 0.8]);

// --- Kệ dưới & khoang phụ ---
const alcOffs = [], alcSpread = [];
for (const x of [-0.0375, 0.0375]) for (const z of [-0.1125, -0.0375, 0.0375, 0.1125]) { alcOffs.push([x, z, (x + z) * 9]); alcSpread.push([x * 1.5, z * 1.45, 0]); }
clusterNode('alcohol_b', 'alcohol', alcOffs, alcSpread, [0.1, FL, 0], [0.06, PL, 0.56, 0, P2, 0]);

const sbOffs = [], sbSpread = [];
for (const x of [-0.075, 0, 0.075]) for (const z of [-0.0375, 0.0375]) { sbOffs.push([x, z, x * 20]); sbSpread.push([x * 1.4, z * 1.5, 0]); }
clusterNode('saline_b', 'salineB', sbOffs, sbSpread, [0.4, FL, 0], [0.45, PL, 0.56], [0.55, 0.3, 0.7, 0.42, 0.62, 0.25]);

place(node('papers', B.printedBox([0.21, 0.006, 0.28], TX.FACES.papers, '#fafafa', 192), 'cabinet'), [0.4, SH, 0.04, 0, 0.05, 0], [0.76, PL, 1.12]);

// ================= Văn phòng: vỏ + các khu (src/zones) =================
// Nút gốc của 1 khu: đặt obj vào thế giới ở vị trí hiện có của obj
function zoneRoot(id, obj, opts = {}) {
  world.add(obj);
  const n = node(id, obj, null, { container: true, ...opts });
  n.home = { pos: obj.position.clone(), quat: obj.quaternion.clone() }; n.exp = n.home; n.scale0 = obj.scale.clone();
  return n;
}
cab.xray = true;
const ctx = {
  THREE, B, TX, INFO, CATS, nodes, scene, node, place, placeRaw, inner, zoneRoot, brandSign, BRAND, HEAD, MOBILE, P2,
  tweenRotY: (o, a, d) => tweenRotY(o, a, d), dirty: () => dirty(),
  wallColumn: (id, name) => wallColumn(ctx, id, name),
};
const shell = buildShell(ctx);
for (const z of ZONES) Object.assign(INFO, z.INFO || {});
for (const z of ZONES) {
  try { z.build(ctx); } catch (e) { console.error('Lỗi dựng khu', e); }
}
for (const n of Object.values(nodes)) if (n.afterBuild) n.afterBuild();
for (const [id, th] of Object.entries(VIEW)) if (nodes[id]) nodes[id].viewTheta = th;

// --- Vật liệu riêng cho từng node (để tô sáng / x-ray độc lập) ---
function ownMeshes(n, fn) {
  const walk = (o) => {
    if (o !== n.obj && o.userData.nodeId) return;
    if (o.isMesh) fn(o);
    o.children.forEach(walk);
  };
  walk(n.obj);
}
for (const n of Object.values(nodes)) {
  n.mats = [];
  ownMeshes(n, (m) => {
    m.userData.owner = n.id;
    const cl = (mt) => { const c = mt.clone(); c.userData.base = { t: mt.transparent, o: mt.opacity, d: mt.depthWrite }; n.mats.push(c); return c; };
    m.material = Array.isArray(m.material) ? m.material.map(cl) : cl(m.material);
  });
}

// Lưu bố cục người dùng (web): mỗi trình duyệt có bố cục riêng
const LS_KEY = 'mk3d.layout.v1';
try {
  const saved = JSON.parse(localStorage.getItem(LS_KEY) || '{}');
  for (const [id, p] of Object.entries(saved)) if (nodes[id] && !MOBILE) nodes[id].userPos = new V3(...p);
} catch (e) { /* ignore */ }
function saveLayout() {
  const o = {};
  for (const n of Object.values(nodes)) if (n.userPos) o[n.id] = n.userPos.toArray().map((v) => +v.toFixed(4));
  try { localStorage.setItem(LS_KEY, JSON.stringify(o)); } catch (e) { /* ignore */ }
}

// ================= Tween =================
const tweens = [];
const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
function tween(dur, fn, done) { const t = { t0: performance.now(), dur, fn, done }; tweens.push(t); dirty(); return t; }
function kill(t) { if (t) t.dead = true; }

function tweenT(obj, pos, quat, dur = 750, done) {
  kill(obj.userData.twT);
  const p0 = obj.position.clone(), q0 = obj.quaternion.clone();
  obj.userData.twT = tween(dur, (k) => {
    const e = ease(k);
    if (pos) obj.position.lerpVectors(p0, pos, e);
    if (quat) obj.quaternion.slerpQuaternions(q0, quat, e);
  }, done);
}
function tweenS(obj, scale, dur = 450, done) {
  kill(obj.userData.twS);
  const s0 = obj.scale.clone();
  obj.userData.twS = tween(dur, (k) => obj.scale.lerpVectors(s0, scale, ease(k)), done);
}
function tweenRotY(obj, a, dur) {
  kill(obj.userData.twR);
  const a0 = obj.rotation.y;
  obj.userData.twR = tween(dur, (k) => { obj.rotation.y = a0 + (a - a0) * ease(k); });
}
let camTw = null;
function tweenCam(pos, target, dur = 1000) {
  kill(camTw);
  const p0 = camera.position.clone(), t0 = controls.target.clone();
  camTw = tween(dur, (k) => {
    const e = ease(k);
    camera.position.lerpVectors(p0, pos, e);
    controls.target.lerpVectors(t0, target, e);
  });
}

function hideNode(n) { tweenS(n.obj, new V3(0.001, 0.001, 0.001), 380, () => { n.obj.visible = false; }); }
function showNode(n) { n.obj.visible = true; tweenS(n.obj, n.scale0, 480); }
function showPlatform(on) {
  if (on) { plat.visible = true; tweenS(plat, new V3(1, 1, 1), 600); } else tweenS(plat, new V3(1, 0.001, 1), 400, () => { plat.visible = false; });
}

// ================= Mở / tách =================
const chainOf = (n) => { const c = []; for (let x = n; x; x = x.parent) c.unshift(x); return c; };
const targetOf = (c) => (c.userPos ? { pos: c.userPos, quat: c.exp.quat } : c.exp);

function explode(n, opts = {}) {
  if (!n.container) return;
  const chain = chainOf(n).slice(0, -1);
  for (const a of chain) if (!a.exploded) explode(a, { noFrame: true });
  for (const m of Object.values(nodes)) if (m.exploded && m !== n && !chain.includes(m)) collapse(m, { noFrame: true });
  if (!n.exploded) {
    n.exploded = true;
    if (n.onOpen) n.onOpen();
    n.children.forEach((c, i) => {
      if (c.static) return;
      const t = targetOf(c);
      if (c.inner) { c.obj.visible = true; tweenS(c.obj, c.scale0, 500); }
      setTimeout(() => tweenT(c.obj, t.pos, t.quat, 850), n === cab ? 250 + i * 35 : i * 40);
    });
    if (n.parent) for (const s of n.parent.children) if (s !== n && !s.static) hideNode(s);
    if (n === cab) showPlatform(true);
  }
  if (!opts.noFrame) frameNode(n, true);
  updateButtons();
}

function collapse(n, opts = {}) {
  if (!n.exploded) return;
  for (const c of n.children) if (c.exploded) collapse(c, { noFrame: true });
  n.exploded = false;
  if (n.onClose) n.onClose();
  for (const c of n.children) {
    if (c.static) continue;
    tweenT(c.obj, c.home.pos, c.home.quat, 700);
    if (c.inner) tweenS(c.obj, new V3(0.001, 0.001, 0.001), 700, () => { c.obj.visible = false; });
  }
  if (n.parent) for (const s of n.parent.children) if (s !== n && !s.static) showNode(s);
  if (n === cab) showPlatform(false);
  if (!opts.noFrame) {
    if (n.parent) frameNode(n.parent, true); else tweenCam(HOME_CAM.pos, HOME_CAM.target);
  }
  updateButtons();
}

// Tính hộp bao ở trạng thái CUỐI (sau khi tween xong) để căn camera
function finalBox(n, asExploded) {
  const saved = [];
  const setT = (m, t, s) => { saved.push([m, m.obj.position.clone(), m.obj.quaternion.clone(), m.obj.scale.clone(), m.obj.visible]); m.obj.position.copy(t.pos); m.obj.quaternion.copy(t.quat); if (s) m.obj.scale.copy(s); m.obj.visible = true; };
  for (const a of chainOf(n)) if (a.parent && a.parent.exploded) setT(a, targetOf(a), a.scale0);
  if (asExploded) for (const c of n.children) if (!c.static) setT(c, targetOf(c), c.scale0);
  const ck = n.cluster && asExploded ? n.cluster.k : null;
  if (ck !== null) n.cluster.setK(1);
  world.updateMatrixWorld(true);
  const box = new Box3();
  if (n === cab && asExploded) {
    for (const c of n.children) if (!c.static) box.expandByObject(c.obj);
    box.expandByObject(cabObj.children[0]);
  } else box.setFromObject(n.obj);
  if (ck !== null) n.cluster.setK(ck);
  for (const [m, p, q, s, v] of saved.reverse()) { m.obj.position.copy(p); m.obj.quaternion.copy(q); m.obj.scale.copy(s); m.obj.visible = v; }
  world.updateMatrixWorld(true);
  return box;
}

function frameNode(n, asExploded, pad) {
  const box = finalBox(n, asExploded);
  const th = chainOf(n).reverse().find((x) => x.viewTheta !== undefined);
  if (asExploded) fitBox(box, pad || 1.18, 0.17, th && th.viewTheta);
  else fitBox(box, pad || 1.6, 0.13, th && th.viewTheta);
}

function fitBox(box, pad = 1, minR = 0.06, theta0 = 0) {
  const c = box.getCenter(new V3()), s = box.getSize(new V3());
  const r = Math.max(minR, Math.sqrt(s.x * s.x + s.y * s.y * 0.6 + s.z * s.z) * 0.5 * pad);
  const vf = THREE.MathUtils.degToRad(camera.fov);
  const hf = 2 * Math.atan(Math.tan(vf / 2) * camera.aspect);
  const fit = Math.min(vf, hf);
  let dist = r / Math.sin(fit / 2) * (MOBILE ? 1.0 : 0.92);
  dist = THREE.MathUtils.clamp(dist, 0.22, 24);
  const sph = new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));
  sph.phi = THREE.MathUtils.clamp(sph.phi, 0.55, 1.15);
  // góc ngang quanh hướng ưu tiên (mặc định nhìn từ phía vách kính +z)
  let dth = Math.atan2(Math.sin(sph.theta - theta0), Math.cos(sph.theta - theta0));
  sph.theta = theta0 + THREE.MathUtils.clamp(dth, -0.75, 0.75);
  sph.radius = dist;
  const off = new V3().setFromSpherical(sph);
  const side = !MOBILE || LAND.matches;
  if (side && panelOpen()) {
    // chừa chỗ cho bảng thông tin bên phải: dịch tâm nhìn sang phải
    const right = new V3().crossVectors(off, camera.up).normalize().multiplyScalar(-dist * (MOBILE ? 0.34 : 0.12));
    c.add(right);
  }
  if (!side && panelOpen()) c.y -= dist * 0.12;
  tweenCam(c.clone().add(off), c);
}

// ================= Chọn & thông tin =================
let selected = null;
function highlight(n, on) {
  if (!n) return;
  for (const m of n.mats) if (m.emissive) m.emissive.setHex(on ? 0x3a3418 : 0x000000);
  dirty();
}

function select(n, { focus = true, fromHash = false } = {}) {
  if (selected && selected !== n) highlight(selected, false);
  selected = n;
  highlight(n, true);
  renderPanel(n);
  renderCrumbs(n);
  if (!fromHash) history.replaceState(null, '', '#' + n.id);
  if (focus && !n.container) frameNode(n, false);
  markTree(n.id);
}

const MED_CATS = ['medicine', 'supplement', 'antiseptic', 'supply', 'device'];
function activate(n) {
  if (walkMode) setWalk(false);
  // mở bảng thông tin trước rồi mới canh camera, để khung nhìn chừa chỗ cho bảng
  const fresh = n.container && !n.exploded;
  if (fresh) explode(n, { noFrame: true });
  select(n, { focus: !n.container });
  if (fresh) frameNode(n, true);
}

function navigateTo(id, opts = {}) {
  const n = nodes[id]; if (!n) return;
  exitInspect(true);
  if (n.container) { explode(n, { noFrame: true }); select(n, { focus: false, ...opts }); frameNode(n, true); }
  else { if (n.parent) explode(n.parent, { noFrame: true }); select(n, opts); }
}

function goBack() {
  exitInspect(true);
  // thu gọn container sâu nhất đang mở
  const open = Object.values(nodes).filter((n) => n.exploded).sort((a, b) => chainOf(b).length - chainOf(a).length);
  if (selected && !selected.container && open[0] && selected.parent === open[0]) { select(open[0], { focus: false }); frameNode(open[0], true); return; }
  if (open[0]) { const p = open[0]; collapse(p); select(p.parent || p, { focus: false }); if (!p.parent) closePanel(); }
}

function collapseAll() {
  exitInspect(true);
  for (const r of Object.values(nodes)) if (!r.parent && r.exploded) collapse(r, { noFrame: true });
  if (selected) highlight(selected, false);
  selected = null;
  closePanel();
  renderCrumbs(null);
  history.replaceState(null, '', location.pathname + location.search);
  tweenCam(HOME_CAM.pos, HOME_CAM.target);
}

// ================= Giao diện =================
const panel = $('#panel');
const panelOpen = () => panel.classList.contains('open');
function closePanel() { panel.classList.remove('open', 'full'); markTree(null); }

function pathText(n) { return chainOf(n).map((x) => shortName(x)).join(' › '); }
function shortName(n) {
  const map = { cabinet: 'Tủ y tế', kit: 'Hộp thuốc', tray: 'Khay trên', kit_lid: 'Nắp hộp', omron: 'Hộp Omron', cxh: 'Cảm Xuyên Hương', hhdn: 'Hoạt Huyết DN' };
  return map[n.id] || n.info.name.replace(/\s*\(.*?\)\s*/g, ' ').replace('❓', '').trim();
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function renderPanel(n) {
  const I = n.info, cat = CATS[I.cat] || CATS.other;
  const sec = (title, body, cls = '') => (body ? `<section class="${cls}"><h4>${title}</h4><p>${esc(body)}</p></section>` : '');
  const photos = (I.photos || []).map((p) => `<img loading="lazy" src="photos/${p}.webp" alt="ảnh ${p}" data-full="photos/${p}.webp"><span>${/^n\d+$/.test(p) ? 'ảnh ' + p.slice(1) : p + '.jpeg'}</span>`)
    .map((h) => `<figure>${h}</figure>`).join('');
  const kids = n.children.filter((c) => !c.static);
  const kidsHtml = kids.length ? `<section><h4>${n.container ? 'Bên trong có' : 'Gồm'}</h4><div class="chips">${kids.map((c) => `<button class="chip" data-go="${c.id}"><i style="background:${(CATS[c.info.cat] || CATS.other).color}"></i>${esc(shortName(c))}</button>`).join('')}</div></section>` : '';
  const crumbs = chainOf(n).map((x) => `<button data-go="${x.id}">${esc(shortName(x))}</button>`).join('<b>›</b>');
  const actions = [
    n.container ? `<button class="act" data-act="toggle">${n.exploded ? 'Thu gọn' : 'Mở / tách ra'}</button>` : '',
    !MOBILE && !n.container ? '<button class="act" data-act="inspect">Soi kỹ (xoay 360°)</button>' : '',
    !MOBILE && n.userPos ? '<button class="act ghost" data-act="putback">Cất về chỗ cũ</button>' : '',
    '<button class="act ghost" data-act="share">Sao chép link món này</button>',
  ].join('');
  panel.innerHTML = `
    <div class="grab"></div>
    <button class="x" data-act="close" aria-label="Đóng">×</button>
    <div class="tag" style="--c:${cat.color}">${cat.label}${I.unsure ? ' · chưa xác định chắc' : ''}</div>
    <h3>${esc(I.name)}</h3>
    <div class="loc"><span>📍 Lấy ở đâu</span><div class="path">${crumbs}</div>${I.where ? `<p>${esc(I.where)}</p>` : ''}</div>
    <div class="body">
      ${sec('Tác dụng / mô tả', I.effect)}
      ${sec('Thành phần / thông số', I.ingredients)}
      ${sec('Cách dùng', I.usage)}
      ${sec('⚠️ Lưu ý', I.warn, 'warn')}
      ${sec('Số lượng', I.qty)}
      ${kidsHtml}
      ${photos ? `<section><h4>Ảnh gốc</h4><div class="photos">${photos}</div></section>` : ''}
      <p class="disc">${MED_CATS.includes(I.cat) ? 'Thông tin được đọc từ nhãn trong ảnh, kèm kiến thức phổ thông, chỉ để tham khảo. Trước khi dùng thuốc, đọc hướng dẫn sử dụng hoặc hỏi dược sĩ, bác sĩ.' : 'Thông tin đọc từ ảnh chụp văn phòng; vị trí và kích thước là ước lượng.'}</p>
    </div>
    <div class="actions">${actions}</div>`;
  panel.classList.add('open');
  panel.scrollTop = 0;
}

panel.addEventListener('click', (e) => {
  const go = e.target.closest('[data-go]');
  if (go) { stopTour(); navigateTo(go.dataset.go); return; }
  const img = e.target.closest('img[data-full]');
  if (img) { $('#lightbox img').src = img.dataset.full; $('#lightbox').classList.add('open'); return; }
  const a = e.target.closest('[data-act]'); if (!a) return;
  const n = selected; const act = a.dataset.act;
  if (act === 'close') { closePanel(); return; }
  if (!n) return;
  if (act === 'toggle') { if (n.exploded) { collapse(n); renderPanel(n); } else { explode(n); renderPanel(n); } }
  if (act === 'inspect') enterInspect(n);
  if (act === 'putback') { n.userPos = null; saveLayout(); if (n.parent && n.parent.exploded) tweenT(n.obj, n.exp.pos, n.exp.quat, 600); renderPanel(n); }
  if (act === 'share') share(n);
});
if (MOBILE) {
  // bottom-sheet: chạm thanh kéo để mở rộng/thu nhỏ
  panel.addEventListener('click', (e) => { if (e.target.classList.contains('grab') || e.target.tagName === 'H3') panel.classList.toggle('full'); });
}
$('#lightbox').addEventListener('click', () => $('#lightbox').classList.remove('open'));

function renderCrumbs(n) {
  const el = $('#crumbs');
  if (!n) { el.innerHTML = '<span class="muted">Chạm vào tủ, bếp… để mở · WASD để đi</span>'; return; }
  el.innerHTML = chainOf(n).map((x) => `<button data-go="${x.id}">${esc(shortName(x))}</button>`).join('<b>›</b>');
}
$('#crumbs').addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) { stopTour(); navigateTo(b.dataset.go); } });

function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2200); }
async function share(n) {
  const url = location.origin + location.pathname + location.search + '#' + n.id;
  try {
    if (MOBILE && navigator.share) await navigator.share({ title: n.info.name, url });
    else { await navigator.clipboard.writeText(url); toast('Đã sao chép link: ' + n.info.name); }
  } catch (e) { prompt('Link món này:', url); }
}

// Danh mục dạng cây (web)
function buildTree() {
  const ul = (n, depth) => {
    const kids = n.children;
    const c = CATS[n.info.cat] || CATS.other;
    return `<li><button data-go="${n.id}" data-name="${esc((n.info.name + ' ' + (n.info.effect || '')).toLowerCase())}" style="--d:${depth}"><i style="background:${c.color}"></i>${esc(shortName(n))}${n.info.unsure ? ' <em>❓</em>' : ''}</button>${kids.length ? `<ul>${kids.map((k) => ul(k, depth + 1)).join('')}</ul>` : ''}</li>`;
  };
  const roots = Object.values(nodes).filter((n) => !n.parent);
  $('#treeList').innerHTML = `<ul>${roots.map((r) => ul(r, 0)).join('')}</ul>`;
}
function markTree(id) {
  document.querySelectorAll('#treeList button.on').forEach((b) => b.classList.remove('on'));
  if (id) { const b = document.querySelector(`#treeList button[data-go="${id}"]`); if (b) { b.classList.add('on'); b.scrollIntoView({ block: 'nearest' }); } }
}
$('#treeList').addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) { stopTour(); navigateTo(b.dataset.go); } });
$('#search').addEventListener('input', (e) => {
  const q = e.target.value.trim().toLowerCase();
  document.querySelectorAll('#treeList button').forEach((b) => { b.classList.toggle('dim', !!q && !b.dataset.name.includes(q)); });
});

// X-ray (web): làm trong suốt vỏ tủ / hộp để nhìn xuyên
let xray = false;
const edgeMat = new THREE.LineBasicMaterial({ color: 0x425453, transparent: true, opacity: 0.6 });
function setXray(on) {
  xray = on;
  // Giữ lại vách sau, đáy, kệ (đặc) + viền khung -> vẫn nhận ra hình tủ / hộp
  for (const xn of Object.values(nodes).filter((x) => x.xray)) {
    ownMeshes(xn, (m) => {
      if (m.userData.xkeep) return;
      for (const mt of Array.isArray(m.material) ? m.material : [m.material]) {
        const b = mt.userData.base;
        mt.transparent = on ? true : b.t; mt.opacity = on ? 0.1 : b.o; mt.depthWrite = on ? false : b.d; mt.needsUpdate = true;
      }
      if (m.geometry.type === 'BoxGeometry') {
        if (!m.userData.edges) { const e = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), edgeMat); e.raycast = () => {}; m.add(e); m.userData.edges = e; }
        m.userData.edges.visible = on;
      }
    });
  }
  $('#btnXray').classList.toggle('on', on);
  dirty();
}

function updateButtons() {
  const any = Object.values(nodes).some((n) => n.exploded);
  $('#btnBack').disabled = !any && !(selected && panelOpen());
}

// ================= Tham quan tự động =================
let tourTimer = null, tourIdx = 0;
function startTour() {
  stopTour(); collapseAll(); tourIdx = 0;
  $('#btnTour').classList.add('on'); $('#btnTour').textContent = '■ Dừng';
  const step = () => {
    if (tourIdx >= TOUR.length) { stopTour(); return; }
    navigateTo(TOUR[tourIdx++]);
    tourTimer = setTimeout(step, 4200);
  };
  tourTimer = setTimeout(step, 700);
}
function stopTour() {
  if (!tourTimer && !$('#btnTour').classList.contains('on')) return;
  clearTimeout(tourTimer); tourTimer = null;
  $('#btnTour').classList.remove('on'); $('#btnTour').textContent = '▶ Tham quan';
}

$('#btnBack').addEventListener('click', () => { stopTour(); goBack(); });
$('#btnHome').addEventListener('click', () => { stopTour(); collapseAll(); });
$('#btnTour').addEventListener('click', () => (tourTimer || $('#btnTour').classList.contains('on') ? stopTour() : startTour()));
if (!MOBILE) {
  $('#btnTree').addEventListener('click', () => document.body.classList.toggle('tree-open'));
  $('#btnXray').addEventListener('click', () => setXray(!xray));
  $('#btnReset').addEventListener('click', () => {
    for (const n of Object.values(nodes)) if (n.userPos) { n.userPos = null; if (n.parent && n.parent.exploded) tweenT(n.obj, n.exp.pos, n.exp.quat, 600); }
    saveLayout(); toast('Đã xếp lại mọi món về vị trí trưng bày');
  });
}
// ================= Nhúng: xuất link & mã iframe =================
const dlg = $('#embedDlg');
function embedUrl() {
  const p = new URLSearchParams();
  if ($('#embMode').value) p.set('mode', $('#embMode').value);
  p.set('embed', $('#embCompact').checked ? '1' : '0');
  const start = $('#embStart').value;
  return PUBLIC_URL + '?' + p.toString() + (start ? '#' + start : '');
}
function updateEmbed() {
  const url = embedUrl();
  $('#embUrl').value = url;
  $('#embCode').value = `<iframe src="${url}" width="100%" height="${$('#embH').value}" style="border:0;border-radius:12px" allow="fullscreen" loading="lazy" title="Văn phòng XBrain 3D"></iframe>`;
}
function openEmbed() {
  const sel = $('#embStart');
  sel.length = 1;
  if (selected) sel.add(new Option('Món đang chọn: ' + shortName(selected), selected.id, true, true));
  $('#embDomain').textContent = new URL(PUBLIC_URL).hostname;
  updateEmbed(); dlg.classList.add('open');
}
$('#btnEmbed').addEventListener('click', () => { stopTour(); openEmbed(); });
dlg.addEventListener('change', updateEmbed);
dlg.addEventListener('click', async (e) => {
  if (e.target === dlg || e.target.closest('[data-close]')) { dlg.classList.remove('open'); return; }
  const b = e.target.closest('[data-copy]'); if (!b) return;
  const el = $('#' + b.dataset.copy);
  try { await navigator.clipboard.writeText(el.value); } catch (err) { el.select(); document.execCommand('copy'); }
  toast(b.dataset.copy === 'embCode' ? 'Đã sao chép mã nhúng' : 'Đã sao chép link nhúng');
});
// Nút "Mở trang đầy đủ" khi đang nằm trong khung nhúng: giữ món đang xem
function updateOpenFull() { $('#openFull').href = PUBLIC_URL + (selected ? '#' + selected.id : ''); }
$('#openFull').addEventListener('click', updateOpenFull);
if (GATE) {
  $('#touchGate').addEventListener('click', () => { root.classList.remove('gated'); root.classList.add('gate-on'); });
  $('#gateDone').addEventListener('click', () => { root.classList.remove('gate-on'); root.classList.add('gated'); });
}

$('#modeSwitch').addEventListener('click', (e) => {
  e.preventDefault();
  const p = new URLSearchParams(location.search); p.set('mode', MOBILE ? 'web' : 'mobile');
  location.search = p.toString();
});

// ================= Soi kỹ (web) =================
let insp = null;
function enterInspect(n) {
  if (MOBILE || n.container) return;
  exitInspect(true);
  stopTour();
  kill(camTw); hideTip();
  const o = n.obj;
  o.updateMatrixWorld(true);
  const box = new Box3().setFromObject(o);
  const center = box.getCenter(new V3());
  const size = box.getSize(new V3()).length();
  const pivot = new THREE.Group();
  pivot.position.copy(center);
  scene.add(pivot);
  const st = { n, parent: o.parent, pos: o.position.clone(), quat: o.quaternion.clone(), scale: o.scale.clone(), pivot, center };
  pivot.attach(o);
  const d = 0.6;
  const dir = camera.getWorldDirection(new V3());
  const target = camera.position.clone().addScaledVector(dir, d);
  const desired = 2 * d * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * 0.6;
  const k = desired / Math.max(size, 1e-3);
  tweenT(pivot, target, null, 650);
  tweenS(pivot, new V3(k, k, k), 650);
  controls.enabled = false;
  insp = st;
  document.body.classList.add('inspecting');
  if (selected !== n) select(n, { focus: false });
}
function exitInspect(instant) {
  if (!insp) return;
  const st = insp; insp = null;
  document.body.classList.remove('inspecting');
  controls.enabled = true;
  const finish = () => {
    st.parent.attach(st.n.obj);
    st.n.obj.position.copy(st.pos); st.n.obj.quaternion.copy(st.quat); st.n.obj.scale.copy(st.scale);
    scene.remove(st.pivot); dirty();
  };
  if (instant) { kill(st.pivot.userData.twT); kill(st.pivot.userData.twS); finish(); return; }
  tweenT(st.pivot, st.center, new Q4(), 550, finish);
  tweenS(st.pivot, new V3(1, 1, 1), 550);
}
$('#btnInspectClose').addEventListener('click', () => exitInspect(false));

// ================= Con trỏ: chạm / kéo / hover =================
const ray = new THREE.Raycaster();
const ndc = new THREE.Vector2();
function setNdc(ev) {
  const r = canvasEl.getBoundingClientRect();
  ndc.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
}
function shown(o) { for (let x = o; x; x = x.parent) { if (!x.visible || x.scale.x < 0.05) return false; } return true; }
function nodeIdOf(o) { for (let x = o; x; x = x.parent) if (x.userData.nodeId) return x.userData.nodeId; return null; }
function resolve(n) { for (const c of chainOf(n)) { if (c === n) return n; if (!c.exploded) return c; } return n; }
function pick(ev) {
  setNdc(ev);
  ray.setFromCamera(ndc, camera);
  const hits = ray.intersectObject(world, true);
  for (const h of hits) {
    if (!shown(h.object)) continue;
    const id = nodeIdOf(h.object); if (!id) continue;
    return { node: resolve(nodes[id]), point: h.point };
  }
  return null;
}
const movable = (n) => !MOBILE && n.parent && n.parent.exploded && !n.static && !n.fixed;

let down = null, drag = null, lastTap = { t: 0, id: null };
canvasEl.addEventListener('pointerdown', (ev) => {
  if (ev.button !== 0 && ev.pointerType === 'mouse') return;
  stopTour();
  if (insp) { down = { x: ev.clientX, y: ev.clientY, insp: true }; canvasEl.setPointerCapture(ev.pointerId); return; }
  const hit = pick(ev);
  down = { x: ev.clientX, y: ev.clientY, t: performance.now(), hit };
  if (hit && movable(hit.node) && ev.isPrimary) controls.enabled = false; // ưu tiên kéo đồ thay vì xoay camera
}, { capture: true });

const plane = new THREE.Plane();
const tmp = new V3();
canvasEl.addEventListener('pointermove', (ev) => {
  if (insp && down && down.insp) {
    const dx = ev.clientX - down.x, dy = ev.clientY - down.y; down.x = ev.clientX; down.y = ev.clientY;
    const p = insp.pivot;
    const up = new V3(0, 1, 0), right = new V3().setFromMatrixColumn(camera.matrixWorld, 0);
    p.quaternion.premultiply(new Q4().setFromAxisAngle(up, dx * 0.012));
    p.quaternion.premultiply(new Q4().setFromAxisAngle(right, dy * 0.012));
    dirty(); return;
  }
  if (down && down.hit && movable(down.hit.node) && !drag) {
    if (Math.hypot(ev.clientX - down.x, ev.clientY - down.y) > 6) {
      const n = down.hit.node;
      const wp = n.obj.getWorldPosition(new V3());
      plane.set(new V3(0, 1, 0), -wp.y);
      setNdc(ev); ray.setFromCamera(ndc, camera);
      ray.ray.intersectPlane(plane, tmp);
      drag = { n, y: wp.y, off: wp.clone().sub(tmp) };
      kill(n.obj.userData.twT);
      canvasEl.setPointerCapture(ev.pointerId);
      document.body.classList.add('dragging');
      hideTip();
    }
  }
  if (drag) {
    setNdc(ev); ray.setFromCamera(ndc, camera);
    if (ray.ray.intersectPlane(plane, tmp)) {
      const w = tmp.add(drag.off); w.y = drag.y + 0.03;
      drag.n.obj.position.copy(drag.n.obj.parent.worldToLocal(w));
      dirty();
    }
    return;
  }
  if (!MOBILE && ev.pointerType === 'mouse' && !ev.buttons) hover(ev);
});

function endPointer(ev) {
  if (insp && down && down.insp) { down = null; return; }
  if (drag) {
    const n = drag.n;
    // thả xuống: trên bàn trưng bày thì nằm trên mặt bàn, ra ngoài thì rơi xuống sàn
    const w = n.obj.getWorldPosition(new V3());
    const lw = cabObj.worldToLocal(w.clone());   // toạ độ theo tủ (bàn trưng bày ở trước mặt tủ)
    const onPlat = plat.visible && Math.abs(lw.x - 0.025) <= 0.93 && Math.abs(lw.z - 0.85) <= 0.48;
    const box = new Box3().setFromObject(n.obj);
    w.y += (onPlat ? PL : 0) - box.min.y;
    const target = n.obj.parent.worldToLocal(w);
    n.userPos = target.clone();
    tweenT(n.obj, target, null, 260);
    saveLayout();
    drag = null; down = null; controls.enabled = true;
    document.body.classList.remove('dragging');
    if (selected === n) renderPanel(n);
    toast('Đã lấy ra: ' + shortName(n) + ' · bố cục được lưu trên trình duyệt này');
    dirty(); return;
  }
  controls.enabled = !insp;
  if (!down) return;
  const moved = Math.hypot(ev.clientX - down.x, ev.clientY - down.y);
  const quick = performance.now() - down.t < 600;
  const hit = down.hit; down = null;
  if (moved > 7 || !quick) return;
  if (!hit) { if (!MOBILE && !insp) { /* chạm khoảng trống: không làm gì */ } return; }
  const now = performance.now();
  if (!MOBILE && lastTap.id === hit.node.id && now - lastTap.t < 320 && !hit.node.container) { enterInspect(hit.node); lastTap = { t: 0, id: null }; return; }
  lastTap = { t: now, id: hit.node.id };
  activate(hit.node);
}
canvasEl.addEventListener('pointerup', endPointer);
canvasEl.addEventListener('pointercancel', () => { drag = null; down = null; controls.enabled = !insp; document.body.classList.remove('dragging'); });

const tip = $('#tip');
let hoverId = null, hoverRaf = 0;
function hideTip() { tip.classList.remove('on'); hoverId = null; canvasEl.style.cursor = ''; }
function hover(ev) {
  if (hoverRaf) return;
  hoverRaf = requestAnimationFrame(() => {
    hoverRaf = 0;
    if (insp || drag) return;
    const hit = pick(ev);
    if (!hit) { hideTip(); return; }
    const n = hit.node;
    if (hoverId !== n.id) {
      hoverId = n.id;
      const verb = n.container && !n.exploded ? 'Nhấn để mở' : movable(n) ? 'Nhấn: xem · kéo: lấy ra · nhấn đúp: soi kỹ' : 'Nhấn để xem';
      tip.innerHTML = `<b>${esc(shortName(n))}</b><span>${verb}</span>`;
    }
    tip.style.transform = `translate(${ev.clientX + 14}px, ${ev.clientY + 16}px)`;
    tip.classList.add('on');
    canvasEl.style.cursor = movable(n) ? 'grab' : 'pointer';
  });
}
canvasEl.addEventListener('pointerleave', hideTip);
canvasEl.addEventListener('wheel', (e) => {
  if (!insp) return;
  e.preventDefault();
  const s = insp.pivot.scale.x * (e.deltaY < 0 ? 1.1 : 0.9);
  insp.pivot.scale.setScalar(s); dirty();
}, { passive: false });

addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT') return;
  if (e.key === 'Escape' && dlg.classList.contains('open')) { dlg.classList.remove('open'); return; }
  if (e.key === 'Escape') { if (insp) exitInspect(false); else if ($('#lightbox').classList.contains('open')) $('#lightbox').classList.remove('open'); else goBack(); }
  if (MOBILE) return;
  if (e.key === 'x' || e.key === 'X') setXray(!xray);
  if (e.key === 'h' || e.key === 'H') collapseAll();
  if (e.key === '/') { e.preventDefault(); document.body.classList.add('tree-open'); $('#search').focus(); }
});

// ================= Vòng lặp: chỉ vẽ khi có thay đổi =================
controls.addEventListener('change', dirty);
let lastFrame = 0; const samples = [];

// ================= Di chuyển bằng phím (WASD / mũi tên) + chế độ Đi dạo =================
// W/S tiến lùi, A/D sang ngang, Q/E xoay, Shift đi nhanh. Đi dạo: camera ngang tầm mắt 1.6 m, có va chạm tường đơn giản.
const keys = new Set();
const MOVE_KEYS = ['w', 'a', 's', 'd', 'q', 'e', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'shift'];
addEventListener('keydown', (e) => {
  if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key.toLowerCase();
  if (!MOVE_KEYS.includes(k)) return;
  if (k.startsWith('arrow')) e.preventDefault();
  if (k !== 'shift') stopTour();
  keys.add(k); dirty();
});
addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));
addEventListener('blur', () => keys.clear());
// Vùng đi được: phòng chính + gian bếp mở (đi thẳng vào); không đi xuyên dãy bàn, cột, tủ y tế
const AREAS = [
  [ROOM.x0 + 0.35, ROOM.x1 - COL.d - 0.3, ROOM.z0 + 0.35, ROOM.z1 - 0.35],
  [ROOM.x1 - 1, PANTRY.x1 - 0.95, PANTRY.z0 + 0.35, PANTRY.z1 - 0.35],
];
const BLOCKS = [
  ...DESK_ROWS.map((r) => [DESK_X.x0 - 0.2, DESK_X.x1 + 0.2, r.z - DESK.d - 0.25, r.z + DESK.d + 0.25]),
  ...PILLARS.map(([x, z]) => [x - 0.45, x + 0.45, z - 0.45, z + 0.45]),
  ...[-3.2, 0, 3.2].map((z) => [-0.45, 0.45, z - 0.8, z + 0.8]),   // tủ gỗ đầu dãy 2, 3 (tủ y tế), 4
];
const inBox = (p, [x0, x1, z0, z1]) => p.x >= x0 && p.x <= x1 && p.z >= z0 && p.z <= z1;
const inArea = (p) => AREAS.some((a) => inBox(p, a)) && !BLOCKS.some((b) => inBox(p, b));
let walkMode = false;
const UP = new V3(0, 1, 0);
function walkStep(dt) {
  if (!keys.size || insp || drag) return false;
  const has = (...k) => k.some((x) => keys.has(x));
  const f = has('w', 'arrowup') - has('s', 'arrowdown');
  const r = has('d', 'arrowright') - has('a', 'arrowleft');
  const turn = has('q') - has('e');
  if (!f && !r && !turn) return false;
  kill(camTw); camTw = null;
  const dist = camera.position.distanceTo(controls.target);
  const sp = (has('shift') ? 2.6 : 1) * dt * (walkMode ? 1.8 : Math.max(1.5, dist * 0.6));
  const fwd = new V3().subVectors(controls.target, camera.position); fwd.y = 0; fwd.normalize();
  const right = new V3().crossVectors(fwd, UP).normalize();
  const mv = fwd.multiplyScalar(f * sp).add(right.multiplyScalar(r * sp));
  if (walkMode) {
    const nx = camera.position.clone().add(new V3(mv.x, 0, 0)); if (!inArea(nx)) mv.x = 0;
    const nz = camera.position.clone().add(new V3(mv.x, 0, mv.z)); if (!inArea(nz)) mv.z = 0;
  }
  camera.position.add(mv); controls.target.add(mv);
  if (turn) {
    const a = turn * 1.7 * dt;
    if (walkMode) { const d = new V3().subVectors(controls.target, camera.position).applyAxisAngle(UP, a); controls.target.copy(camera.position).add(d); }
    else { const o = new V3().subVectors(camera.position, controls.target).applyAxisAngle(UP, a); camera.position.copy(controls.target).add(o); }
  }
  return true;
}
function setWalk(on) {
  if (on === walkMode) return;
  walkMode = on;
  document.body.classList.toggle('walking', on);
  $('#btnWalk').classList.toggle('on', on);
  controls.enableZoom = !on; controls.enablePan = !on;
  controls.minDistance = on ? 0.3 : 0.12;
  controls.maxPolarAngle = on ? Math.PI * 0.8 : Math.PI * 0.495;
  if (on) {
    stopTour();
    // đứng tại điểm nhìn hiện tại (nếu ngoài phòng thì ra giữa lối đi trước dãy tủ), hướng nhìn giữ nguyên
    const p = controls.target.clone(); p.y = 1.6;
    if (!inArea(p)) p.set(1.2, 1.6, -9.5);
    const fwd = new V3().subVectors(controls.target, camera.position); fwd.y = 0;
    if (fwd.lengthSq() < 1e-4) fwd.set(0, 0, -1);
    fwd.normalize();
    tweenCam(p, p.clone().add(fwd.multiplyScalar(0.6)), 900);
    toast('Đi dạo: W/A/S/D hoặc phím mũi tên để đi · Q/E xoay · kéo chuột để nhìn quanh · Shift đi nhanh');
  } else {
    tweenCam(HOME_CAM.pos, HOME_CAM.target, 1100);
  }
}
$('#btnWalk').addEventListener('click', () => setWalk(!walkMode));
function loop(now) {
  requestAnimationFrame(loop);
  let moving = false;
  for (let i = tweens.length - 1; i >= 0; i--) {
    const t = tweens[i];
    if (t.dead) { tweens.splice(i, 1); continue; }
    const k = Math.min(1, (now - t.t0) / t.dur);
    t.fn(k);
    if (k >= 1) { tweens.splice(i, 1); if (t.done) t.done(); }
    moving = true;
  }
  const walked = walkStep(Math.min(0.1, (now - (loop.t || now)) / 1000)); loop.t = now;
  const camMoved = controls.update() || walked;
  if (moving || camMoved || needs || drag) {
    if (SHADOWS && (moving || drag || needs)) renderer.shadowMap.needsUpdate = true;
    needs = false;
    shell.userData.update(camera.position);
    renderer.render(scene, camera);
    // Tự hạ độ phân giải nếu máy yếu (đo khi đang chuyển động liên tục)
    if (lastFrame && now - lastFrame < 120) {
      samples.push(now - lastFrame);
      if (samples.length >= 45) {
        const avg = samples.reduce((a, b) => a + b, 0) / samples.length; samples.length = 0;
        if (avg > 26 && DPR > 1) { DPR = Math.max(1, DPR - 0.25); renderer.setPixelRatio(DPR); resize(); }
      }
    }
    lastFrame = now;
  }
}

function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = w < h ? 55 : 40;
  camera.updateProjectionMatrix();
  dirty();
}
addEventListener('resize', resize);
document.addEventListener('visibilitychange', dirty);

// ================= Khởi động =================
resize();
renderCrumbs(null);
if (!MOBILE) buildTree();
world.updateMatrixWorld(true);
renderer.compile(scene, camera);
requestAnimationFrame(loop);
$('#loader').classList.add('done');
const initial = decodeURIComponent(location.hash.slice(1));
if (initial && nodes[initial]) {
  camera.position.copy(HOME_CAM.pos); controls.target.copy(HOME_CAM.target);
  setTimeout(() => navigateTo(initial, { fromHash: true }), 200);
} else {
  tweenCam(HOME_CAM.pos, HOME_CAM.target, 1400);
}
addEventListener('hashchange', () => { const id = decodeURIComponent(location.hash.slice(1)); if (nodes[id] && (!selected || selected.id !== id)) navigateTo(id, { fromHash: true }); });
updateButtons();

// debug cho kiểm thử tự động
window.__mk3d = { nodes, navigateTo, explode, collapseAll, enterInspect, openEmbed, renderer, camera, controls, info: () => renderer.info.render };
