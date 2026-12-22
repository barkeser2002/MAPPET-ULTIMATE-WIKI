import React from 'react';
import {useCurrentFrame} from 'remotion';
import {KOD, PIKSEL, R, renk, YAZI} from '../tema';
import {ara, arada, gir, yay} from '../zaman';
import {Kup, SatirYazi} from './Editor';
import {oyuncu} from './piksel';

type Kutucuk = {x: number; y: number; w: number; h: number};

/** Klavye tuşu; `bas` karesinde basılır. x, y ortasıdır. */
export const Tus: React.FC<{x: number; y: number; boy: number; yazi: string; bas: number; gir?: number}> = ({x, y, boy, yazi, bas, gir: g0 = 0}) => {
  const f = useCurrentFrame();
  const g = yay(f, g0, 16);
  const b = ara(f, [bas - 3, bas, bas + 7, bas + 13], [0, 1, 1, 0]);
  return (
    <div style={{position: 'absolute', left: x - boy / 2, top: y - boy / 2, width: boy, height: boy, opacity: Math.min(1, g), transform: `scale(${0.8 + 0.2 * g})`}}>
      <div style={{position: 'absolute', inset: 0, top: boy * 0.08, background: '#0f100d', borderRadius: boy * 0.12}} />
      <div style={{position: 'absolute', inset: 0, bottom: boy * 0.08, transform: `translateY(${b * boy * 0.07}px)`, background: b > 0.5 ? R.pembe : R.yazi, borderRadius: boy * 0.12, boxShadow: 'inset 0 -6px 0 rgba(0,0,0,.18)', display: 'grid', placeItems: 'center', fontFamily: KOD, fontWeight: 600, fontSize: boy * 0.5, color: b > 0.5 ? '#fff' : R.zemin}}>{yazi}</div>
    </div>
  );
};

/** Fare imleci: [kare, x, y, tıkla?] duraklarında gezer. */
export const Fare: React.FC<{duraklar: [number, number, number, boolean?][]; son?: number}> = ({duraklar, son = Infinity}) => {
  const f = useCurrentFrame();
  if (f < duraklar[0][0] || f > son) return null;
  let i = duraklar.length - 1;
  while (i > 0 && f < duraklar[i][0] - 22) i--;
  const [k, x, y] = duraklar[i], o = duraklar[Math.max(0, i - 1)], g = i === 0 ? 1 : gir(f, k - 22, 21);
  const tik = duraklar.find(([kk, , , t]) => t && f >= kk && f < kk + 12);
  const h = tik ? (f - tik[0]) / 12 : 0;
  return (
    <div style={{position: 'absolute', left: o[1] + (x - o[1]) * g, top: o[2] + (y - o[2]) * g, opacity: gir(f, duraklar[0][0], 8)}}>
      {tik && <div style={{position: 'absolute', left: -50 * h - 10, top: -50 * h - 10, width: 100 * h + 20, height: 100 * h + 20, borderRadius: '50%', border: `6px solid ${R.pembe}`, opacity: 1 - h, boxSizing: 'border-box'}} />}
      <svg width={58} height={72} viewBox="0 0 13 16" style={{transform: `scale(${tik && f - tik[0] < 5 ? 0.86 : 1})`, transformOrigin: '0 0', filter: 'drop-shadow(2px 4px 3px rgba(0,0,0,.5))'}}>
        <path d="M0 0 L0 12 L3 9.4 L5 14.4 L7.4 13.4 L5.4 8.6 L9.4 8.4 Z" fill="#fff" stroke="#111" strokeWidth=".9" strokeLinejoin="round" />
      </svg>
    </div>
  );
};

