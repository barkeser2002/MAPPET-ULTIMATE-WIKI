import type {Cumle} from '../zamanlama';

const S = {
  oynat: '<path class="d" d="M6 4l14 8-14 8z"/>', dur: '<path class="d" d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z"/>', geri: '<path d="M18 5L9 12l9 7zM6 5v14"/>', ileri: '<path d="M6 5l9 7-9 7zM18 5v14"/>',
  ses: '<path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 010 6M19 6.5a8 8 0 010 11"/>', sessiz: '<path d="M4 9v6h4l5 4V5L8 9zM16.5 9.5l5 5M21.5 9.5l-5 5"/>', yazi: '<path d="M3 5h18v14H3zM7 11h4M13 11h4M7 15h7"/>',
  liste: '<path d="M4 6h2M9 6h11M4 12h2M9 12h11M4 18h2M9 18h11"/>', ampul: '<path d="M9 18h6M10 21h4M8 14a6 6 0 118 0c-.7.7-1 1.2-1 2H9c0-.8-.3-1.3-1-2z"/>', goz: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
};
const svg = (a: keyof typeof S) => `<svg viewBox="0 0 24 24" aria-hidden="true">${S[a]}</svg>`;
export type Emir = 'oynat' | 'geri' | 'ileri' | 'ipucu' | 'goster' | 'gec' | 'devam' | 'sonuc' | 'anlat' | 'dene';
export type Ayar = {hiz: number; yazi: boolean; sessiz: boolean};
type Soz = {w: string; bas: number}; type Satir = {bas: number; son: number; soz: Soz[]};
export const HIZLAR = [0.75, 1, 1.25, 1.5];

/** Cümleleri ekrana sığacak satırlara böler; her sözcüğün zamanı durur. */
export const satirla = (c: Cumle[], sinir: number): Satir[] => c.flatMap((x) => {
  const l: Satir[] = [], w = x.kelimeler; let s: Soz[] = [], u = 0;
  w.forEach(([a, b], i) => {
    const kalan = w.slice(i).reduce((t, q) => t + q[0].length + 1, 0), once = s[s.length - 1]?.w ?? '';
    if (s.length && (u + a.length > sinir || (u > sinir * 0.45 && /[.!?,]$/.test(once) && u + kalan > sinir))) { l.push({bas: s[0].bas, son: b, soz: s}); s = []; u = 0; }
    s.push({w: a, bas: b}); u += a.length + 1;
  });
  l.push({bas: s[0].bas, son: x.son + 0.35, soz: s});
  return l;
});

