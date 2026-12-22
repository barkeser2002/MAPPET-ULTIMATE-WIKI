import React, {useMemo} from 'react';
import {useCurrentFrame} from 'remotion';
import {KOD, R, renk, YAZI} from '../tema';
import {ara, arada, gir} from '../zaman';

const ANAHTAR = new Set(['return', 'if', 'else', 'for', 'while', 'new', 'typeof', 'try', 'catch', 'break', 'continue', 'in', 'delete', 'throw', 'switch', 'case']);
const IKINCIL = new Set(['function', 'var', 'Math', 'JSON', 'mappet']);

export type Jeton = {y: string; r: string};

/** Site ve oyun içi editörle aynı renk mantığı: ES5'e yetecek kadar basit bir ayırıcı. */
export const jetonla = (satir: string): Jeton[] => {
  const cikti: Jeton[] = [];
  const re = /(\/\/.*$)|("(?:[^"\\]|\\.)*"?|'(?:[^'\\]|\\.)*'?)|(\b\d+(?:\.\d+)?\b)|([\p{L}_$][\p{L}\p{N}_$]*)|(\s+)|(.)/gu;
  let m: RegExpExecArray | null;
  while ((m = re.exec(satir))) {
    const [y, yorum, dizi, sayi, ad] = m;
    let r = R.yazi;
    if (yorum) r = R.yorum;
    else if (dizi) r = R.sari;
    else if (sayi || y === 'true' || y === 'false' || y === 'null') r = R.mor;
    else if (ad) {
      if (ANAHTAR.has(y)) r = R.pembe;
      else if (IKINCIL.has(y)) r = R.mavi;
      else if (y === 'this' || y === 'arguments') r = R.turuncu;
      else if (satir[m.index + y.length] === '(') r = R.yesil;
    }
    cikti.push({y, r});
  }
  return cikti;
};

export const SatirYazi: React.FC<{satir: string}> = ({satir}) => <>{jetonla(satir).map((j, i) => <span key={i} style={{color: j.r}}>{j.y}</span>)}</>;

/** Pembe küp: logodaki nokta. Mappet'in o an okuduğu yeri gösterir. */
export const Kup: React.FC<{x: number; y: number; boy: number; don?: number; ez?: number; r?: string}> = ({x, y, boy, don = 0, ez = 0, r = R.pembe}) => (
  <div style={{
    position: 'absolute', left: x - boy / 2, top: y - boy / 2, width: boy, height: boy, background: r,
    transform: `rotate(${don}deg) scale(${1 + ez * 0.25}, ${1 - ez * 0.25})`,
    boxShadow: `inset ${boy / 8}px ${boy / 8}px 0 rgba(255,255,255,.28), inset ${-boy / 8}px ${-boy / 8}px 0 rgba(0,0,0,.3)`,
  }} />
);

type Is = {tip: 'ayni' | 'degis' | 'ekle' | 'sil'; eski: string; yeni: string; bas: number; son: number; on: number; art: number};
type Surum = {an: number; kod: string[]; isler: Is[]; bitis: number; temizle: boolean};

/** İki kod sürümünü satır satır eşler ve değişiklikleri sırayla yazılacak işlere çevirir. */
const fark = (a: string[], b: string[], an: number, hiz: number): Surum => {
  if (!b.length) return {an, kod: b, temizle: true, bitis: an + 6, isler: a.map((s) => ({tip: 'sil', eski: s, yeni: '', bas: an, son: an + 1, on: 0, art: 0}))};
  const L = Array.from({length: a.length + 1}, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const isler: Is[] = [];
  let t = an, i = 0, j = 0;
  let sil: string[] = [], ekle: string[] = [];
  const bosalt = () => {
    for (let k = 0; k < Math.max(sil.length, ekle.length); k++) {
      const e = sil[k], y = ekle[k];
      if (e !== undefined && y !== undefined) {
        let on = 0, art = 0;
        while (on < Math.min(e.length, y.length) && e[on] === y[on]) on++;
        while (art < Math.min(e.length, y.length) - on && e[e.length - 1 - art] === y[y.length - 1 - art]) art++;
        const s = Math.ceil((e.length - on - art) * 0.9 + (y.length - on - art) * hiz + 5);
        isler.push({tip: 'degis', eski: e, yeni: y, bas: t, son: t + s, on, art}); t += s;
      } else if (y !== undefined) {
        const s = Math.ceil(y.trim().length * hiz + 5);
        isler.push({tip: 'ekle', eski: '', yeni: y, bas: t, son: t + s, on: y.length - y.trimStart().length, art: 0}); t += s;
      } else { isler.push({tip: 'sil', eski: e, yeni: '', bas: t, son: t + 7, on: 0, art: 0}); t += 7; }
    }
    sil = []; ekle = [];
  };
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) { bosalt(); isler.push({tip: 'ayni', eski: a[i], yeni: b[j], bas: an, son: an, on: 0, art: 0}); i++; j++; }
    else if (j < b.length && (i >= a.length || L[i][j + 1] >= L[i + 1][j])) ekle.push(b[j++]);
    else sil.push(a[i++]);
  }
  bosalt();
  return {an, kod: b, isler, bitis: t, temizle: false};
};