const Simge: React.FC<{d: string; boy: number; renk: string; dolu?: boolean}> = ({d, boy, renk: r, dolu}) => (
  <svg width={boy} height={boy} viewBox="0 0 24 24" fill={dolu ? r : 'none'} stroke={dolu ? 'none' : r} strokeWidth={2.2} strokeLinecap="square"><path d={d} /></svg>
);
const CIZIM = {
  dis: 'M12 8a4 4 0 100 8 4 4 0 000-8M12 3v3M12 18v3M3 12h3M18 12h3', unlem: 'M12 4v10M12 18v1.5', balon: 'M4 5h16v11H11l-4 4v-4H4z',
  script: 'M6 3h9l4 4v14H6zM9 11h7M9 15h7', ses: 'M4 9v6h4l5 4V5L8 9zM17 9c1.5 2 1.5 4 0 6', arti: 'M12 4v16M4 12h16', calistir: 'M7 4l13 8-13 8z',
};
export const PANEL = {x: 130, y: 50, w: 1660, h: 860, menu: 104, liste: 430};

/**
 * Mappet panelinin sadeleştirilmiş çizimi: bölümler, script listesi, çalıştır düğmesi. Gerçek arayüzün kopyası değildir.
 * Düğme yerleri (tam ekran koordinatı): script simgesi 182,355 · artı 1738,92 · çalıştır 1302,106
 */
export const Panel: React.FC<{ac?: number; kapa?: number; script?: number; arti?: number; ekle?: [ac: number, yaz: number, onay: number]; dosya?: string; calistir?: number; calistirGor?: boolean}> = ({ac = -99, kapa, script = Infinity, arti = Infinity, ekle, dosya = 'ilk', calistir = Infinity, calistirGor}) => {
  const f = useCurrentFrame();
  const {x, y, w, h, menu, liste} = PANEL;
  const g = arada(f, ac, kapa, 14, 12), sec = f >= script, eklendi = ekle && f >= ekle[2], lx = w - liste;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: 'rgba(24,25,21,.97)', border: `2px solid ${R.cizgi}`, borderRadius: 10, boxSizing: 'border-box', opacity: g, transform: `translateY(${(1 - g) * 50}px)`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: menu, background: R.koyu, borderRight: `2px solid ${R.cizgi}`}}>
        {(['dis', 'unlem', 'balon', 'script', 'ses'] as const).map((s, i) => {
          const bu = s === 'script' && sec;
          return <div key={s} style={{position: 'absolute', left: 16, top: 20 + i * 90, width: 72, height: 72, borderRadius: 8, display: 'grid', placeItems: 'center', background: bu ? R.pembe : 'transparent'}}><Simge d={CIZIM[s]} boy={46} renk={bu ? '#fff' : R.soluk} /></div>;
        })}
      </div>
      {sec && (
        <div style={{position: 'absolute', left: lx, top: 0, bottom: 0, width: liste, background: R.kart, borderLeft: `2px solid ${R.cizgi}`, opacity: gir(f, script, 10)}}>
          <div style={{height: 84, display: 'flex', alignItems: 'center', padding: '0 20px 0 26px', fontFamily: YAZI, fontWeight: 500, fontSize: 40, color: R.yazi, borderBottom: `2px solid ${R.cizgi}`}}>
            Scriptler
            <span style={{marginLeft: 'auto', width: 60, height: 60, borderRadius: 8, display: 'grid', placeItems: 'center', background: f >= arti ? R.yesil : R.cizgi}}><Simge d={CIZIM.arti} boy={38} renk={f >= arti ? R.koyu : R.yazi} /></span>
          </div>
          {eklendi && <div style={{margin: '16px 14px', padding: '14px 18px', borderRadius: 6, background: 'rgba(249,36,114,.2)', borderLeft: `6px solid ${R.pembe}`, fontFamily: KOD, fontSize: 40, color: R.yazi, opacity: gir(f, ekle[2], 10), transform: `translateX(${(1 - gir(f, ekle[2], 12)) * 40}px)`}}>{dosya}.js</div>}
        </div>
      )}
      {(calistirGor || calistir < Infinity) && <div style={{position: 'absolute', left: lx - 104, top: 12, width: 88, height: 88, borderRadius: 10, display: 'grid', placeItems: 'center', background: f >= calistir ? R.yesil : R.cizgi}}><Simge d={CIZIM.calistir} boy={52} renk={f >= calistir ? R.koyu : R.yesil} dolu /></div>}
      {ekle && f >= ekle[0] && f < ekle[2] + 8 && (
        <div style={{position: 'absolute', left: menu + (lx - menu) / 2 - 360, top: h / 2 - 170, width: 720, height: 300, background: R.kart, border: `3px solid ${R.pembe}`, borderRadius: 10, boxSizing: 'border-box', padding: '34px 40px', opacity: arada(f, ekle[0], ekle[2], 8, 6)}}>
          <div style={{fontFamily: YAZI, fontWeight: 500, fontSize: 44, color: R.yazi}}>Yeni scriptin adı</div>
          <div style={{marginTop: 28, height: 100, background: R.koyu, border: `2px solid ${R.cizgi}`, borderRadius: 6, fontFamily: KOD, fontSize: 56, lineHeight: '96px', padding: '0 26px', color: R.yazi, boxSizing: 'border-box'}}>
            {f >= ekle[1] ? dosya.slice(0, Math.floor((f - ekle[1]) / 6) + 1) : ''}<span style={{opacity: Math.floor(f / 12) % 2 ? 0 : 1, color: R.pembe}}>|</span>
          </div>
        </div>
      )}
    </div>
  );
};

