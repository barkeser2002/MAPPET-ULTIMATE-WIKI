/** Birinci şahıs dünyanın verisi: hazır yerler, yürüyüş yolu ve ekrana izdüşüm. Yön 0, +z yönüne bakar; +x solda kalır. */
export type Blok = [string, number, number, number, number?];
/** [kare, x, z, yon, egim?, göz yüksekliği?] */
export type Bakis = [number, number, number, number, number?, number?];
export type Canli = {
  tur: string; x: number; z: number; y?: number; yon?: number; bas?: number; bit?: number; ad?: string;
  /** Yürüyüş: [kare, x, z] */
  yol?: [number, number, number][];
  /** Bu kareden sonra başının üstünde zıplayan ünlem */
  unlem?: number;
  /** Bu karelerde kolunu sallar */
  salla?: number[]; el?: string;
};

const karma = (a: number, b: number) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };

const agac = (l: Blok[], x: number, z: number, b = 5) => {
  for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) {
    const kose = Math.abs(i) === 2 && Math.abs(j) === 2;
    if (!kose) l.push(['leaves', x + i, 64 + b - 2, z + j]);
    if (!kose || karma(x + i, z + j) > 0.6) l.push(['leaves', x + i, 64 + b - 1, z + j]);
    if (Math.abs(i) <= 1 && Math.abs(j) <= 1) { l.push(['leaves', x + i, 64 + b, z + j]); if (!i || !j) l.push(['leaves', x + i, 65 + b, z + j]); }
  }
  for (let y = 0; y < b; y++) l.push(['log', x, 64 + y, z]);
};

const cayir = () => {
  const l: Blok[] = [];
  for (let z = -8; z < 48; z++) for (let x = -1; x <= 1; x++) l.push([karma(x, z) > 0.72 ? 'gravel' : 'grass_path', x, 63, z]);
  for (let x = -26; x <= 26; x++) for (let z = -8; z < 44; z++) {
    if (Math.abs(x) < 3) continue;
    const h = karma(x + 91, z + 17);
    if (h > 0.985) l.push(['red_flower', x, 64, z]); else if (h > 0.965) l.push(['yellow_flower', x, 64, z]); else if (h > 0.86) l.push(['tallgrass', x, 64, z]);
  }
  [[13, 7, 5], [-13, 6, 6], [17, 22, 5], [-9, 27, 5], [-17, 17, 5], [8, 33, 6], [-19, 34, 6], [21, 12, 6], [-5, 40, 5]].forEach(([x, z, b]) => agac(l, x, z, b));
  // Ev
  const [X0, X1, Z0, Z1] = [5, 11, 13, 19];
  for (let x = X0; x <= X1; x++) for (let z = Z0; z <= Z1; z++) {
    l.push(['planks', x, 63, z]);
    const kx = x === X0 || x === X1, kz = z === Z0 || z === Z1;
    if (kx || kz) for (let y = 64; y < 67; y++) {
      if (x === X0 && z === 16 && y < 66) { l.push(['air', x, y, z]); continue; }
      const cam = y === 65 && ((kx && (z === 14 || z === 18)) || (kz && (x === 7 || x === 9)));
      l.push([kx && kz ? 'log' : cam ? 'glass' : 'planks', x, y, z]);
    }
  }
  for (let i = 0; i < 5; i++) for (let x = X0 - 1 + i; x <= X1 + 1 - i; x++) for (let z = Z0 - 1 + i; z <= Z1 + 1 - i; z++) if (i === 4 || x === X0 - 1 + i || x === X1 + 1 - i || z === Z0 - 1 + i || z === Z1 + 1 - i) l.push(['brick_block', x, 67 + i, z]);
  l.push(['glowstone', 8, 63, 16], ['chest', 9, 64, 18]);
  // Tarla
  for (let x = -10; x <= -5; x++) for (let z = 9; z <= 15; z++) {
    if (x === -10 || x === -5 || z === 9 || z === 15) l.push(['fence', x, 64, z]);
    else if (x === -7 || x === -8) { l.push(['farmland', x, 63, z], ['wheat', x, 64, z, 7]); if (z === 12) l.push(['water', x, 63, z], ['air', x, 64, z]); } else l.push(['farmland', x, 63, z], ['wheat', x, 64, z, 7]);
  }
  // Kuyu
  for (let x = 3; x <= 5; x++) for (let z = 26; z <= 28; z++) { const o = x === 4 && z === 27; l.push([o ? 'water' : 'cobblestone', x, o ? 63 : 64, z], ['stone_slab', x, 67, z]); if (x !== 4 && z !== 27) l.push(['fence', x, 65, z], ['fence', x, 66, z]); }
  // Yol lambaları
  for (const [x, z] of [[2, 4], [-2, 12], [2, 22], [-2, 32]]) l.push(['fence', x, 64, z], ['fence', x, 65, z], ['glowstone', x, 66, z]);
  return l;
};

