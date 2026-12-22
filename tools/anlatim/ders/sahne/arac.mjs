// Ders dosyalarının ortak araçları
/** Gösterilerin geçtiği küçük köy */
export const KOY = {varliklar: [['villager', 2.4, 7.5], ['pig', -3.6, 6.4], ['sheep', 5.6, 9.6], ['chicken', 0.4, 9]]};
/** Canlandırmalardaki köy (Remotion) */
export const KOY3 = [
  {tur: 'villager', x: 2.3, z: 8.6, yon: 165}, {tur: 'pig', x: -4, z: 7, yol: [[-60, -5, 7.5], [330, -3.4, 6.2], [700, -6, 5]]},
  {tur: 'sheep', x: 6, z: 9, yol: [[0, 8, 9.5], [260, 5.4, 10.5]], yon: 140}, {tur: 'chicken', x: 1, z: 13, yol: [[40, -1.6, 12], [300, 1.2, 13.5]], yon: 200},
];
/** main içindeki satırlardan tam kod: satırlar 5'ten başlar */
export const K = (...s) => ['function main(c)', '{', '    var p = c.getSubject();', '', ...s.map((x) => (x ? '    ' + x : x)), '}'];
/** p satırından hemen sonra boşluksuz devam eden kod: satırlar 4'ten başlar */
export const B = (...s) => ['function main(c)', '{', '    var p = c.getSubject();', ...s.map((x) => (x ? '    ' + x : x)), '}'];
/** Üç küçük oyun penceresi yan yana: [ad, alt yazı, zaman, oyun ayarları] */
export const UCLU = (l, y = 120) => l.flatMap(([ad, alt, an, o], i) => [
  {t: 'oyun', x: 90 + i * 590, y, w: 560, h: 560, olcek: 0.94, ad, bak: [[0, 0.3, 3, -8, 5]], canlilar: KOY3, goster: an, ...o},
  {t: 'buyuk', x: 90 + i * 590, w: 560, y: y + 586, yazi: alt, punto: 60, an},
]);
/** Ders başlığı ve "şunları öğreneceksin" listesi */
export const GIRIS = (no, seviye, baslik, liste, an = '@1', ust = 'Bu derste') => [
  {t: 'ders', x: 160, y: 250, seviye, no, baslik, an: 6, son: `${an}-4`},
  {t: 'maddeler', x: 260, y: 170, w: 1450, baslik: ust, an, maddeler: liste, punto: 70},
];
/** Kapanış listesi */
export const OZET = (liste, punto = 72) => [{t: 'maddeler', x: 260, y: 170, w: 1500, baslik: 'Aklında kalsın', simge: 'onay', r: 'yesil', punto, maddeler: liste}];
/** Gösterilere köyü verir */
export const ders = (D) => { for (const x of [...D.akis, ...Object.values(D.tepki)]) if (x.gosteri) x.ortam = {...KOY, ...x.ortam}; return D; };
/** Panel kurulumu: S({merhaba: KOD}) */
export const S = (scriptler, ek = {}) => ({scripts: Object.fromEntries(Object.entries(scriptler).map(([ad, l]) => [ad, l.join('\n') + '\n'])), ...ek});