/** Numaralı iş kâğıdı: "iş listesi" benzetmesi. okuma: [madde (1'den), kare] */
export const Kagit: React.FC<{x: number; y: number; w: number; baslik: string; isler: [string, number][]; okuma?: [number, number][]; gir?: number}> = ({x, y, w, baslik, isler, okuma = [], gir: g0 = -99}) => {
  const f = useCurrentFrame();
  const g = yay(f, g0, 17);
  let aktif = 0, an = 0;
  okuma.forEach(([i, b]) => { if (f >= b) { aktif = i; an = b; } });
  const U = 96;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, g), transform: `translateY(${(1 - g) * 60}px) rotate(${-1.1 * g}deg)`, background: R.kagit, color: '#23241f', padding: '36px 44px 44px 44px', boxSizing: 'border-box', clipPath: 'polygon(0 0,calc(100% - 46px) 0,100% 46px,100% 100%,0 100%)'}}>
      <div style={{fontFamily: YAZI, fontWeight: 700, fontSize: 54, height: 80}}>{baslik}</div>
      <div style={{position: 'relative'}}>
        {aktif > 0 && <div style={{position: 'absolute', left: -20, right: -20, top: ((okuma[Math.max(0, okuma.findIndex(([i, b]) => i === aktif && b === an) - 1)]?.[0] ?? aktif) + (aktif - (okuma[Math.max(0, okuma.findIndex(([i, b]) => i === aktif && b === an) - 1)]?.[0] ?? aktif)) * gir(f, an, 10) - 1) * U, height: U, background: 'rgba(249,36,114,.18)'}} />}
        {isler.map(([yazi, b], i) => (
          <div key={i} style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 24, height: U, borderTop: '2px solid rgba(35,36,31,.16)', boxSizing: 'border-box', opacity: gir(f, b, 12)}}>
            <span style={{width: 56, height: 56, flex: 'none', background: i < aktif ? R.pembe : '#23241f', color: '#fff', display: 'grid', placeItems: 'center', fontFamily: PIKSEL, fontSize: 40}}>{i + 1}</span>
            <span style={{fontFamily: YAZI, fontWeight: 500, fontSize: 46, whiteSpace: 'nowrap'}}>{yazi}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/** Bir kişinin ya da Mappet'in tepkisi: üstte kim, altında konuşma balonu */
export const Tepki: React.FC<Kutucuk & {kim: 'oyuncu' | 'mappet'; ad: string; yazi: string; an: number; durum: 'dogru' | 'yanlis'; gir?: number}> = ({x, y, w, h, kim, ad, yazi, an, durum, gir: g0 = -99}) => {
  const f = useCurrentFrame();
  const g = gir(f, g0, 14), b = yay(f, an, 13), r = durum === 'dogru' ? R.yesil : R.pembe;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: R.kart, border: `2px solid ${R.cizgi}`, borderRadius: 10, boxSizing: 'border-box', opacity: g, transform: `translateY(${(1 - g) * 40}px)`}}>
      <div style={{position: 'absolute', left: 40, bottom: 34, width: 150, height: h - 200}}>
        {kim === 'oyuncu' ? <img src={oyuncu()} style={{position: 'absolute', bottom: 0, left: 0, width: 130, height: 260, imageRendering: 'pixelated'}} /> : <Kup x={70} y={h - 200 - 70} boy={130} ez={f > an && f < an + 20 ? Math.sin((f - an) / 3) * 0.12 : 0} />}
      </div>
      <div style={{position: 'absolute', left: 40, top: 28, fontFamily: YAZI, fontWeight: 600, fontSize: 46, color: R.yazi}}>{ad}</div>
      {f >= an && (
        <div style={{position: 'absolute', left: 220, right: 36, top: 120, padding: '26px 30px', background: r, color: durum === 'dogru' ? R.koyu : '#fff', borderRadius: '10px 10px 10px 0', fontFamily: YAZI, fontWeight: 600, fontSize: 46, lineHeight: 1.25, transformOrigin: '0 100%', transform: `scale(${Math.min(1.04, b)})`, opacity: Math.min(1, b)}}>{yazi}</div>
      )}
    </div>
  );
};

