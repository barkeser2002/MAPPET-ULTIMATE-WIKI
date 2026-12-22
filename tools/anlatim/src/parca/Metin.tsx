import React, {useContext} from 'react';
import {useCurrentFrame} from 'remotion';
import {KOD, PIKSEL, R, RENK_KODU, renk, YAZI} from '../tema';
import {arada, gir, OrtamBaglam, useSahne, yay} from '../zaman';
import {Kup, SatirYazi} from './Editor';

/** Ders açılış başlığı: seviye, sıra, ad */
export const DersBasligi: React.FC<{x?: number; y?: number; seviye: string; no: number; baslik: string; an?: number; son?: number}> = ({x = 110, y = 250, seviye, no, baslik, an = 0, son}) => {
  const f = useCurrentFrame();
  const g = arada(f, an, son, 18, 10), k = yay(f, an, 12);
  if (g <= 0) return null;
  const satirlar = baslik.length > 16 ? baslik.replace(/^(.{8,24}?)\s/, '$1\n').split('\n') : [baslik];
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: g}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 22, height: 70, fontFamily: PIKSEL, fontSize: 52, color: R.yazi}}>
        <span style={{position: 'relative', width: 52, height: 52}}><Kup x={26} y={26} boy={46 * Math.min(1.1, k)} don={(1 - Math.min(1, k)) * -90} /></span>
        {seviye} seviye, {no}. ders
      </div>
      {satirlar.map((s, i) => {
        const q = gir(f, an + 6 + i * 5, 18);
        return <div key={i} style={{fontFamily: YAZI, fontWeight: 700, fontSize: 142, lineHeight: 1.08, letterSpacing: -2, color: '#fff', opacity: q, transform: `translateY(${(1 - q) * 46}px)`, whiteSpace: 'nowrap'}}>{s}</div>;
      })}
    </div>
  );
};

/** Ortada tek büyük sözcük ve altında açıklaması */
export const Buyuk: React.FC<{x?: number; y: number; w?: number; yazi: string; alt?: string; altAn?: number; an?: number; son?: number; punto?: number; kod?: boolean; r?: string; /** Oyun görüntüsü üstünde okunsun diye koyu levha */ zemin?: boolean}> = ({x = 0, y, w = 1920, yazi, alt, altAn = 0, an = 0, son, punto = 190, kod, r, zemin}) => {
  const f = useCurrentFrame();
  const g = arada(f, an, son, 14, 8), k = yay(f, an, 15), a = gir(f, altAn, 16);
  if (g <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', opacity: g, ...(zemin ? {background: 'rgba(22,23,15,.92)', padding: `${punto * 0.35}px 0 ${punto * 0.45}px`} : {})}}>
      <div style={{fontFamily: kod ? KOD : YAZI, fontWeight: 700, fontSize: punto, lineHeight: 1.15, letterSpacing: kod ? 0 : -punto * 0.018, color: renk(r, '#fff'), transform: `scale(${0.86 + 0.14 * k})`}}>{yazi}</div>
      {alt && <div style={{fontFamily: YAZI, fontWeight: 500, fontSize: 62, color: R.soluk, marginTop: 14, opacity: a, transform: `translateY(${(1 - a) * 24}px)`}}>{alt}</div>}
    </div>
  );
};

/** Sırayla gelen maddeler. simge: numara | kup | onay */
export const Maddeler: React.FC<{x: number; y: number; w?: number; baslik?: string; maddeler: [yazi: string, an: number][]; simge?: 'numara' | 'kup' | 'onay'; punto?: number; an?: number; son?: number; r?: string}> = ({x, y, w = 1100, baslik, maddeler, simge = 'numara', punto = 62, an = 0, son, r}) => {
  const f = useCurrentFrame();
  const g = arada(f, an, son, 12, 8), U = punto * 1.95, c = renk(r, R.pembe);
  if (g <= 0) return null;
  let aktif = -1;
  maddeler.forEach(([, b], i) => { if (f >= b) aktif = i; });
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: g}}>
      {baslik && <div style={{fontFamily: YAZI, fontWeight: 700, fontSize: punto * 1.3, letterSpacing: -1, color: '#fff', marginBottom: punto * 0.6}}>{baslik}</div>}
      {maddeler.map(([yazi, b], i) => {
        const q = gir(f, b, 14), k = yay(f, b, 11);
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: punto * 0.55, minHeight: U, opacity: q * (i === aktif ? 1 : 0.72), transform: `translateX(${(1 - q) * -40}px)`}}>
            <span style={{flex: 'none', width: punto * 1.25, height: punto * 1.25, background: c, transform: `scale(${Math.min(1.15, k)})`, display: 'grid', placeItems: 'center', color: c === R.pembe ? '#fff' : R.koyu, fontFamily: PIKSEL, fontSize: punto}}>
              {simge === 'numara' ? i + 1 : simge === 'onay' ? <svg width={punto * 0.8} height={punto * 0.8} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={2.6}><path d="M1.5 6.5L5 10L10.5 2.5" /></svg> : null}
            </span>
            <span style={{fontFamily: YAZI, fontWeight: 500, fontSize: punto, lineHeight: 1.22, color: '#fff'}}>{yazi}</span>
          </div>
        );
      })}
    </div>
  );
};

