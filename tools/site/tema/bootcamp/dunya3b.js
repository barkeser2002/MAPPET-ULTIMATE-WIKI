/* Mappet Bootcamp: birinci şahıs 3B blok dünyası (WebGL2, kütüphanesiz ES modülü).

   Yalnızca çizer. Kendi döngüsü, saati ve sayfa öğesi yoktur: aynı girdi her zaman
   aynı resmi verir. Bu yüzden hem ders sayfası hem anlatım oynatıcısı kullanır.
   Bütün dokular ve modeller burada kodla çizilir; oyunun kendi dosyaları kullanılmaz.

     import { Dunya3b, destekli } from './dunya3b.js';
     const d = new Dunya3b(tuval, { piksel: BootSimge.piksel });
     d.ciz({ kamera: { x, y, z, yon, egim }, zaman, bloklar, varliklar, el });

   Alanların tam listesi: tools/site/bootcamp/OKU.md, "3B dünya". */

const PI = Math.PI, rad = a => a * PI / 180;

// ---- Tohumlu gürültü: Math.random hiç kullanılmaz ----

function karma(a, b, c) {
  let h = Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263) ^ Math.imul(c | 0, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
function tohumla(s) { let h = 7; for (let i = 0; i < s.length; i++) h = (Math.imul(h, 31) + s.charCodeAt(i)) >>> 0; return h; }
function rasgele(t) { let s = t >>> 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }
const yumusak = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
function dalga(x, z, t) {
  const a = Math.floor(x), b = Math.floor(z), u = yumusak(x - a), v = yumusak(z - b);
  const p = karma(a, b, t), q = karma(a + 1, b, t), r = karma(a, b + 1, t), s = karma(a + 1, b + 1, t);
  return (p + (q - p) * u) * (1 - v) + (r + (s - r) * u) * v;
}

// ---- Dokular: 16x16, gerektikçe boyanır ----

const N = 16;
const hex = s => [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)];
const oyna = (r, k) => '#' + hex(r).map(v => Math.max(0, Math.min(255, Math.round(v * k))).toString(16).padStart(2, '0')).join('');

class Boya {
  constructor(ad) { this.d = new Uint8Array(N * N * 4); this.t = tohumla(ad); this.r = rasgele(this.t); this.kesik = false; }
  p(x, y, renk, a = 255) {
    if (x < 0 || y < 0 || x >= N || y >= N) return;
    const c = typeof renk === 'string' ? hex(renk) : renk, o = (y * N + x) * 4;
    this.d[o] = c[0]; this.d[o + 1] = c[1]; this.d[o + 2] = c[2]; this.d[o + 3] = a;
  }
  k(x, y, w, h, renk, a) { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) this.p(i, j, renk, a); return this; }
  /** Koyudan açığa sıralı renklerle iki ölçekli gürültü. */
  g(renkler, x0 = 0, y0 = 0, w = N, h = N, a) {
    for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) {
      const v = karma(x, y, this.t) * 0.62 + karma(x >> 1, y >> 1, this.t + 1) * 0.38;
      this.p(x, y, renkler[Math.min(renkler.length - 1, Math.floor(yumusak(v) * renkler.length))], a);
    }
    return this;
  }
  cerceve(acik, koyu) { this.k(0, 0, 16, 1, acik).k(0, 0, 1, 16, acik).k(0, 15, 16, 1, koyu).k(15, 0, 1, 16, koyu); return this; }
  desen(satirlar, renk, x0 = 0, y0 = 0) { satirlar.forEach((s, y) => { for (let x = 0; x < s.length; x++) if (renk[s[x]]) this.p(x0 + x, y0 + y, renk[s[x]]); }); return this; }
}

const TAS = ['#6d6d6a', '#767673', '#7f7f7b', '#878783', '#8f8f8b'], TOPRAK = ['#64432c', '#735036', '#7f593c', '#8c6444', '#99704e'],
  CIMEN = ['#558f33', '#5f9c3a', '#69a841', '#73b34a', '#7fbe55'], KUM = ['#cdbd84', '#d6c78e', '#ded099', '#e6daa6'], TAHTA = ['#96733f', '#a07c46', '#aa854d', '#b38e55'],
  KABUK = ['#46351f', '#523f26', '#5e492d', '#6b5434'], ODUN = ['#a5834b', '#b08d54', '#bb985e'];

function cevher(renkler) {
  return b => {
    b.g(TAS);
    [[3, 3], [10, 2], [6, 7], [12, 9], [2, 11], [8, 12]].forEach(([x, y]) => {
      b.k(x, y, 3, 2, renkler[1]); b.p(x + 1, y - 1, renkler[0]); b.p(x, y, renkler[2]); b.p(x + 2, y + 2, renkler[0]); b.p(x - 1, y + 1, '#5c5c59'); b.p(x + 3, y, '#5c5c59');
    });
  };
}
function maden(renkler, acik, koyu) { return b => { b.g(renkler); b.cerceve(acik, koyu); b.k(2, 2, 9, 1, acik).k(2, 2, 1, 5, acik).k(5, 13, 9, 1, koyu).k(13, 8, 1, 5, koyu); }; }
function tuglali(tas, derz, en, boy) {
  return b => {
    b.g(tas);
    for (let y = 0; y < 16; y += boy) {
      b.k(0, y + boy - 1, 16, 1, derz);
      const kay = (y / boy) % 2 ? en / 2 : 0;
      for (let x = kay; x < 16; x += en) b.k(x, y, 1, boy, derz);
      for (let x = 0; x < 16; x++) if (karma(x, y, b.t) > 0.35 && (x - kay) % en) b.p(x, y, oyna(tas[tas.length - 1], 1.08));
    }
  };
}
const duz = renkler => b => { b.g(renkler); };