/** Değişken kutusu: önünde adı yazan, üstü açık kutu. deger: [kare, yazı | "oyuncu"] sırayla içine düşer */
export const Kutu: React.FC<{x: number; y: number; boy?: number; ad: string; deger: [number, string][]; gir?: number; r?: string; not?: string}> = ({x, y, boy = 340, ad, deger, gir: g0 = -99, r, not}) => {
  const f = useCurrentFrame();
  const g = yay(f, g0, 14), c = renk(r, R.turuncu);
  const icerik = (v: string) => (v === 'oyuncu'
    ? <img src={oyuncu()} style={{width: boy * 0.4, height: boy * 0.8, imageRendering: 'pixelated'}} />
    : <span style={{fontFamily: KOD, fontWeight: 700, fontSize: Math.min(boy * 0.3, (boy * 1.35) / v.length), color: /^-?[\d.]+$/.test(v) ? R.mor : R.sari, whiteSpace: 'nowrap'}}>{v}</span>);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: boy, height: boy * 1.35, opacity: Math.min(1, g), transform: `scale(${0.85 + 0.15 * g})`}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: boy * 0.62, height: boy * 0.16, background: R.koyu, border: `6px solid ${c}`, boxSizing: 'border-box'}} />
      {deger.map(([an, v], i) => {
        if (f < an) return null;
        const sonra = deger[i + 1]?.[0] ?? Infinity;
        const d = yay(f, an, 13), cik = f >= sonra ? gir(f, sonra, 9) : 0;
        if (cik >= 1) return null;
        const ic = v === 'oyuncu' ? 0.02 : 0.27;
        return <div key={i} style={{position: 'absolute', left: 0, right: 0, top: boy * (ic - (1 - d) * 0.7 - cik * 0.5), height: boy * 0.3, display: 'flex', justifyContent: 'center', opacity: (1 - cik) * Math.min(1, d * 2)}}>{icerik(v)}</div>;
      })}
      <div style={{position: 'absolute', left: 0, right: 0, top: boy * 0.74, bottom: 0, background: R.kart, border: `6px solid ${c}`, boxSizing: 'border-box', display: 'grid', placeItems: 'center', fontFamily: KOD, fontWeight: 700, fontSize: Math.min(boy * 0.34, (boy * 1.4) / ad.length), color: c}}>{ad}</div>
      {not && <div style={{position: 'absolute', left: -boy, right: -boy, top: boy * 1.35 + 16, textAlign: 'center', fontFamily: YAZI, fontWeight: 500, fontSize: 42, color: R.soluk}}>{not}</div>}
    </div>
  );
};

