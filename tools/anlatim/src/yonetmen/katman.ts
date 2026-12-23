import type {Bilet, Saat} from './saat';
import {yumusak} from './saat';
import type {Yuzey} from './tur';

export type Hedef = string | {varlik: string} | [number, number];
const yap = (s: string, e = 'div') => { const n = document.createElement(e); n.className = s; return n; };
const AD: Record<string, string> = {basaal: 'basaAl', hata: 'sonuc'};
/** Yüzeyde adı olmayan sayfa parçaları */
const SEC = (h: string) => {
  if (h === 'renk') return '.tz-renk';
  if (h.startsWith('simge-')) return `.tz-isaret[aria-label="${({ac: 'Süslü parantez aç', kapat: 'Süslü parantez kapat', tirnak: 'Çift tırnak', virgul: 'Noktalı virgül'} as Record<string, string>)[h.slice(6)]}"]`;
  const m = /^(renk|parca|kutu|madde)-(\w+)$/.exec(h); if (!m) return null;
  return {renk: `.tz-palet:not([hidden]) [aria-label^="§${m[2]}"]`, parca: `.adim:not([hidden]) .tasi-parca[data-no="${m[2]}"]`, kutu: `.adim:not([hidden]) .tasi-kutu:nth-of-type(${+m[2] + 1}) > button`, madde: `.adim:not([hidden]) .yapilacak li:nth-of-type(${+m[2] + 1})`}[m[1] as 'renk'];
};