const DOKU = {
  beyaz: b => { b.k(0, 0, 16, 16, '#ffffff'); },
  cimen_ust: duz(CIMEN),
  toprak: b => { b.g(TOPRAK); for (let i = 0; i < 7; i++) b.p(Math.floor(b.r() * 16), Math.floor(b.r() * 16), i % 2 ? '#a9835f' : '#573a26'); },
  cimen_yan: b => { DOKU.toprak(b); for (let x = 0; x < 16; x++) { const h = 3 + Math.floor(karma(x, 9, 4) * 3); for (let y = 0; y < h; y++) b.p(x, y, CIMEN[y === h - 1 ? 0 : 1 + Math.floor(karma(x, y, 8) * 4)]); } },
  karli_yan: b => { DOKU.toprak(b); for (let x = 0; x < 16; x++) { const h = 3 + Math.floor(karma(x, 9, 4) * 3); for (let y = 0; y < h; y++) b.p(x, y, y === h - 1 ? '#d5e4ea' : '#f6fbfc'); } },
  tas: b => { b.g(TAS); [[2, 4, 5], [9, 9, 5], [5, 13, 4], [11, 2, 3]].forEach(([x, y, w]) => b.k(x, y, w, 1, '#666663')); },
  kirik: b => {
    b.k(0, 0, 16, 16, '#4e4e4c');
    [[0, 0, 5, 4], [6, 0, 6, 3], [13, 0, 3, 5], [0, 5, 3, 5], [4, 4, 5, 5], [10, 4, 2, 4], [10, 9, 6, 3], [13, 6, 3, 2], [0, 11, 5, 5], [6, 10, 3, 3], [6, 14, 5, 2], [12, 13, 4, 3]].forEach(([x, y, w, h]) => {
      b.g(['#75756f', '#82827d', '#8e8e89'], x, y, w, h); b.k(x, y, w, 1, '#a4a49e'); b.k(x, y + h - 1, w, 1, '#686864');
    });
  },
  ana_kaya: duz(['#1d1d1c', '#343432', '#565653', '#7a7a76']),
  kum: duz(KUM), cakil: b => { b.g(['#6a6462', '#7d7774', '#8d8784', '#a09a97']); for (let i = 0; i < 9; i++) { const x = Math.floor(b.r() * 14), y = Math.floor(b.r() * 15); b.k(x, y, 2, 1, '#b1aba8'); b.k(x, y + 1, 2, 1, '#5b5553'); } },
  kutuk_yan: b => { for (let x = 0; x < 16; x++) for (let y = 0; y < 16; y++) b.p(x, y, KABUK[Math.floor((karma(x, y >> 2, b.t) * 0.7 + karma(x, y, 3) * 0.3) * 4)]); for (let x = 2; x < 16; x += 5) b.k(x, 0, 1, 16, '#3a2b18'); },
  kutuk_ust: b => { b.g(ODUN); for (let i = 2; i < 8; i += 2) { const r = i % 4 ? '#8d6d3b' : '#9a7844'; b.k(i, i, 16 - 2 * i, 1, r).k(i, 15 - i, 16 - 2 * i, 1, r).k(i, i, 1, 16 - 2 * i, r).k(15 - i, i, 1, 16 - 2 * i, r); } b.k(0, 0, 16, 1, KABUK[1]).k(0, 15, 16, 1, KABUK[1]).k(0, 0, 1, 16, KABUK[1]).k(15, 0, 1, 16, KABUK[1]); },
  yaprak: b => { b.kesik = true; b.g(['#234f18', '#2e6320', '#3a7629', '#478a33', '#569c3f']); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) if (karma(x, y, 77) < 0.17) b.p(x, y, '#2e6320', 0); },
  tahta: b => { b.g(TAHTA); for (let y = 3; y < 16; y += 4) b.k(0, y, 16, 1, '#6d5029'); b.k(4, 0, 1, 3, '#6d5029').k(12, 4, 1, 3, '#6d5029').k(6, 8, 1, 3, '#6d5029').k(14, 12, 1, 3, '#6d5029'); for (let i = 0; i < 10; i++) b.k(Math.floor(b.r() * 12), Math.floor(b.r() * 4) * 4 + 1, 3, 1, '#8c6a38'); },
  cam: b => { b.kesik = true; b.k(0, 0, 16, 1, '#e6f8fb').k(0, 0, 1, 16, '#e6f8fb').k(0, 15, 16, 1, '#a9d5de').k(15, 0, 1, 16, '#a9d5de'); [[3, 5], [4, 4], [5, 3], [3, 8], [4, 7], [5, 6], [6, 5], [11, 12], [12, 11]].forEach(([x, y]) => b.p(x, y, '#f5feff')); },
  altin: maden(['#e8b92e', '#f0c93b', '#f8d94c', '#ffe763'], '#fff6b5', '#b47c14'), elmas: maden(['#46c4bf', '#57d3ce', '#6be0db', '#82ede8'], '#d8fffd', '#25918e'),
  demir: maden(['#cfcfcb', '#d9d9d5', '#e2e2de', '#ebebe8'], '#ffffff', '#9b9b97'), zumrut: maden(['#2fb953', '#3fcb62', '#50d973', '#66e788'], '#b9ffcb', '#167a33'),
  kizil: maden(['#9d160a', '#b51e0f', '#c92817', '#dc3a26'], '#ff7a64', '#640e07'), lapis: maden(['#193a90', '#2147a6', '#2a55bd', '#3664cf'], '#5c86e6', '#12296b'),
  komur: maden(['#121211', '#1a1a19', '#242423', '#2f2f2d'], '#45453f', '#070707'),
  cevher_altin: cevher(['#fff2a0', '#fcd84f', '#d79b1e']), cevher_demir: cevher(['#f3d6c2', '#dcaf90', '#b0805f']), cevher_komur: cevher(['#4b4b48', '#2a2a28', '#171716']), cevher_elmas: cevher(['#d2ffff', '#62e6ea', '#2ba7ae']),
  cevher_kizil: cevher(['#ff7f6b', '#e0200f', '#8f0f05']), cevher_zumrut: cevher(['#b8ffce', '#2fd35f', '#128438']), cevher_lapis: cevher(['#6e93ee', '#2a55bd', '#16307d']),
  tnt_yan: b => { b.g(['#b32516', '#c52d1b', '#d63a26']); for (let x = 3; x < 16; x += 4) b.k(x, 0, 1, 16, '#8e1a0e'); b.k(0, 5, 16, 6, '#ece9dc').k(0, 5, 16, 1, '#c9c5b5').k(0, 10, 16, 1, '#c9c5b5'); b.desen(['###.#..#.###', '.#..##.#..#.', '.#..#.##..#.', '.#..#..#..#.'], { '#': '#2c2b28' }, 2, 6); },
  tnt_ust: b => { b.g(['#b7b2a2', '#c5c0b0', '#d1ccbd']); for (let y = 1; y < 16; y += 4) for (let x = 1; x < 16; x += 4) b.k(x, y, 2, 2, '#b32516'); b.k(6, 6, 4, 4, '#4a4a44').k(7, 7, 2, 2, '#1f1f1d'); },
  yun: b => { b.g(['#dcdcda', '#e6e6e4', '#efefed', '#f8f8f7']); for (let y = 1; y < 16; y += 4) for (let x = (y >> 2) % 2 * 2; x < 16; x += 4) b.k(x, y, 2, 1, '#cfcfcd'); }, beton: duz(['#eeeeee', '#f3f3f3', '#f8f8f8']), seramik: duz(['#e6e2e0', '#eeebe9', '#f6f4f3']),
  boyali_cam: b => { b.g(['#f2f2f2', '#ffffff'], 0, 0, 16, 16, 110); b.k(0, 0, 16, 1, '#ffffff', 200).k(0, 0, 1, 16, '#ffffff', 200).k(0, 15, 16, 1, '#dddddd', 200).k(15, 0, 1, 16, '#dddddd', 200); },
  tugla: tuglali(['#8a4636', '#97503f', '#a55c49'], '#b5a79d', 8, 4), tas_tugla: tuglali(['#747470', '#7d7d79', '#878783'], '#565653', 16, 8), nether_tugla: tuglali(['#271216', '#30171b', '#3a1d22'], '#180a0c', 8, 4), end_tugla: tuglali(['#d5d99a', '#dfe2a7', '#e8ebb4'], '#b8bb80', 8, 4),
  isik_tasi: duz(['#8d5f2a', '#b98440', '#e0af5c', '#f9dc8e', '#fff2c0']), deniz_feneri: duz(['#a4cabf', '#c1ded5', '#dcf0ea', '#f4fcf9']),
  buz: b => { b.g(['#7ea9ef', '#8db5f5', '#9dc1fa'], 0, 0, 16, 16, 190); [[2, 3, 5], [8, 7, 6], [3, 12, 4]].forEach(([x, y, w]) => { for (let i = 0; i < w; i++) b.p(x + i, y + (i >> 1), '#cfe2ff', 220); }); }, sert_buz: duz(['#86adee', '#93b8f4', '#a2c4fa']),
  kar: duz(['#e6f0f3', '#f0f7f9', '#f8fcfd', '#ffffff']), su: b => { b.g(['#2f60cc', '#3769d6', '#4073df', '#4c7fe8'], 0, 0, 16, 16, 175); }, lav: duz(['#b8330c', '#d8500f', '#ee7a1c', '#fb9f2f', '#ffcf5a']),
  neter: b => { b.g(['#4c1f1e', '#5e2a28', '#713533', '#85413e']); for (let i = 0; i < 12; i++) b.k(Math.floor(b.r() * 14), Math.floor(b.r() * 16), 2, 1, '#96524e'); }, ruh_kumu: b => { b.g(['#3d2d21', '#49372a', '#554133', '#614b3b']); [[3, 4], [10, 8]].forEach(([x, y]) => b.k(x, y, 1, 2, '#271c14').k(x + 3, y, 1, 2, '#271c14').k(x, y + 4, 4, 1, '#271c14')); },
  masa_ust: b => { b.g(TAHTA); b.cerceve('#5f4526', '#5f4526'); b.k(5, 1, 1, 14, '#6d5029').k(10, 1, 1, 14, '#6d5029').k(1, 5, 14, 1, '#6d5029').k(1, 10, 14, 1, '#6d5029').k(1, 1, 3, 1, '#c9a56a'); },
  masa_yan: b => { DOKU.tahta(b); b.k(0, 0, 16, 2, '#5f4526').k(0, 0, 2, 16, '#5f4526').k(14, 0, 2, 16, '#5f4526'); b.k(4, 5, 1, 7, '#7a7a76').k(3, 4, 3, 2, '#b9b9b4').k(9, 4, 4, 1, '#b9b9b4').k(10, 5, 1, 7, '#8c5c2d'); },
  sandik_yan: b => { b.g(['#8c5f21', '#9a6a28', '#a87630', '#b48239']); b.cerceve('#3f2a0e', '#3f2a0e'); b.k(1, 6, 14, 1, '#3f2a0e'); }, sandik_on: b => { DOKU.sandik_yan(b); b.k(6, 4, 4, 5, '#2f2f2c').k(7, 5, 2, 3, '#dedede'); }, sandik_ust: b => { b.g(['#8c5f21', '#9a6a28', '#a87630', '#b48239']); b.cerceve('#3f2a0e', '#3f2a0e'); },
  ender_yan: b => { b.g(['#12201f', '#192b2a', '#213736']); b.cerceve('#0a1312', '#0a1312'); b.k(1, 6, 14, 1, '#0a1312'); }, ender_on: b => { DOKU.ender_yan(b); b.k(6, 4, 4, 5, '#0f4a3f').k(7, 5, 2, 3, '#7ff0c8'); },
  kitaplik: b => { DOKU.tahta(b); [1, 9].forEach(y => { b.k(1, y, 14, 6, '#3a2a17'); const r = ['#8c3b2e', '#3d5ea8', '#4f8a3c', '#a8742c', '#7a3d8c', '#c9b98a']; for (let x = 1; x < 15;) { const w = 1 + Math.floor(b.r() * 2), h = 5 + Math.floor(b.r() * 2), c = r[Math.floor(b.r() * 6)]; b.k(x, y + 6 - h, Math.min(w, 15 - x), h, c); b.k(x, y + 7 - h + 1, Math.min(w, 15 - x), 1, oyna(c, 1.35)); x += w; } }); },
  kabak_yan: b => { for (let x = 0; x < 16; x++) for (let y = 0; y < 16; y++) b.p(x, y, ['#b9620d', '#cf7415', '#dd8320', '#e8922e'][x % 4 === 0 ? 0 : 1 + Math.floor(karma(x, y, 5) * 3)]); }, kabak_ust: b => { DOKU.kabak_yan(b); b.k(6, 6, 4, 4, '#6f7a2a').k(7, 7, 2, 2, '#97a344'); },
  kabak_yuz: b => { DOKU.kabak_yan(b); b.k(2, 4, 4, 3, '#3a1c04').k(10, 4, 4, 3, '#3a1c04').k(3, 10, 10, 3, '#3a1c04').k(5, 10, 2, 1, '#dd8320').k(9, 12, 2, 1, '#dd8320'); }, fener_yuz: b => { DOKU.kabak_yan(b); b.k(2, 4, 4, 3, '#ffe25a').k(10, 4, 4, 3, '#ffe25a').k(3, 10, 10, 3, '#ffd23a').k(5, 10, 2, 1, '#dd8320').k(9, 12, 2, 1, '#dd8320'); },
  karpuz: b => { for (let x = 0; x < 16; x++) for (let y = 0; y < 16; y++) b.p(x, y, (x + (karma(x, y, 2) > 0.7 ? 1 : 0)) % 4 < 2 ? '#5f8a1e' : '#8aa733'); }, saman_yan: b => { for (let x = 0; x < 16; x++) for (let y = 0; y < 16; y++) b.p(x, y, ['#a88416', '#bd9820', '#d0ab2c', '#e0bd42'][Math.floor(karma(x, y >> 1, 6) * 4)]); b.k(0, 4, 16, 1, '#a23a1c').k(0, 11, 16, 1, '#a23a1c'); }, saman_ust: duz(['#a88416', '#bd9820', '#d0ab2c', '#e0bd42']),
  balcik: b => { b.g(['#6db95b', '#7ac768', '#89d477'], 0, 0, 16, 16, 185); b.k(4, 4, 8, 8, '#5ba64b', 230); }, sunger: b => { b.g(['#b8b03a', '#c7c04a', '#d6d05c']); for (let i = 0; i < 16; i++) b.k(Math.floor(b.r() * 15), Math.floor(b.r() * 15), 2, 2, '#8b8428'); }, kuvars: duz(['#e3ded7', '#ebe7e1', '#f3f0eb']),
  komut: b => { b.g(['#a07050', '#ad7b59', '#bb8763']); b.cerceve('#d9b69c', '#6f4a32'); b.k(3, 3, 10, 10, '#e6d6ca').k(4, 4, 8, 8, '#c9a58c'); b.k(5, 5, 2, 2, '#2a2a28').k(9, 5, 2, 2, '#57b84f').k(5, 9, 2, 2, '#57b84f').k(9, 9, 2, 2, '#2a2a28'); },
  isaret: b => { b.g(['#7de8e0', '#97f4ed', '#b6fffa']); b.cerceve('#ffffff', '#3a9d96'); b.k(4, 4, 8, 8, '#e9ffff'); }, magma: duz(['#3a130a', '#5a1f0c', '#8f3a12', '#cf6420', '#f79a37']), end_tasi: duz(['#cbcf8d', '#d8dc9c', '#e3e6ac', '#eef0be']), purpur: tuglali(['#9a6e9a', '#a67aa6', '#b388b3'], '#7d567d', 8, 8),
  kumtasi: b => { b.g(['#d0c189', '#d9cb95', '#e1d5a2']); b.k(0, 2, 16, 1, '#b8a870').k(0, 9, 16, 1, '#c1b27a').k(0, 14, 16, 1, '#b8a870'); }, kil: duz(['#9198a5', '#9ca3b0', '#a7aebb']), nota: b => { b.g(['#5a3825', '#67422d', '#754d36']); b.cerceve('#8a6045', '#3c2416'); b.k(6, 4, 1, 7, '#2a180d').k(4, 10, 3, 2, '#2a180d').k(6, 4, 4, 1, '#2a180d'); },
  lamba: b => { b.g(['#4a2c18', '#5c3a22', '#6e482c']); b.k(3, 3, 10, 10, '#8a5a36').k(5, 5, 6, 6, '#3a2313'); }, lamba_acik: b => { b.g(['#e0a24a', '#f2bd66', '#ffdc92']); b.k(5, 5, 6, 6, '#fff6d2'); }, obsidyen: duz(['#0d0816', '#171026', '#231838', '#34254f']), yosunlu: b => { DOKU.kirik(b); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) if (dalga(x / 4, y / 4, 6) > 0.58) b.p(x, y, karma(x, y, 1) > 0.5 ? '#5f7f3a' : '#4f6e2e'); },
  firin_yan: b => { b.g(['#64645f', '#6e6e69', '#787873']); b.cerceve('#8f8f8a', '#4b4b47'); }, firin_on: b => { DOKU.firin_yan(b); b.k(3, 8, 10, 6, '#1d1d1b').k(3, 3, 10, 2, '#3a3a37'); }, firin_yanan: b => { DOKU.firin_yan(b); b.k(3, 8, 10, 6, '#f08a1c').k(5, 11, 6, 3, '#ffe25a').k(3, 3, 10, 2, '#3a3a37'); },
  kaktus: b => { for (let x = 0; x < 16; x++) for (let y = 0; y < 16; y++) b.p(x, y, x % 4 === 1 ? '#3c6e22' : ['#4d8a2c', '#579a34', '#61a63c'][Math.floor(karma(x, y, 2) * 3)]); for (let y = 2; y < 16; y += 5) for (let x = 3; x < 16; x += 4) b.p(x, y, '#e9e6d0'); }, kaktus_ust: b => { b.g(['#61a63c', '#6fb348']); b.cerceve('#3c6e22', '#3c6e22'); },
  pasta_alt: b => { b.g(['#8a4a22', '#9a5529', '#a96232']); }, pasta_ust: b => { b.g(['#f1e9e4', '#f8f2ee', '#ffffff']); [[4, 3], [10, 4], [7, 7], [3, 10], [11, 10], [7, 12]].forEach(([x, y]) => b.k(x, y, 2, 2, '#c9282c').p(x, y, '#ef6a5e')); },
  pasta_yan: b => { DOKU.pasta_alt(b); for (let x = 0; x < 16; x++) b.k(x, 8, 1, 2 + Math.floor(karma(x, 3, 6) * 3), '#f8f2ee'); b.k(0, 12, 16, 1, '#c98a55').k(0, 15, 16, 1, '#6f3817'); },
  genel: b => { b.g(['#75678c', '#8375a0', '#9284ae']); b.cerceve('#c2b6d6', '#5e5078'); }, kapi: b => { DOKU.tahta(b); b.cerceve('#5f4526', '#5f4526'); b.k(3, 2, 4, 5, '#bfe3e8').k(9, 2, 4, 5, '#bfe3e8').k(12, 9, 2, 2, '#d8d8d0'); },
  demir_kapi: b => { b.g(['#cfcfcb', '#d9d9d5', '#e2e2de']); b.cerceve('#8f8f8b', '#7a7a76'); b.k(3, 2, 4, 4, '#4b4b48').k(9, 2, 4, 4, '#4b4b48').k(3, 9, 10, 1, '#a8a8a3').k(3, 12, 10, 1, '#a8a8a3').k(12, 8, 2, 2, '#5c5c58'); },
  m_tetik: b => { b.g(['#75678c', '#8375a0', '#9284ae']); b.cerceve('#c2b6d6', '#5e5078'); b.k(5, 4, 6, 8, '#f0ff1c').k(6, 5, 4, 6, '#8375a0').k(7, 6, 2, 4, '#f0ff1c'); },
  m_yayici: b => { b.g(['#5a5a58', '#666663', '#72726f']); b.cerceve('#8f8f8b', '#3c3c3a'); b.k(5, 5, 6, 6, '#3a0c08').k(6, 6, 4, 4, '#7a1a10'); }, m_yayici_acik: b => { DOKU.m_yayici(b); b.k(4, 4, 8, 8, '#c92817').k(5, 5, 6, 6, '#ff5a40').k(6, 6, 4, 4, '#ffd0c4'); },
  m_bolge: b => { b.g(['#e0179f', '#f51ab4', '#ff3dc4']); b.cerceve('#ff9be2', '#a80f78'); }, m_model: b => { b.g(['#2a6f6a', '#338780', '#3e9f97']); b.cerceve('#8fe0d8', '#1d504c'); },
  // Bitkiler (çapraz iki yüz)
  ot: b => { b.kesik = true; for (let x = 1; x < 15; x++) { const h = 4 + Math.floor(karma(x, 1, 31) * 9), y = karma(x, 2, 31) > 0.5 ? 1 : 0; for (let j = 0; j < h; j++) b.p(x + (j > h * 0.6 ? y : 0), 15 - j, CIMEN[Math.min(4, 1 + Math.floor(j / h * 4))]); } },
  cicek_sari: b => { b.kesik = true; b.k(7, 8, 1, 8, '#4a8a2c').k(8, 11, 2, 1, '#5fa53a').k(5, 13, 2, 1, '#5fa53a').k(6, 5, 3, 3, '#ffe04a').p(7, 4, '#ffe04a'); b.p(5, 6, '#ffe04a'); b.p(9, 6, '#ffe04a'); b.p(7, 6, '#f29a1c'); },
  cicek_kirmizi: b => { b.kesik = true; b.k(7, 8, 1, 8, '#4a8a2c').k(5, 12, 2, 1, '#5fa53a').k(8, 10, 2, 1, '#5fa53a').k(5, 4, 5, 4, '#dd2a22').k(6, 3, 3, 1, '#f4473c').k(7, 6, 1, 1, '#1f1a17'); },
  fidan: b => { b.kesik = true; b.k(7, 9, 2, 7, '#6b5434').k(4, 3, 8, 6, '#3f8a2c').k(6, 1, 4, 3, '#56a43e').k(5, 5, 2, 2, '#2e6320'); }, mantar: b => { b.kesik = true; b.k(7, 11, 2, 5, '#e4dccb').k(4, 8, 8, 3, '#c9281c').k(5, 7, 6, 1, '#de3a2c').k(6, 8, 1, 1, '#ffffff').k(9, 9, 1, 1, '#ffffff'); }, bugday: b => { b.kesik = true; for (let x = 1; x < 16; x += 2) { b.k(x, 5, 1, 11, '#b99a3a').k(x, 3 + (x >> 1) % 3, 1, 4, '#dfc05a'); } },
  ag: b => { b.kesik = true; for (let i = 0; i < 16; i++) { b.p(i, i, '#e8e8e8'); b.p(15 - i, i, '#e8e8e8'); b.p(8, i, '#e8e8e8'); b.p(i, 8, '#e8e8e8'); } }, kamis: b => { b.kesik = true; [2, 7, 12].forEach((x, i) => { b.k(x, 0, 2, 16, '#8fbf5a').k(x, 4 + i * 2, 2, 1, '#6a963c').k(x, 11 + i, 2, 1, '#6a963c'); }); },
  ates: b => { b.kesik = true; for (let x = 0; x < 16; x++) { const h = 5 + Math.floor(dalga(x / 3, 1, 12) * 11); for (let j = 0; j < h; j++) b.p(x, 15 - j, j > h - 3 ? '#d9400f' : j > h * 0.5 ? '#f08a1c' : '#ffd84a'); } },
  mesale: b => { b.kesik = true; b.k(0, 0, 16, 16, '#7a5a30'); b.k(0, 0, 16, 5, '#ffe58a').k(0, 0, 16, 2, '#fffbe0'); },
  // Parçacık biçimleri (beyaz; renk köşeden gelir)
  p_kare: b => { b.kesik = true; b.k(4, 4, 8, 8, '#ffffff'); }, p_duman: b => { b.kesik = true; b.k(4, 1, 8, 14, '#f4f4f4').k(1, 4, 14, 8, '#f4f4f4').k(2, 2, 12, 12, '#ffffff').k(9, 9, 4, 4, '#dcdcdc'); },
  p_kalp: b => { b.kesik = true; b.desen(['.##..##.', '########', '########', '########', '.######.', '..####..', '...##...'], { '#': '#f03a34' }, 4, 4); b.k(5, 5, 2, 2, '#ffa09a'); }, p_alev: b => { b.kesik = true; b.desen(['...#....', '..##.#..', '.####...', '.##o###.', '##ooo##.', '##oyyo##', '.#oyyo#.', '..#oo#..'], { '#': '#f0641c', o: '#ffa52e', y: '#fff0a0' }, 4, 4); },
  p_yildiz: b => { b.kesik = true; b.k(7, 3, 2, 10, '#ffffff').k(3, 7, 10, 2, '#ffffff').k(6, 6, 4, 4, '#ffffff'); }, p_nota: b => { b.kesik = true; b.k(9, 3, 2, 8, '#ffffff').k(5, 9, 5, 4, '#ffffff').k(9, 3, 4, 2, '#ffffff'); }, p_golge: b => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const u = Math.hypot(x - 7.5, y - 7.5) / 8; b.p(x, y, '#000000', u > 1 ? 0 : Math.round(130 * (1 - u * u))); } }
};