/** Tek satır kod ya da komut; parçaları sırayla açıklanır: [parça, etiket, kare, renk, 'ust' (etiket üstte)] */
export const Parcali: React.FC<{x: number; y: number; w: number; punto?: number; parcalar: [string, string?, number?, string?, 'ust'?][]; kod?: boolean; gir?: number}> = ({x, y, w, punto = 64, parcalar, kod, gir: g0 = -99}) => {
  const f = useCurrentFrame();
  const g = gir(f, g0, 14), harf = punto * 0.6, uz = parcalar.reduce((t, [p]) => t + p.length, 0) * harf;
  let sol = (w - uz) / 2, sira = 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: punto * 2.1, background: R.kart, border: `2px solid ${R.cizgi}`, borderRadius: 10, boxSizing: 'border-box', opacity: g}}>
      {parcalar.map(([p, et, an, r, ust], i) => {
        const L = sol; sol += p.length * harf;
        const a = et && an !== undefined ? gir(f, an, 12) : 0, c = renk(r, R.pembe), alt = et && !ust ? sira++ % 2 === 0 : true, G = p.trim().length * harf;
        return (
          <React.Fragment key={i}>
            <span style={{position: 'absolute', left: L, top: 0, height: punto * 2.1 - 4, lineHeight: `${punto * 2.1 - 4}px`, fontFamily: KOD, fontSize: punto, whiteSpace: 'pre', color: a > 0.3 && !kod ? c : R.yazi, fontVariantLigatures: 'none'}}>{kod ? <SatirYazi satir={p} /> : p}</span>
            {a > 0 && (
              <>
                <div style={{position: 'absolute', left: L - 4, top: ust ? punto * 0.28 : punto * 1.72, width: (G + 8) * a, height: 8, background: c}} />
                <div style={{position: 'absolute', left: L + G / 2 - 400, width: 800, top: ust ? -98 : punto * 2.1 + (alt ? 30 : 118), display: 'flex', justifyContent: 'center', opacity: a, transform: `translateY(${(1 - a) * -14}px)`}}><span style={{padding: '0 22px', lineHeight: '68px', background: c, color: c === R.pembe ? '#fff' : R.koyu, borderRadius: 7, fontFamily: YAZI, fontWeight: 600, fontSize: 42, whiteSpace: 'nowrap'}}>{et}</span></div>
                <div style={{position: 'absolute', left: L + G / 2 - 3, top: ust ? -30 : punto * 2.1, width: 6, height: (alt ? 30 : 118) * a, background: c}} />
              </>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

/** Yanlış satır ve altında doğrusu */
export const Duzelt: React.FC<{x: number; y: number; w: number; baslik: string; yanlis: string; dogru: string; an: number; duzelt: number; punto?: number}> = ({x, y, w, baslik, yanlis, dogru, an, duzelt, punto = 46}) => {
  const f = useCurrentFrame();
  if (f < an) return null;
  const g = gir(f, an, 14), d = gir(f, duzelt, 14);
  const satir = (s: string, ok: boolean) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 24, height: 92, padding: '0 28px', background: ok ? 'rgba(166,226,43,.13)' : 'rgba(249,36,114,.13)', borderLeft: `8px solid ${ok ? R.yesil : R.pembe}`, opacity: ok ? d : 1 - d * 0.45, transform: ok ? `translateY(${(1 - d) * -20}px)` : undefined, whiteSpace: 'pre', fontFamily: KOD, fontSize: punto, fontVariantLigatures: 'none'}}>
      <svg width={44} height={44} viewBox="0 0 12 12" stroke={ok ? R.yesil : R.pembe} strokeWidth={2.4} fill="none"><path d={ok ? 'M1.5 6.5L5 10L10.5 2.5' : 'M2 2L10 10M10 2L2 10'} /></svg>
      <span><SatirYazi satir={s} /></span>
    </div>
  );
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, background: R.kart, border: `2px solid ${R.cizgi}`, borderRadius: 10, boxSizing: 'border-box', padding: '20px 24px 24px', opacity: g, transform: `translateX(${(1 - g) * -50}px)`}}>
      <div style={{fontFamily: YAZI, fontWeight: 600, fontSize: 44, color: R.yazi, marginBottom: 14}}>{baslik}</div>
      {satir(yanlis, false)}{satir(dogru, true)}
    </div>
  );
};

