import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {PIKSEL, R, RENK_KODU, YAZI} from '../tema';
import {gir} from '../zaman';
import {Dunya, DunyaProps, simge, ucVar} from './Dunya';
import {esya, kalp, kapi, koylu, manzara, MH, MW, oyuncu, sandik, ZEMIN_Y} from './piksel';

/** "§aYeşil §cKırmızı" yazısını renkli parçalara böler. */
export const Renkli: React.FC<{metin: string; varsayilan?: string; golge?: number}> = ({metin, varsayilan = '#ffffff', golge = 3}) => {
  let renk = varsayilan;
  return (
    <>
      {metin.split(/(§.)/).map((p, i) => {
        if (/^§.$/.test(p)) { renk = RENK_KODU[p[1]] ?? renk; return null; }
        return p ? <span key={i} style={{color: renk, textShadow: `${golge}px ${golge}px 0 rgba(0,0,0,.55)`}}>{p}</span> : null;
      })}
    </>
  );
};

export type OyunProps = DunyaProps & {
  x: number; y: number; w: number; h: number;
  /** [kare, yazı] */
  sohbet?: [number, string][];
  /** Sohbet kutusuna yazılan komut: [başlangıç, yazı, enter karesi] */
  yazilan?: [number, string, number];
  aksiyon?: [number, string, number?][];
  baslik?: [number, string, number?];
  /** Can (20 üstünden) */
  can?: number;
  /** Açlık (20 üstünden) */
  tok?: number;
  /** Çubuktaki eşyalar: [yuva, eşya, kare, adet?] */
  esyalar?: [number, string, number, number?][];
  secili?: number;
  /** Oyuncunun yükselişi, manzara pikseli */
  yukseklik?: number;
  oyuncuX?: number;
  cerceve?: boolean;
  ad?: string;
  /** Manzaradaki varlıklar */
  varlik?: {tur: 'koylu' | 'kapi' | 'sandik'; x: number; bas?: number; ac?: number; unlem?: number}[];
  oyuncuGizli?: boolean;
  /** Arayüz ölçeği; verilmezse genişliğe göre */
  olcek?: number;
  /** Karartma 0..1 */
  karart?: number;
  children?: React.ReactNode;
};

const px: React.CSSProperties = {imageRendering: 'pixelated', position: 'absolute'};

