/** Küçük piksel çizimleri. Hepsi bu proje için çizildi; oyunun dokuları kullanılmaz. */
const karma = (x: number, y: number, t = 0) => {
  let h = (x * 374761393 + y * 668265263 + t * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

const tuval = (w: number, h: number, ciz: (p: (x: number, y: number, r: string, gw?: number, gh?: number) => void) => void) => {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d')!;
  ciz((x, y, r, gw = 1, gh = 1) => { g.fillStyle = r; g.fillRect(x, y, gw, gh); });
  return c.toDataURL();
};

const saklanan: Record<string, string> = {};
const sakla = (ad: string, yap: () => string) => (saklanan[ad] ??= yap());

export const MW = 192;
export const MH = 108;
export const ZEMIN_Y = 80;

/** Gündüz manzarası, 192x108 */
export const manzara = () => sakla('manzara', () => tuval(MW, MH, (p) => {
  const gok = ['#6fb7dd', '#7fc1e2', '#90cbe6', '#a3d6ea', '#b7dfec'];
  gok.forEach((r, i) => p(0, i * 16, r, MW, 16));
  p(150, 10, '#fff4c2', 12, 12); p(152, 12, '#fffbe6', 8, 8);
  const bulut = (x: number, y: number, w: number) => { p(x, y, '#eef7fa', w, 5); p(x + 5, y - 4, '#eef7fa', w - 14, 4); p(x, y + 5, '#cfe5ee', w - 4, 2); };
  bulut(14, 16, 34); bulut(88, 9, 26); bulut(120, 28, 30);
  // uzak tepeler: 6'lık bloklar
  for (let i = 0; i < 32; i++) {
    const h = Math.round(3 + 2.2 * Math.sin(i * 0.42) + 1.4 * Math.sin(i * 0.9 + 1));
    p(i * 6, 72 - h * 6, '#7fae9a', 6, h * 6 + 10);
    p(i * 6, 72 - h * 6, '#92bfa6', 6, 2);
  }
  for (let i = 0; i < 24; i++) {
    const h = Math.round(1.6 + 1.5 * Math.sin(i * 0.55 + 2.4));
    p(i * 8, 80 - h * 8, '#5f9468', 8, h * 8);
    p(i * 8, 80 - h * 8, '#75ab74', 8, 2);
  }
  // zemin
  for (let bx = 0; bx < 24; bx++) for (let by = 0; by < 4; by++) for (let x = 0; x < 8; x++) for (let y = 0; y < 8; y++) {
    const X = bx * 8 + x, Y = ZEMIN_Y + by * 8 + y, k = karma(X, Y);
    if (Y >= MH) continue;
    const cim = by === 0 && y < 3 + (karma(X, 7) > 0.5 ? 1 : 0);
    p(X, Y, cim ? (k > 0.6 ? '#79b04c' : k > 0.25 ? '#6ba343' : '#5d9139') : (k > 0.75 ? '#8d6845' : k > 0.3 ? '#7c5a3b' : '#6b4c31'));
  }
  // ağaç
  for (let y = 48; y < 80; y++) for (let x = 24; x < 30; x++) p(x, y, karma(x, y, 3) > 0.5 ? '#6d5233' : '#5c4429');
  for (let y = 24; y < 56; y++) for (let x = 11; x < 43; x++) {
    const kose = (y < 32 && (x < 19 || x > 34)); if (kose) continue;
    const k = karma(x, y, 5); p(x, y, k > 0.7 ? '#4f8f3d' : k > 0.25 ? '#417c33' : '#356a2b');
  }
}));

/** Oyuncu, önden: 16x32 */
export const oyuncu = (yuruyus = 0) => sakla(`oyuncu${yuruyus}`, () => tuval(16, 32, (p) => {
  const ten = '#c99470', tenK = '#b37f5d', sac = '#2b2140', ust = '#d92a68', ustK = '#ad1f52', alt = '#4a4c42', altK = '#3a3c33', ayak = '#2a2a2c';
  p(4, 0, ten, 8, 8); p(4, 0, sac, 8, 3); p(4, 3, sac, 1, 2); p(11, 3, sac, 1, 2);
  p(5, 4, '#f2f2f2', 2, 1); p(9, 4, '#f2f2f2', 2, 1); p(6, 4, '#2d5c86'); p(9, 4, '#2d5c86'); p(7, 5, tenK, 2, 1); p(6, 6, '#8d5a43', 4, 1);
  p(4, 8, ust, 8, 12); p(4, 18, ustK, 8, 2); p(7, 8, ten, 2, 1);
  p(0, 8, ust, 4, 5); p(12, 8, ust, 4, 5); p(0, 13, ten, 4, 7); p(12, 13, ten, 4, 7); p(3, 8, ustK, 1, 5); p(12, 8, ustK, 1, 5); p(3, 13, tenK, 1, 7); p(12, 13, tenK, 1, 7);
  p(4, 20, alt, 4, 12); p(8, 20, altK, 4, 12); p(4, 29, ayak, 8, 3);
}));

const KALP = ['.XX.XX.', 'XXXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...'];
export const kalp = (tur: 'dolu' | 'yarim' | 'bos') => sakla(`kalp-${tur}`, () => tuval(9, 8, (p) => {
  KALP.forEach((s, y) => [...s].forEach((c, x) => {
    if (c !== 'X') return;
    [[0, 1], [2, 1], [1, 0], [1, 2]].forEach(([a, b]) => p(x + a, y + b, '#1a1013'));
  }));
  KALP.forEach((s, y) => [...s].forEach((c, x) => {
    if (c !== 'X') return;
    const dolu = tur === 'dolu' || (tur === 'yarim' && x < 4);
    p(x + 1, y + 1, dolu ? (y < 2 && x < 3 && x > 0 && y === 1 ? '#ff9aa2' : '#e2303c') : '#4a2a2e');
  }));
}));

/** 12x12 eşya çizimleri */
const ESYA: Record<string, {r: Record<string, string>; s: string[]}> = {
  elma: {r: {a: '#5c3a1e', k: '#d8323a', o: '#a51f2b', p: '#ff7d7d', y: '#5b9c3a'}, s: ['......a.....', '.....a.yy...', '..kkkakkk...', '.kppkkkkkk..', '.kpkkkkkko..', '.kkkkkkkko..', '.kkkkkkkko..', '.kkkkkkkoo..', '..kkkkkko...', '..kkkkkoo...', '...kk.oo....', '............']},
  ekmek: {r: {a: '#c98a3c', b: '#e3ad5d', k: '#8c5a22'}, s: ['............', '.......kkk..', '.....kkbbbk.', '....kbbabbk.', '...kbbabbak.', '..kbbabbakk.', '..kbabbaak..', '.kbbbbaak...', '.kbbbaak....', '.kbaakk.....', '..kkk.......', '............']},
  kurabiye: {r: {a: '#c58545', b: '#dba25f', c: '#5a3318', k: '#8f5a2a'}, s: ['............', '...kkkkk....', '..kbbbbbk...', '.kbbcbbbbk..', '.kbbbbbcbk..', '.kbcbbbbak..', '.kbbbcbbak..', '.kbbbbbaak..', '..kbcbaak...', '...kkkkk....', '............', '............']},
  elmas: {r: {a: '#5fe3dc', b: '#b9fbf6', c: '#2fb1ad', k: '#1a6f72'}, s: ['............', '...kkkkkk...', '..kbbaaaak..', '.kbbaaaaack.', '.kbaaaaaack.', '..kaaaaack..', '...kaaack...', '....kaak....', '.....kk.....', '............', '............', '............']},
  demir: {r: {a: '#d9d9d9', b: '#ffffff', c: '#a2a2a2', k: '#5b5b5b'}, s: ['............', '............', '.......kkk..', '.....kkbbak.', '...kkbbaaak.', '.kkbbaaaack.', '.kbaaaaackk.', '.kaaaackk...', '.kcackk.....', '..kkk.......', '............', '............']},
  altin: {r: {a: '#f5cf3b', b: '#fff3a0', c: '#c4931c', k: '#7a5510'}, s: ['............', '............', '.......kkk..', '.....kkbbak.', '...kkbbaaak.', '.kkbbaaaack.', '.kbaaaaackk.', '.kaaaackk...', '.kcackk.....', '..kkk.......', '............', '............']},
  cubuk: {r: {a: '#8a6238', k: '#573b1d', b: '#a97c4a'}, s: ['............', '.........kk.', '........kbk.', '.......kbk..', '......kbk...', '.....kbk....', '....kbk.....', '...kbk......', '..kbk.......', '.kbk........', '.kk.........', '............']},
};
export const esya = (ad: string) => sakla(`esya-${ad}`, () => tuval(12, 12, (p) => {
  const e = ESYA[ad]; if (!e) throw new Error(`eşya yok: ${ad}`);
  e.s.forEach((s, y) => [...s].forEach((c, x) => { if (c !== '.') p(x, y, e.r[c]); }));
}));

/** Şans kutusu / sandık 16x16 */
export const sandik = (acik: boolean) => sakla(`sandik${acik}`, () => tuval(16, 20, (p) => {
  const o = 4;
  p(1, o + 6, '#8a5a2b', 14, 10); p(1, o + 6, '#5e3a17', 14, 1); p(1, o + 15, '#5e3a17', 14, 1); p(1, o + 6, '#5e3a17', 1, 10); p(14, o + 6, '#5e3a17', 1, 10); p(2, o + 9, '#7a4d22', 12, 1); p(2, o + 12, '#7a4d22', 12, 1);
  if (acik) { p(1, 0, '#9a6733', 14, 5); p(1, 0, '#5e3a17', 14, 1); p(1, 5, '#2a1a0b', 14, 5); }
  else { p(1, o + 1, '#9a6733', 14, 5); p(1, o + 1, '#5e3a17', 14, 1); p(7, o + 5, '#d8d8d8', 2, 3); }
}));

/** Köylü, önden 16x32 */
export const koylu = () => sakla('koylu', () => tuval(16, 32, (p) => {
  const ten = '#c08a68', tenK = '#a87453', c = '#7b5a3c', cK = '#5f4429', o = '#4f3522';
  p(4, 0, ten, 8, 10); p(4, 0, '#6b4a30', 8, 1); p(5, 3, o, 6, 1); p(5, 4, '#f0f0f0', 2, 1); p(9, 4, '#f0f0f0', 2, 1); p(6, 4, '#3b7a45'); p(9, 4, '#3b7a45'); p(7, 5, tenK, 2, 4);
  p(3, 10, c, 10, 20); p(3, 10, cK, 1, 20); p(12, 10, cK, 1, 20); p(7, 10, cK, 2, 20); p(2, 14, c, 12, 5); p(2, 18, cK, 12, 1); p(5, 15, ten, 6, 3); p(4, 30, o, 3, 2); p(9, 30, o, 3, 2);
}));

/** Taş duvar ve kapı 32x40; açılma 0..1 */
export const kapi = (acik: boolean) => sakla(`kapi${acik}`, () => tuval(48, 48, (p) => {
  for (let y = 0; y < 48; y++) for (let x = 0; x < 48; x++) {
    const bx = Math.floor(x / 8), by = Math.floor(y / 8), k = karma(x, y, 9), kenar = x % 8 === 0 || y % 8 === 0;
    if (bx >= 2 && bx < 4 && by >= 2) continue;
    p(x, y, kenar ? '#5c5f5c' : k > 0.7 ? '#8b8f8a' : k > 0.25 ? '#7c807b' : '#6f726e');
  }
  if (acik) { p(16, 16, '#14150f', 16, 32); p(16, 16, '#8a5f35', 3, 32); p(18, 16, '#5d3f20', 1, 32); }
  else { p(16, 16, '#8a5f35', 16, 32); p(16, 16, '#5d3f20', 16, 1); p(23, 16, '#5d3f20', 2, 32); p(18, 20, '#734d28', 4, 8); p(26, 20, '#734d28', 4, 8); p(18, 34, '#734d28', 4, 10); p(26, 34, '#734d28', 4, 10); p(28, 31, '#d8c26a', 2, 2); }
  p(38, 28, '#a0a49f', 5, 4); p(38, 31, '#6a6d69', 5, 1);
}));