// Varlık derileri: "ad:renk,renk". Bir piksel 1/16 blok.
const DERI = {
  duz: (b, r) => { b.g([oyna(r, 0.9), oyna(r, 0.96), r, oyna(r, 1.05)]); },
  tuy: (b, r) => { b.g([oyna(r, 0.82), oyna(r, 0.93), r, oyna(r, 1.07)]); },
  yuz: (b, deri, sac, goz, ak) => { DERI.duz(b, deri); b.g([oyna(sac, 0.85), sac, oyna(sac, 1.15)], 0, 0, 8, 2); b.p(0, 2, sac); b.p(7, 2, sac); b.p(3, 2, oyna(sac, 0.9)); b.k(1, 4, 1, 1, ak || '#ffffff').k(6, 4, 1, 1, ak || '#ffffff').k(2, 4, 1, 1, goz).k(5, 4, 1, 1, goz); b.k(3, 5, 2, 1, oyna(deri, 0.82)).k(2, 6, 4, 1, oyna(deri, 0.66)); },
  kafa: (b, deri, sac) => { DERI.duz(b, deri); b.g([oyna(sac, 0.85), sac, oyna(sac, 1.15)], 0, 0, 16, 4); for (let x = 0; x < 16; x++) if (karma(x, 3, 9) > 0.45) b.p(x, 4, sac); }, tepe: (b, sac) => { b.g([oyna(sac, 0.85), sac, oyna(sac, 1.15)]); },
  govde: (b, ust, alt, deri) => { DERI.duz(b, ust); b.k(3, 0, 2, 1, deri).k(0, 10, 16, 2, alt).k(0, 10, 16, 1, oyna(alt, 0.7)).k(3, 10, 2, 1, '#c9a24a'); b.k(0, 3, 1, 7, oyna(ust, 0.82)).k(7, 3, 1, 7, oyna(ust, 0.82)); },
  kol: (b, ust, deri) => { DERI.duz(b, deri); b.g([oyna(ust, 0.88), ust, oyna(ust, 1.06)], 0, 0, 16, 5); b.k(0, 4, 16, 1, oyna(ust, 0.75)); }, bacak: (b, alt, pabuc) => { DERI.duz(b, alt); b.k(0, 10, 16, 2, pabuc).k(0, 10, 16, 1, oyna(pabuc, 1.25)); },
  iskelet: b => { DERI.duz(b, '#c4c4bc'); b.k(1, 4, 2, 2, '#1c1c1a').k(5, 4, 2, 2, '#1c1c1a').k(3, 6, 2, 1, '#4a4a45').k(1, 7, 6, 1, '#6a6a64'); }, kaburga: b => { b.g(['#55554f', '#5f5f59']); b.k(3, 0, 2, 12, '#c4c4bc'); [1, 3, 5, 7].forEach(y => b.k(0, y, 8, 1, '#c4c4bc')); },
  creeper: b => { b.g(['#3c8a35', '#4da344', '#62b957', '#86cf7b', '#a9dca0']); }, creeper_yuz: b => { DERI.creeper(b); b.k(1, 2, 2, 2, '#0c150a').k(5, 2, 2, 2, '#0c150a').k(3, 4, 2, 3, '#0c150a').k(2, 5, 1, 3, '#0c150a').k(5, 5, 1, 3, '#0c150a'); },
  orumcek: b => { b.g(['#1e1916', '#2a231f', '#372e29']); b.k(1, 3, 1, 1, '#d6201a').k(3, 3, 1, 1, '#d6201a').k(5, 3, 1, 1, '#d6201a').k(2, 5, 1, 1, '#d6201a').k(4, 5, 1, 1, '#d6201a').k(6, 5, 1, 1, '#d6201a'); }, hayvan_yuz: (b, r, burun, goz) => { DERI.tuy(b, r); b.k(0, 3, 1, 1, '#ffffff').k(1, 3, 1, 1, goz || '#181614').k(7, 3, 1, 1, '#ffffff').k(6, 3, 1, 1, goz || '#181614'); if (burun) b.k(2, 5, 4, 3, burun).k(2, 6, 1, 1, oyna(burun, 0.6)).k(5, 6, 1, 1, oyna(burun, 0.6)); },
  inek: b => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) b.p(x, y, oyna(dalga(x / 4.5, y / 4.5, 17) > 0.6 ? '#e4e1da' : '#4a3424', 0.92 + karma(x, y, 1) * 0.14)); }, yun: b => { b.g(['#d3d0c8', '#e2dfd8', '#efece6', '#fbf9f5']); },
  koylu: b => { DERI.duz(b, '#c08f70'); b.k(1, 3, 6, 1, '#6d4c36').k(1, 4, 1, 1, '#ffffff').k(2, 4, 1, 1, '#3f7a35').k(5, 4, 1, 1, '#3f7a35').k(6, 4, 1, 1, '#ffffff').k(2, 8, 4, 1, '#8f6147'); }, cuppe: (b, r) => { DERI.duz(b, r); b.k(3, 0, 2, 12, oyna(r, 0.72)); }, ender: b => { DERI.duz(b, '#17151a'); b.k(0, 4, 3, 1, '#cf5af0').k(5, 4, 3, 1, '#cf5af0').k(1, 4, 1, 1, '#ffd6ff').k(6, 4, 1, 1, '#ffd6ff'); }
};

// ---- Bloklar ----

const BOYA16 = ['#f4f5f5', '#f0801d', '#c44fbc', '#3fb0d9', '#f8c62a', '#75bb1a', '#ee8fab', '#43484c', '#92928a', '#158a92', '#7d2dad', '#363a9e', '#75492a', '#566e1d', '#a32823', '#17181d'];
const B = {};
function tanit(adlar, ust, yan, alt, ek) { adlar.split(' ').forEach(a => { B[a] = Object.assign({ u: ust, y: yan || ust, a: alt || ust }, ek); }); }
tanit('grass', 'cimen_ust', 'cimen_yan', 'toprak'); tanit('dirt farmland grass_path mycelium', 'toprak'); tanit('stone monster_egg', 'tas'); tanit('cobblestone', 'kirik'); tanit('mossy_cobblestone', 'yosunlu'); tanit('bedrock', 'ana_kaya');
tanit('sand', 'kum'); tanit('gravel', 'cakil'); tanit('log log2', 'kutuk_ust', 'kutuk_yan', 'kutuk_ust'); tanit('planks', 'tahta'); tanit('obsidian', 'obsidyen');
[['gold', 'altin'], ['iron', 'demir'], ['diamond', 'elmas'], ['emerald', 'zumrut'], ['redstone', 'kizil'], ['lapis', 'lapis'], ['coal', 'komur']].forEach(([a, t]) => { tanit(a + '_block', t); tanit(a + '_ore', 'cevher_' + t); }); tanit('lit_redstone_ore', 'cevher_kizil');
tanit('tnt', 'tnt_ust', 'tnt_yan', 'tnt_ust'); tanit('wool', 'yun', 0, 0, { boya: 1 }); tanit('concrete concrete_powder', 'beton', 0, 0, { boya: 1 }); tanit('stained_hardened_clay', 'seramik', 0, 0, { boya: 1 }); tanit('hardened_clay', 'seramik', 0, 0, { renk: '#97593f' });
tanit('brick_block', 'tugla'); tanit('stonebrick', 'tas_tugla'); tanit('nether_brick red_nether_brick', 'nether_tugla'); tanit('end_bricks', 'end_tugla'); tanit('purpur_block purpur_pillar', 'purpur'); tanit('sandstone', 'kum', 'kumtasi', 'kum'); tanit('red_sandstone', 'kum', 'kumtasi', 'kum', { renk: '#d98a4a' });
tanit('glowstone', 'isik_tasi', 0, 0, { isik: 15 }); tanit('sea_lantern', 'deniz_feneri', 0, 0, { isik: 15 }); tanit('lit_redstone_lamp', 'lamba_acik', 0, 0, { isik: 15 }); tanit('redstone_lamp', 'lamba'); tanit('packed_ice', 'sert_buz'); tanit('snow', 'kar');
tanit('netherrack', 'neter'); tanit('soul_sand', 'ruh_kumu'); tanit('magma', 'magma', 0, 0, { isik: 5 }); tanit('end_stone', 'end_tasi'); tanit('quartz_block', 'kuvars'); tanit('clay', 'kil'); tanit('noteblock jukebox', 'nota'); tanit('command_block chain_command_block repeating_command_block', 'komut');
tanit('crafting_table', 'masa_ust', 'masa_yan', 'tahta'); tanit('bookshelf', 'tahta', 'kitaplik', 'tahta'); tanit('pumpkin', 'kabak_ust', 'kabak_yan', 'kabak_yan', { on: 'kabak_yuz' }); tanit('lit_pumpkin', 'kabak_ust', 'kabak_yan', 'kabak_yan', { on: 'fener_yuz', isik: 15 }); tanit('melon_block', 'karpuz'); tanit('hay_block', 'saman_ust', 'saman_yan', 'saman_ust'); tanit('sponge', 'sunger');
tanit('furnace dispenser dropper', 'firin_yan', 0, 0, { on: 'firin_on' }); tanit('lit_furnace', 'firin_yan', 0, 0, { on: 'firin_yanan', isik: 13 });
// Saydam olanlar arkasındaki bloğu örtmez. kes: delikli doku, sivi: yarı saydam (en son çizilir).
tanit('leaves leaves2', 'yaprak', 0, 0, { kes: 1, golge: 1 }); tanit('glass', 'cam', 0, 0, { kes: 1 }); tanit('stained_glass', 'boyali_cam', 0, 0, { sivi: 1, boya: 1 }); tanit('ice frosted_ice', 'buz', 0, 0, { sivi: 1 }); tanit('slime', 'balcik', 0, 0, { sivi: 1 });
tanit('water flowing_water', 'su', 0, 0, { sivi: 1, kutu: [[0, 0, 0, 16, 14, 16]] }); tanit('lava flowing_lava', 'lav', 0, 0, { isik: 15, parlak: 1, kes: 1, kutu: [[0, 0, 0, 16, 14, 16]] }); tanit('beacon', 'isaret', 0, 0, { isik: 15, kes: 1 });
tanit('tallgrass double_plant deadbush vine', 'ot', 0, 0, { arti: 1 }); tanit('yellow_flower', 'cicek_sari', 0, 0, { arti: 1 }); tanit('red_flower', 'cicek_kirmizi', 0, 0, { arti: 1 }); tanit('sapling', 'fidan', 0, 0, { arti: 1 }); tanit('brown_mushroom red_mushroom', 'mantar', 0, 0, { arti: 1 }); tanit('wheat', 'bugday', 0, 0, { arti: 1 }); tanit('web', 'ag', 0, 0, { arti: 1 }); tanit('reeds', 'kamis', 0, 0, { arti: 1 }); tanit('fire', 'ates', 0, 0, { arti: 1, isik: 15, parlak: 1 });
tanit('torch redstone_torch end_rod', 'mesale', 0, 0, { isik: 14, parlak: 1, kes: 1, kutu: [[7, 0, 7, 9, 10, 9]], dikey: 1 }); tanit('chest trapped_chest', 'sandik_ust', 'sandik_yan', 'sandik_ust', { on: 'sandik_on', kes: 1, kutu: [[1, 0, 1, 15, 14, 15]] }); tanit('ender_chest', 'ender_yan', 'ender_yan', 'ender_yan', { on: 'ender_on', isik: 7, kes: 1, kutu: [[1, 0, 1, 15, 14, 15]] });
tanit('standing_sign', 'tahta', 0, 0, { kes: 1, kutu: [[7, 0, 7, 9, 9, 9], [0, 8, 7, 16, 16, 9]] }); tanit('wall_sign', 'tahta', 0, 0, { kes: 1, kutu: [[0, 4, 14, 16, 12, 16]] });
tanit('cactus', 'kaktus_ust', 'kaktus', 'kaktus_ust', { kes: 1, kutu: [[1, 0, 1, 15, 16, 15]] }); tanit('snow_layer', 'kar', 0, 0, { kes: 1, kutu: [[0, 0, 0, 16, 2, 16]] }); tanit('carpet', 'yun', 0, 0, { kes: 1, boya: 1, kutu: [[0, 0, 0, 16, 1, 16]] }); tanit('waterlily', 'yaprak', 0, 0, { kes: 1, kutu: [[1, 0, 1, 15, 1, 15]] });
tanit('stone_slab stone_slab2', 'tas', 0, 0, { kes: 1, kutu: [[0, 0, 0, 16, 8, 16]] }); tanit('wooden_slab', 'tahta', 0, 0, { kes: 1, kutu: [[0, 0, 0, 16, 8, 16]] }); tanit('purpur_slab', 'purpur', 0, 0, { kes: 1, kutu: [[0, 0, 0, 16, 8, 16]] });
[['oak spruce birch jungle acacia dark_oak', 'tahta'], ['stone', 'kirik'], ['brick', 'tugla'], ['stone_brick', 'tas_tugla'], ['nether_brick', 'nether_tugla'], ['sandstone red_sandstone', 'kumtasi'], ['quartz', 'kuvars'], ['purpur', 'purpur']].forEach(([l, t]) => l.split(' ').forEach(a => tanit(a + '_stairs', t, 0, 0, { kes: 1, kutu: [[0, 0, 0, 16, 8, 16], [0, 8, 8, 16, 16, 16]] })));
tanit('fence spruce_fence', 'tahta', 0, 0, { kes: 1, kutu: [[6, 0, 6, 10, 16, 10]] }); tanit('nether_brick_fence', 'nether_tugla', 0, 0, { kes: 1, kutu: [[6, 0, 6, 10, 16, 10]] }); tanit('cobblestone_wall', 'kirik', 0, 0, { kes: 1, kutu: [[4, 0, 4, 12, 16, 12]] }); tanit('iron_bars', 'demir', 0, 0, { kes: 1, kutu: [[7, 0, 0, 9, 16, 16]] }); tanit('glass_pane', 'cam', 0, 0, { kes: 1, kutu: [[7, 0, 0, 9, 16, 16]] });
tanit('wooden_door', 'kapi', 0, 0, { kes: 1, kutu: [[0, 0, 0, 16, 16, 3]] }); tanit('stone_pressure_plate', 'tas', 0, 0, { kes: 1, kutu: [[1, 0, 1, 15, 1, 15]] }); tanit('wooden_pressure_plate trapdoor', 'tahta', 0, 0, { kes: 1, kutu: [[1, 0, 1, 15, 1, 15]] }); tanit('light_weighted_pressure_plate', 'altin', 0, 0, { kes: 1, kutu: [[1, 0, 1, 15, 1, 15]] }); tanit('heavy_weighted_pressure_plate iron_trapdoor', 'demir', 0, 0, { kes: 1, kutu: [[1, 0, 1, 15, 1, 15]] });
tanit('stone_button', 'tas', 0, 0, { kes: 1, kutu: [[5, 0, 6, 11, 2, 10]] }); tanit('wooden_button', 'tahta', 0, 0, { kes: 1, kutu: [[5, 0, 6, 11, 2, 10]] }); tanit('lever', 'kirik', 0, 0, { kes: 1, kutu: [[5, 0, 5, 11, 3, 11], [7, 3, 7, 9, 12, 9]] }); tanit('redstone_wire', 'kizil', 0, 0, { kes: 1, kutu: [[6, 0, 0, 10, 0.3, 16]] }); tanit('rail golden_rail detector_rail activator_rail', 'demir', 0, 0, { kes: 1, kutu: [[2, 0, 0, 4, 1, 16], [12, 0, 0, 14, 1, 16]] }); tanit('ladder', 'tahta', 0, 0, { kes: 1, kutu: [[2, 0, 0, 4, 16, 2], [12, 0, 0, 14, 16, 2], [2, 3, 0, 14, 5, 2], [2, 11, 0, 14, 13, 2]] });
tanit('anvil', 'demir', 0, 0, { kes: 1, renk: '#6a6a6a', kutu: [[2, 0, 2, 14, 4, 14], [5, 4, 4, 11, 10, 12], [3, 10, 0, 13, 16, 16]] }); tanit('enchanting_table', 'obsidyen', 0, 0, { kes: 1, isik: 7, kutu: [[0, 0, 0, 16, 12, 16]] }); tanit('cauldron hopper', 'firin_yan', 0, 0, { kes: 1, renk: '#6a6a6a', kutu: [[1, 2, 1, 15, 16, 15]] }); tanit('bed', 'yun', 0, 0, { kes: 1, renk: '#a32823', kutu: [[0, 0, 0, 16, 9, 16]] }); tanit('dragon_egg', 'obsidyen', 0, 0, { kes: 1, kutu: [[2, 0, 2, 14, 13, 14], [5, 13, 5, 11, 16, 11]] }); tanit('skull flower_pot', 'kuvars', 0, 0, { kes: 1, kutu: [[4, 0, 4, 12, 8, 12]] });
tanit('cake', 'pasta_ust', 'pasta_yan', 'pasta_alt', { kes: 1, kutu: [[1, 0, 1, 15, 8, 15]] }); tanit('brewing_stand', 'kirik', 0, 0, { kes: 1, isik: 1, kutu: [[2, 0, 2, 14, 2, 14], [7, 2, 7, 9, 14, 9]] });
tanit('iron_door', 'demir_kapi', 0, 0, { kes: 1, kutu: [[0, 0, 0, 16, 16, 3]], acik: [[0, 0, 0, 3, 16, 16]] });
// Mappet'in kendi blokları. Oyunda görünmeyenler (bölge, koşullu model) F3 küpü gibi küçük bir küple gösterilir.
tanit('mappet:trigger', 'm_tetik'); tanit('mappet:emitter', 'm_yayici'); tanit('mappet:region', 'm_bolge', 0, 0, { kes: 1, isik: 6, kutu: [[4, 4, 4, 12, 12, 12]] }); tanit('mappet:condition_model', 'm_model', 0, 0, { kes: 1, kutu: [[5, 0, 5, 11, 1, 11]] });
const GENEL = { u: 'genel', y: 'genel', a: 'genel' };
const YAYICI_ACIK = { u: 'm_yayici_acik', y: 'm_yayici_acik', a: 'm_yayici_acik', isik: 7 };
const tanim = id => B[id] || GENEL;
const opak = id => { if (!id) return false; const t = tanim(id); return !(t.kes || t.sivi || t.arti); };