export const Oyun: React.FC<OyunProps> = ({x, y, w, h, sohbet = [], yazilan, aksiyon = [], baslik, can = 20, esyalar = [], secili = 0, yukseklik = 0, oyuncuX = 96, cerceve = true, ad, varlik = [], oyuncuGizli, olcek, karart = 0, tok = 20, children, ...uc}) => {
  const uclu = ucVar();
  const f = useCurrentFrame();
  const ust = cerceve ? 56 : 0;
  const ih = h - ust;
  const k = Math.max(w / MW, ih / MH); // bir manzara pikseli kaç ekran pikseli
  const mx = (w - MW * k) / 2;
  const my = ih - MH * k;
  const u = olcek ?? Math.min(w / 960, 1.35); // arayüz ölçeği
  const punto = 34 * u;
  const satirH = 46 * u;
  const cubukW = 9 * 62 * u;
  const cubukX = (w - cubukW) / 2;
  const cubukY = ih - 62 * u - 10 * u;
  const nefes = Math.sin(f / 22) * 0.35;
  const aks = [...aksiyon].reverse().find(([b, , s]) => f >= b && f < (s ?? Infinity) + 6);
  const gorunen = sohbet.filter(([b]) => f >= b);
  const yaziyor = yazilan && f >= yazilan[0] && f < yazilan[2];

  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: cerceve ? 10 : 0, overflow: 'hidden', border: cerceve ? `2px solid ${R.cizgi}` : undefined, boxSizing: 'border-box', background: R.kart}}>
      {cerceve && (
        <div style={{height: ust, boxSizing: 'border-box', borderBottom: `2px solid ${R.cizgi}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 22px', fontFamily: YAZI, fontSize: 26, color: R.soluk}}>
          <span style={{width: 14, height: 14, background: R.yesil}} />
          <span style={{color: R.yazi}}>{ad ?? 'Oyun'}</span>
          <span style={{marginLeft: 'auto'}}>canlandırma</span>
        </div>
      )}
      <div style={{position: 'absolute', left: 0, top: ust, width: w, height: ih, overflow: 'hidden'}}>
        {uclu ? <Dunya w={w} h={ih} {...uc} elde={uc.elde ?? esyalar.filter((e) => e[0] === secili).map((e) => [e[2], e[1]])} /> : <>
        <img src={manzara()} style={{...px, left: mx, top: my, width: MW * k, height: MH * k}} />
        {varlik.map((v, i) => {
          const g = gir(f, v.bas ?? -99, 10), acik = v.ac !== undefined && f >= v.ac;
          const [src, gw, gh] = v.tur === 'koylu' ? [koylu(), 16, 32] : v.tur === 'kapi' ? [kapi(acik), 48, 48] : [sandik(acik), 16, 20];
          return (
            <React.Fragment key={i}>
              <img src={src} style={{...px, left: mx + (v.x - gw / 2) * k, top: my + (ZEMIN_Y + 2 - gh * (v.tur === 'sandik' ? 0.8 : 1)) * k, width: gw * k * (v.tur === 'sandik' ? 0.8 : 1), height: gh * k * (v.tur === 'sandik' ? 0.8 : 1), opacity: g}} />
              {v.unlem !== undefined && f >= v.unlem && <div style={{position: 'absolute', left: mx + (v.x - 6) * k, width: 12 * k, top: my + (ZEMIN_Y - 48 - Math.abs(Math.sin((f - v.unlem) / 7)) * 3) * k, textAlign: 'center', fontFamily: PIKSEL, fontWeight: 700, fontSize: 17 * k, lineHeight: `${16 * k}px`, color: '#ffd23e', textShadow: `${k * 0.7}px ${k * 0.7}px 0 #6b4a00`}}>!</div>}
            </React.Fragment>
          );
        })}
        {!oyuncuGizli && <div style={{position: 'absolute', left: mx + (oyuncuX - 7) * k, top: my + (ZEMIN_Y + 1) * k, width: 14 * k, height: 2 * k, background: 'rgba(0,0,0,.25)', opacity: Math.max(0.2, 1 - yukseklik / 30)}} />}
        {!oyuncuGizli && <img src={oyuncu()} style={{...px, left: mx + (oyuncuX - 8) * k, top: my + (ZEMIN_Y + 2 - 32 - yukseklik) * k + nefes * k * 0.3, width: 16 * k, height: 32 * k}} />}
        </>}
        {children}
        {karart > 0 && <div style={{position: 'absolute', inset: 0, background: '#14150f', opacity: karart}} />}

        {!cerceve && <span style={{position: 'absolute', left: 22, top: 18, padding: '4px 14px', background: 'rgba(20,21,15,.7)', color: '#d9dacf', fontFamily: YAZI, fontSize: 26, borderRadius: 6}}>canlandırma</span>}
        {/* Kalpler ve eşya çubuğu */}
        {Array.from({length: 10}, (_, i) => (
          <React.Fragment key={i}>
            <img src={kalp(can >= i * 2 + 2 ? 'dolu' : can > i * 2 ? 'yarim' : 'bos')} style={{...px, left: cubukX + i * 25 * u, top: cubukY - (uclu ? 46 : 32) * u, width: 25 * u, height: 22 * u}} />
            {uclu && <img src={simge(tok >= i * 2 + 2 ? 'but' : tok > i * 2 ? 'yarimbut' : 'bosbut')} style={{...px, left: cubukX + cubukW - (i + 1) * 25 * u, top: cubukY - 48 * u, width: 25 * u, height: 25 * u}} />}
          </React.Fragment>
        ))}
        {uclu && <div style={{position: 'absolute', left: cubukX, top: cubukY - 16 * u, width: cubukW, height: 9 * u, background: 'rgba(12,14,8,.75)'}}><div style={{width: '38%', height: '100%', background: '#8ede3c', boxShadow: `inset 0 ${-3 * u}px 0 rgba(0,0,0,.25)`}} /></div>}
        <div style={{position: 'absolute', left: cubukX, top: cubukY, width: cubukW, height: 62 * u, background: 'rgba(20,20,18,.62)', border: `${3 * u}px solid rgba(10,10,8,.8)`, boxSizing: 'border-box'}} />
        {Array.from({length: 9}, (_, i) => (
          <div key={i} style={{position: 'absolute', left: cubukX + i * 62 * u, top: cubukY, width: 62 * u, height: 62 * u, boxSizing: 'border-box', border: i === secili ? `${5 * u}px solid #f4f4ee` : `${2 * u}px solid rgba(255,255,255,.16)`}} />
        ))}
        {esyalar.map(([yuva, ad2, b, adet], i) => {
          if (f < b) return null;
          const g = gir(f, b, 14);
          return (
            <React.Fragment key={i}>
              <img src={(uclu && simge(ad2)) || esya(ad2)} style={{...px, left: cubukX + yuva * 62 * u + 9 * u, top: cubukY + 9 * u - (1 - g) * 120 * u, width: 44 * u, height: 44 * u, opacity: g}} />
              {adet && adet > 1 && <span style={{position: 'absolute', left: cubukX + yuva * 62 * u, width: 56 * u, top: cubukY + 26 * u, textAlign: 'right', fontFamily: PIKSEL, fontSize: 30 * u, color: '#fff', textShadow: '2px 2px 0 #000', opacity: g}}>{adet}</span>}
            </React.Fragment>
          );
        })}

        {/* Sohbet */}
        <div style={{position: 'absolute', left: 0, bottom: (uclu ? 134 : 118) * u + (yaziyor ? satirH : 0), width: w * 0.86}}>
          {gorunen.slice(-7).map(([b, metin], i) => {
            const g = gir(f, b, 8);
            return (
              <div key={`${b}-${i}`} style={{fontFamily: PIKSEL, fontSize: punto, height: satirH * g, lineHeight: `${satirH}px`, padding: `0 ${16 * u}px`, background: 'rgba(0,0,0,.46)', whiteSpace: 'nowrap', overflow: 'hidden', opacity: g}}>
                <Renkli metin={metin} />
              </div>
            );
          })}
        </div>
        {yaziyor && (
          <div style={{position: 'absolute', left: 8 * u, right: 8 * u, bottom: (uclu ? 134 : 118) * u - 4, height: satirH, lineHeight: `${satirH}px`, padding: `0 ${10 * u}px`, background: 'rgba(0,0,0,.72)', fontFamily: PIKSEL, fontSize: punto, color: '#fff', whiteSpace: 'pre'}}>
            {yazilan![1].slice(0, Math.floor((f - yazilan![0]) / 1.4))}
            <span style={{opacity: Math.floor(f / 10) % 2 ? 0 : 1}}>_</span>
          </div>
        )}

        {/* Aksiyon çubuğu ve başlık */}
        {aks && (
          <div style={{position: 'absolute', left: 0, right: 0, top: cubukY - 92 * u, textAlign: 'center', fontFamily: PIKSEL, fontSize: 38 * u, opacity: gir(f, aks[0], 6) * (aks[2] ? 1 - gir(f, aks[2], 6) : 1)}}>
            <Renkli metin={aks[1]} />
          </div>
        )}
        {baslik && f >= baslik[0] && (
          <div style={{position: 'absolute', left: 0, right: 0, top: ih * 0.2, textAlign: 'center', fontFamily: PIKSEL, fontSize: 84 * u, transform: `scale(${interpolate(gir(f, baslik[0], 12), [0, 1], [1.25, 1])})`, opacity: gir(f, baslik[0], 8) * (baslik[2] ? 1 - gir(f, baslik[2], 8) : 1)}}>
            <Renkli metin={baslik[1]} golge={6} />
          </div>
        )}
      </div>
    </div>
  );
};