/** Bir sürüm değişiminin yazılmasının biteceği kare; efekt ve süre hesabı da bunu kullanır. */
export const surumler = (kod: string[], degis: [number, string[], number?][] = [], hiz = 1.4): Surum[] => {
  const v: Surum[] = [];
  let once = kod;
  for (const [an, yeni, h] of degis) { const s = fark(once, yeni, an, h ?? hiz); v.push(s); once = yeni; }
  return v;
};

export type Isaret = {metin: string; satir?: number; kacinci?: number; bas: number; son?: number; renk?: string; etiket?: string; yer?: 'alt' | 'ust' | 'sag'};
export type EditorProps = {
  x: number; y: number; w: number; h?: number; punto?: number; dosya?: string;
  kod?: string[];
  /** [kare, yeni kod, karakter başına kare]: fark yazılarak uygulanır; [] hepsini seçip siler */
  degis?: [number, string[], number?][];
  hiz?: number;
  /** [satırlar (1'den), baş, son] */
  odak?: [number[], number, number?][];
  isaret?: Isaret[];
  /** Pembe küpün okuduğu satırlar: [satır, kare] */
  okuma?: [number, number][];
  okumaSon?: number;
  hata?: [satir: number, bas: number, son?: number];
  /** Satır aralığını boyar: [ilk, son, baş, bitiş, renk] */
  blok?: [number, number, number, number?, string?][];
};

export const UST = 58;
/** Ölçüler; Editor ile fare imleci aynı hesabı kullanır. */
const olcu = ({w, h, punto, kod = [], degis}: Pick<EditorProps, 'w' | 'h' | 'punto' | 'kod' | 'degis'>) => {
  const hepsi = [kod, ...(degis ?? []).map((d) => d[1])];
  const enUzun = Math.max(12, ...hepsi.flat().map((s) => s.length)), enCok = Math.max(1, ...hepsi.map((k) => k.length));
  const pw = (w - 110) / (0.6 * enUzun + 1.3), ph = h ? (h - UST - 40) / (enCok * 1.62) : 64;
  const P = Math.floor(punto ?? Math.min(66, pw, Math.max(ph, 42))), harf = P * 0.6;
  return {P, sh: Math.round(P * 1.62), harf, sol: 62 + Math.ceil(harf * 2) + 20, enCok};
};
/** "satır:metin" yazan yerin ekrandaki ortası (kaymayan editörler için) */
export const kodYeri = (e: EditorProps, satir: number, metin: string): [number, number] => {
  const {sh, harf, sol} = olcu(e);
  const s = [e.kod ?? [], ...(e.degis ?? []).map((d) => d[1])].map((k) => k[satir - 1]).find((q) => q?.includes(metin));
  if (s === undefined) throw new Error(`fare: ${satir}. satırda "${metin}" yok`);
  return [e.x + 2 + sol + (s.indexOf(metin) + metin.length / 2) * harf, e.y + 2 + UST + 16 + (satir - 0.42) * sh];
};