// ---- Matris: sütun sıralı 4x4 ----

const M = {
  bir: () => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
  carp(a, b) { const r = new Array(16); for (let s = 0; s < 4; s++) for (let i = 0; i < 4; i++) r[s * 4 + i] = a[i] * b[s * 4] + a[4 + i] * b[s * 4 + 1] + a[8 + i] * b[s * 4 + 2] + a[12 + i] * b[s * 4 + 3]; return r; },
  kay(m, x, y, z) { return M.carp(m, [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]); },
  olc(m, x, y = x, z = x) { return M.carp(m, [x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1]); },
  x(m, d) { const c = Math.cos(rad(d)), s = Math.sin(rad(d)); return d ? M.carp(m, [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]) : m; },
  y(m, d) { const c = Math.cos(rad(d)), s = Math.sin(rad(d)); return d ? M.carp(m, [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]) : m; },
  z(m, d) { const c = Math.cos(rad(d)), s = Math.sin(rad(d)); return d ? M.carp(m, [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]) : m; },
  bakis(fov, oran, yakin, uzak) { const f = 1 / Math.tan(rad(fov) / 2); return [f / oran, 0, 0, 0, 0, f, 0, 0, 0, 0, (uzak + yakin) / (yakin - uzak), -1, 0, 0, 2 * uzak * yakin / (yakin - uzak), 0]; },
  nokta: (m, x, y, z) => [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14], m[3] * x + m[7] * y + m[11] * z + m[15]]
};

// ---- Örgü: köşe = yer(3) uv(2) katman(1) renk(rgb,-) ışık(gök, blok, parlak, kızarma) = 32 bayt ----

class Orgu {
  constructor(n = 1024) { this.kap = n * 4; this.b = new ArrayBuffer(this.kap * 32); this.f = new Float32Array(this.b); this.u = new Uint8Array(this.b); this.n = 0; }
  kose(x, y, z, u, v, kat, r, g, b, gok, isik, parlak, kizar, a = 255) {
    if (this.n === this.kap) { this.kap *= 2; const e = this.u; this.b = new ArrayBuffer(this.kap * 32); this.f = new Float32Array(this.b); this.u = new Uint8Array(this.b); this.u.set(e); }
    const o = this.n * 8, q = o * 4 + 24, F = this.f, U = this.u;
    F[o] = x; F[o + 1] = y; F[o + 2] = z; F[o + 3] = u; F[o + 4] = v; F[o + 5] = kat;
    U[q] = r; U[q + 1] = g; U[q + 2] = b; U[q + 3] = a; U[q + 4] = gok * 255; U[q + 5] = isik * 255; U[q + 6] = parlak * 255; U[q + 7] = kizar * 255;
    this.n++;
  }
  veri() { return this.u.subarray(0, this.n * 32); }
}

// Yüzler: yön, köşeler (0/1) ve köşenin uv'si. Sıra: üst, alt, +z, -z, +x, -x.
const YUZ = [
  { n: [0, 1, 0], k: [[0, 1, 0], [0, 1, 1], [1, 1, 1], [1, 1, 0]], uv: p => [p[0], p[2]], g: 1 },
  { n: [0, -1, 0], k: [[0, 0, 1], [0, 0, 0], [1, 0, 0], [1, 0, 1]], uv: p => [p[0], p[2]], g: 0.5 },
  { n: [0, 0, 1], k: [[0, 1, 1], [0, 0, 1], [1, 0, 1], [1, 1, 1]], uv: p => [p[0], 1 - p[1]], g: 0.8 },
  { n: [0, 0, -1], k: [[1, 1, 0], [1, 0, 0], [0, 0, 0], [0, 1, 0]], uv: p => [1 - p[0], 1 - p[1]], g: 0.8 },
  { n: [1, 0, 0], k: [[1, 1, 1], [1, 0, 1], [1, 0, 0], [1, 1, 0]], uv: p => [1 - p[2], 1 - p[1]], g: 0.62 },
  { n: [-1, 0, 0], k: [[0, 1, 0], [0, 0, 0], [0, 0, 1], [0, 1, 1]], uv: p => [p[2], 1 - p[1]], g: 0.62 }
];
const KOSE_ISIK = [0.5, 0.69, 0.85, 1];
const ON_YUZ = { 2: 3, 3: 2, 4: 5, 5: 4 };

// ---- Dünya verisi: düz zemin (63 çimen) + verilen bloklar ----

const ALAN = 32;               // oynanan düz alanın yarısı; ötesi tepeler
const UFUK = 64;
const anahtar = (x, y, z) => ((x + 4096) * 8192 + (z + 4096)) * 512 + (y + 64);

class Harita {
  constructor(bloklar, duzlem) {
    this.m = new Map(); this.tepeler = new Map(); this.isiklar = []; this.parcalar = new Map(); this.duz = duzlem;
    bloklar.forEach(b => {
      const [id, x, y, z, meta] = b;
      this.m.set(anahtar(x, y, z), id === 'air' ? null : id);
      if (meta) (this.meta || (this.meta = new Map())).set(anahtar(x, y, z), meta);
      if (id !== 'air' && tanim(id).isik) this.isiklar.push([x + 0.5, y + 0.5, z + 0.5, tanim(id).isik]);
      const k = (x >> 4) + ',' + (z >> 4);
      if (!this.parcalar.has(k)) this.parcalar.set(k, []);
      this.parcalar.get(k).push(b);
    });
  }
  al(x, y, z) {
    const v = this.m.get(anahtar(x, y, z));
    return v !== undefined ? v : !this.duz ? null : y > 63 || y < 0 ? null : y === 63 ? 'grass' : y > 59 ? 'dirt' : y > 0 ? 'stone' : 'bedrock';
  }
  /** Sütunda güneşi kesen en üst blok. */
  tepe(x, z) {
    const k = anahtar(x, 0, z);
    let t = this.tepeler.get(k);
    if (t === undefined) {
      const p = this.parcalar.get((x >> 4) + ',' + (z >> 4));
      t = -64;
      if (p) for (const b of p) if (b[1] === x && b[3] === z && b[2] > t && b[0] !== 'air' && (opak(b[0]) || tanim(b[0]).golge)) t = b[2];
      if (t < 63) { let y = 63; while (y > t && !this.al(x, y, z)) y--; t = Math.max(t, y); }
      this.tepeler.set(k, t);
    }
    return t;
  }
  gok(x, y, z) { return y > this.tepe(x, z) ? 1 : 0.6; }
  isik(x, y, z) { let e = 0; for (const l of this.isiklar) { const u = Math.abs(l[0] - x) + Math.abs(l[1] - y) + Math.abs(l[2] - z); if (u < l[3]) e = Math.max(e, (l[3] - u * 0.9) / 15); } return Math.min(1, e); }
}

// ---- Çizici ----

const KOSE_KOD = `#version 300 es
layout(location=0) in vec3 aYer; layout(location=1) in vec3 aDoku; layout(location=2) in vec4 aRenk; layout(location=3) in vec4 aIsik;
uniform mat4 uP; uniform vec3 uKam;
out vec3 vDoku; out vec4 vRenk; out vec4 vIsik; out float vUzak;
void main() { vec3 q = aYer - uKam; gl_Position = uP * vec4(q, 1.0); vDoku = aDoku; vRenk = aRenk; vIsik = aIsik; vUzak = length(q.xz); }`;
const NOKTA_KOD = `#version 300 es
precision highp float; precision highp sampler2DArray;
uniform sampler2DArray uDoku; uniform vec3 uGok; uniform vec3 uSisRenk; uniform vec2 uSis; uniform float uKes;
in vec3 vDoku; in vec4 vRenk; in vec4 vIsik; in float vUzak; out vec4 renk;
void main() {
  vec4 t = texture(uDoku, vDoku) * vRenk;
  if (t.a < uKes) discard;
  vec3 isik = max(uGok * vIsik.x, vec3(1.0, 0.84, 0.6) * vIsik.y * max(vIsik.x, 0.75));
  isik = mix(max(isik, vec3(0.05)), vec3(1.0), vIsik.z);
  vec3 c = mix(t.rgb * isik, vec3(0.85, 0.1, 0.08), vIsik.w * 0.45);
  renk = vec4(mix(c, uSisRenk, smoothstep(uSis.x, uSis.y, vUzak)), t.a);
}`;
const GOK_KOSE = `#version 300 es
out vec2 vN; void main() { vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0); vN = p; gl_Position = vec4(p, 0.9999, 1.0); }`;
const GOK_NOKTA = `#version 300 es
precision highp float;
uniform vec3 uSag, uUst, uIleri, uTepeRenk, uSisRenk, uGunes, uKam; uniform float uZaman, uGece, uBulut, uSafak;
in vec2 vN; out vec4 renk;
float k(vec2 p) { p = fract(p * vec2(0.1031, 0.1130)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 43.7); }
float d(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(k(i), k(i + vec2(1, 0)), f.x), mix(k(i + vec2(0, 1)), k(i + vec2(1, 1)), f.x), f.y); }
float kare(vec3 y, vec3 m, float b) { float u = dot(y, m); if (u <= 0.0) return 0.0; vec3 e = vec3(0.0, 0.0, 1.0), h = cross(m, e); vec2 q = vec2(dot(y, e), dot(y, h)) / u; return max(abs(q.x), abs(q.y)) < b ? 1.0 : 0.0; }
void main() {
  vec3 y = normalize(uIleri + uSag * vN.x + uUst * vN.y);
  vec3 c = mix(uSisRenk, uTepeRenk, smoothstep(0.0, 0.42, y.y));
  float g = max(dot(y, uGunes), 0.0);
  c += vec3(1.0, 0.42, 0.12) * uSafak * pow(g, 3.0) * 0.55 * (1.0 - smoothstep(0.0, 0.5, abs(y.y)));
  if (uGece > 0.0 && y.y > 0.0) { vec3 s = abs(y); vec2 q = s.y > max(s.x, s.z) ? y.xz / s.y : s.x > s.z ? y.yz / s.x + 7.0 : y.xy / s.z + 13.0; vec2 h = floor(q * 90.0); float v = k(h + 3.0); if (v > 0.9925) c += vec3(0.85, 0.9, 1.0) * uGece * (v - 0.9925) * 130.0 * smoothstep(0.02, 0.2, y.y); }
  c += vec3(1.0, 0.9, 0.62) * pow(g, 60.0) * 0.35 * (1.0 - uGece);
  c = mix(c, vec3(1.0, 0.98, 0.82), kare(y, uGunes, 0.085) * step(-0.12, uGunes.y));
  vec3 ay = -uGunes; if (kare(y, ay, 0.06) > 0.0) { c = mix(c, vec3(0.88, 0.91, 0.97), 0.95); }
  if (y.y > 0.015) {
    float t = (118.0 - uKam.y) / y.y; vec2 p = uKam.xz + y.xz * t + vec2(uZaman * 0.0011, 0.0);
    vec2 h = floor(p / 10.0); float n = d(h * 0.27 + 5.0) * 0.65 + d(h * 0.71 + 40.0) * 0.35;
    float s = step(uBulut, n) * (1.0 - smoothstep(260.0, 620.0, t));
    c = mix(c, mix(vec3(1.0), vec3(0.16, 0.18, 0.26), uGece) * mix(1.0, 0.72, step(uBulut + 0.13, n) * 0.35), s * 0.82);
  }
  renk = vec4(c, 1.0);
}`;

/** Tarayıcı WebGL2 veriyor mu? Vermiyorsa sayfa eski düz görünümü kullanır. */
export function destekli() {
  try { const g = document.createElement('canvas').getContext('webgl2'); if (!g) return false; const u = g.getExtension('WEBGL_lose_context'); if (u) u.loseContext(); return true; } catch (e) { return false; }
}

// Parçacık türleri: dokusu, renkleri, boyu (blok), ömrü (ms), yükselişi ve çekimi (blok/s, blok/s²).
const PT = {
  flame: { k: 'p_alev', b: 0.2, o: 900, y: 0.35 }, lava: { k: 'p_kare', r: ['#ff7a1c', '#ffb02e'], b: 0.13, o: 1200, y: 2.6, c: 7 }, heart: { k: 'p_kalp', b: 0.36, o: 1300, y: 0.75 }, smoke: { k: 'p_duman', r: ['#3b3b38', '#55554f'], b: 0.2, o: 1000, y: 0.7 }, largesmoke: { k: 'p_duman', r: ['#2c2c2a', '#454541'], b: 0.42, o: 1300, y: 0.8 },
  explode: { k: 'p_duman', r: ['#ffffff', '#d8d8d2'], b: 0.36, o: 900, y: 0.6 }, cloud: { k: 'p_duman', r: ['#ffffff', '#eeeeea'], b: 0.36, o: 1000, y: 0.25 }, largeexplode: { k: 'p_duman', r: ['#ffffff', '#c8c8c0'], b: 1.5, o: 500, y: 0 }, hugeexplosion: { k: 'p_duman', r: ['#ffffff', '#c8c8c0'], b: 2.4, o: 700, y: 0 }, snowballpoof: { k: 'p_kare', r: ['#ffffff', '#dfeef2'], b: 0.12, o: 700, y: 1.4, c: 7 },
  reddust: { k: 'p_kare', r: ['#e0200f', '#ff4a35', '#a81005'], b: 0.15, o: 900, y: 0.12 }, portal: { k: 'p_kare', r: ['#a54be0', '#7a2dbd', '#d08cff'], b: 0.14, o: 1100, y: 0.4 }, enchantmenttable: { k: 'p_yildiz', r: ['#c9b6ff', '#efe8ff'], b: 0.16, o: 1200, y: 0.5 }, happyVillager: { k: 'p_yildiz', r: ['#4fdc5a', '#8cf590'], b: 0.2, o: 1200, y: 0.3 }, angryVillager: { k: 'p_duman', r: ['#6b2c20', '#8a3a2a'], b: 0.35, o: 1000, y: 0.6 },
  note: { k: 'p_nota', r: ['#67d8ef', '#8cf55a', '#f8c62a', '#f0648c'], b: 0.3, o: 900, y: 0.9 }, crit: { k: 'p_yildiz', r: ['#ffe9ad', '#d9b45c'], b: 0.17, o: 600, y: 1.2, c: 5 }, magicCrit: { k: 'p_yildiz', r: ['#6ff0f0', '#2fb0c8'], b: 0.17, o: 600, y: 1.2, c: 5 }, spell: { k: 'p_yildiz', r: ['#ffffff', '#dfe2ff'], b: 0.22, o: 1000, y: 0.8 }, witchMagic: { k: 'p_yildiz', r: ['#c03be0', '#8a1ea8'], b: 0.2, o: 1000, y: 0.8 },
  endRod: { k: 'p_yildiz', r: ['#fff6e0', '#ffffff'], b: 0.15, o: 1500, y: 0.1, i: 1 }, dragonbreath: { k: 'p_duman', r: ['#d060e0', '#9a2ec0'], b: 0.24, o: 1300, y: 0.15 }, totem: { k: 'p_kare', r: ['#ffe763', '#8cf55a', '#f8c62a'], b: 0.15, o: 1500, y: 1.8, c: 4, i: 1 }, splash: { k: 'p_kare', r: ['#7aa8ff', '#4a7de0'], b: 0.1, o: 500, y: 1.5, c: 9 }, slime: { k: 'p_kare', r: ['#7ec96c', '#5aa84a'], b: 0.13, o: 700, y: 1.3, c: 8 }, sweepAttack: { k: 'p_yildiz', r: ['#ffffff'], b: 0.9, o: 250, y: 0 },
  fireworksSpark: { k: 'p_yildiz', r: ['#ffffff', '#ffd84a', '#ff6a55', '#67d8ef'], b: 0.18, o: 1300, y: 0.2, c: 0.8, i: 1 }, genel: { k: 'p_kare', r: ['#d9d9d2', '#bdbdb5'], b: 0.13, o: 800, y: 0.3 }
};
['flame', 'lava', 'enchantmenttable', 'heart', 'portal'].forEach(a => { PT[a].i = 1; });