/** Bir yeri gösteren etiket. x,y: gösterilen nokta; ok: etiketin o noktaya göre yeri */
export const Etiket: React.FC<{x: number; y: number; yazi: string; an: number; son?: number; r?: string; yer?: 'ust' | 'alt' | 'sag' | 'sol'; uzak?: number; punto?: number}> = ({x, y, yazi, an, son, r, yer = 'ust', uzak = 60, punto = 46}) => {
  const f = useCurrentFrame();
  const g = arada(f, an, son, 12, 8);
  if (g <= 0) return null;
  const c = renk(r), U = uzak * gir(f, an, 14), yatay = yer === 'sag' || yer === 'sol', h = punto * 1.6;
  const kutu: React.CSSProperties = yer === 'ust' ? {left: x - 700, width: 1400, top: y - U - h, justifyContent: 'center'} : yer === 'alt' ? {left: x - 700, width: 1400, top: y + U, justifyContent: 'center'} : yer === 'sag' ? {left: x + U, top: y - h / 2} : {right: 1920 - x + U, top: y - h / 2};
  const cizgi: React.CSSProperties = yatay ? {left: yer === 'sag' ? x : x - U, top: y - 3, width: U, height: 6} : {left: x - 3, top: yer === 'ust' ? y - U : y, width: 6, height: U};
  return (
    <div style={{opacity: g}}>
      <div style={{position: 'absolute', ...cizgi, background: c}} />
      <div style={{position: 'absolute', left: x - 9, top: y - 9, width: 18, height: 18, background: c}} />
      <div style={{position: 'absolute', display: 'flex', ...kutu}}><span style={{padding: `0 ${punto * 0.55}px`, lineHeight: `${h}px`, background: c, color: c === R.pembe ? '#fff' : R.koyu, borderRadius: 8, fontFamily: YAZI, fontWeight: 600, fontSize: punto, whiteSpace: 'nowrap'}}>{yazi}</span></div>
    </div>
  );
};

/** Sayfada tıklanabilen çoktan seçmeli soru; videoda yalnızca gösterilir. */
export const Soru: React.FC<{x: number; y: number; w: number; secenekler: string[][]; dogru: number; an: number[]; ac?: number; baslik?: string}> = ({x, y, w, secenekler, dogru, an, ac = Infinity, baslik}) => {
  const f = useCurrentFrame(), s = useSahne(), o = useContext(OrtamBaglam);
  const secilen = o.secimler[s.ad], belli = secilen !== undefined || f >= ac;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, display: 'flex', flexDirection: 'column', gap: 26}}>
      {baslik && <div style={{fontFamily: YAZI, fontWeight: 600, fontSize: 60, lineHeight: 1.15, color: '#fff', marginBottom: 8, opacity: gir(f, an[0] - 10, 12)}}>{baslik}</div>}
      {secenekler.map((satirlar, i) => {
        const g = gir(f, an[i] ?? an[0], 14), ok = i === dogru, sec = secilen === i;
        const c = belli && ok ? R.yesil : sec ? R.pembe : R.cizgi;
        return (
          <button key={i} type="button" disabled={!o.canli || belli} onClick={(e) => { e.stopPropagation(); o.sec(s.ad, i); }} style={{display: 'flex', alignItems: 'center', gap: 30, textAlign: 'left', width: '100%', minHeight: 176, padding: '20px 30px', boxSizing: 'border-box', background: belli && ok ? 'rgba(166,226,43,.14)' : sec ? 'rgba(249,36,114,.14)' : R.kart, border: `4px solid ${c}`, borderRadius: 10, color: '#fff', cursor: o.canli && !belli ? 'pointer' : 'default', opacity: g * (belli && !ok && !sec ? 0.5 : 1), transform: `translateX(${(1 - g) * 60}px)`}}>
            <span style={{flex: 'none', width: 84, height: 84, background: c === R.cizgi ? '#4c4e43' : c, color: c === R.yesil ? R.koyu : '#fff', display: 'grid', placeItems: 'center', fontFamily: PIKSEL, fontSize: 62}}>{'ABCD'[i]}</span>
            <span style={{fontFamily: PIKSEL, fontSize: 52, lineHeight: 1.28}}>{satirlar.map((q, k) => <div key={k}>{q}</div>)}</span>
          </button>
        );
      })}
    </div>
  );
};

/** Küçük kod parçası (tek ya da birkaç satır), editör çerçevesi olmadan */
export const Kod: React.FC<{x: number; y: number; satirlar: string[]; punto?: number; an?: number; son?: number; r?: string; w?: number}> = ({x, y, satirlar, punto = 54, an = 0, son, r, w}) => {
  const f = useCurrentFrame();
  const g = arada(f, an, son, 12, 8);
  if (g <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', padding: `${punto * 0.45}px ${punto * 0.7}px`, background: R.kart, borderLeft: `10px solid ${renk(r)}`, borderRadius: '0 10px 10px 0', fontFamily: KOD, fontSize: punto, lineHeight: 1.6, whiteSpace: 'pre', fontVariantLigatures: 'none', opacity: g, transform: `translateY(${(1 - g) * 24}px)`}}>
      {satirlar.map((s, i) => <div key={i}><SatirYazi satir={s || ' '} /></div>)}
    </div>
  );
};

/** Renk kodları tablosu: [harf, ad, kare] */
export const Renkler: React.FC<{x: number; y: number; an?: number; liste: [string, string, number][]}> = ({x, y, liste}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 1400, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 34}}>
      {liste.map(([k, ad, b]) => {
        const g = yay(f, b, 13), r = RENK_KODU[k];
        return (
          <div key={k} style={{height: 270, background: R.kart, borderBottom: `14px solid ${r}`, borderRadius: 10, opacity: Math.min(1, g), transform: `translateY(${(1 - g) * 40}px)`, textAlign: 'center', boxSizing: 'border-box', paddingTop: 34}}>
            <div style={{fontFamily: KOD, fontWeight: 700, fontSize: 110, lineHeight: 1.05, color: r}}>§{k}</div>
            <div style={{fontFamily: YAZI, fontWeight: 500, fontSize: 50, color: '#fff', marginTop: 8}}>{ad}</div>
          </div>
        );
      })}
    </div>
  );
};
