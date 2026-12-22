import {Player, PlayerRef} from '@remotion/player';
import React, {useMemo} from 'react';
import {createRoot, Root} from 'react-dom/client';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {cozulmus, Katmanlar} from '../Katmanlar';
import {kur3b} from '../parca/Dunya';
import {R, YAZI, yaziYukle} from '../tema';
import {FPS, gir, Sahne as RSahne, SahneBaglam} from '../zaman';
import {odaklar} from './odak';
import type {Parca} from './tur';

type CizimProps = {s: RSahne; /** Dik ekranda tuvalin yüksekliği (genişlik 1080) */ dik?: number};
const Cizim: React.FC<CizimProps> = ({s, dik}) => {
  // Telefonda tam ekran oyun görüntüsü kameraya takılmaz, bütün alanı kaplar
  const [arka, on] = useMemo(() => {
    const tam = (k: any) => k.t === 'oyun' && (k.w ?? 1920) >= 1900; if (!dik || !s.gorsel.some(tam)) return [null, s];
    return [{...s, gorsel: s.gorsel.filter(tam).map((k: any) => ({...k, x: 0, y: 0, w: 1080, h: dik}))} as RSahne, {...s, gorsel: s.gorsel.filter((k) => !tam(k))} as RSahne];
  }, [s, dik]);
  const ciz = (x: RSahne) => <SahneBaglam.Provider value={x}><Katmanlar /></SahneBaglam.Provider>;
  return <AbsoluteFill style={{overflow: 'hidden', fontFamily: YAZI, color: R.yazi}}>{arka && ciz(arka)}{dik ? <Dik s={on} h={dik}>{ciz(on)}</Dik> : ciz(on)}</AbsoluteFill>;
};
/** Telefon: kamera o an anlatılan parçayı izler */
const Dik: React.FC<{s: RSahne; h: number; children: React.ReactNode}> = ({s, h, children}) => {
  const f = useCurrentFrame(), l = useMemo(() => odaklar(cozulmus(s), s.sure, h / 1080), [s, h]);
  let [, x, y, w] = l[0];
  l.slice(1).forEach(([b, kx, ky, kw]) => { const q = gir(f, b - 4, 20); x += (kx - x) * q; y += (ky - y) * q; w += (kw - w) * q; });
  const z = Math.min(1080 / w, 1.5);
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${540 - x * z}px, ${h / 2 - y * z}px) scale(${z})`, transformOrigin: '0 0'}}>{children}</div>;
};

/** Sayfanın üstünde oynayan canlandırma. Kareyi anlatımın saati belirler. */
export class Perde {
  private kok: Root; private ref = React.createRef<PlayerRef>(); private son = -1;
  constructor(kutu: HTMLElement) { this.kok = createRoot(kutu); }
  static async hazirla(taban: string, surum: string) {
    await yaziYukle((a) => `${taban}yazi/${a}`).catch(() => {});
    const w = window as any;
    if (w.BootSahne3b?.modul) try {
      const m = await w.BootSahne3b.modul(new URL('../../', taban).href, surum); let v: boolean | undefined;
      kur3b({Cizer: m.Dunya3b, destekli: () => (v ??= w.BootSahne3b.uygun()), piksel: (id: string) => w.BootSimge.piksel(id)});
    } catch { /* 3B yoksa düz görünüm */ }
  }
  ac(p: Parca, dik?: number) {
    const s: RSahne = {ad: p.ad, bas: 0, sure: Math.round(p.sure * FPS), gorsel: p.perde!.gorsel, kamera: p.perde!.kamera, cumleler: p.cumleler}, dar = p.perde!.yer === 'yan';
    this.son = -1;
    this.kok.render(<Player key={p.ad} ref={this.ref} component={Cizim as React.FC<any>} inputProps={{s, dik}} durationInFrames={s.sure + 1} fps={FPS} compositionWidth={dik ? 1080 : dar ? 960 : 1920} compositionHeight={dik ?? 1080} controls={false} numberOfSharedAudioTags={0}
      style={{width: '100%', height: '100%', background: 'none'}} clickToPlay={false} doubleClickToFullscreen={false} spaceKeyToPlayOrPause={false} acknowledgeRemotionLicense errorFallback={() => <></>} />);
  }
  kare(t: number) { const k = Math.max(0, Math.floor(t * FPS)); if (k !== this.son && this.ref.current) { this.son = k; this.ref.current.seekTo(k); } }
  kapat() { this.kok.render(null); this.son = -1; }
  bitir() { this.kok.unmount(); }
}
