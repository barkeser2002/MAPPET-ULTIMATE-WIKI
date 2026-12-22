/** Yarıda kesilen iş: yeni bir sahneye geçildi ya da öğrenci araya girdi. */
export class Kesildi extends Error { constructor() { super('kesildi'); } }

/** Birlikte kesilen işlerin ortak bileti */
export class Bilet {
  bitti = false;
  private f = new Set<() => void>();
  kes() { if (this.bitti) return; this.bitti = true; const l = [...this.f]; this.f.clear(); l.forEach((x) => x()); }
  kesilince(x: () => void) { if (this.bitti) x(); else this.f.add(x); return () => { this.f.delete(x); }; }
  bak() { if (this.bitti) throw new Kesildi(); }
}

/** Dersin saati: duraklatınca durur, hız ayarıyla hızlanır. Bütün hareketler buna bağlıdır. */
export class Saat {
  t = 0; durdu = false; hiz = 1;
  private son = 0; private raf = 0; private isler = new Set<(dt: number) => void>(); private hep = new Set<() => void>();
  basla() { if (!this.raf) { this.son = performance.now(); this.raf = requestAnimationFrame(this.kare); } }
  bitir() { cancelAnimationFrame(this.raf); this.raf = 0; this.isler.clear(); this.hep.clear(); }
  private kare = () => {
    const n = performance.now(), dt = Math.min(0.1, (n - this.son) / 1000) * this.hiz; this.son = n;
    this.raf = requestAnimationFrame(this.kare);
    if (!this.durdu) { this.t += dt; [...this.isler].forEach((f) => f(dt)); }
    this.hep.forEach((f) => f());
  };
  /** Saat işledikçe çağrılır. Dönen işlev bırakır. */
  herAn(f: (dt: number) => void) { this.isler.add(f); return () => { this.isler.delete(f); }; }
  /** Duraklatılmışken de her karede çağrılır (yer izleme) */
  herKare(f: () => void) { this.hep.add(f); return () => { this.hep.delete(f); }; }
  /** `sn` boyunca f(0..1) */
  sur(sn: number, b: Bilet, f: (o: number) => void = () => {}): Promise<void> {
    return new Promise((coz, red) => {
      if (b.bitti) { red(new Kesildi()); return; }
      let g = 0;
      const birak = this.herAn((dt) => { g += dt; const o = sn <= 0 ? 1 : Math.min(1, g / sn); f(o); if (o >= 1) { birak(); vaz(); coz(); } });
      const vaz = b.kesilince(() => { birak(); red(new Kesildi()); });
    });
  }
}
export const yumusak = (o: number) => (o < 0.5 ? 4 * o * o * o : 1 - (-2 * o + 2) ** 3 / 2);
