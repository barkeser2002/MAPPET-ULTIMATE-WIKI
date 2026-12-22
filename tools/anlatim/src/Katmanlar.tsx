import React, {useMemo} from 'react';
import {useCurrentFrame} from 'remotion';
import {Dugme, Duzelt, Fare, HataMesaji, Kagit, Kutlama, Kutu, Panel, Parcali, Tepki, Tus} from './parca/Arayuz';
import {Editor, EditorProps, kodYeri} from './parca/Editor';
import {Buyuk, DersBasligi, Etiket, Kod, Maddeler, Renkler, Soru} from './parca/Metin';
import {Oyun} from './parca/Oyun';
import {arada, coz, gir, Katman, Sahne, useSahne} from './zaman';

/** Senaryodaki "t" adı → bileşen. Yeni bir anlatım aracı eklemek için buraya bir satır yeter. */
const TUR: Record<string, React.ComponentType<any>> = {
  oyun: Oyun, panel: Panel, tus: Tus, fare: Fare, editor: Editor, kagit: Kagit, tepki: Tepki, kutu: Kutu, parcali: Parcali, duzelt: Duzelt, hatamesaji: HataMesaji,
  dugme: Dugme, kutlama: Kutlama,
  ders: DersBasligi, buyuk: Buyuk, maddeler: Maddeler, etiket: Etiket, soru: Soru, kod: Kod, renkler: Renkler,
};

/** Her katmanda ortak: goster/gizle (kare) ve yerinden kayma: kay [[kare, x, y, olcek]] */
const Cizim: React.FC<{k: Katman}> = ({k}) => {
  const f = useCurrentFrame();
  const {t, goster, gizle, kay, ...p} = k as Katman & {goster?: number; gizle?: number; kay?: [number, number, number, number?][]};
  const B = TUR[t];
  if (!B) throw new Error(`Bilinmeyen katman: ${t}`);
  if ((goster !== undefined && f < goster) || (gizle !== undefined && f > gizle + 8)) return null;
  const g = goster === undefined && gizle === undefined ? 1 : arada(f, goster ?? -99, gizle, 12, 8);
  let x = 0, y = 0, o = 1;
  kay?.forEach(([b, kx, ky, ko = 1]) => { const q = gir(f, b, 22); x += (kx - x) * q; y += (ky - y) * q; o += (ko - o) * q; });
  const ic = <B {...p} />;
  return g === 1 && !kay ? ic : <div style={{position: 'absolute', inset: 0, opacity: g, transform: kay ? `translate(${x}px, ${y}px) scale(${o})` : undefined, transformOrigin: '0 0'}}>{ic}</div>;
};

/** Zamanları kareye, farenin "satır:metin" duraklarını ekran noktasına çevirir. */
export const cozulmus = (s: Sahne): Katman[] => {
  const l = coz(s.gorsel, s), e = l.find((k) => k.t === 'editor') as unknown as EditorProps | undefined;
  return l.map((k) => (k.t !== 'fare' ? k : {...k, duraklar: (k.duraklar as unknown[][]).map((d) => {
    if (typeof d[1] !== 'string') return d;
    const m = /^(\d+):(.+)$/.exec(d[1]);
    if (!m || !e) throw new Error(`${s.ad}: anlaşılmayan fare durağı "${d[1]}"`);
    return [d[0], ...kodYeri(e, Number(m[1]), m[2]), d[2]];
  })}));
};

export const Katmanlar: React.FC = () => {
  const s = useSahne(), f = useCurrentFrame();
  const l = useMemo(() => cozulmus(s), [s]);
  const kam = useMemo(() => coz(s.kamera ?? [], s) as [number, number, number, number][], [s]);
  // Kamera: [kare, odak x, odak y, yakınlık]
  let x = 960, y = 540, z = 1;
  kam.forEach(([b, kx, ky, kz]) => { const q = gir(f, b, 30); x += (kx - x) * q; y += (ky - y) * q; z += (kz - z) * q; });
  if (z > 1) { x = Math.max(960 / z, Math.min(1920 - 960 / z, x)); y = Math.max(540 / z, Math.min(1080 - 540 / z, y)); } // kadraj sahnenin dışına taşmasın
  return (
    <div style={{position: 'absolute', inset: 0, transform: z === 1 ? undefined : `translate(${960 - x * z}px, ${540 - y * z}px) scale(${z})`, transformOrigin: '0 0'}}>
      {l.map((k, i) => <Cizim key={i} k={k} />)}
    </div>
  );
};
