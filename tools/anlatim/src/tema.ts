/** Renkler wiki sitesinin (tools/site/tema/stil.css) değişkenleriyle aynıdır. */
export const R = {
  zemin: '#1e1f1a', koyu: '#16170f', kart: '#282923', cizgi: '#414339', yazi: '#f4f4ee', soluk: '#a9aa9d', yorum: '#9a967d',
  mavi: '#67d8ef', yesil: '#a6e22b', pembe: '#f92472', sari: '#e7db74', mor: '#b691ff', turuncu: '#fd9622', kirmizi: '#ff5555', kagit: '#f4f1e2',
};
export type RenkAdi = keyof typeof R;
export const renk = (a?: string, yedek: string = R.pembe) => (a ? (R as Record<string, string>)[a] ?? a : yedek);

export const YAZI = 'Rubik';
export const KOD = 'JetBrains Mono';
export const PIKSEL = 'Pixelify Sans';

const EXT = 'U+0100-0130, U+0132-02BA, U+1E00-1E9F, U+20A0-20AB';
const LAT = 'U+0000-00FF, U+0131, U+2000-206F, U+20AC, U+2122';
let yuklenen: Promise<unknown> | null = null;

/** Yazı tiplerini bir kez yükler; `adres` dosya adını tam adrese çevirir. */
export const yaziYukle = (adres: (dosya: string) => string) => (yuklenen ??= Promise.all(
  ([[YAZI, 'rubik'], [KOD, 'jetbrains-mono'], [PIKSEL, 'pixelify-sans']] as const).flatMap(([ad, d]) => ([['latin', LAT], ['latin-ext', EXT]] as const).map(async ([alt, aralik]) => {
    const f = new FontFace(ad, `url(${adres(`${d}-${alt}-wght-normal.woff2`)})`, {weight: '300 900', unicodeRange: aralik});
    (document.fonts as unknown as {add: (f: FontFace) => void}).add(await f.load());
  })),
));

/** Minecraft renk kodları (§ sonrası). */
export const RENK_KODU: Record<string, string> = {
  '0': '#000000', '1': '#0000aa', '2': '#00aa00', '3': '#00aaaa', '4': '#aa0000', '5': '#aa00aa', '6': '#ffaa00',
  '7': '#aaaaaa', '8': '#555555', '9': '#5555ff', a: '#55ff55', b: '#55ffff', c: '#ff5555', d: '#ff55ff',
  e: '#ffff55', f: '#ffffff',
};