export class Dunya3b {
  /** tuval: resmin çizileceği <canvas>. secenek:
      piksel(id): eşyanın piksel resmi { satirlar: ["..kk..", ...], renk: { k: "#1b1a17" } } ya da null (elde ve yerde duran eşya için)
      ortak: true ise bütün örnekler tek WebGL bağlamı kullanır ve resim tuvale kopyalanır (bir sayfada çok tuval için)
      manzara: false ise uzaktaki tepeler çizilmez */
  constructor(tuval, secenek = {}) {
    this.t = tuval; this.s = secenek;
    if (secenek.ortak) { this.o = Dunya3b.ortakCizici || (Dunya3b.ortakCizici = new Cizici(document.createElement('canvas'))); this.c2 = tuval.getContext('2d'); } else this.o = new Cizici(tuval);
  }
  get kayip() { return this.o.gl.isContextLost(); }
  ciz(d) {
    const w = this.t.width, h = this.t.height;
    if (!w || !h) return;
    if (this.c2 && (this.o.tuval.width < w || this.o.tuval.height < h)) { this.o.tuval.width = Math.max(w, this.o.tuval.width); this.o.tuval.height = Math.max(h, this.o.tuval.height); }
    this.son = this.o.ciz(d, w, h, this.s);
    if (this.c2) { this.c2.clearRect(0, 0, w, h); this.c2.drawImage(this.o.tuval, 0, this.o.tuval.height - h, w, h, 0, 0, w, h); }
  }
  /** Dünyadaki noktanın son resimdeki yeri: { x, y } 0-1 arası oran, uzak: blok. Kameranın arkasındaysa null. */
  ekran(x, y, z) {
    if (!this.son) return null;
    const p = M.nokta(this.son.p, x - this.son.k[0], y - this.son.k[1], z - this.son.k[2]);
    return p[3] <= 0.05 ? null : { x: p[0] / p[3] * 0.5 + 0.5, y: 0.5 - p[1] / p[3] * 0.5, uzak: p[3] };
  }
  /** O yerdeki bloğun kimliği; boşsa null. */
  blok(bloklar, x, y, z) { return this.o.harita(bloklar).al(x, y, z); }
  yoket() { if (!this.c2) this.o.yoket(); }
}

const KAT = 256;
let portreci = null;
/** Tek varlığın saydam zeminli resmini 2B tuvale çizer: penceredeki morph kutusu (uiciz.js), paneldeki küçük resim.
    v: ciz()'deki varlık gibi { tur, renk, boy, v: { uuid, gorunus } }. p: { yaw, pitch, uzak (blok), fov, konum: [x, y, z] baktığı nokta } */
export function portre(tuval, v, p, s = {}) {
  const w = tuval.width, h = tuval.height;
  if (!w || !h) return;
  if (!portreci || portreci.gl.isContextLost()) portreci = new Cizici(document.createElement('canvas'), true);
  const t = portreci.tuval, c = tuval.getContext('2d');
  if (t.width < w || t.height < h) { t.width = Math.max(w, t.width); t.height = Math.max(h, t.height); }
  portreci.portre(v, p, w, h, s);
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h); c.drawImage(t, 0, t.height - h, w, h, 0, 0, w, h);
}

