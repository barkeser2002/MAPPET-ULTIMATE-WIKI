import type {Saat} from './saat';

const SESSIZ = 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==';
export type EfektAdi = 'tik' | 'tus' | 'mesaj' | 'kayma' | 'klavye' | 'dogru' | 'yanlis' | 'kutlama';

/** Konuşma tek bir ses öğesinden çalar: iOS yalnızca dokunuşla açılmış öğeye izin verir. Kısa sesler WebAudio'dan. */
export class Ses {
  el = new Audio(); kapali = false; calisiyor = true;
  private yollar = new Map<string, Promise<string | null>>(); private ctx: AudioContext | null = null; private ef = new Map<string, AudioBuffer>(); private sonTus = 0;
  constructor(private taban: string, private saat: Saat, private surum: string) { this.el.preload = 'auto'; }
  /** Dokunuşun içinde çağrılır */
  ac() {
    this.el.src = SESSIZ; this.el.muted = this.kapali; void this.el.play().catch(() => {});
    if (this.ctx) { void this.ctx.resume(); return; }
    const C = window.AudioContext ?? (window as any).webkitAudioContext; if (!C) return;
    try { this.ctx = new C(); void this.ctx!.resume(); } catch { return; }
    for (const e of ['tik', 'tus', 'mesaj', 'kayma', 'klavye', 'dogru', 'yanlis', 'kutlama'])
      void fetch(`${this.taban}efekt/${e}.mp3${this.surum}`).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject())).then((b) => this.ctx!.decodeAudioData(b)).then((b) => { this.ef.set(e, b); }).catch(() => {});
  }
  /** Ses dosyasını bütün olarak indirir: ağ yavaşlasa da konuşma yarıda takılmaz. */
  yol(dosya?: string): Promise<string | null> {
    if (!dosya) return Promise.resolve(null);
    let y = this.yollar.get(dosya);
    if (!y) {
      y = fetch(this.taban + dosya + this.surum).then((r) => (r.ok ? r.blob() : Promise.reject())).then((b) => URL.createObjectURL(b.type.startsWith('audio') ? b : new Blob([b], {type: 'audio/mpeg'}))).catch(() => { this.yollar.delete(dosya); return null; });
      this.yollar.set(dosya, y);
    }
    return y;
  }
  sustur(v: boolean) { this.kapali = v; this.el.muted = v; }
  dur() { this.el.pause(); }
  efekt(ad: EfektAdi, siddet = 1) {
    const b = this.ef.get(ad); if (!b || !this.ctx || this.kapali || this.ctx.state !== 'running') return;
    const k = this.ctx.createBufferSource(), g = this.ctx.createGain(); k.buffer = b; g.gain.value = siddet; k.connect(g).connect(this.ctx.destination); k.start();
  }
  /** Tek tuş vuruşu: uzun klavye kaydından rastgele kısa bir dilim */
  tus() {
    const b = this.ef.get('klavye'), n = performance.now(); if (!b || !this.ctx || this.kapali || this.ctx.state !== 'running' || n - this.sonTus < 45) return;
    this.sonTus = n;
    const k = this.ctx.createBufferSource(), g = this.ctx.createGain(), t = this.ctx.currentTime; k.buffer = b;
    g.gain.setValueAtTime(0.9, t); g.gain.linearRampToValueAtTime(0, t + 0.11); k.connect(g).connect(this.ctx.destination); k.start(t, Math.random() * Math.max(0, b.duration - 0.15), 0.12);
  }
  bitir() { this.el.pause(); this.el.removeAttribute('src'); void this.ctx?.close().catch(() => {}); this.yollar.forEach((y) => void y.then((u) => u && URL.revokeObjectURL(u))); }
}