/** Alttaki çubuk: ne söylendiği, ne beklendiği ve kumanda. */
export class Cubuk {
  kok = document.createElement('div');
  private yaziKutu: HTMLElement; private not: HTMLElement; private yardim: HTMLElement; private serit: HTMLElement; private menu: HTMLElement; private satirlar: Satir[] = []; private acikSatir = -2; private spanlar: HTMLElement[] = []; private sonSoz = -1;
  constructor(ev: HTMLElement, private emir: (e: Emir) => void, private ayar: Ayar, private ayarla: (a: Partial<Ayar>) => void, private bolumler: {ad: string; sahne: number}[], private atla: (sahne: number) => void) {
    this.kok.className = 'yn-cubuk';
    this.kok.innerHTML = `<div class="yn-serit" role="group" aria-label="Dersin bölümleri"></div>
      <div class="yn-orta"><div class="yn-tus"><button type="button" data-e="oynat" class="yn-buyuk"></button><button type="button" data-e="geri" aria-label="Geri" title="Geri (←)">${svg('geri')}</button><button type="button" data-e="ileri" aria-label="İleri" title="İleri (→)">${svg('ileri')}</button></div>
      <div class="yn-soz"><p class="yn-yazi" aria-live="off"></p><p class="yn-not" role="status" hidden></p></div>
      <div class="yn-yardim" hidden><button type="button" data-e="devam" class="ana" hidden>Devam et</button><button type="button" data-e="dene" class="ana" hidden>Kendim deneyeyim</button><button type="button" data-e="ipucu">${svg('ampul')}<span>İpucu</span></button><button type="button" data-e="goster">${svg('goz')}<span>Ben göstereyim</span></button><button type="button" data-e="gec">Bu adımı geç</button></div>
      <div class="yn-sag"><button type="button" data-e="sonuc" class="yn-kisim">Bana sonucu göster</button><button type="button" data-e="anlat" class="yn-kisim">Bana anlat, nasıl yapıldı</button><button type="button" data-a="hiz"></button><button type="button" data-a="sessiz"></button><button type="button" data-a="yazi" aria-label="Altyazı" title="Altyazı">${svg('yazi')}</button><button type="button" data-a="menu" aria-label="Bölümler" title="Bölümler" aria-expanded="false">${svg('liste')}</button></div></div>
      <div class="yn-menu" hidden></div>`;
    const q = (s: string) => this.kok.querySelector(s) as HTMLElement;
    this.yaziKutu = q('.yn-yazi'); this.not = q('.yn-not'); this.yardim = q('.yn-yardim'); this.serit = q('.yn-serit'); this.menu = q('.yn-menu');
    for (const [e, ad] of [['sonuc', 'Bana sonucu göster'], ['anlat', 'Bana anlat, nasıl yapıldı']] as const) { const m = document.createElement('button'); m.type = 'button'; m.className = 'yn-mkisim'; m.textContent = ad; m.onclick = () => { this.menuAc(false); emir(e); }; this.menu.append(m); }
    bolumler.forEach((b, i) => {
      const d = document.createElement('button'); d.type = 'button'; d.title = b.ad; d.setAttribute('aria-label', b.ad); d.innerHTML = '<i></i>'; d.onclick = () => atla(b.sahne); this.serit.append(d);
      const m = document.createElement('button'); m.type = 'button'; m.textContent = `${i + 1}. ${b.ad}`; m.onclick = () => { this.menuAc(false); atla(b.sahne); }; this.menu.append(m);
    });
    this.kok.addEventListener('click', (o) => {
      const d = (o.target as HTMLElement).closest('button'); if (!d) return;
      if (d.dataset.e) emir(d.dataset.e as Emir);
      else if (d.dataset.a === 'hiz') this.ayarla({hiz: HIZLAR[(HIZLAR.indexOf(this.ayar.hiz) + 1) % HIZLAR.length]});
      else if (d.dataset.a === 'sessiz') this.ayarla({sessiz: !this.ayar.sessiz});
      else if (d.dataset.a === 'yazi') this.ayarla({yazi: !this.ayar.yazi});
      else if (d.dataset.a === 'menu') this.menuAc(!!this.menu.hidden);
      if (d.dataset.a !== 'menu' && d.dataset.e) d.blur();
    });
    document.addEventListener('pointerdown', this.disari); ev.append(this.kok); this.ayarYaz(ayar); this.oynuyor(true);
  }
  private disari = (o: Event) => { if (!this.menu.hidden && !this.kok.contains(o.target as Node)) this.menuAc(false); };
  private menuAc(v: boolean) { this.menu.hidden = !v; this.kok.querySelector('[data-a="menu"]')!.setAttribute('aria-expanded', String(v)); }
  dugme(ad: string) { return ad === 'goster' || ad === 'ipucu' || ad === 'devam' ? this.kok.querySelector<HTMLElement>(`[data-e="${ad}"]`) : null; }
  ayarYaz(a: Ayar) {
    this.ayar = a; const d = (k: string) => this.kok.querySelector(`[data-a="${k}"]`) as HTMLElement;
    d('hiz').textContent = `${String(a.hiz).replace('.', ',')}x`; d('hiz').title = 'Hız'; d('hiz').setAttribute('aria-label', `Hız ${String(a.hiz).replace('.', ',')}`);
    d('sessiz').innerHTML = svg(a.sessiz ? 'sessiz' : 'ses'); d('sessiz').title = a.sessiz ? 'Sesi aç' : 'Sesi kapat'; d('sessiz').setAttribute('aria-label', d('sessiz').title);
    d('yazi').setAttribute('aria-pressed', String(a.yazi)); this.kok.classList.toggle('yazisiz', !a.yazi && !a.sessiz);
  }
  oynuyor(v: boolean) { const d = this.kok.querySelector('[data-e="oynat"]')!; d.innerHTML = svg(v ? 'dur' : 'oynat'); d.setAttribute('aria-label', v ? 'Duraklat' : 'Devam et'); (d as HTMLElement).title = v ? 'Duraklat (boşluk)' : 'Devam et (boşluk)'; this.kok.classList.toggle('duruyor', !v); }
  /** Konuşma başladı: satırları hazırla */
  konus(c: Cumle[]) { this.satirlar = satirla(c, matchMedia('(max-width: 960px)').matches ? 62 : 84); this.acikSatir = -2; }
  zaman(t: number) {
    let i = this.satirlar.length - 1; while (i >= 0 && t < this.satirlar[i].bas - 0.08) i--;
    const s = i >= 0 && t < this.satirlar[i].son + 0.6 ? i : i >= 0 && i === this.satirlar.length - 1 ? i : -1;
    if (s !== this.acikSatir) {
      this.acikSatir = s; this.sonSoz = -1;
      if (s >= 0) { this.spanlar = this.satirlar[s].soz.map((x) => { const e = document.createElement('span'); e.textContent = `${x.w} `; return e; }); this.yaziKutu.replaceChildren(...this.spanlar); }
    }
    if (s < 0) return;
    const w = this.satirlar[s].soz; let k = w.length - 1; while (k >= 0 && t < w[k].bas) k--;
    if (k !== this.sonSoz) { this.spanlar.forEach((e, j) => { e.className = j < k ? 'eski' : j === k ? 'su' : ''; }); this.sonSoz = k; }
  }
  /** Konuşma bitti: son satır okunur kalsın */
  sus() { this.spanlar.forEach((e) => { e.className = 'eski'; }); }
  yaz(metin: string) { this.satirlar = []; this.acikSatir = -1; this.yaziKutu.textContent = metin; }
  notYaz(metin?: string) { this.not.hidden = !metin; this.not.textContent = metin ?? ''; }
  /** Hangi yardım düğmeleri görünsün */
  bekle(l: Emir[] | null) {
    this.yardim.hidden = !l; this.kok.classList.toggle('bekliyor', !!l);
    this.yardim.querySelectorAll<HTMLElement>('[data-e]').forEach((d) => { d.hidden = !l?.includes(d.dataset.e as Emir); });
  }
  konum(sahne: number, oran: number) {
    this.bolumler.forEach((b, i) => {
      const son = this.bolumler[i + 1]?.sahne ?? 1e9, d = this.serit.children[i] as HTMLElement, o = sahne >= son ? 1 : sahne < b.sahne ? 0 : oran, simdi = sahne >= b.sahne && sahne < son;
      (d.firstChild as HTMLElement).style.transform = `scaleX(${o})`; if (simdi !== d.classList.contains('simdi')) { d.classList.toggle('simdi', simdi); this.menu.children[i + 2].setAttribute('aria-current', String(simdi)); }
    });
  }
  kisimlar(v: boolean) { this.kok.querySelectorAll<HTMLElement>('.yn-kisim').forEach((d) => { d.hidden = !v; }); }
  bitir() { document.removeEventListener('pointerdown', this.disari); this.kok.remove(); }
}