class Cizici {
  constructor(tuval, saydam = false) {
    this.tuval = tuval;
    const gl = this.gl = tuval.getContext('webgl2', { antialias: true, alpha: saydam, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
    if (!gl) throw new Error('WebGL2 yok');
    this.pr = this.program(KOSE_KOD, NOKTA_KOD, ['uP', 'uKam', 'uDoku', 'uGok', 'uSisRenk', 'uSis', 'uKes']);
    this.gp = this.program(GOK_KOSE, GOK_NOKTA, ['uSag', 'uUst', 'uIleri', 'uTepeRenk', 'uSisRenk', 'uGunes', 'uKam', 'uZaman', 'uGece', 'uBulut', 'uSafak']);
    this.bosVao = gl.createVertexArray();
    // Bütün dörtgenler aynı sırayı paylaşır: 0 1 2, 0 2 3
    this.sira = gl.createBuffer(); this.siraN = 0; this.siraBuyut(20000);
    this.kat = new Map();
    this.doku = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.doku);
    gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 5, gl.RGBA8, N, N, KAT);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.NEAREST_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    this.parcalar = new Map(); this.manzaralar = new Map(); this.esyalar = new Map(); this.haritalar = [];
    this.canli = this.tampon(null); this.ince = this.tampon(null); this.ustu = this.tampon(null);
    this.sayac = 0;
  }
  yoket() { const u = this.gl.getExtension('WEBGL_lose_context'); if (u) u.loseContext(); }
  program(k, n, adlar) {
    const gl = this.gl, p = gl.createProgram();
    [[gl.VERTEX_SHADER, k], [gl.FRAGMENT_SHADER, n]].forEach(([t, s]) => { const g = gl.createShader(t); gl.shaderSource(g, s); gl.compileShader(g); gl.attachShader(p, g); });
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(p) || gl.getAttachedShaders(p).map(s => gl.getShaderInfoLog(s)).join(' '));
    const r = { p }; adlar.forEach(a => { r[a] = gl.getUniformLocation(p, a); }); return r;
  }
  siraBuyut(n) {
    if (n <= this.siraN) return;
    n = Math.max(n, this.siraN * 2);
    const d = new Uint32Array(n * 6);
    for (let i = 0; i < n; i++) d.set([i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3], i * 6);
    this.gl.bindVertexArray(null); this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER, this.sira); this.gl.bufferData(this.gl.ELEMENT_ARRAY_BUFFER, d, this.gl.STATIC_DRAW); this.siraN = n;
  }
  tampon(orgu) {
    const gl = this.gl, t = { vao: gl.createVertexArray(), vbo: gl.createBuffer(), n: 0 };
    gl.bindVertexArray(t.vao); gl.bindBuffer(gl.ARRAY_BUFFER, t.vbo); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.sira);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 32, 12);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.UNSIGNED_BYTE, true, 32, 24); gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 4, gl.UNSIGNED_BYTE, true, 32, 28);
    gl.bindVertexArray(null);
    if (orgu) this.doldur(t, orgu, gl.STATIC_DRAW);
    return t;
  }
  doldur(t, orgu, kip) { const gl = this.gl; this.siraBuyut(orgu.n / 4); gl.bindBuffer(gl.ARRAY_BUFFER, t.vbo); gl.bufferData(gl.ARRAY_BUFFER, orgu.veri(), kip); t.n = orgu.n / 4 * 6; }
  bas(t) { if (!t.n) return; const gl = this.gl; gl.bindVertexArray(t.vao); gl.drawElements(gl.TRIANGLES, t.n, gl.UNSIGNED_INT, 0); }

  /** Dokunun katman numarası; ilk istendiğinde boyanır. Adı "yuz:#e0a983,#4a3020" gibi renk alabilir. */
  k(ad) {
    let n = this.kat.get(ad);
    if (n !== undefined) return n;
    if (this.kat.size >= KAT) return 0;
    n = this.kat.size; this.kat.set(ad, n);
    const b = new Boya(ad), i = ad.indexOf(':'), gl = this.gl;
    if (i > 0 || DERI[ad]) (DERI[i > 0 ? ad.slice(0, i) : ad] || DERI.duz)(b, ...(i > 0 ? ad.slice(i + 1).split(',') : [])); else (DOKU[ad] || DOKU.genel)(b);
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.doku);
    let d = b.d;
    for (let s = N, l = 0; s >= 1; s >>= 1, l++) {
      gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, l, 0, 0, n, s, s, 1, gl.RGBA, gl.UNSIGNED_BYTE, d);
      if (s === 1) break;
      const y = s >> 1, e = new Uint8Array(y * y * 4);
      for (let q = 0; q < y; q++) for (let p = 0; p < y; p++) {
        let r = 0, g = 0, m = 0, a = 0, c = 0;
        for (const [u, v] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const o = ((q * 2 + v) * s + p * 2 + u) * 4, w = d[o + 3]; r += d[o] * w; g += d[o + 1] * w; m += d[o + 2] * w; a += w; if (w) c++; }
        const o = (q * y + p) * 4;
        if (a) { e[o] = r / a; e[o + 1] = g / a; e[o + 2] = m / a; }
        e[o + 3] = b.kesik ? (c >= 2 ? 255 : 0) : a / 4;
      }
      d = e;
    }
    return n;
  }

  // ---- Blok örgüsü ----

  /** Tek yüz. yumusatma açıkken köşe gölgesi ve gök ışığı komşulardan hesaplanır. */
  yuz(o, h, x, y, z, i, kat, renk, parlak) {
    const f = YUZ[i], n = f.n, a = n[0] ? 1 : 0, b = n[2] ? 1 : 2;       // yüzün iki teğet ekseni
    const fx = x + n[0], fy = y + n[1], fz = z + n[2], K = [];
    for (const k of f.k) {
      const s = [0, 0, 0], t = [0, 0, 0]; s[a] = k[a] ? 1 : -1; t[b] = k[b] ? 1 : -1;
      const p = opak(h.al(fx + s[0], fy + s[1], fz + s[2])), q = opak(h.al(fx + t[0], fy + t[1], fz + t[2])), r = opak(h.al(fx + s[0] + t[0], fy + s[1] + t[1], fz + s[2] + t[2]));
      const ao = p && q ? 0 : 3 - p - q - r;
      let g = h.gok(fx, fy, fz), c = 1;
      if (!p) { g += h.gok(fx + s[0], fy + s[1], fz + s[2]); c++; }
      if (!q) { g += h.gok(fx + t[0], fy + t[1], fz + t[2]); c++; }
      if (!r && !(p && q)) { g += h.gok(fx + s[0] + t[0], fy + s[1] + t[1], fz + s[2] + t[2]); c++; }
      const uv = f.uv(k), X = x + k[0], Y = y + k[1], Z = z + k[2];
      K.push([X, Y, Z, uv[0], uv[1], kat, renk[0], renk[1], renk[2], g / c * KOSE_ISIK[ao] * f.g, h.isiklar.length ? h.isik(X, Y, Z) * KOSE_ISIK[ao] * f.g : 0, parlak, 0, 255, ao]);
    }
    const kay = K[0][14] + K[2][14] < K[1][14] + K[3][14] ? 1 : 0;          // köşegeni koyu köşeye göre seç
    for (let j = 0; j < 4; j++) o.kose(...K[(j + kay) & 3].slice(0, 14));
  }
  /** Tam küp olmayan parçalar: ölçüler 1/16 blok. */
  kutucuk(o, h, x, y, z, k, t, renk, on = 2) {
    const g = h.gok(x, y, z), l = h.isiklar.length ? h.isik(x + 0.5, y + 0.5, z + 0.5) : 0;
    for (let i = 0; i < 6; i++) {
      const f = YUZ[i], kat = this.k(i === 0 ? t.u : i === 1 ? t.a : i === on && t.on ? t.on : t.y);
      for (const c of f.k) {
        const p = [(c[0] ? k[3] : k[0]) / 16, (c[1] ? k[4] : k[1]) / 16, (c[2] ? k[5] : k[2]) / 16], uv = f.uv(t.dikey ? [p[0], c[1], p[2]] : p);
        o.kose(x + p[0], y + p[1], z + p[2], uv[0], uv[1], kat, renk[0], renk[1], renk[2], g * f.g, l * f.g, t.parlak ? 1 : 0, 0);
      }
    }
  }
  arti(o, h, x, y, z, kat, parlak, kx = 0, kz = 0, boy = 1) {
    const g = h.gok(x, y, z) * 0.96, l = h.isiklar.length ? h.isik(x + 0.5, y + 0.5, z + 0.5) : 0;
    for (const [a, b, c, d] of [[0.12, 0.12, 0.88, 0.88], [0.12, 0.88, 0.88, 0.12]]) {
      [[a, boy, b, 0, 0], [a, 0, b, 0, 1], [c, 0, d, 1, 1], [c, boy, d, 1, 0]].forEach(p => o.kose(x + p[0] + kx, y + p[1], z + p[2] + kz, p[3], p[4], kat, 255, 255, 255, g, l, parlak, 0));
    }
  }
  blok(o, s, h, x, y, z, id, meta) {
    let t = tanim(id); if (meta & 4 && t.acik) t = Object.assign({}, t, { kutu: t.acik }); if (meta && id === 'mappet:emitter') t = YAYICI_ACIK;
    const on = t.on && ON_YUZ[meta] || 2;                                  // sandık, fırın: ön yüz meta 2-5'e göre döner
    const hedef = t.sivi ? s : o, renk = t.boya ? hex(BOYA16[meta & 15 || 0]) : t.renk ? hex(t.renk) : [255, 255, 255];
    if (t.arti) { this.arti(o, h, x, y, z, this.k(t.u), t.parlak ? 1 : 0); return; }
    if (t.kutu) { const ust = t.sivi && tanim(h.al(x, y + 1, z)) === t; t.kutu.forEach(k => this.kutucuk(hedef, h, x, y, z, ust ? [0, 0, 0, 16, 16, 16] : k, t, renk, on)); return; }
    for (let i = 0; i < 6; i++) {
      const n = YUZ[i].n, k = h.al(x + n[0], y + n[1], z + n[2]);
      if (opak(k) || (k === id && !t.golge && (t.kes || t.sivi))) continue;
      this.yuz(hedef, h, x, y, z, i, this.k(i === 0 ? t.u : i === 1 ? t.a : i === on && t.on ? t.on : t.y), renk, t.parlak ? 1 : 0);
    }
  }
  parcaKur(h, cx, cz, zemin) {
    const o = new Orgu(512), s = new Orgu(8), x0 = cx * 16, z0 = cz * 16;
    for (const [id, x, y, z, meta] of h.parcalar.get(cx + ',' + cz) || []) {
      if (h.al(x, y, z) !== (id === 'air' ? null : id)) continue;             // aynı yere sonradan başka blok kondu
      if (id !== 'air') this.blok(o, s, h, x, y, z, id, meta);
      // Zemine açılan çukur: komşu toprağın görünen yüzü
      if (h.duz && y < 64 && !opak(id === 'air' ? null : id)) for (let i = 0; i < 6; i++) {
        const n = YUZ[i].n, a = x - n[0], b = y - n[1], c = z - n[2];
        if (h.m.has(anahtar(a, b, c)) || b === 63 && i === 0) continue;
        const k = h.al(a, b, c);
        if (k) this.yuz(o, h, a, b, c, i, this.k(i === 0 ? tanim(k).u : tanim(k).y), [255, 255, 255], 0);
      }
    }
    if (zemin) {
      const ust = this.k('cimen_ust'), ot = this.k('ot'), sari = this.k('cicek_sari'), kir = this.k('cicek_kirmizi');
      for (let x = x0; x < x0 + 16; x++) for (let z = z0; z < z0 + 16; z++) {
        if (h.m.has(anahtar(x, 63, z))) continue;
        const u = h.al(x, 64, z);
        if (opak(u)) continue;
        const t = 236 + Math.round(dalga(x / 9, z / 9, 21) * 38 - 19);        // çayır tek renk olmasın
        this.yuz(o, h, x, 63, z, 0, ust, [Math.min(255, t + 4), t, t - 14], 0);
        if (h.m.has(anahtar(x, 64, z)) || Math.abs(x) + Math.abs(z) < 4) continue;
        const c = karma(x, z, 5);
        if (c < 0.075) this.arti(o, h, x, 64, z, c < 0.058 ? ot : c < 0.068 ? sari : kir, 0, karma(x, z, 6) * 0.3 - 0.15, karma(x, z, 7) * 0.3 - 0.15, c < 0.058 ? 0.6 + karma(x, z, 8) * 0.4 : 0.8);
      }
    }
    return { o: this.tampon(o), s: s.n ? this.tampon(s) : null };
  }
  /** Oynanan alanın çevresindeki tepeler. Yalnız manzaradır, oyunun kurallarında yoktur. */
  manzaraKur(ax, az) {
    const bl = [], yuk = (x, z) => {
      const u = Math.max(Math.abs(x + 0.5 - ax), Math.abs(z + 0.5 - az)) - ALAN;
      if (u <= 0) return 63;
      const g = dalga(x / 21, z / 21, 91), k = dalga(x / 5, z / 5, 92), e = yumusak((u - dalga(x / 9, z / 9, 93) * 9) / 16);
      return 63 + Math.max(0, Math.floor(e * (g * g * 21 + k * 4.5) + (u > 4 ? k * 1.4 : 0)));
    };
    for (let x = ax - UFUK; x < ax + UFUK; x++) for (let z = az - UFUK; z < az + UFUK; z++) {
      if (Math.max(Math.abs(x + 0.5 - ax), Math.abs(z + 0.5 - az)) < ALAN) continue;
      const y = yuk(x, z), alt = Math.min(y, yuk(x + 1, z), yuk(x - 1, z), yuk(x, z + 1), yuk(x, z - 1)), kaya = y > 73 + karma(x, z, 3) * 2;
      for (let j = y; j >= Math.min(alt + 1, y); j--) bl.push([kaya ? 'stone' : j === y ? 'grass' : 'dirt', x, j, z]);
    }
    for (let gx = Math.floor((ax - UFUK) / 7); gx <= (ax + UFUK) / 7; gx++) for (let gz = Math.floor((az - UFUK) / 7); gz <= (az + UFUK) / 7; gz++) {
      if (karma(gx, gz, 41) > 0.42) continue;
      const x = gx * 7 + Math.floor(karma(gx, gz, 42) * 6), z = gz * 7 + Math.floor(karma(gx, gz, 43) * 6), u = Math.max(Math.abs(x - ax), Math.abs(z - az));
      if (u < ALAN + 3 || u > UFUK - 4) continue;
      const y = yuk(x, z), boy = 4 + Math.floor(karma(gx, gz, 44) * 2);
      if (y > 70) continue;
      for (let j = 1; j <= boy; j++) bl.push(['log', x, y + j, z]);
      for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) for (let j = boy - 1; j <= boy + 2; j++) { const q = Math.abs(a) + Math.abs(b) + (j > boy ? 1 : 0); if (q <= 3 && !(j === boy + 2 && q > 2) && (a || b || j > boy)) bl.push(['leaves', x + a, y + j, z + b]); }
    }
    const h = new Harita(bl, false), o = new Orgu(30000), s = new Orgu(8), al = h.al.bind(h);
    h.al = (x, y, z) => { const v = al(x, y, z); return v || (y <= 63 || y < yuk(x, z) ? 'dirt' : v); };
    for (const [id, x, y, z] of bl) this.blok(o, s, h, x, y, z, id, 0);
    return this.tampon(o);
  }

  harita(bloklar) {
    const bos = !!bloklar.bos;                                    // boşluk boyutu (mpanel-boyut.js): zemin ve tepeler yok
    let h = this.haritalar.find(e => e.b === bloklar && e.bos === bos);
    if (!h) { h = { b: bloklar, bos, h: new Harita(bloklar, !bos) }; this.haritalar.unshift(h); this.haritalar.length = Math.min(this.haritalar.length, 6); }
    return h.h;
  }
  /** Parçanın görünüşünü belirleyen her şey aynıysa eski örgüsü kullanılır. */
  parca(h, cx, cz, zemin) {
    if (!h.imza) h.imza = new Map();
    const k = cx + ',' + cz + (zemin ? 'z' : '');
    let i = h.imza.get(k);
    if (i === undefined) {
      const l = [k];
      for (let a = cx - 1; a <= cx + 1; a++) for (let b = cz - 1; b <= cz + 1; b++) for (const q of h.parcalar.get(a + ',' + b) || []) {
        if (q[1] >= cx * 16 - 1 && q[1] <= cx * 16 + 16 && q[3] >= cz * 16 - 1 && q[3] <= cz * 16 + 16) l.push(q.join());
      }
      h.isiklar.forEach(q => { if (Math.abs(q[0] - cx * 16 - 8) < 24 && Math.abs(q[2] - cz * 16 - 8) < 24) l.push('i' + q.join()); });
      h.imza.set(k, i = l.join(';'));
    }
    let p = this.parcalar.get(i);
    if (!p) {
      p = this.parcaKur(h, cx, cz, zemin);
      this.parcalar.set(i, p);
      if (this.parcalar.size > 160) for (const [e, v] of this.parcalar) { if (v.kare === this.sayac) continue; this.sil(v.o); if (v.s) this.sil(v.s); this.parcalar.delete(e); if (this.parcalar.size <= 120) break; }
    }
    p.kare = this.sayac;
    return p;
  }
  sil(t) { this.gl.deleteBuffer(t.vbo); this.gl.deleteVertexArray(t.vao); }

  // ---- Varlıklar ----

  /** Kutu: yer ve ölçü 1/16 blok; dokular [ön, arka, sağ, sol, üst, alt]. Doku her yüzde sol üstten başlar. */
  kutu(o, m, x, y, z, w, h, d, dk, e) {
    const s = 1 / 16;
    for (let i = 0; i < 6; i++) {
      const f = YUZ[i], kat = this.k(dk[[4, 5, 0, 1, 2, 3][i]] || dk[0]), n = f.n;
      const nx = m[0] * n[0] + m[4] * n[1] + m[8] * n[2], ny = m[1] * n[0] + m[5] * n[1] + m[9] * n[2], nz = m[2] * n[0] + m[6] * n[1] + m[10] * n[2], u = nx * nx + ny * ny + nz * nz || 1;
      const g = (nx * nx * 0.66 + nz * nz * 0.84 + ny * ny * (ny > 0 ? 1 : 0.55)) / u, gw = i < 4 ? w : d, gh = i < 2 ? d : h;
      for (const k of f.k) {
        const p = M.nokta(m, (x + k[0] * w) * s, (y + k[1] * h) * s, (z + k[2] * d) * s), uv = f.uv(k);
        o.kose(p[0], p[1], p[2], uv[0] * Math.min(16, gw) / 16, uv[1] * Math.min(16, gh) / 16, kat, e.r, e.g, e.b, e.gok * g, e.isik * g, e.parlak || 0, e.kizar || 0, e.a === undefined ? 255 : e.a);
      }
    }
  }
  varlik(o, h, v, zaman, s) {
    const by = Math.floor(v.x), bz = Math.floor(v.z), e = { r: 255, g: 255, b: 255, gok: h.gok(by, Math.floor(v.y + 0.5), bz), isik: h.isiklar.length ? h.isik(v.x, v.y + 1, v.z) : 0, kizar: v.kizar || 0, a: 255 };
    let m = M.y(M.kay(M.bir(), v.x, v.y, v.z), -(v.yon || 0));
    if (v.olu) m = M.z(m, -90 * Math.min(1, Math.sqrt(v.olu * 1.6)));
    if (v.boy) m = M.olc(m, v.boy);
    const f = v.adim || 0, g = Math.min(1, v.adimGuc || 0), sal = Math.cos(f) * 48 * g, bas = (v.basYon === undefined ? 0 : ((v.basYon - (v.yon || 0) + 540) % 360) - 180), basM = (mm, y, z) => M.x(M.y(M.kay(mm, 0, y / 16, (z || 0) / 16), -Math.max(-75, Math.min(75, bas))), v.egim || 0);
    const kut = (mm, x, y, z, w, hh, d, dk) => this.kutu(o, mm, x, y, z, w, hh, d, dk, e), uzuv = (x, y, z, a, b) => M.z(M.x(M.kay(m, x / 16, y / 16, z / 16), a), b || 0);
    const t = v.tur, nefes = Math.sin(zaman / 900 + (v.x + v.z)) * 1.6;
    if (INSAN[t]) {
      let d = INSAN[t];
      if (t === 'player') {
        const c = tohumla(v.ad || ''), G = ['#e08a3c', '#a55be0', '#e2525c', '#58a85c', '#d8b93c'], S = ['#2a2019', '#8a5a2b', '#c9a24a'];
        d = v.ben ? { deri: '#e0a983', sac: '#4a3020', ust: '#35b8c9', alt: '#3d4a86' } : { deri: ['#e0a983', '#c98d66', '#f0c4a0'][(c >> 3) % 3], sac: S[c % 3], ust: G[c % 5], alt: '#4a4a55' };
        d = Object.assign({ goz: '#3a3a7a', pabuc: '#4a4a48' }, d, v.renk);
      }
      const govde = d.govde || 'govde:' + [d.ust, d.alt, d.deri], kol = d.kol || 'kol:' + [d.ust, d.deri], bacak = d.bacak || 'bacak:' + [d.alt, d.pabuc || oyna(d.alt, 0.7)], yuz = d.yuz || 'yuz:' + [d.deri, d.sac, d.goz], yan = d.kafa || 'kafa:' + [d.deri, d.sac], tepe = d.tepe || 'tepe:' + d.sac, alt = 'duz:' + d.deri;
      const eg = v.egil ? 1 : 0, kw = d.ince ? 2 : 4, by2 = d.uzun ? 14 : 12, boy = d.uzun ? 26 : 12, gy = (d.uzun ? 26 : 12) - eg * 2.4, on = d.zombi ? -86 + nefes : 0, vur = v.salla ? Math.sin(Math.sqrt(v.salla) * PI) * 70 : 0;
      kut(uzuv(-2, gy, eg * 3.4, sal), -kw / 2, -boy + eg * 2, -kw / 2, kw, boy, kw, [bacak]); kut(uzuv(2, gy, eg * 3.4, -sal), -kw / 2, -boy + eg * 2, -kw / 2, kw, boy, kw, [bacak]);
      const gm = M.x(M.kay(m, 0, gy / 16, eg * 3.4 / 16), eg * 26);
      kut(gm, -4, 0, -2, 8, 12, 4, [govde, 'duz:' + d.ust, 'duz:' + d.ust, 'duz:' + d.ust, 'duz:' + d.ust]);
      const om = M.kay(gm, 0, 10 / 16, 0), kx = 4 + kw / 2;
      const sag = M.z(M.x(M.kay(om, -kx / 16, 0, 0), (v.kolYukari ? -150 + nefes : d.zombi ? on : -sal * 0.8 - eg * 10) - vur), -nefes - 2);
      kut(sag, -kw / 2, 2 - (d.uzun ? 26 : by2), -kw / 2, kw, d.uzun ? 26 : by2, kw, [kol]);
      kut(M.z(M.x(M.kay(om, kx / 16, 0, 0), d.zombi ? on : sal * 0.8 - eg * 10), nefes + 2), -kw / 2, 2 - (d.uzun ? 26 : by2), -kw / 2, kw, d.uzun ? 26 : by2, kw, [kol]);
      const km = basM(gm, 12, 0), bb = d.kafaBoy || 8;
      kut(M.x(km, -eg * 26), -4, 0, -4, 8, bb, 8, [yuz, yan, yan, yan, tepe, alt]);
      if (d.burun) kut(km, -1, 1, 4, 2, 4, 2, ['duz:' + oyna(d.deri, 0.94)]);
      if (d.sapka) { kut(km, -5, 8, -5, 10, 1, 10, ['duz:' + d.sapka]); kut(km, -3, 9, -3, 6, 5, 6, ['duz:' + d.sapka]); }
      const el = v.el || d.el;
      if (el) this.esya(o, M.olc(M.x(M.z(M.y(M.kay(sag, 0, -9 / 16, 2 / 16), 90), 45), 0), 0.62), el, e, s, true);
    } else if (t === 'creeper') {
      const c = ['creeper'], a = v.sis ? 1 + v.sis * 0.18 : 1; if (a !== 1) { m = M.olc(m, a, 1 - v.sis * 0.05, a); e.parlak = v.sis * 0.5; }
      [[-2, -4, sal], [2, -4, -sal], [-2, 4, -sal], [2, 4, sal]].forEach(b => kut(uzuv(b[0], 6, b[1], b[2] * 0.8), -2, -6, -2, 4, 6, 4, c)); kut(m, -4, 6, -2, 8, 12, 4, c); kut(basM(m, 18), -4, 0, -4, 8, 8, 8, ['creeper_yuz', 'creeper', 'creeper', 'creeper', 'creeper']);
    } else if (t === 'chicken') {
      const b = ['tuy:#f1efe8'], s2 = ['duz:#d99a1f']; kut(uzuv(-1.5, 5, 1, sal), -0.5, -5, -0.5, 1, 5, 1, s2); kut(uzuv(1.5, 5, 1, -sal), -0.5, -5, -0.5, 1, 5, 1, s2); kut(m, -3, 5, -4, 6, 6, 8, b); kut(m, -4, 6, -3, 1, 4, 6, b); kut(m, 3, 6, -3, 1, 4, 6, b);
      const k = basM(m, 9, 4); kut(k, -2, 0, -1, 4, 6, 3, ['hayvan_yuz:#f1efe8', 'tuy:#f1efe8', 'tuy:#f1efe8', 'tuy:#f1efe8', 'tuy:#f1efe8']); kut(k, -2, 2, 2, 4, 2, 2, s2); kut(k, -1, 0, 2, 2, 2, 1, ['duz:#c9281c']);
    } else if (t === 'spider' || t === 'cave_spider') {
      const c = ['orumcek', 'tuy:#2a231f', 'tuy:#2a231f', 'tuy:#2a231f', 'tuy:#2a231f']; kut(m, -3, 6, -3, 6, 6, 6, ['tuy:#2a231f']); kut(m, -5, 5, -15, 10, 8, 12, ['tuy:#2a231f']); kut(basM(m, 5, 3), -4, 0, 0, 8, 8, 8, c);
      for (let i = 0; i < 4; i++) for (const y of [-1, 1]) kut(M.z(M.y(M.kay(m, y * 3 / 16, 9 / 16, (2 - i * 1.4) / 16), y * (i - 1.5) * 32 + (i % 2 ? sal : -sal) * 0.4), y > 0 ? -32 : 212), 0, -1, -1, 16, 2, 2, ['duz:#241e1a']);
    } else if (t === 'slime' || t === 'magma_cube') { const b = t === 'slime' ? '#7ec96c' : '#4a1a10'; e.a = 235; kut(M.olc(m, 1 + nefes * 0.02, 1 - nefes * 0.02, 1 + nefes * 0.02), -7, 0, -7, 14, 14, 14, ['hayvan_yuz:' + b + ',' + oyna(b, 0.75), 'duz:' + b, 'duz:' + b, 'duz:' + b, 'duz:' + b]);
    } else if (t === 'tnt') { const b = Math.floor(zaman / 250) % 2; e.parlak = b ? 0.6 : 0; kut(m, -8, 0, -8, 16, 16, 16, ['tnt_yan', 'tnt_yan', 'tnt_yan', 'tnt_yan', 'tnt_ust', 'tnt_ust']);
    } else if (t === 'item') { this.esya(o, M.olc(M.y(M.kay(M.bir(), v.x, v.y + 0.32 + Math.sin(zaman / 320) * 0.07, v.z), zaman / 18), 0.42), v.el || 'stick', e, s);
    } else if (t === 'arrow') { kut(M.x(m, v.egim || 0), -0.5, 3, -7, 1, 1, 14, ['duz:#8c5c2d']); kut(M.x(m, v.egim || 0), -1, 2.5, 6, 2, 2, 2, ['duz:#96968d']); kut(M.x(m, v.egim || 0), -1.5, 2, -8, 3, 3, 2, ['duz:#e8e8e0']);
    } else if (t === 'snowball' || t === 'egg' || t === 'ender_pearl') { kut(M.y(m, zaman / 3), -2, 2, -2, 4, 4, 4, [t === 'ender_pearl' ? 'duz:#1c6e5e' : 'kar']);
    } else if (t === 'fireball' || t === 'small_fireball') { e.parlak = 1; kut(M.x(M.y(m, zaman / 4), zaman / 5), -4, -4, -4, 8, 8, 8, ['magma']);
    } else if (t === 'xp_orb') { e.parlak = 1; kut(M.y(m, zaman / 5), -1.5, 2, -1.5, 3, 3, 3, ['duz:#9bf03a']);
    } else if (t === 'lightning_bolt') {
      e.parlak = 1; let x = 0, z = 0; for (let i = 0; i < 14; i++) { const a = karma(i, 1, 71) * 20 - 10, b = karma(i, 2, 71) * 20 - 10; kut(M.bir().map((q, j) => j === 12 ? v.x + x / 16 : j === 13 ? v.y + i * 2.5 : j === 14 ? v.z + z / 16 : q), -2, 0, -2, 4, 40, 4, ['duz:#e9f0ff']); x += a; z += b; }
    } else if (t === 'armor_stand') { const c = ['tahta']; kut(m, -6, 0, -6, 12, 1, 12, ['tas']); kut(m, -1, 1, -1, 2, 22, 2, c); kut(m, -6, 20, -1, 12, 2, 2, c); kut(m, -1, 22, -1, 2, 7, 2, c);
    } else {
      const d = DORT[t] || DORT.genel, [bw, bh, bd] = d.govde, l = d.bacak, bx = bw / 2 - 2, uz = bd / 2 - 2;
      [[-bx, uz, sal], [bx, uz, -sal], [-bx, -uz, -sal], [bx, -uz, sal]].forEach(b => kut(uzuv(b[0], l, b[1], b[2] * 0.7), -2, -l, -2, 4, l, 4, [d.alt || d.tuy]));
      kut(m, -bw / 2, l - 1, -bd / 2, bw, bh, bd, [d.tuy]);
      if (d.yele) kut(m, -1, l + bh - 1, -bd / 2 + 2, 2, 1, bd - 3, ['duz:' + d.yele]);
      const [kw, kh, kd] = d.kafa, k = basM(m, d.boyun, bd / 2 - 1); kut(k, -kw / 2, 0, 0, kw, kh, kd, [d.yuz, d.yuzYan || d.tuy, d.yuzYan || d.tuy, d.yuzYan || d.tuy, d.yuzYan || d.tuy]);
      if (d.burun) kut(k, -2, 1, kd, 4, 3, 1, ['duz:' + d.burun]); if (d.boynuz) { kut(k, -kw / 2 - 1, kh - 2, 2, 1, 3, 1, ['duz:' + d.boynuz]); kut(k, kw / 2, kh - 2, 2, 1, 3, 1, ['duz:' + d.boynuz]); } if (d.kulak) { kut(k, -kw / 2 + 0.5, kh, 1, 2, 2, 1, [d.tuy]); kut(k, kw / 2 - 2.5, kh, 1, 2, 2, 1, [d.tuy]); }
    }
  }
  /** Eşya: piksel resminden kabartma; blok ise küçük küp. Merkezi (0,0,0), eni 1. */
  esya(o, m, id, e, s) {
    id = String(id).replace(/^minecraft:/, '');
    const t = B[id];
    if (t && !t.arti && id !== 'web' && !(s.piksel && s.piksel(id))) {
      const r = t.boya ? hex(BOYA16[0]) : t.renk ? hex(t.renk) : [255, 255, 255], q = Object.assign({}, e, { r: r[0], g: r[1], b: r[2], parlak: t.parlak ? 1 : e.parlak });
      (t.kutu || [[0, 0, 0, 16, 16, 16]]).forEach(k => this.kutu(o, m, k[0] - 8, k[1] - 8, k[2] - 8, k[3] - k[0], k[4] - k[1], k[5] - k[2], [t.on || t.y, t.y, t.y, t.y, t.u, t.a], q)); return;
    }
    let l = this.esyalar.get(id);
    if (!l) {
      const p = (s.piksel && (s.piksel(id) || s.piksel('bilinmeyen'))) || { satirlar: ['.kk.', 'kvvk', 'kvvk', '.kk.'], renk: { k: '#1b1a17', v: '#a55be0' } }, h = p.satirlar.length, w = p.satirlar[0].length, b = 1 / Math.max(w, h), dolu = (x, y) => p.satirlar[y] && p.satirlar[y][x] && p.satirlar[y][x] !== '.' && p.renk[p.satirlar[y][x]];
      l = [];
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const c = dolu(x, y); if (!c) continue;
        const r = hex(c), X = x * b - 0.5, Y = 0.5 - (y + 1) * b;
        YUZ.forEach((f, i) => { if (i === 0 && dolu(x, y - 1) || i === 1 && dolu(x, y + 1) || i === 4 && dolu(x + 1, y) || i === 5 && dolu(x - 1, y)) return; l.push({ n: f.n, r, k: f.k.map(k => [X + k[0] * b, Y + k[1] * b, (k[2] - 0.5) * 0.075]) }); });
      }
      this.esyalar.set(id, l);
    }
    const kat = this.k('beyaz');
    for (const q of l) {
      const n = q.n, nx = m[0] * n[0] + m[4] * n[1] + m[8] * n[2], ny = m[1] * n[0] + m[5] * n[1] + m[9] * n[2], nz = m[2] * n[0] + m[6] * n[1] + m[10] * n[2], u = nx * nx + ny * ny + nz * nz || 1, g = (nx * nx * 0.72 + nz * nz * 0.92 + ny * ny * (ny > 0 ? 1 : 0.6)) / u;
      for (const k of q.k) { const p = M.nokta(m, k[0], k[1], k[2]); o.kose(p[0], p[1], p[2], 0.5, 0.5, kat, q.r[0], q.r[1], q.r[2], e.gok * g, e.isik * g, e.parlak || 0, e.kizar || 0); }
    }
  }
  /** Parçacık kümesi: yaşından yerine kapalı formülle gider, geçmişi yoktur. */
  parcacik(o, q, sag, ust, h) {
    const kirik = /^kirik:/.test(q.ad), t = kirik ? null : PT[q.ad] || PT.genel, r = rasgele((q.tohum || 1) * 2654435761 >>> 0), n = Math.min(q.n || 1, 160), hiz = q.hiz || 0;
    const kat = kirik ? this.k(tanim(q.ad.slice(6)).y) : this.k(t.k), P = kirik ? { b: 0.12, o: 700, y: 1.6, c: 9 } : t;
    const g = h.gok(Math.floor(q.x), Math.floor(q.y), Math.floor(q.z)), l = h.isiklar.length ? h.isik(q.x, q.y, q.z) : 0;
    for (let i = 0; i < n; i++) {
      const d = [r() * 2 - 1, r() * 2 - 1, r() * 2 - 1], v = [r() * 2 - 1, r() * 2 - 1, r() * 2 - 1], om = P.o * (0.65 + r() * 0.7), renk = P.r ? hex(P.r[Math.floor(r() * P.r.length)]) : [255, 255, 255], bk = 0.75 + r() * 0.5, uu = Math.floor(r() * 12) / 16, vv = Math.floor(r() * 12) / 16, yk = 0.6 + r() * 0.8;
      if (q.yas >= om || q.yas < 0) continue;
      const s = q.yas / 1000, a = q.yas / om, sur = (1 - Math.exp(-2.2 * s)) / 2.2, H = hiz * 7 + 0.18, b = P.b * bk * (P.c ? 1 : 1 - a * 0.35) * (a > 0.85 ? (1 - a) / 0.15 : 1) / 2;
      const x = q.x + d[0] * (q.dx || 0) + v[0] * H * sur, z = q.z + d[2] * (q.dz || 0) + v[2] * H * sur;
      let y = q.y + d[1] * (q.dy || 0) + (v[1] * H + P.y * yk) * sur - (P.c ? P.c * s * s / 2 : 0);
      if (P.c && y < 64.05 && q.y >= 64) y = 64.05;
      const U = kirik ? [uu, vv, uu + 0.25, vv + 0.25] : [0, 0, 1, 1];
      [[-b, b, U[0], U[1]], [-b, -b, U[0], U[3]], [b, -b, U[2], U[3]], [b, b, U[2], U[1]]].forEach(c => o.kose(x + sag[0] * c[0] + ust[0] * c[1], y + sag[1] * c[0] + ust[1] * c[1], z + sag[2] * c[0] + ust[2] * c[1], c[2], c[3], kat, renk[0], renk[1], renk[2], g, l, t && t.i ? 1 : 0, 0));
    }
  }

  // ---- Kare ----

  /** Ayakları (0, 64, 0) noktasında duran varlık, önünden uzak blok öteden. Gök, zemin ve gölge yok. */
  portre(v, p, w, h, s) {
    const gl = this.gl, L = this.pr, k = p.konum || [0, 1, 0], b = rad(p.pitch || 0), uz = Math.max(0.3, p.uzak || 2), harita = this.harita(BOS), o = this.dolu = this.dolu || new Orgu(4096);
    const kam = { x: k[0], y: 64 + k[1] + Math.sin(b) * uz, z: k[2] + Math.cos(b) * uz, yon: 180, egim: p.pitch || 0 };
    v = Object.assign({ yon: -(p.yaw || 0) }, v, { x: 0, y: 64, z: 0 });
    gl.viewport(0, 0, w, h); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, w, h); gl.disable(gl.CULL_FACE); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(gl.LEQUAL);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    o.n = 0;
    if (!(window.Dunya3bEk && window.Dunya3bEk(this, o, harita, v, 0, s, M, kam))) this.varlik(o, harita, v, 0, s);
    gl.useProgram(L.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.doku); gl.uniform1i(L.uDoku, 0);
    gl.uniformMatrix4fv(L.uP, false, M.x(M.bakis(p.fov || 70, w / h, 0.05, 100), p.pitch || 0)); gl.uniform3fv(L.uKam, [kam.x, kam.y, kam.z]);
    gl.uniform3fv(L.uGok, [1, 1, 1]); gl.uniform3fv(L.uSisRenk, [0, 0, 0]); gl.uniform2fv(L.uSis, [1e3, 1e4]); gl.uniform1f(L.uKes, 0.5);
    this.doldur(this.canli, o, gl.DYNAMIC_DRAW); this.bas(this.canli);
  }
  ciz(d, w, h, s) {
    const gl = this.gl, kam = d.kamera, zaman = d.zaman || 0, harita = this.harita(d.bloklar || BOS);
    this.sayac++;
    const a = rad(kam.yon || 0), b = rad(kam.egim || 0), K = [kam.x, kam.y, kam.z];
    let ileri = [-Math.sin(a) * Math.cos(b), -Math.sin(b), Math.cos(a) * Math.cos(b)], sag = [-Math.cos(a), 0, -Math.sin(a)], ust = [sag[1] * ileri[2] - sag[2] * ileri[1], sag[2] * ileri[0] - sag[0] * ileri[2], sag[0] * ileri[1] - sag[1] * ileri[0]];
    // Yürürken sallanma ve sarsılma
    const yf = (kam.adim || 0), yg = kam.adimGuc || 0, fov = kam.fov || 70, oran = w / h;
    let P = M.bakis(fov, oran, 0.05, 220);
    const [ox, oy] = kam.kaydir || [0, 0]; P[8] = -ox; P[9] = -oy;                                       // görüntünün ortası, önü kapalı olmayan yere kayar
    P = M.kay(P, Math.sin(yf) * yg * 0.05, -Math.abs(Math.cos(yf)) * yg * 0.07, 0); P = M.x(M.z(P, Math.sin(yf) * yg * 0.5 + (kam.yat || 0)), Math.abs(Math.cos(yf - 0.2)) * yg * 0.6);
    P = M.carp(P, [sag[0], ust[0], -ileri[0], 0, sag[1], ust[1], -ileri[1], 0, sag[2], ust[2], -ileri[2], 0, 0, 0, 0, 1]);

    // Gün ışığı: 0 doğuş, 6000 öğle, 12000 batış, 18000 gece yarısı
    const gs = d.gunSaati === undefined ? 4000 : d.gunSaati, ga = gs / 24000 * 2 * PI, gunes = [Math.cos(ga), Math.sin(ga) * 0.94, 0.34 * Math.sin(ga)], gy = Math.sin(ga);
    const gun = yumusak((gy + 0.18) / 0.4), safak = Math.max(0, 1 - Math.abs(gy) / 0.32) * (d.yagmur ? 0.2 : 1), kar = (p, q, t) => p.map((v, i) => v + (q[i] - v) * t);
    let tepe = kar([0.012, 0.02, 0.055], [0.3, 0.53, 0.93], gun), sis = kar([0.045, 0.06, 0.12], [0.7, 0.83, 0.98], gun), gok = kar([0.2, 0.24, 0.4], [1, 1, 0.98], gun);
    sis = kar(sis, [0.93, 0.58, 0.36], safak * 0.45); gok = kar(gok, [1, 0.8, 0.62], safak * 0.35);
    if (d.yagmur) { tepe = kar(tepe, [0.32 * gun + 0.03, 0.36 * gun + 0.03, 0.42 * gun + 0.05], 0.85); sis = kar(sis, [0.5 * gun + 0.04, 0.54 * gun + 0.05, 0.6 * gun + 0.07], 0.85); gok = gok.map(v => v * 0.74); }
    if (!harita.duz) { tepe = [0.035, 0.02, 0.07]; sis = [0.09, 0.055, 0.15]; gok = [0.8, 0.76, 0.92]; }

    gl.viewport(0, 0, w, h); gl.disable(gl.SCISSOR_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(gl.LEQUAL);
    if (this.tuval.width !== w || this.tuval.height !== h) { gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, w, h); }
    gl.clear(gl.DEPTH_BUFFER_BIT);
    const G = this.gp, ty = Math.tan(rad(fov) / 2), tx = ty * oran;
    gl.useProgram(G.p); gl.bindVertexArray(this.bosVao); gl.depthMask(false);
    gl.uniform3fv(G.uSag, sag.map(v => v * tx)); gl.uniform3fv(G.uUst, ust.map(v => v * ty)); gl.uniform3fv(G.uIleri, ileri.map((v, i) => v - ox * tx * sag[i] - oy * ty * ust[i])); gl.uniform3fv(G.uTepeRenk, tepe); gl.uniform3fv(G.uSisRenk, sis); gl.uniform3fv(G.uGunes, gunes.map(v => v / Math.hypot(...gunes))); gl.uniform3fv(G.uKam, K);
    gl.uniform1f(G.uZaman, zaman % 1e7); gl.uniform1f(G.uGece, 1 - gun); gl.uniform1f(G.uBulut, d.yagmur ? 0.3 : 0.57); gl.uniform1f(G.uSafak, safak);
    gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthMask(true);

    // Görünen parçalar
    const ax = Math.round(kam.x / 48) * 48, az = Math.round(kam.z / 48) * 48, saydam = [], acik = [], R = 5, kx = Math.floor(kam.x / 16), kz = Math.floor(kam.z / 16);
    for (let cx = kx - R; cx <= kx + R; cx++) for (let cz = kz - R; cz <= kz + R; cz++) {
      const x = cx * 16 + 8, z = cz * 16 + 8, zemin = harita.duz && Math.abs(x - ax) < ALAN && Math.abs(z - az) < ALAN;
      if (!zemin && !harita.parcalar.has(cx + ',' + cz)) continue;
      const rx = x - kam.x, rz = z - kam.z;
      if (rx * ileri[0] + rz * ileri[2] < -14 - Math.abs(ileri[1]) * 60) continue;                 // bütünüyle arkada
      const p = this.parca(harita, cx, cz, zemin); acik.push(p.o); if (p.s) saydam.push([rx * rx + rz * rz, p.s]);
    }
    let mz = null;
    if (s.manzara !== false && harita.duz) { const k = ax + ',' + az; mz = this.manzaralar.get(k); if (!mz) { this.manzaralar.forEach(t => this.sil(t)); this.manzaralar.clear(); this.manzaralar.set(k, mz = this.manzaraKur(ax, az)); } }

    const L = this.pr, uz = s.manzara === false ? [20, 31] : [34, 62];
    gl.useProgram(L.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.doku);
    gl.uniform1i(L.uDoku, 0); gl.uniformMatrix4fv(L.uP, false, P); gl.uniform3fv(L.uKam, K); gl.uniform3fv(L.uGok, gok); gl.uniform3fv(L.uSisRenk, sis); gl.uniform2fv(L.uSis, d.yagmur ? [uz[0] * 0.6, uz[1] * 0.9] : uz); gl.uniform1f(L.uKes, 0.5);
    acik.forEach(t => this.bas(t)); if (mz) this.bas(mz);

    // Varlıklar ve gölgeleri
    const o = this.dolu = this.dolu || new Orgu(4096), ince = this.inceO = this.inceO || new Orgu(1024); o.n = ince.n = 0;
    (d.varliklar || []).forEach(v => {
      if (v.gorunmez) return;
      const ek = window.Dunya3bEk ? window.Dunya3bEk(this, o, harita, v, zaman, s, M, kam) : 0;      // gorunum3b.js: pozlu model, havada yazı
      if (!ek) this.varlik(o, harita, v, zaman, s);
      if (ek === 2 || v.tur === 'lightning_bolt') return;
      const bx = Math.floor(v.x), bz = Math.floor(v.z); let y = Math.floor(v.y + 0.01), n = 0; while (n++ < 5 && !opak(harita.al(bx, y - 1, bz))) y--;
      if (n > 5) return;
      const r = (v.tur === 'item' || v.tur === 'arrow' ? 0.2 : v.tur === 'chicken' ? 0.32 : 0.52) * (1 - Math.min(0.7, (v.y - y) / 5)), kat = this.k('p_golge'), al = Math.max(0, 255 * (1 - (v.y - y) / 5));
      [[-r, -r, 0, 0], [-r, r, 0, 1], [r, r, 1, 1], [r, -r, 1, 0]].forEach(c => ince.kose(v.x + c[0], y + 0.012, v.z + c[1], c[2], c[3], kat, 0, 0, 0, 1, 0, 0, 0, al));
    });
    (d.parcaciklar || []).forEach(q => this.parcacik(o, q, sag, ust, harita));
    if (d.isaret) {      // yöne bakan ok: { x, y, z, yon }
      const q = d.isaret, m = M.y(M.kay(M.bir(), q.x, (q.y || 64) + 0.03, q.z), -(q.yon || 0)), e = { r: 255, g: 231, b: 99, gok: 1, isik: 0, parlak: 1 }; this.kutu(o, m, -1.5, 0, 10, 3, 0.4, 16, ['beyaz'], e); for (let i = 0; i < 5; i++) this.kutu(o, m, -5 + i, 0, 26 + i * 2, 10 - i * 2, 0.4, 2, ['beyaz'], e);
    }
    this.doldur(this.canli, o, gl.DYNAMIC_DRAW); this.bas(this.canli);

    // Yarı saydamlar: gölge, su, yağmur, seçili bloğun çerçevesi
    if (d.yagmur) {
      const kat = this.k('beyaz');
      for (let i = 0; i < 380; i++) {
        const x = kam.x + karma(i, 1, 3) * 24 - 12, z = kam.z + karma(i, 2, 3) * 24 - 12, bx = Math.floor(x), bz = Math.floor(z), yer = Math.max(harita.tepe(bx, bz) + 1, 0);
        let y = kam.y + 9 - ((karma(i, 3, 3) * 18 + zaman * (0.016 + karma(i, 4, 3) * 0.005)) % 18); if (y < yer || Math.hypot(x - kam.x, z - kam.z) < 0.8) continue;
        const g = 0.008, sx = sag[0] * g, sz = sag[2] * g; [[-1, 0.75], [-1, 0], [1, 0], [1, 0.75]].forEach(c => ince.kose(x + sx * c[0], y + c[1], z + sz * c[0], 0.5, 0.5, kat, 150, 178, 230, 1, 0, 0, 0, 130));
      }
    }
    (d.cizgiler || BOS).forEach(c => this.tel(ince, c));
    if (d.hedef) { const q = d.hedef, k = (B[q.id] || {}).kutu, c = k && k[0] || [0, 0, 0, 16, 16, 16], e = { r: 10, g: 10, b: 10, gok: 1, isik: 0, a: 150 }, m = M.kay(M.bir(), q.x, q.y, q.z), g = 0.32, y = -0.06, x2 = c[3] - c[0], y2 = c[4] - c[1], z2 = c[5] - c[2];
      for (const i of [0, 1]) for (const j of [0, 1]) { this.kutu(ince, m, c[0] + y, c[1] + i * y2 - g / 2, c[2] + j * z2 - g / 2, x2 - 2 * y, g, g, ['beyaz'], e); this.kutu(ince, m, c[0] + i * x2 - g / 2, c[1] + y, c[2] + j * z2 - g / 2, g, y2 - 2 * y, g, ['beyaz'], e); this.kutu(ince, m, c[0] + i * x2 - g / 2, c[1] + j * y2 - g / 2, c[2] + y, g, g, z2 - 2 * y, ['beyaz'], e); } }
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.uniform1f(L.uKes, 0.01);
    this.doldur(this.ince, ince, gl.DYNAMIC_DRAW); this.bas(this.ince);
    gl.depthMask(true); saydam.sort((p, q) => q[0] - p[0]).forEach(p => this.bas(p[1]));
    gl.disable(gl.BLEND);

    if (d.el) this.elCiz(d, oran, harita, s);
    return { p: P, k: K };
  }
  /** Tel çerçeve: { tur: kutu|kure|silindir, x, y, z (orta), bx, by, bz (yarım boy), renk }. */
  tel(ince, c) {
    const r = hex(c.renk || '#ffffff'), e = { r: r[0], g: r[1], b: r[2], gok: 1, isik: 15, a: 230, parlak: 1 }, m = M.kay(M.bir(), c.x, c.y, c.z), g = 0.9, k = (x, y, z, w, h, d) => this.kutu(ince, m, x * 16 - w / 2, y * 16 - h / 2, z * 16 - d / 2, w, h, d, ['beyaz'], e);
    if (c.tur === 'box') {
      for (const i of [-1, 1]) for (const j of [-1, 1]) { k(0, i * c.by, j * c.bz, c.bx * 32 + g, g, g); k(i * c.bx, 0, j * c.bz, g, c.by * 32 + g, g); k(i * c.bx, j * c.by, 0, g, g, c.bz * 32 + g); }
      return;
    }
    if (c.tur === 'line') { const n = Math.min(600, Math.ceil(Math.hypot(c.x2 - c.x, c.y2 - c.y, c.z2 - c.z) / 0.11)); for (let i = 0; i <= n; i++) k((c.x2 - c.x) * i / n, (c.y2 - c.y) * i / n, (c.z2 - c.z) * i / n, 1.1, 1.1, 1.1); return; }      // ışın: cizgi.js
    const halka = (f, u) => { const n = Math.max(24, Math.min(96, Math.round(u * 14))); for (let i = 0; i < n; i++) { const p = f(i / n * 2 * PI); k(p[0], p[1], p[2], g * 1.4, g * 1.4, g * 1.4); } };
    if (c.tur === 'cylinder') { for (const y of [-c.by, c.by]) halka(a => [Math.cos(a) * c.bx, y, Math.sin(a) * c.bx], c.bx); for (let i = 0; i < 4; i++) k(Math.cos(i * PI / 2) * c.bx, 0, Math.sin(i * PI / 2) * c.bx, g, c.by * 32, g); return; }
    for (const y of [-0.6, 0, 0.6]) halka(a => [Math.cos(a) * c.bx * Math.sqrt(1 - y * y), y * c.by, Math.sin(a) * c.bx * Math.sqrt(1 - y * y)], c.bx);
    halka(a => [Math.cos(a) * c.bx, Math.sin(a) * c.by, 0], c.bx); halka(a => [0, Math.sin(a) * c.by, Math.cos(a) * c.bx], c.bx);
  }
  /** Ekranın sağ altındaki el ve elindeki eşya. salla 0-1: vuruş, in 0-1: eşya değişirken aşağı iniş. */
  elCiz(d, oran, harita, s) {
    const gl = this.gl, el = d.el, k = d.kamera, o = this.elO = this.elO || new Orgu(1024), t = Math.min(1, Math.max(0, el.salla || 0)), kok = Math.sqrt(t), iner = el.in || 0; o.n = 0;
    const e = { r: 255, g: 255, b: 255, gok: harita.gok(Math.floor(k.x), Math.floor(k.y), Math.floor(k.z)), isik: harita.isiklar.length ? harita.isik(k.x, k.y, k.z) : 0 }, yf = k.adim || 0, yg = k.adimGuc || 0;
    let P = M.bakis(70, oran, 0.05, 10); P = M.kay(P, Math.sin(yf) * yg * 0.05, -Math.abs(Math.cos(yf)) * yg * 0.07, 0); P = M.x(M.z(P, Math.sin(yf) * yg * 0.5), Math.abs(Math.cos(yf - 0.2)) * yg * 0.6);
    const kay = Math.min(1, oran / 1.35), esya = el.esya && String(el.esya).replace(/^minecraft:/, '');            // dar ekranda el ortaya yaklaşır
    if (esya && esya !== 'air') {
      let m = M.kay(M.bir(), -0.4 * Math.sin(kok * PI), 0.2 * Math.sin(kok * 2 * PI), -0.2 * Math.sin(t * PI)); m = M.kay(m, 0.56 * kay, -0.52 - iner * 0.6, -0.72);
      const f = Math.sin(kok * PI); m = M.y(M.x(M.z(M.y(m, 45 - Math.sin(t * t * PI) * 20), -20 * f), -80 * f), -45);
      const blok = B[esya] && !B[esya].arti && !(s.piksel && s.piksel(esya));
      if (blok) m = M.olc(M.y(M.kay(m, 0, 0.02, 0), 45), 0.4); else { m = M.kay(m, 0.1, 0.16, -0.12); m = M.olc(M.z(M.y(m, -82), 47), 0.56); }
      this.esya(o, m, esya, e, s);
    } else {
      const f = Math.sin(kok * PI); let m = M.kay(M.bir(), 0.72 * kay - 0.3 * f, 0.4 * Math.sin(kok * 2 * PI) - 0.68 - iner * 0.6, -0.78 - 0.4 * Math.sin(t * PI));
      m = M.z(M.y(M.y(m, 45), f * 70), Math.sin(t * t * PI) * -20); m = M.kay(m, -1, 3.6, 3.5); m = M.y(M.x(M.z(m, 120), 200), -135); m = M.kay(m, 5.6, 0, 0);
      const c = el.kol || '#35b8c9', dr = el.deri || '#e0a983'; m = M.kay(m, -5 / 16, 2 / 16, 0); m = M.olc(M.kay(m, 0, 10 / 16, 0), 1, -1, 1);
      this.kutu(o, m, -3, 0, -2, 4, 12, 4, ['kol:' + c + ',' + dr, 0, 0, 0, 'duz:' + c, 'duz:' + dr], e);
    }
    gl.clear(gl.DEPTH_BUFFER_BIT); this.doldur(this.ustu, o, gl.DYNAMIC_DRAW);
    gl.uniformMatrix4fv(this.pr.uP, false, P); gl.uniform3f(this.pr.uKam, 0, 0, 0); gl.uniform1f(this.pr.uKes, 0.5); gl.uniform2f(this.pr.uSis, 500, 600); this.bas(this.ustu);
  }
}