/** Taş duvarda kapalı demir kapı, arkasında sandıklı oda */
const kale = () => {
  const l = cayir().filter(([, x, , z]) => !(z > 7 && z < 18 && Math.abs(x) < 9));
  for (let x = -8; x <= 8; x++) for (let y = 64; y < 70; y++) if (y < 69 || x % 2 === 0) l.push([y > 64 && karma(x, y) > 0.85 ? 'mossy_cobblestone' : 'stonebrick', x, y, 9]);
  for (let x = -3; x <= 3; x++) for (let z = 10; z <= 15; z++) { l.push(['stonebrick', x, 63, z], ['stonebrick', x, 68, z]); if (Math.abs(x) === 3 || z === 15) for (let y = 64; y < 68; y++) l.push(['stonebrick', x, y, z]); }
  for (let x = -1; x <= 1; x++) for (let y = 64; y < 67; y++) l.push(['iron_block', x, y, 9]);
  l.push(['gold_block', 0, 64, 13], ['chest', 0, 65, 13], ['glowstone', -2, 67, 13], ['glowstone', 2, 67, 13], ['gold_block', 2, 64, 14], ['emerald_block', -2, 64, 14], ['glowstone', -3, 66, 8], ['glowstone', 3, 66, 8]);
  return l;
};
const YER: Record<string, () => Blok[]> = {cayir, kale};
const birlestir = (...l: Blok[][]) => { const m = new Map<string, Blok>(); l.flat().forEach((b) => m.set(`${b[1]},${b[2]},${b[3]}`, b)); return [...m.values()].filter((b) => b[0] !== 'air' || b[2] < 64); };
const sakli = new Map<string, Blok[]>();
/** Aynı durum için hep aynı diziyi verir; çizici örgüyü dizinin kimliğiyle saklar. */
export const bloklar = (yer: string, ek: [number, Blok[]][], f: number) => {
  const acik = ek.filter(([k]) => f >= k), a = `${yer}|${JSON.stringify(acik.map((e) => e[1]))}`;
  let v = sakli.get(a);
  if (!v) { if (!YER[yer]) throw new Error(`Bilinmeyen dünya: ${yer}`); if (sakli.size > 24) sakli.clear(); sakli.set(a, v = birlestir(YER[yer](), ...acik.map((e) => e[1]))); }
  return v;
};

/** Duraklar arasında yumuşak geçen değer; ilk ve son durakta hız sıfırdır */
const egri = (d: number[][], i: number, f: number) => {
  if (f <= d[0][0] || d.length === 1) return d[0][i];
  const n = d.length - 1;
  if (f >= d[n][0]) return d[n][i];
  let k = 0; while (f >= d[k + 1][0]) k++;
  const egim = (j: number) => (j === 0 || j === n || d[j][i] === d[j - 1][i] || d[j + 1][i] === d[j][i] ? 0 : (d[j + 1][i] - d[j - 1][i]) / (d[j + 1][0] - d[j - 1][0]));
  const s = d[k + 1][0] - d[k][0], t = (f - d[k][0]) / s, t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * d[k][i] + (t3 - 2 * t2 + t) * s * egim(k) + (3 * t2 - 2 * t3) * d[k + 1][i] + (t3 - t2) * s * egim(k + 1);
};
export const kameraAni = (b: Bakis[], f: number) => {
  const d = b.map((q) => [q[0], q[1], q[2], q[3], q[4] ?? 4, q[5] ?? 1.62]);
  let yol = 0, px = egri(d, 1, d[0][0]), pz = egri(d, 2, d[0][0]);
  for (let k = d[0][0] + 1; k <= f; k++) { const x = egri(d, 1, k), z = egri(d, 2, k); yol += Math.hypot(x - px, z - pz); px = x; pz = z; }
  const x = egri(d, 1, f), z = egri(d, 2, f), hiz = Math.hypot(x - egri(d, 1, f - 2), z - egri(d, 2, f - 2)) / 2;
  return {x, z, y: 64 + egri(d, 5, f), yon: egri(d, 3, f) + Math.sin(f / 47) * 0.35, egim: egri(d, 4, f) + Math.sin(f / 61) * 0.25, adim: yol * 2, adimGuc: Math.min(1, hiz / 0.1)};
};
export const canliAni = (c: Canli, f: number) => {
  if (!c.yol) return {x: c.x, z: c.z, yon: c.yon ?? 180, adim: 0, adimGuc: 0};
  const x = egri(c.yol, 1, f), z = egri(c.yol, 2, f), x1 = egri(c.yol, 1, f + 1), z1 = egri(c.yol, 2, f + 1), hiz = Math.hypot(x1 - x, z1 - z);
  const son = c.yol[c.yol.length - 1], once = c.yol[Math.max(0, c.yol.length - 2)];
  const yon = hiz > 0.002 ? Math.atan2(-(x1 - x), z1 - z) * 180 / Math.PI : f >= son[0] ? c.yon ?? Math.atan2(-(son[1] - once[1]), son[2] - once[2]) * 180 / Math.PI : c.yon ?? 180;
  let yol = 0; for (let k = c.yol[0][0]; k < f; k += 2) yol += Math.hypot(egri(c.yol, 1, k + 2) - egri(c.yol, 1, k), egri(c.yol, 2, k + 2) - egri(c.yol, 2, k));
  return {x, z, yon, adim: yol * 4, adimGuc: Math.min(1, hiz / 0.06)};
};
/** Dünyadaki noktanın görüntüdeki yeri (0-1) ve uzaklığı; arkadaysa null */
export const izdusum = (k: {x: number; y: number; z: number; yon: number; egim: number}, oran: number, x: number, y: number, z: number, fov = 70) => {
  const a = k.yon * Math.PI / 180, e = k.egim * Math.PI / 180, dx = x - k.x, dy = y - k.y, dz = z - k.z;
  const sag = -dx * Math.cos(a) - dz * Math.sin(a), duz = -dx * Math.sin(a) + dz * Math.cos(a), on = duz * Math.cos(e) - dy * Math.sin(e), ust = duz * Math.sin(e) + dy * Math.cos(e), t = Math.tan(fov * Math.PI / 360);
  return on < 0.1 ? null : {x: 0.5 + sag / (on * t * oran) / 2, y: 0.5 - ust / (on * t) / 2, uzak: on};
};