/** Aynı adlı düğmelerin kaçıncısı: 'tetik/blok#2' ekrandaki ikinci blok düğmesidir */
export const kacinci = (kok: HTMLElement, yol: string) => { const [, ad, n] = /^(.*)#(\d+)$/.exec(yol)!; return [...kok.querySelectorAll<HTMLElement>(`[data-p="${ad}"]`)].filter((e) => e.offsetParent)[+n - 1]; };
/** Mappet panelinin içindeki script editörü açıksa o */
export const panelEditoru = (y: Yuzey): any => { const p = y.panel?.editor?.(); return p?.y?.offsetParent ? p : null; };

/** Sayfanın üstündeki saydam kat: sanal fare, kod etiketleri, halkalar, konfeti. Tıklamaları geçirir. */
export class Katman {
  kok = yap('yn-katman'); perde = yap('yn-perde'); private isaretler = yap('yn-isaretler'); private f = yap('yn-fare');
  private x = -60; private y = -60; private hedef: Hedef | null = null; private gidiyor = false; private izlenen = new Set<{ciz: () => void; bitir: () => void; son: number}>(); private say = 0;
  az = matchMedia('(prefers-reduced-motion: reduce)').matches;
  constructor(private s: Yuzey, private saat: Saat, private el: (ad: string) => HTMLElement | null) {
    this.kok.setAttribute('aria-hidden', 'true');
    this.f.innerHTML = '<svg viewBox="0 0 24 32"><path d="M2 2v24l6.2-5.6L12.4 30l4.4-1.9-4.2-9.3H21z" fill="#fff" stroke="#11120e" stroke-width="2.4" stroke-linejoin="round"/></svg><i></i>';
    this.kok.append(this.perde, this.isaretler, this.f); s.kok.append(this.kok);
    saat.herKare(() => { if (++this.say % 2) return; this.izle(); });
  }
  /** "5:metin" editördeki yer, ad sayfanın parçası, {varlik} oyundaki biri */
  yer(h: Hedef | null | undefined): DOMRect | null {
    if (!h) return null;
    if (Array.isArray(h)) return new DOMRect(h[0] * innerWidth, h[1] * innerHeight, 1, 1);
    let r: DOMRect | null = null;
    try {
      if (typeof h !== 'string') r = this.s.yer(h);
      else {
        const m = /^(\d+):([\s\S]*)$/.exec(h);
        if (m) { const metin = m[2]; r = metin ? this.s.ed.yer(+m[1], metin) : this.s.ed.yer(+m[1]); r ??= this.s.ed.yer(+m[1]); if (!r) { const o = this.s.ed.yer(+m[1] - 1); r = o && new DOMRect(o.x, o.y + o.height, 40, o.height); } const k = this.s.yer('editor'); if (r && k && r.right > k.right - 8) r = new DOMRect(r.x, r.y, Math.max(20, k.right - 8 - r.x), r.height); }
        else if (h.startsWith('panel:')) r = /#\d+$/.test(h) ? kacinci(this.s.kok, h.slice(6))?.getBoundingClientRect() ?? null : this.s.yer({panel: h.slice(6)} as any) ?? kacinci(this.s.kok, `${h.slice(6)}#1`)?.getBoundingClientRect() ?? null;      // boyu 0 olan parça da gösterilir
        else if (h === 'editor') { const p = panelEditoru(this.s); r = p ? (p.kutu as HTMLElement).getBoundingClientRect() : this.s.yer(h); }
        else { const q = SEC(h); r = q ? this.s.kok.querySelector(q)?.getBoundingClientRect() ?? null : this.el(h)?.getBoundingClientRect() ?? this.s.yer(AD[h] ?? h); }
      }
    } catch { r = null; }
    return r && (r.width || r.height) ? r : null;
  }
  /** Panelin kaydırılan bir yerinde kalan parçayı ekrana getirir */
  gorunur(h: Hedef) {
    if (typeof h !== 'string' || !h.startsWith('panel:')) return;
    const ad = h.slice(6); if (!/#\d+$/.test(ad) && this.s.panel?.goster?.(ad)) return; // grafikte kalan düğümü de getirir
    const e = /#\d+$/.test(ad) ? kacinci(this.s.kok, ad) : [...this.s.kok.querySelectorAll<HTMLElement>(`.mp-kaplama [data-p="${ad}"]`), ...this.s.kok.querySelectorAll<HTMLElement>(`[data-p="${ad}"]`)].find((x) => x.offsetParent);
    e?.scrollIntoView({block: 'nearest'});
  }
  /** Farenin ucunun duracağı nokta: düğmenin ortası, metnin altı */
  private nokta(h: Hedef): [number, number] | null {
    const r = this.yer(h); if (!r) return null;
    if (typeof h === 'string' && /^\d+:/.test(h)) return [r.x + Math.min(r.width * 0.55, 220), r.y + r.height * 0.72];
    if (h === 'editor' || h === 'oyun') return [r.x + r.width * 0.55, r.y + r.height * 0.6];
    if (h === 'sohbet') return [r.x + Math.min(r.width * 0.6, 190), r.y + r.height * 0.75];
    return [r.x + r.width * 0.5, r.y + r.height * 0.58];
  }
  private izle() {
    if (this.hedef && !this.gidiyor && !this.f.hidden) { const p = this.nokta(this.hedef); if (p && Math.hypot(p[0] - this.x, p[1] - this.y) > 1) { this.x += (p[0] - this.x) * 0.35; this.y += (p[1] - this.y) * 0.35; this.koy(); } }
    this.izlenen.forEach((i) => { if (this.saat.t >= i.son) i.bitir(); else i.ciz(); });
  }
  private koy() { this.f.style.transform = `translate(${this.x}px, ${this.y}px)`; }
  gizle(v = true) { if (this.f.classList.contains('var') === !v) return; this.f.classList.toggle('var', !v); if (v) { this.hedef = null; this.ustunde(null); } }
  /** Oyundaki pencerede parça farenin altındayken parlar; fare gidince söner */
  private parlayan: string | null = null;
  private ustunde(h: Hedef | null) {
    const yol = typeof h === 'string' && h.startsWith('panel:ui/') && !/#\d+$/.test(h) ? h.slice(6) : null;
    if (yol || this.parlayan) this.s.ustunde?.(yol);
    this.parlayan = yol;
  }
  async git(h: Hedef, sn: number, b: Bilet) {
    this.gorunur(h);
    if (!this.yer(h)) return;
    if (!this.f.classList.contains('var')) { const p = this.nokta(h)!; this.x = p[0] + 130; this.y = p[1] + 110; this.koy(); this.gizle(false); }
    const x0 = this.x, y0 = this.y; this.gidiyor = true; this.hedef = h; if (this.parlayan) this.ustunde(null);
    let p = this.nokta(h) ?? [x0, y0]; const yan = Math.min(60, Math.hypot(p[0] - x0, p[1] - y0) * 0.12) * (p[0] > x0 ? -1 : 1); let n = 0;
    try {
      await this.saat.sur(this.az ? 0 : sn, b, (o) => {
        if (!(n++ % 3)) p = this.nokta(h) ?? p;
        const k = yumusak(o), e = Math.sin(o * Math.PI) * yan;
        this.x = x0 + (p[0] - x0) * k; this.y = y0 + (p[1] - y0) * k + e; this.koy();
      });
    } finally { this.gidiyor = false; }
    this.gorunur(h); // yolda düzen değiştiyse
    if (this.hedef === h) this.ustunde(h);
  }
  bas() { this.f.classList.remove('basti'); void this.f.offsetWidth; this.f.classList.add('basti'); }

  private ekle(e: HTMLElement, h: Hedef, son: number, ciz: (r: DOMRect) => void) {
    this.isaretler.append(e); let kayip = 0;
    const i = {son, ciz: () => { const r = this.yer(h); if (r) { kayip = 0; e.hidden = false; ciz(r); } else if (++kayip > 8) e.hidden = true; }, bitir: () => { this.izlenen.delete(i); e.classList.add('git'); window.setTimeout(() => e.remove(), 220); }};
    this.izlenen.add(i); i.ciz();
  }
  /** Kodun bir parçasını çerçeveler ve adını yazar */
  etiket(h: Hedef, yazi: string, renk: string, son: number) {
    const e = yap(`yn-etiket r-${renk}`), k = yap('yn-cerceve'), y = yap('yn-ad', 'span'); y.textContent = yazi; e.append(k, y);
    this.ekle(e, h, son, (r) => {
      k.style.cssText = `left:${r.x - 4}px;top:${r.y - 1}px;width:${r.width + 8}px;height:${r.height + 2}px`;
      const ed = this.s.yer('editor'), g = y.offsetWidth, m = /^(\d+):/.exec(String(h)), satir = m ? this.s.ed.yer(+m[1]) : null, sag = (satir ? satir.right : r.right) + 26;
      // Satırın sonunda yer varsa oraya, yoksa altına
      const yanda = sag + g < (ed && r.right <= ed.right + 8 ? ed.right - 10 : innerWidth - 8), alt = r.bottom + 6 + y.offsetHeight < innerHeight ? r.bottom + 6 : Math.max(8, r.y + 10);
      y.style.cssText = yanda ? `left:${sag}px;top:${r.y + r.height / 2 - 17}px` : `left:${Math.max(8, Math.min(innerWidth - g - 8, r.x))}px;top:${alt}px`;
      const u = Math.max(r.right, satir?.right ?? 0) + 6; e.style.setProperty('--cx', `${u}px`); e.style.setProperty('--cy', `${r.y + r.height / 2}px`); e.style.setProperty('--cw', yanda ? `${Math.max(0, sag - u)}px` : '0px');
    });
  }
  /** Bak buraya: nabız gibi atan halka */
  isaret(h: Hedef, son = Infinity) {
    const e = yap('yn-halka'); this.ekle(e, h, son, (r) => { const p = r.width > 90 || r.height > 40 ? 4 : 6; e.style.cssText = `left:${r.x - p}px;top:${r.y - p}px;width:${r.width + p * 2}px;height:${r.height + p * 2}px`; });
  }
  /** Fareyle seçer gibi mavi alan */
  /** Seçim şeridi: yer her karede yeniden ölçülür, ekran kayarken metnin üstünde kalır */
  secim(bul: () => DOMRect | null) { const e = yap('yn-secim'); let r = bul() ?? new DOMRect(); this.isaretler.append(e); return {oran: (o: number) => { r = bul() ?? r; e.style.cssText = `left:${r.x}px;top:${r.y}px;width:${r.width * o}px;height:${r.height}px`; }, bitir: () => e.remove()}; }
  isaretleriSil() { [...this.izlenen].forEach((i) => i.bitir()); }
  temizle() { this.isaretler.replaceChildren(); this.izlenen.clear(); }

  kutla(h: Hedef) {
    if (this.az) return;
    const r = this.yer(h), x = r ? r.x + Math.min(r.width / 2, 160) : innerWidth / 2, y = r ? r.y + Math.min(r.height / 2, 200) : innerHeight / 2, R = ['#a6e22b', '#67d8ef', '#f92472', '#e7db74', '#fd9622', '#b691ff'];
    for (let i = 0; i < 46; i++) {
      const e = yap('yn-konfeti'); e.style.left = `${x}px`; e.style.top = `${y}px`; e.style.background = R[i % R.length]; this.kok.append(e);
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2, u = 120 + Math.random() * 240, dx = Math.cos(a) * u, dy = Math.sin(a) * u, d = Math.random() * 720 - 360;
      e.animate([{transform: 'none', opacity: 1}, {transform: `translate(${dx}px, ${dy}px) rotate(${d}deg)`, opacity: 1, offset: 0.35, easing: 'ease-in'}, {transform: `translate(${dx * 1.3}px, ${dy + 330}px) rotate(${d * 2}deg)`, opacity: 0}], {duration: 1300 + Math.random() * 700, easing: 'cubic-bezier(.1,.8,.3,1)'}).onfinish = () => e.remove();
    }
  }
  /** Ortada kısa bir duyuru: "Sıra sende!" */
  duyur(yazi: string) { const e = yap('yn-duyuru'); e.textContent = yazi; this.kok.append(e); window.setTimeout(() => e.remove(), 1700); }
  bitir() { this.kok.remove(); }
}