const BOS = [];
const ZOMBI = { deri: '#5f9a4c', sac: '#4b8239', ust: '#2c8a90', alt: '#443c84', goz: '#0f1a0a', zombi: 1 };
const INSAN = {
  player: 1, zombie: ZOMBI, husk: Object.assign({}, ZOMBI, { deri: '#a8916a', sac: '#8f7a57', ust: '#8a7450', alt: '#6d5c40' }), zombie_villager: ZOMBI, zombie_pigman: { deri: '#e09a94', sac: '#7a9a4c', ust: '#7a5a3a', alt: '#5a4630', goz: '#1a1a18', el: 'golden_sword' }, drowned: ZOMBI,
  skeleton: { deri: '#c4c4bc', sac: '#c4c4bc', ust: '#c4c4bc', alt: '#c4c4bc', goz: '#1c1c1a', yuz: 'iskelet', kafa: 'duz:#c4c4bc', govde: 'kaburga', kol: 'duz:#c4c4bc', bacak: 'duz:#b8b8b0', ince: 1, el: 'bow' }, stray: { deri: '#a8b4b8', sac: '#a8b4b8', ust: '#6d8288', alt: '#6d8288', yuz: 'iskelet', kafa: 'duz:#a8b4b8', govde: 'kaburga', kol: 'duz:#6d8288', bacak: 'duz:#a8b4b8', ince: 1, el: 'bow' }, wither_skeleton: { deri: '#2a2a28', sac: '#2a2a28', ust: '#2a2a28', alt: '#2a2a28', goz: '#555550', ince: 1, el: 'stone_sword' },
  villager: { deri: '#c08f70', sac: '#a9785b', ust: '#6d4c36', alt: '#5a3f2c', yuz: 'koylu', kafa: 'duz:#c08f70', tepe: 'duz:#b5846a', govde: 'cuppe:#6d4c36', kol: 'duz:#6d4c36', bacak: 'duz:#5a3f2c', burun: 1, kafaBoy: 10 }, witch: { deri: '#a9a088', sac: '#6d4c36', ust: '#4c2a5a', alt: '#3a2046', yuz: 'koylu', kafa: 'duz:#a9a088', govde: 'cuppe:#4c2a5a', kol: 'duz:#4c2a5a', bacak: 'duz:#3a2046', burun: 1, sapka: '#2c1a36' },
  enderman: { deri: '#17151a', sac: '#17151a', ust: '#17151a', alt: '#17151a', yuz: 'ender', kafa: 'duz:#17151a', tepe: 'duz:#17151a', govde: 'duz:#17151a', kol: 'duz:#17151a', bacak: 'duz:#17151a', ince: 1, uzun: 1 }, blaze: { deri: '#e0a22a', sac: '#c9781c', ust: '#8a5a1c', alt: '#c9781c', goz: '#2a1a08' }, villager_golem: { deri: '#d8cfc4', sac: '#cfc4b8', ust: '#d8cfc4', alt: '#bdb2a5', goz: '#a32823', burun: 1, zombi: 0 }, evocation_illager: { deri: '#9aa09a', sac: '#8f958f', ust: '#2c2a36', alt: '#24222c', goz: '#2d5a2d', burun: 1 }, vindication_illager: { deri: '#9aa09a', sac: '#8f958f', ust: '#4a5a5a', alt: '#2c3638', goz: '#2d5a2d', burun: 1, el: 'iron_axe' }
};
const DORT = {
  pig: { govde: [10, 8, 16], bacak: 6, kafa: [8, 8, 8], boyun: 8, tuy: 'tuy:#eb9a98', yuz: 'hayvan_yuz:#eb9a98', burun: '#d97b7a' }, cow: { govde: [12, 10, 18], bacak: 12, kafa: [8, 8, 6], boyun: 16, tuy: 'inek', alt: 'inek', yuz: 'hayvan_yuz:#4a3424,#d8b0a0', yuzYan: 'tuy:#4a3424', boynuz: '#d9d4c8' }, mooshroom: { govde: [12, 10, 18], bacak: 12, kafa: [8, 8, 6], boyun: 16, tuy: 'tuy:#a3201c', yuz: 'hayvan_yuz:#a3201c,#d8b0a0', boynuz: '#d9d4c8' },
  sheep: { govde: [12, 10, 18], bacak: 11, kafa: [6, 6, 8], boyun: 16, tuy: 'yun', alt: 'duz:#d8b8a0', yuz: 'hayvan_yuz:#d8b8a0', yuzYan: 'yun' }, horse: { govde: [10, 10, 22], bacak: 12, kafa: [6, 8, 10], boyun: 20, tuy: 'tuy:#8a5a2b', yuz: 'hayvan_yuz:#8a5a2b', yele: '#3a2412', kulak: 1 }, donkey: { govde: [10, 10, 20], bacak: 11, kafa: [6, 8, 9], boyun: 18, tuy: 'tuy:#8a7a6a', yuz: 'hayvan_yuz:#8a7a6a', yele: '#4a3f35', kulak: 1 },
  wolf: { govde: [6, 6, 14], bacak: 8, kafa: [6, 6, 5], boyun: 8, tuy: 'tuy:#d6d1c8', yuz: 'hayvan_yuz:#d6d1c8,#6a625a', kulak: 1 }, ocelot: { govde: [5, 5, 14], bacak: 6, kafa: [5, 5, 5], boyun: 7, tuy: 'tuy:#e0b45a', yuz: 'hayvan_yuz:#e0b45a', kulak: 1 }, rabbit: { govde: [5, 5, 8], bacak: 3, kafa: [5, 5, 4], boyun: 5, tuy: 'tuy:#a8845c', yuz: 'hayvan_yuz:#a8845c', kulak: 1 }, polar_bear: { govde: [14, 14, 24], bacak: 10, kafa: [8, 8, 8], boyun: 14, tuy: 'tuy:#f2f2ee', yuz: 'hayvan_yuz:#f2f2ee,#c9c9c2', kulak: 1 }, llama: { govde: [12, 10, 18], bacak: 12, kafa: [8, 14, 6], boyun: 16, tuy: 'tuy:#d9c9a0', yuz: 'hayvan_yuz:#d9c9a0,#f0e8d0', kulak: 1 },
  bat: { govde: [4, 5, 4], bacak: 1, kafa: [4, 4, 4], boyun: 5, tuy: 'tuy:#3a2e28', yuz: 'hayvan_yuz:#3a2e28', kulak: 1 }, silverfish: { govde: [4, 3, 12], bacak: 1, kafa: [4, 3, 3], boyun: 1, tuy: 'tuy:#8f9296', yuz: 'duz:#7a7d81' }, squid: { govde: [10, 14, 10], bacak: 6, kafa: [8, 8, 1], boyun: 8, tuy: 'tuy:#2f4a66', yuz: 'hayvan_yuz:#2f4a66' }, genel: { govde: [10, 9, 15], bacak: 7, kafa: [8, 8, 6], boyun: 9, tuy: 'tuy:#a89880', yuz: 'hayvan_yuz:#a89880' }
};

/** Çarpışma için: bu blok tam küp mü, içinden geçilir mi? */
export const blokBilgisi = id => { const t = tanim(id); return { opak: opak(id), isik: t.isik || 0, kutu: t.kutu || (t.arti ? null : [[0, 0, 0, 16, 16, 16]]) }; };
