import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {useCurrentFrame, useCurrentScale} from 'remotion';
import {PIKSEL} from '../tema';
import {Bakis, Blok, bloklar, Canli, canliAni, izdusum, kameraAni} from './yerler';

type Uc = {Cizer: new (t: HTMLCanvasElement, s: object) => {ciz(d: object): void; kayip: boolean}; destekli: () => boolean; piksel: (id: string) => {satirlar: string[]; renk: Record<string, string>} | null};
let uc: Uc | undefined;
export const kur3b = (u: Uc) => { uc = u; };
/** Tarayıcı 3B çizebiliyor mu? Çizemiyorsa düz görünüm kullanılır. */
export const ucVar = () => !!uc && uc.destekli();

const resimler = new Map<string, string>();
/** Bootcamp simgesinin (elma, kalp, but...) resim adresi */
export const simge = (id: string) => {
  let r = resimler.get(id);
  if (r === undefined) {
    const p = uc?.piksel(id); r = '';
    if (p) {
      const t = document.createElement('canvas'), c = t.getContext('2d')!; t.width = p.satirlar[0].length; t.height = p.satirlar.length;
      p.satirlar.forEach((s, y) => { for (let x = 0; x < s.length; x++) if (p.renk[s[x]]) { c.fillStyle = p.renk[s[x]]; c.fillRect(x, y, 1, 1); } });
      r = t.toDataURL();
    }
    resimler.set(id, r);
  }
  return r;
};

export type DunyaProps = {
  /** Hazır yer: cayir (köy yolu) ya da kale (demir kapı) */
  yer?: string;
  /** Kamera yolu: [kare, x, z, yon, egim?, göz yüksekliği?] */
  bak?: Bakis[];
  canlilar?: Canli[];
  /** [kare, bloklar]: o karede konan ya da ("air" ile) kaldırılan bloklar */
  ek?: [number, Blok[]][];
  /** [kare, ad, x, y, z, adet, yayılım, hız] */
  parcacik?: [number, string, number, number, number, number, number, number][];
  /** [kare, eşya ya da null (boş el)] */
  elde?: [number, string | null][];
  /** Kolun sallandığı kareler */
  vur?: number[];
  /** Günün saati, 0-24000 */
  saat?: number;
  yagmur?: boolean;
  hedef?: {id: string; x: number; y: number; z: number; bas?: number; son?: number};
};
const salla = (f: number, l: number[] = []) => { const b = l.find((k) => f >= k && f < k + 9); return b === undefined ? 0 : (f - b) / 9; };

export const Dunya: React.FC<DunyaProps & {w: number; h: number; imlec?: boolean}> = ({w, h, yer = 'cayir', bak, canlilar = [], ek = [], parcacik = [], elde = [], vur, saat = 3600, yagmur, hedef, imlec = true}) => {
  const f = useCurrentFrame(), t = useRef<HTMLCanvasElement>(null), c = useRef<InstanceType<Uc['Cizer']> | null>(null);
  const olcek = useCurrentScale({dontThrowIfOutsideOfRemotion: true});
  const dpr = typeof devicePixelRatio === 'number' ? devicePixelRatio : 1;
  // Ekranda kaç piksel görünecekse o kadar çizilir; çeyrek basamakla değişir ki tuval sürekli kurulmasın
  const q = Math.max(0.25, Math.min(1, Math.ceil(olcek * Math.min(dpr, 2) * 4) / 4));
  const W = Math.round(w * q), H = Math.round(h * q);
  const kam = useMemo(() => kameraAni(bak ?? [[0, 0.5, -3, 0, 5], [420, 0.5, 1.5, 4, 5]], f), [bak, f]);
  const can = canlilar.filter((v) => f >= (v.bas ?? -1e9) && f < (v.bit ?? 1e9)).map((v) => ({v, a: canliAni(v, f)}));
  useLayoutEffect(() => {
    const u = uc, tu = t.current;
    if (!u || !tu) return;
    try {
      if (!c.current || c.current.kayip) { if (c.current) (u.Cizer as any).ortakCizici = null; c.current = new u.Cizer(tu, {ortak: true, piksel: u.piksel}); }
      const son = [...elde].reverse().find(([k]) => f >= k), gecti = son ? f - son[0] : 99;
      c.current.ciz({
        kamera: {...kam, fov: 70}, zaman: f * 1000 / 30 + 40000, gunSaati: saat, yagmur, bloklar: bloklar(yer, ek, f),
        varliklar: can.map(({v, a}) => ({tur: v.tur, x: a.x, y: v.y ?? 64, z: a.z, yon: a.yon, adim: a.adim, adimGuc: a.adimGuc, salla: salla(f, v.salla), el: v.el})),
        el: {esya: son ? son[1] : null, salla: salla(f, vur), in: gecti < 6 ? 1 - gecti / 6 : 0, kol: '#c8235f'},
        hedef: hedef && f >= (hedef.bas ?? 0) && f < (hedef.son ?? 1e9) ? hedef : undefined,
        parcaciklar: parcacik.map((p, i) => ({p, i})).filter(({p}) => f >= p[0] && f < p[0] + 60).map(({p: [k, ad, x, y, z, n, d, hiz], i}) => ({ad, x, y, z, n, dx: d, dy: d, dz: d, hiz, tohum: i * 7 + 3, yas: (f - k) * 1000 / 30})),
      });
    } catch (e) { console.warn('3B dünya çizilemedi', e); }
  });
  const oran = w / h, k = h / 1080;
  return (
    <>
      <canvas ref={t} width={W} height={H} style={{position: 'absolute', left: 0, top: 0, width: w, height: h}} />
      {can.map(({v, a}, i) => {
        if (!v.ad && v.unlem === undefined) return null;
        const p = izdusum(kam, oran, a.x, (v.y ?? 64) + 2.25, a.z);
        if (!p) return null;
        const b = Math.max(0.35, Math.min(1.5, 5 / p.uzak)) * Math.max(k, 0.55);
        return (
          <div key={i} style={{position: 'absolute', left: p.x * w, top: p.y * h, transform: 'translate(-50%, -100%)', textAlign: 'center', fontFamily: PIKSEL, whiteSpace: 'nowrap'}}>
            {v.unlem !== undefined && f >= v.unlem && <div style={{fontWeight: 700, fontSize: 190 * b, lineHeight: 0.9, color: '#ffd23e', textShadow: `${8 * b}px ${8 * b}px 0 #6b4a00`, transform: `translateY(${-Math.abs(Math.sin((f - v.unlem) / 7)) * 30 * b}px)`}}>!</div>}
            {v.ad && <span style={{fontSize: 44 * b, padding: `${2 * b}px ${12 * b}px`, background: 'rgba(0,0,0,.38)', color: '#fff'}}>{v.ad}</span>}
          </div>
        );
      })}
      {imlec && [[24, 4], [4, 24]].map(([a, b], i) => <div key={i} style={{position: 'absolute', left: w / 2 - a * (0.6 + k), top: h / 2 - b * (0.6 + k), width: 2 * a * (0.6 + k) / 2, height: 2 * b * (0.6 + k) / 2, transform: 'translate(50%, 50%)', background: '#fff', mixBlendMode: 'difference', opacity: 0.8}} />)}
    </>
  );
};
