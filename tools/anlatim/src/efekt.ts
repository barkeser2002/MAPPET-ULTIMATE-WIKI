import {surumler} from './parca/Editor';
import {cozulmus} from './Katmanlar';
import type {Sahne} from './zaman';

export type EfektAdi = 'tik' | 'tus' | 'mesaj' | 'kayma' | 'kagit' | 'klavye' | 'dogru' | 'yanlis' | 'kutlama';
/** Sahnedeki hareketlerden efekt listesi: [sahne karesi, efekt, kaç kare sürer] */
export const efektler = (s: Sahne, ilk = false): [number, EfektAdi, number?][] => {
  const e: [number, EfektAdi, number?][] = [];
  if (s.gecis === 'perde' && !ilk) e.push([0, 'kayma']);
  for (const k of cozulmus(s) as any[]) {
    if (k.t === 'oyun') {
      (k.sohbet ?? []).forEach(([b]: [number]) => b > 0 && e.push([b, 'mesaj']));
      if (k.yazilan) e.push([k.yazilan[0], 'klavye', Math.min(k.yazilan[2] - k.yazilan[0], k.yazilan[1].length * 1.4)], [k.yazilan[2], 'tus']);
    } else if (k.t === 'editor') surumler(k.kod ?? [], k.degis, k.hiz).forEach((v) => (v.temizle ? e.push([v.an, 'tus']) : e.push([v.an, 'klavye', v.bitis - v.an])));
    else if (k.t === 'tus') e.push([k.bas, 'tus']);
    else if (k.t === 'kutlama') e.push([k.an, 'kutlama']);
    else if (k.t === 'fare') k.duraklar.forEach(([b, , , t]: [number, number, number, boolean?]) => t && e.push([b, 'tik']));
    else if (k.t === 'panel') { if (k.ac > 0) e.push([k.ac, 'kayma']); if (k.ekle) e.push([k.ekle[1], 'klavye', 20]); }
    else if (k.t === 'kagit' && (k.gir ?? -1) >= 0) e.push([k.gir, 'kagit']);
    else if (k.t === 'tepki') e.push([k.an, k.durum]);
    else if (k.t === 'hatamesaji') { e.push([k.an, 'yanlis']); if (k.coz) e.push([k.coz, 'dogru']); } else if (k.t === 'duzelt') e.push([k.an, 'yanlis'], [k.duzelt, 'dogru']);
    else if (k.t === 'kutu') k.deger.forEach(([b]: [number]) => b > 0 && e.push([b + 5, 'tus']));
    else if (k.t === 'maddeler') k.maddeler.forEach(([, b]: [string, number]) => b > 0 && e.push([b, 'tus']));
  }
  return e.sort((a, b) => a[0] - b[0]);
};
