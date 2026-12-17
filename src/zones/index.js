// Danh sách khu được nạp. Mỗi khu là 1 module: export const INFO = {...}; export function build(ctx) {...}
// (tools/zoneshot.mjs có thể thay file này để build riêng 1 khu khi kiểm thử)
import * as desks from './desks.js';
import * as pantry from './pantry.js';
import * as k123 from './wc_k123.js';
import * as k4 from './wc_k4.js';
import * as k56 from './wc_k56.js';
export const ZONES = [desks, pantry, k123, k4, k56];