/** Altta duran hata mesajı ve Türkçesi; coz karesinde yeşile döner */
export const HataMesaji: React.FC<{x: number; y: number; w: number; yazi: string; turkce?: string; an: number; cevir?: number; coz?: number}> = ({x, y, w, yazi, turkce, an, cevir = Infinity, coz = Infinity}) => {
  const f = useCurrentFrame();
  if (f < an) return null;
  const g = gir(f, an, 12), c = gir(f, cevir, 14), ok = f >= coz;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 190, boxSizing: 'border-box', padding: '20px 34px', background: ok ? 'rgba(166,226,43,.14)' : 'rgba(255,85,85,.16)', borderLeft: `12px solid ${ok ? R.yesil : R.kirmizi}`, borderRadius: '0 10px 10px 0', opacity: g, transform: `translateY(${(1 - g) * 40}px)`}}>
      <div style={{fontFamily: KOD, fontSize: 52, lineHeight: '74px', color: ok ? R.soluk : '#ff9a9a', textDecoration: ok ? 'line-through' : 'none', whiteSpace: 'pre'}}>{yazi}</div>
      <div style={{fontFamily: YAZI, fontWeight: 600, fontSize: 52, lineHeight: '74px', color: '#fff', opacity: c, transform: `translateX(${(1 - c) * -30}px)`}}>{ok ? 'Düzeldi.' : turkce}</div>
    </div>
  );
};

/** Sitedeki yeşil Çalıştır düğmesi; `bas` karelerinde basılır */
export const Dugme: React.FC<{x: number; y: number; w?: number; yazi?: string; bas: number[]}> = ({x, y, w = 330, yazi = 'Çalıştır', bas}) => {
  const f = useCurrentFrame(), b = Math.max(0, ...bas.map((k) => ara(f, [k - 3, k, k + 6, k + 12], [0, 1, 1, 0])));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 104, borderRadius: 10, background: b > 0.5 ? '#c6f55c' : R.yesil, color: '#1c2408', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, fontFamily: YAZI, fontWeight: 600, fontSize: 50, transform: `scale(${1 - b * 0.07})`, boxShadow: `inset 0 ${-8 + b * 8}px 0 rgba(0,0,0,.18)`}}>
      <svg width={40} height={44} viewBox="0 0 12 13" fill="currentColor"><path d="M1 0l11 6.5L1 13z" /></svg>{yazi}
    </div>
  );
};

/** Küp küp kutlama: x, y noktasından saçılır */
export const Kutlama: React.FC<{x: number; y: number; an: number; adet?: number}> = ({x, y, an, adet = 46}) => {
  const f = useCurrentFrame() - an;
  if (f < 0 || f > 60) return null;
  return (
    <>
      {Array.from({length: adet}, (_, i) => {
        const h = (n: number) => { const v = Math.sin((i + 1) * n) * 43758.5453; return v - Math.floor(v); };
        const a = -Math.PI * (0.08 + 0.84 * h(12.9)), v = 14 + 22 * h(78.2), b = 14 + Math.round(h(37.7) * 4) * 6, t = f * 0.92;
        const X = x + Math.cos(a) * v * t * 1.25, Y = y + Math.sin(a) * v * t + 0.62 * t * t;
        return <div key={i} style={{position: 'absolute', left: X, top: Y, width: b, height: b, background: [R.pembe, R.yesil, R.sari, R.mavi, R.turuncu][i % 5], transform: `rotate(${(h(5.3) - 0.5) * f * 14}deg)`, opacity: ara(f, [0, 2, 44, 60], [0, 1, 1, 0]), boxShadow: 'inset 4px 4px 0 rgba(255,255,255,.3), inset -4px -4px 0 rgba(0,0,0,.25)'}} />;
      })}
    </>
  );
};