export const Editor: React.FC<EditorProps> = ({x, y, w, h, punto, dosya = 'ilk.js', kod = [], degis, hiz = 1.4, odak = [], isaret = [], okuma = [], okumaSon = Infinity, hata, blok = []}) => {
  const f = useCurrentFrame();
  const v = useMemo(() => surumler(kod, degis, hiz), [kod, degis, hiz]);
  const {P, sh, harf, sol, enCok} = olcu({w, h, punto, kod, degis});
  const H = h ?? UST + 40 + enCok * sh;
  const alan = H - UST - 4;

  let s: Surum | undefined;
  for (const q of v) if (f >= q.an) s = q;
  const satirlar: {metin: string; g: number; no: number; imlec?: number}[] = [];
  let no = 0;
  if (!s) kod.forEach((m) => satirlar.push({metin: m, g: 1, no: ++no}));
  else for (const i of s.isler) {
    if (i.tip === 'ayni') { satirlar.push({metin: i.yeni, g: 1, no: ++no}); continue; }
    if (i.tip === 'sil') { const g = s.temizle ? 0 : 1 - gir(f, i.bas, 7); if (g > 0) satirlar.push({metin: i.eski, g, no: 0}); continue; }
    if (i.tip === 'ekle') {
      ++no;
      if (f < i.bas) continue;
      const kac = Math.min(i.yeni.length, i.on + Math.floor((f - i.bas) / hiz));
      satirlar.push({metin: i.yeni.slice(0, kac), g: gir(f, i.bas, 5), no, imlec: f < i.son + 6 ? kac : undefined}); continue;
    }
    ++no;
    const silinecek = i.eski.length - i.on - i.art, yazilacak = i.yeni.length - i.on - i.art, st = silinecek * 0.9;
    let metin = i.eski, imlec: number | undefined;
    if (f >= i.bas) {
      if (f < i.bas + st) { const kal = silinecek - Math.floor((f - i.bas) / 0.9); metin = i.eski.slice(0, i.on + kal) + i.eski.slice(i.eski.length - i.art); imlec = i.on + kal; }
      else { const n = Math.min(yazilacak, Math.floor((f - i.bas - st) / hiz)); metin = i.yeni.slice(0, i.on + n) + i.yeni.slice(i.yeni.length - i.art); imlec = f < i.son + 6 ? i.on + n : undefined; }
    }
    satirlar.push({metin, g: 1, no, imlec});
  }
  const ys: number[] = [];
  let top = 0;
  for (const q of satirlar) { ys.push(top); top += q.g * sh; }
  const yeri = (n: number) => { const i = satirlar.findIndex((q) => q.no === n); return i < 0 ? top : ys[i]; };

  // Kod alana sığmıyorsa ilgilenilen satıra kayar.
  let kay = 0;
  const toplamH = enCok * sh + 28;
  if (toplamH > alan) {
    const hedef: [number, number][] = [];
    v.forEach((q) => { let n = 0; q.isler.forEach((i) => { if (i.tip !== 'sil') n++; if (i.tip === 'ekle' || i.tip === 'degis') hedef.push([i.bas, n]); }); });
    odak.forEach(([l, b]) => hedef.push([b - 10, (Math.min(...l) + Math.max(...l)) / 2]));
    okuma.forEach(([l, b]) => hedef.push([b - 4, l]));
    blok.forEach(([a, b, t]) => hedef.push([t - 10, (a + b) / 2]));
    isaret.forEach((m) => { if (m.satir) hedef.push([m.bas - 10, m.satir]); });
    if (hata) hedef.push([hata[1] - 10, hata[0]]);
    hedef.sort((a, b) => a[0] - b[0]);
    const sinir = (q: number) => Math.max(0, Math.min(q, toplamH - alan));
    let hangi = 0;
    for (const [t, l] of hedef) {
      const Y = (l - 1) * sh;
      const rahat = Y > hangi + sh * 0.8 && Y < hangi + alan - sh * 2.4;
      const yeni = rahat ? hangi : sinir(Y - alan * 0.42);
      if (f >= t) kay += (yeni - kay) * gir(f, t, 16);
      hangi = yeni;
    }
  }

  const isik = (n: number) => odak.reduce((e, [l, b, so]) => (l.includes(n) ? e : Math.min(e, 1 - arada(f, b - 6, so ? so - 6 : Infinity, 12, 12) * 0.74)), 1);

  let kupY: number | null = null, kupEz = 0;
  if (okuma.length && f >= okuma[0][1] && f < okumaSon) {
    let i = okuma.length - 1;
    while (i > 0 && f < okuma[i][1]) i--;
    const [l, b] = okuma[i], o = i > 0 ? okuma[i - 1][0] : l, g = i > 0 ? gir(f, b, 9) : 1;
    kupY = yeri(o) + (yeri(l) - yeri(o)) * g;
    kupEz = i > 0 ? Math.sin(Math.min(1, (f - b) / 9) * Math.PI) * -0.6 : 0;
  }
  const secim = v.find((q) => q.temizle && f >= q.an - 14 && f < q.an);

  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: H, background: R.kart, border: `2px solid ${R.cizgi}`, borderRadius: 10, boxSizing: 'border-box'}}>
      <div style={{height: UST - 2, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 14, padding: '0 22px', borderBottom: `2px solid ${R.cizgi}`, fontFamily: YAZI, fontSize: 28, color: R.yazi}}>
        <span style={{width: 14, height: 14, background: R.pembe}} />{dosya}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: UST, height: alan, overflow: toplamH > alan ? 'hidden' : 'visible', borderRadius: '0 0 10px 10px'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 16 - kay}}>
          {blok.map(([a, b, t, so, r], i) => {
            const g = arada(f, t, so, 14, 8);
            return g > 0 ? <div key={i} style={{position: 'absolute', left: 14, right: 14, top: yeri(a), height: (yeri(b) - yeri(a) + sh) * gir(f, t, 16), background: renk(r, R.turuncu), opacity: g * 0.17, borderRadius: 6}} /> : null;
          })}
          {hata && f >= hata[1] && f < (hata[2] ?? Infinity) && <div style={{position: 'absolute', left: 0, right: 0, top: yeri(hata[0]), height: sh, background: 'rgba(255,85,85,.26)', borderLeft: `8px solid ${R.kirmizi}`, boxSizing: 'border-box', opacity: gir(f, hata[1], 8)}} />}
          {kupY !== null && <div style={{position: 'absolute', left: 0, right: 0, top: kupY, height: sh, background: 'rgba(249,36,114,.17)'}} />}
          {kupY !== null && <Kup x={34} y={kupY + sh / 2} boy={28} ez={kupEz} />}
          {satirlar.map((q, i) => (
            <div key={i} style={{position: 'absolute', top: ys[i], left: 0, right: 0, height: sh, lineHeight: `${sh}px`, fontFamily: KOD, fontSize: P, fontVariantLigatures: 'none', whiteSpace: 'pre', opacity: isik(q.no) * Math.min(1, q.g + 0.2)}}>
              <span style={{position: 'absolute', left: 54, width: sol - 54 - 22, textAlign: 'right', color: '#86877c', fontSize: P * 0.7}}>{q.no || ''}</span>
              {secim && <span style={{position: 'absolute', left: sol, top: 4, height: sh - 8, width: q.metin.length * harf * gir(f, secim.an - 14, 8), background: 'rgba(103,216,239,.36)'}} />}
              <span style={{position: 'absolute', left: sol}}><SatirYazi satir={q.metin} /></span>
              {q.imlec !== undefined && <span style={{position: 'absolute', left: sol + q.imlec * harf, top: sh * 0.17, width: 4, height: sh * 0.66, background: R.yazi}} />}
            </div>
          ))}
          {isaret.map((m, i) => {
            const son = m.son ?? Infinity;
            if (f < m.bas || f > son + 8) return null;
            const idx = satirlar.findIndex((q) => (m.satir ? q.no === m.satir : true) && q.metin.includes(m.metin));
            if (idx < 0) return null;
            let sut = satirlar[idx].metin.indexOf(m.metin);
            for (let k = 1; k < (m.kacinci ?? 1); k++) sut = satirlar[idx].metin.indexOf(m.metin, sut + 1);
            const g = arada(f, m.bas, son, 12, 8), r = renk(m.renk), L = sol + sut * harf - 8, G = m.metin.length * harf + 16, T = ys[idx] + 3;
            const yer = m.yer ?? 'alt', e = gir(f, m.bas + 5, 12);
            const et: React.CSSProperties = yer === 'sag' ? {left: L + G + 24, top: T + (sh - 62) / 2 - 3} : yer === 'alt' ? {left: L, top: T + sh + 4} : {left: L, top: T - 70};
            return (
              <React.Fragment key={i}>
                <div style={{position: 'absolute', left: L, top: T, width: G * g, height: sh - 6, border: `4px solid ${r}`, borderRadius: 7, boxSizing: 'border-box', opacity: g}} />
                {m.etiket && <div style={{position: 'absolute', ...et, zIndex: 5, padding: '0 20px', background: r, color: r === R.pembe ? '#fff' : R.koyu, fontFamily: YAZI, fontWeight: 600, fontSize: 38, lineHeight: '60px', borderRadius: 7, whiteSpace: 'nowrap', opacity: e * g, transform: `translateY(${(1 - e) * (yer === 'ust' ? 14 : -14)}px)`}}>{m.etiket}</div>}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};
void ara;
