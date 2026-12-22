/** Ders verisinin türleri ve zaman yazımı. Remotion içermez: yönetmen de kullanır. */
export const FPS = 30;

export type Kelime = [kelime: string, bas: number, son: number];
/** Zamanlar sahne başından, saniye */
export type Cumle = {metin: string; bas: number; son: number; kelimeler: Kelime[]};
export type Katman = {t: string; [k: string]: unknown};
export type Sahne = {
  ad: string; bolum?: string;
  /** Kare cinsinden, ders başından */
  bas: number; sure: number;
  gecis?: 'perde' | 'kes' | 'solma';
  kamera?: unknown[];
  gorsel: Katman[];
  cumleler: Cumle[];
  /** Sahne sonunda sayfadaki göreve geçilir */
  dur?: {adim: number};
};
export type Klip = {dosya: string; bas: number; sure: number};
/** <slug>.json: zamanlar saniye, sahne bas/sure karedir */
export type DersVeri = {
  slug: string; no: number; seviye: string; baslik: string; sure: number; kare: number; fps: number;
  sahneler: Sahne[]; klipler: Klip[]; bolumler: {ad: string; saniye: number}[];
  /** "Bana sonucu göster" ve "Bana anlat" kısımları */
  kisimlar?: {id: string; ad: string; bas: number; son: number}[]; duraklar: {saniye: number; adim: number}[];
};

const sade = (s: string) => s.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}]/gu, '');

/**
 * Zaman yazımı: "@1" ikinci cümlenin başı, "@1:artı" o cümledeki "artı" sözcüğü, "@1:artı#2" ikinci kez geçtiği yer,
 * "@1!" cümlenin sonu, "@son" sahnenin sonu. Sonuna +8 ya da -8 kare eklenebilir.
 */
export const zamanCoz = (z: string, s: Pick<Sahne, 'cumleler' | 'sure' | 'ad'>): number => {
  const m = /^@(?:son|(\d+)(?:(!)|:([^+#]+?)(?:#(\d+))?)?)([+-]\d+)?$/u.exec(z);
  if (!m) throw new Error(`${s.ad}: anlaşılmayan zaman "${z}"`);
  const kay = Number(m[5] ?? 0);
  if (m[1] === undefined) return s.sure + kay;
  const c = s.cumleler[Number(m[1])];
  if (!c) throw new Error(`${s.ad}: ${m[1]}. cümle yok`);
  let t = m[2] ? c.son : c.bas;
  if (m[3]) {
    const ara = (f: (x: string) => string) => c.kelimeler.filter(([w]) => f(sade(w)).startsWith(f(sade(m[3]))));
    // "INFO" gibi İngilizce sözcükte I ile i aynı sayılır, yalnız düz arama bulamazsa
    const duz = ara((x) => x), bulunan = duz.length ? duz : ara((x) => x.replace(/ı/g, 'i'));
    const k = bulunan[Number(m[4] ?? 1) - 1];
    if (!k) throw new Error(`${s.ad}: "${m[3]}" sözcüğü yok: ${c.metin}`);
    t = k[1];
  }
  return Math.round(t * FPS) + kay;
};

/** Bir katmanın içindeki bütün "@" zamanlarını kareye çevirir. */
export const coz = <T,>(v: T, s: Pick<Sahne, 'cumleler' | 'sure' | 'ad'>): T => {
  if (typeof v === 'string') return (/^@(son|\d)/.test(v) ? zamanCoz(v, s) : v) as T;
  if (Array.isArray(v)) return v.map((x) => coz(x, s)) as T;
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, coz(x, s)])) as T;
  return v;
};

/** Ders adını dengeli satırlara böler (satır başına en çok ~20 harf) */
export const baslikBol = (b: string): string[] => {
  const s = b.split(/\s+/), n = Math.max(1, Math.ceil(b.length / 19)), hedef = b.length / n, l: string[] = [''];
  for (const w of s) { const o = l[l.length - 1]; if (o && l.length < n && o.length + w.length / 2 >= hedef || o && o.length + w.length + 1 > 21) l.push(w); else l[l.length - 1] = o ? `${o} ${w}` : w; }
  return l;
};
