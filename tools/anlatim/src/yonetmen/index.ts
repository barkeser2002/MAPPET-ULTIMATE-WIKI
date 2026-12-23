/* Bootcamp yönetmeni: sayfanın kendisini sesle birlikte oynatır, sırası gelince durup öğrenciyi izler ve yaptığına cevap verir.
   Sayfaya yalnızca "yüzey" üzerinden dokunur (tools/site/tema/bootcamp/yuzey.js). */
import {coz} from '../zamanlama';
import bicim from './bicim.css';
import {Ayar, Cubuk, Emir} from './cubuk';
import {Hedef, Katman, panelEditoru, kacinci} from './katman';
import {Bilet, Kesildi, Saat, yumusak} from './saat';
import {Ses} from './ses';
import {tani, durumBul} from './tani';
import type {Bakis, Ders, Gorev, Hata, Olay, Ortak, Parca, Sahne, Sonuc, Yuzey, Kosul} from './tur';

const ANAHTAR = 'anlatim-ayar', FPS = 30;
const ayarOku = (): Ayar => { try { return {hiz: 1, yazi: true, sessiz: false, ...JSON.parse(localStorage.getItem(ANAHTAR) ?? '{}')}; } catch { return {hiz: 1, yazi: true, sessiz: false}; } };
const kodu = (k?: string[]) => (k ?? []).join('\n');
/** Öğrenci bu kadar saniye bir şey yapmazsa: cesaret ver, ipucu ver, göstermeyi öner */
const BOSTA = [22, 24, 34];

/** Aynı anda tek alıcısı olan olay sırası */
class Kuyruk {
  private l: Olay[] = []; private al_: ((o: Olay) => void) | null = null;
  koy(o: Olay) { if (this.al_) { const f = this.al_; this.al_ = null; f(o); } else this.l.push(o); }
  al(b: Bilet): Promise<Olay> {
    return new Promise((coz_, red) => {
      if (b.bitti) { red(new Kesildi()); return; }
      const o = this.l.shift(); if (o) { coz_(o); return; }
      const vaz = b.kesilince(() => { this.al_ = null; red(new Kesildi()); });
      this.al_ = (x) => { vaz(); coz_(x); };
    });
  }
  bosalt() { this.l = []; }
}

/** Paneldeki editör, sayfanın ed yüzüyle aynı yöntemlerle. Değişiklik panele de haber verilir. */
const panelEd = (p: any): Yuzey['ed'] => {
  const haber = () => { p.y.dispatchEvent(new Event('input')); p.oneriKapat?.(); };
  return {
    ayarla: (k) => { p.ayarla(k); p.yazImleci(null); haber(); }, deger: () => p.deger(), odak: () => p.y.focus({preventScroll: true}), yer: (s, m) => p.yer(s, m), isaretle: (l) => p.isaretle(l ?? []),
    imlec: (s, x) => p.yazImleci(s, x), yaz: (m) => { p.yazar(m, 0); haber(); }, sil: (n) => { p.yazar('', n); haber(); },
  };
};
/** Panel görevinde öğrencinin kaldığı yer */
const kosulTutar = (k: Kosul, y: Yuzey) => {
  const v = y.panel?.kurulum(), m = kurulumOzu(v ?? {});
  const yapilan = [...(v?.yapilan ?? []), ...Object.values(v?.sunucu ?? {}).flatMap((s: any) => (s.silinen ?? []).map((x: string) => 'silindi:' + x))];
  return (k.panel === undefined || !!y.yer({panel: k.panel} as any)) && (k.acik === undefined || k.acik === !!y.yer({panel: 'kapat'} as any)) && (k.kod === undefined || new RegExp(k.kod, 'u').test(m)) && (k.yok === undefined || !new RegExp(k.yok, 'u').test(m)) && (k.yapti === undefined || (yapilan as string[]).some((x) => new RegExp(k.yapti!, 'u').test(x)));
};
/** Denetim, çalıştırmadan önce kaydedilen bozuk scripti "5. satırda hata: ..." diye anlatır */
const nedenHatasi = (neden?: string): Hata | null => { const m = /^(?:"[^"]*" scriptinde )?(\d+)\. satırda hata:? ?(.*)$/si.exec(neden ?? ''); return m && {tur: /is not (a function|defined)|undefined|null/i.test(m[2]) ? 'calisma' : 'yazim', satir: +m[1], mesaj: m[2], aciklama: m[2]}; };
/** `kod` ve `yok` buna bakar. Sunucu klasörünün iç kayıtları girmez: silinmiş dosyanın adı "dosya yerinde" sanılmasın */
const OZDE_YOK = new Set(['yapilan', 'silinen', 'lisansli']), kurulumOzu = (v: unknown) => JSON.stringify(v, (k, x) => (OZDE_YOK.has(k) ? undefined : x));

/** Sayfayı değiştiren işler: sırayla yapılır */
const SIRALI = new Set(['tikla', 'yaz', 'ekle', 'degistir', 'arasina', 'renksec', 'kod', 'sohbet', 'kutla', 'oku', 'olay', 'sohbetyaz', 'panelac', 'panelbas', 'panelyaz', 'panelsec', 'panelkapat', 'panelkod', 'tasi', 'isaretle']);

class Yonetmen {
  private saat = new Saat(); private ses: Ses; private katman: Katman; private cubuk!: Cubuk; private kuyruk = new Kuyruk(); private stil: HTMLStyleElement | null = null;
  private ders!: Ders; private ortak: Ortak = {tepki: {}}; private perde: import('./perde').Perde | null = null; private perdeSoz: Promise<unknown> | null = null;
  private akis = new Bilet(); private konusma: Bilet | null = null; private i = 0; private T = 0; private parca: Parca | null = null; private donus: number | null = null;
  private bekliyor = false; private bosSure = 0; private bosSev = 0; private yazildi = false; private oyunda = false; private demoda = false; private durdu = false; private gizliDurdu = false; private bitti = false; private sessizUyari = false;
  private ayar = ayarOku(); private soylenen: Record<string, number> = {}; private havuz = 0; private hataYasandi = false; private birak: (() => void)[] = []; private kurulan = '';

  constructor(private y: Yuzey, private o: {taban: string; ders: string; surum?: string}) {
    const taban = o.taban;
    this.ses = new Ses(taban, this.saat, o.surum ?? ''); this.ses.kapali = this.ayar.sessiz; this.saat.hiz = this.ayar.hiz;
    // Panel açıkken editör işleri paneldeki script editörüne gider
    const asil = y.ed; Object.defineProperty(y, 'ed', {configurable: true, get: () => { const p = panelEditoru(y); return p ? panelEd(p) : asil; }});
    // Panel scriptinin hatası "sonuc" ile değil, oyundaki olaylarla gelir
    const duyan = y.konusuldu;
    if (duyan) { y.konusuldu = (e) => { duyan.call(y, e); if (e?.t !== 'scripthatasi') return; const hata = (window as any).BootYuzey?.hataOzeti?.(e.hata) ?? e.hata; this.scriptHata = {ad: e.ad, hata}; this.olay({t: 'scripthatasi', ad: e.ad, hata, gosteri: this.demoda}); }; this.birak.push(() => { y.konusuldu = duyan; }); }
    this.katman = new Katman(y, this.saat, (ad) => this.cubuk?.dugme(ad) ?? null);
    if (!document.getElementById('yn-bicim')) { this.stil = document.createElement('style'); this.stil.id = 'yn-bicim'; this.stil.textContent = bicim; document.head.append(this.stil); }
  }

  // ---- Açılış ----

  async basla(kisim?: string) {
    this.ses.ac(); this.saat.basla();
    if (this.ders) { if (kisim) this.kisim(kisim); else this.devam(); return; }
    this.y.cubuk.innerHTML = '<p class="yn-yukle">Ders hazırlanıyor…</p>';
    const al = (d: string) => fetch(`${this.o.taban}${d}.json${this.o.surum ?? ''}`).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); });
    try { [this.ders, this.ortak] = await Promise.all([al(this.o.ders) as Promise<Ders>, al('ortak').catch(() => ({tepki: {}})) as Promise<Ortak>]); } catch {
      if (this.bitti) return;
      this.y.cubuk.innerHTML = '<p class="yn-yukle">Anlatım yüklenemedi. Bağlantını denetle. <button type="button">Yeniden dene</button></p>';
      this.y.cubuk.querySelector('button')!.onclick = () => void this.basla(kisim); return;
    }
    if (this.bitti) return;
    this.y.cubuk.replaceChildren();
    const b = this.ders.akis.flatMap((s, i) => (s.bolum ? [{ad: s.bolum, sahne: i}] : []));
    this.cubuk = new Cubuk(this.y.cubuk, this.emir, this.ayar, this.ayarla, b, (i) => { this.donus = null; this.git(i, true); });
    this.perdeSoz = import('./perde').then(async (m) => { await m.Perde.hazirla(this.o.taban, this.o.surum ?? ''); if (!this.bitti) this.perde = new m.Perde(this.katman.perde); }).catch(() => {});
    this.birak.push(this.y.dinle(this.olay), this.saat.herAn(this.bosta), this.saat.herKare(() => { if (this.parca) { this.cubuk.zaman(this.T); if (this.parca.perde) this.perde?.kare(this.T); } }));
    const gor = () => { if (document.hidden) { if (!this.durdu) { this.gizliDurdu = true; this.dur(); } } else if (this.gizliDurdu) { this.gizliDurdu = false; this.devam(); } };
    const bosla = () => { this.bosSure = 0; }; this.y.kok.addEventListener('pointerdown', bosla, true); this.birak.push(() => this.y.kok.removeEventListener('pointerdown', bosla, true));
    const yazan = (o: FocusEvent) => { if ((o.target as HTMLElement).matches?.('.ed textarea')) this.y.kok.classList.add('yn-yaziyor'); };
    this.y.kok.addEventListener('focusin', yazan); this.birak.push(() => { this.y.kok.removeEventListener('focusin', yazan); this.y.kok.classList.remove('yn-yaziyor'); });
    document.addEventListener('visibilitychange', gor); document.addEventListener('keydown', this.tus);
    this.birak.push(() => { document.removeEventListener('visibilitychange', gor); document.removeEventListener('keydown', this.tus); });
    const h = this.y.hatirlanan(), k = h?.s ? this.ders.akis.findIndex((s) => s.ad === h.s) : -1;
    if (kisim) this.kisim(kisim); else if (k > 0) this.git(k, true, 'devam'); else this.git(0, true);
  }
  kapat() {
    if (this.bitti) return; this.bitti = true;
    this.akis.kes(); this.konusma?.kes(); this.birak.forEach((f) => f()); this.saat.bitir(); this.ses.bitir(); this.perde?.bitir(); this.katman.bitir(); this.cubuk?.bitir(); this.y.cubuk.replaceChildren(); this.stil?.remove();
  }

  // ---- Kumanda ----

  private emir = (e: Emir) => {
    if (e === 'oynat') { this.gizliDurdu = false; if (this.durdu) this.devam(); else this.dur(); return; }
    if (this.durdu) this.devam();
    if (e === 'geri') { const s = this.ders.akis[this.i], bas = this.T < 3 && !this.bekliyor; this.git(bas ? Math.max(0, this.i - 1) : this.i, true); void s; }
    else if (e === 'ileri') { if (this.bekliyor) this.kuyruk.koy({t: 'gec'}); else this.git(this.sonraki(this.i), true); }
    else if (e === 'sonuc' || e === 'anlat') this.kisim(e);
    else if (e === 'dene') { const k = this.ders.akis.findIndex((s, j) => j > this.i && (s.gorev || s.soru)); if (k >= 0) { this.donus = null; this.git(k, true); } }
    else this.kuyruk.koy({t: e});
  };
  /** Sıradaki sahne; bir kısım ayrıca açıldıysa o bitince kalınan yer */
  private sonraki(i: number) {
    const l = this.ders.akis, k = i + 1; if (this.donus !== null && l[i].kisim && l[k]?.kisim !== l[i].kisim) { const d = this.donus; this.donus = null; return d; }
    return Math.min(l.length - 1, k);
  }
  private adimaGit(no: number) { const l = this.ders.akis, k = l.findIndex((x) => (x.gorev ?? x.soru) === no); this.donus = null; this.git(k >= 0 ? k : no === 0 ? 0 : l.length - 1, true); }
  private tus = (o: KeyboardEvent) => {
    const e = o.target as HTMLElement; if (o.ctrlKey || o.metaKey || o.altKey || /^(TEXTAREA|INPUT|SELECT|CANVAS)$/.test(e.tagName) || e.isContentEditable) return;
    if (o.key === ' ' && e.tagName !== 'BUTTON') this.emir('oynat'); else if (o.key === 'ArrowLeft') this.emir('geri'); else if (o.key === 'ArrowRight') this.emir('ileri'); else return;
    o.preventDefault();
  };
  private ayarla = (a: Partial<Ayar>) => {
    this.ayar = {...this.ayar, ...a}; try { localStorage.setItem(ANAHTAR, JSON.stringify(this.ayar)); } catch { /* gizli pencere */ }
    this.saat.hiz = this.ayar.hiz; this.ses.el.playbackRate = this.ayar.hiz; this.ses.sustur(this.ayar.sessiz); this.cubuk.ayarYaz(this.ayar);
  };
  dur() { this.durdu = true; this.saat.durdu = true; this.ses.dur(); this.cubuk?.oynuyor(false); }
  private devam() {
    this.durdu = false; this.saat.durdu = false; this.cubuk.oynuyor(true); this.cubuk.notYaz(); if (!this.bekliyor) this.cubuk.bekle(null);
    if (this.sesCalan && !this.tutuldu) void this.ses.el.play().catch(() => { this.sesCalan = false; });
  }
  /** Bir kısmı baştan oynatır, bitince kalınan yere döner */
  private kisim(k: string) { const b = this.ders.akis.findIndex((s) => s.kisim === k); if (b < 0) return; this.donus ??= this.ders.akis[this.i]?.kisim === k ? null : this.i; this.git(b, true); }

  /** Dersi i. sahneden oynatır */
  private git(i: number, yeniden = false, once?: string) {
    this.akis.kes(); this.konusma?.kes(); const b = (this.akis = new Bilet());
    this.kuyruk.bosalt(); if (this.durdu && this.cubuk) this.devam();
    void (async () => {
      try {
        if (once) { this.i = i; this.sahneKur(this.ders.akis[i], true); if (this.ders.akis[i].duzen === 'tahta') void this.y.duzen('oyun'); await this.soyle(once, b); void this.y.duzen(this.ders.akis[i].duzen ?? 'esit'); yeniden = false; }
        for (let k: number | null = i; k !== null && k < this.ders.akis.length;) {
          const s: Sahne = this.ders.akis[k], onceki: number = k; this.i = k;
          if (s.atla === 'hata' && this.hataYasandi && !yeniden) { k++; continue; }
          k = await this.sahne(s, k, yeniden, b); yeniden = false;
          if (this.donus !== null && this.ders.akis[k]?.kisim !== s.kisim && s.kisim) { const d: number = this.donus; this.donus = null; k = d; yeniden = true; void onceki; }
        }
      } catch (e) { if (!(e instanceof Kesildi)) { console.error('Ders sahnesi oynatılamadı', e); if (b === this.akis && this.i + 1 < this.ders.akis.length) this.git(this.i + 1, true); } }
    })();
  }

  // ---- Sahne ----

  private demo(v: boolean) { this.y.kok.classList.remove('yn-yaziyor', 'yn-panel'); if (v === this.demoda) return; this.demoda = v; this.y.gosteri(v); this.kurulan = ''; }
  private sahneKur(s: Sahne, yeniden: boolean) {
    this.katman.temizle(); this.cubuk.notYaz(); this.cubuk.bekle(null); this.bekliyor = false; this.y.kamera(null); this.cubuk.kisimlar(true);
    if (!this.demoda || s.gorev || s.soru) this.y.hatirla(s.bitis ? null : {s: s.ad});
    if (s.gosteri) {
      const imza = `${s.adim}|${JSON.stringify(s.ortam ?? null)}`; this.demo(true);
      if (s.kurulum) this.panelKur(s, yeniden || this.kurulan !== imza);
      else if (yeniden || this.kurulan !== imza || this.y.ed.deger().trimEnd() !== kodu(s.kod).trimEnd()) {
        if (!yeniden && this.kurulan === imza) this.y.ed.ayarla(kodu(s.kod)); else this.y.adim(s.adim ?? this.y.simdiki(), {kod: kodu(s.kod), ...(s.ortam ? {ortam: this.dunya(s.ortam)} : {})});
      }
      this.kurulan = imza;
    } else { this.demo(false); this.y.adim(s.bitis ? this.y.adimSayisi : s.gorev ?? s.soru ?? s.adim ?? this.y.simdiki()); }
    this.y.ed.isaretle([]);
    void this.y.duzen(s.duzen ?? 'esit');
    if (!s.i?.some(([, a]) => a === 'fare' || a === 'tikla' || a === 'degistir')) this.katman.gizle();
    // Sıradaki sesleri önceden indir
    const l = [this.ders.akis[this.i + 1]?.ses, this.ders.akis[this.i + 2]?.ses]; if (s.gorev || s.soru) { const g = this.ders.gorevler[s.gorev ?? s.soru!]; l.push(...[...(g.dogru ?? []), ...(g.ipucu ?? []), ...(g.soru ?? []), ...(Object.values(g.tani ?? {}))].map((a) => a && this.bul(a)?.ses || undefined)); }
    l.forEach((d) => void this.ses.yol(d));
  }
  /** Panel gösterisi: aynı yerde duruyorsa ekran titremesin diye yeniden kurulmaz */
  private panelKur(p: Parca, zorla: boolean) {
    const y = this.y, su = y.panel?.kurulum(), ayni = !zorla && su && kurulumOzu({...(p.kurulum as object), ...su}) === kurulumOzu({...su, ...(p.kurulum as object)});
    if (!ayni) y.adim(p.adim ?? y.simdiki(), {kurulum: JSON.parse(JSON.stringify(p.kurulum)), ...(p.ortam ? {ortam: this.dunya(p.ortam)} : {})});
    y.kok.classList.add('yn-panel');
    const acik = !!y.yer({panel: 'kapat'} as any); if (p.panel) { if (!ayni || !acik) y.panel?.ac(p.panel); } else if (acik && !ayni) y.panel?.kapat();
  }
  private async sahne(s: Sahne, i: number, yeniden: boolean, b: Bilet): Promise<number> {
    this.sahneKur(s, yeniden);
    if (s.gorev || s.soru) return this.gorev(s, i, b);
    if (s.dokun) return this.dokun(s, i, b);
    const p = (this.konusma = new Bilet()), v = b.kesilince(() => p.kes());
    try { await this.oynat(s, p); } finally { v(); }
    if (s.bitis) { this.y.hatirla(null); this.cubuk.yaz('Ders bitti. Sıradaki derse sayfadaki düğmeden geçebilirsin.'); return this.ders.akis.length; }
    return i + 1;
  }

  // ---- Konuşma: ses, saat ve sayfadaki işler birlikte ilerler ----

  private sesCalan = false; private tutuldu = false;
  private async oynat(p: Parca, b: Bilet, yer?: string): Promise<void> {
    const adres = await Promise.race([this.ses.yol(p.ses), new Promise<null>((c) => window.setTimeout(() => c(null), 6000))]); b.bak();
    if (p.ses && !adres && !this.ayar.sessiz && !this.sessizUyari) { this.sessizUyari = true; this.cubuk.notYaz('Ses inmedi, altyazıyla devam ediyorum. Bağlantın düzelince ses geri gelir.'); }
    if (p.perde) { await Promise.race([this.perdeSoz, new Promise((c) => window.setTimeout(c, 6000))]); b.bak(); }
    const z = {ad: p.ad, cumleler: p.cumleler, sure: Math.round(p.sure * FPS)};
    const isler = (p.i ?? []).map(([k, ad, ...a]) => { const an = (coz(k, z) as number) / FPS, on = ad === 'fare' || ad === 'tikla' || ad === 'panelbas' || ad === 'panelyaz' || ad === 'panelsec' || ad === 'panelkapat' ? 0.6 : ad === 'degistir' ? 0.7 : ad === 'sec' ? 0.5 : 0; return {ham: an, an: Math.max(0, an - on), on: Math.min(on, an), ad, a: coz(a, z).map((x) => (x === '$yer' ? yer : x))}; })
      .filter((x) => x.a.every((q) => q !== undefined)).sort((q, r) => q.ham - r.ham);
    // Fare işe erken çıkar ama kodu değiştiren işler yazıldıkları sırayı bozmaz: eklenmemiş satır değiştirilmeye kalkılmaz
    let onceki = 0; for (const x of isler) if (SIRALI.has(x.ad)) onceki = x.an = Math.max(x.an, onceki);
    isler.sort((q, r) => q.an - r.an);
    const el = this.ses.el, acik = new Set<Promise<unknown>>(); let n = 0, k = 1, hata: unknown = null, zincir: Promise<unknown> | null = null;
    this.T = 0; this.parca = p; this.cubuk.konus(p.cumleler); this.tutuldu = false; this.sesCalan = false;
    this.katman.perde.className = `yn-perde${p.perde ? ' var' : ''}`; if (p.perde) this.perdeYer(p); else this.perde?.kapat();
    if (adres) {
      el.src = adres; el.playbackRate = this.ayar.hiz; el.muted = this.ayar.sessiz; (el as any).preservesPitch = true;
      if (!this.durdu) try { await Promise.race([el.play(), new Promise((_, r) => window.setTimeout(() => r(new Error('zaman')), 2500))]); this.sesCalan = true; } catch (e) { if (!b.bitti && (e as Error).name === 'NotAllowedError' && !this.sessizUyari) { this.sessizUyari = true; this.cubuk.notYaz('Tarayıcı sesi engelledi. Sesi açmak için sayfada bir yere dokun.'); document.addEventListener('pointerdown', () => { this.ses.ac(); this.cubuk.notYaz(); }, {once: true}); } }
      else this.sesCalan = true;
      if (b.bitti) { el.pause(); throw new Kesildi(); }
    }
    try {
      await new Promise<void>((bitir, red) => {
        const son = (e?: unknown) => { birak(); vaz(); if (e) red(e); else bitir(); }, vaz = b.kesilince(() => son(new Kesildi()));
        const birak = this.saat.herAn((dt) => {
          if (hata) { son(hata); return; }
          // Söz bitmiş ama sayfadaki iş sürüyorsa (yazma, çalıştırma) sıradaki cümle bekler
          const c = p.cumleler[k], bekle = c ? c.bas - 0.12 : p.sure;
          if (this.tutuldu) { if (acik.size) return; this.tutuldu = false; if (this.sesCalan && c) void el.play().catch(() => {}); }
          let t = this.T + dt;
          if (this.sesCalan && !el.ended && !el.paused) { const f = el.currentTime - t; t = Math.abs(f) > 0.15 ? el.currentTime : t + f * 0.12; }
          if (acik.size && t >= bekle) { t = Math.max(this.T, bekle); this.tutuldu = true; if (this.sesCalan) el.pause(); }
          else if (c && t >= bekle) k++;
          this.T = Math.max(this.T, t);
          while (n < isler.length && isler[n].an <= this.T) {
            const x = isler[n++], is = (on: number) => this.is(x.ad, x.a, on, b, p);
            // Kodu değiştiren işler birbirini bekler: yazı bitmeden çalıştırılmaz
            const s = SIRALI.has(x.ad) && zincir ? zincir.then(() => { b.bak(); return is(x.on * 0.6); }) : is(Math.max(0, x.on - (this.T - x.an)));
            if (s && SIRALI.has(x.ad)) { const z2 = s.catch(() => {}).then(() => { if (zincir === z2) zincir = null; }); zincir = z2; }
            if (s) { const q = s.catch((e) => { if (!(e instanceof Kesildi)) hata = e; }).finally(() => acik.delete(q)); acik.add(q); }
          }
          if (p === this.ders.akis[this.i]) this.cubuk.konum(this.i, Math.min(1, this.T / p.sure));
          if (this.T >= p.sure && !acik.size) son();
        });
      });
    } finally { this.sesCalan = false; el.pause(); this.cubuk.sus(); if (this.parca === p) { this.parca = null; this.y.kamera(null); if (p.perde) { this.katman.perde.className = 'yn-perde'; } } }
  }
  /** Canlandırmanın sayfadaki yeri: bütün tahta, oyun ekranının üstü ya da kodun yanı */
  private perdeYer(p: Parca) {
    const e = this.katman.perde, tel = innerWidth <= 960, z = {ad: p.ad, cumleler: p.cumleler, sure: Math.round(p.sure * FPS)};
    // Yandaki canlandırma yalnızca bir şey gösterirken oyunun üstünü örter
    const dolu = (coz(p.perde!.gorsel, z) as any[]).map((g) => [(g.goster ?? g.gir ?? g.an ?? 0) / FPS - 0.3, (g.gizle ?? g.son ?? 1e9) / FPS + 0.2]);
    let acildi = false;
    const yerles = () => {
      if (this.parca !== p) { birak(); return; }
      let r: DOMRect | null; const d = this.y.kok.dataset.duzen;
      if (p.perde!.yer === 'yan') {
        r = this.katman.yer('oyun');
        if (!r || r.width < 60 || r.height < 60 || tel) { const ed = this.katman.yer('editor'); if (!ed) return; const sat = this.y.ed.deger().split('\n').length, alt = this.y.ed.yer(sat)?.bottom ?? ed.y; const u = Math.min(alt + 16, ed.bottom - ed.height * 0.42); r = new DOMRect(ed.x, u, ed.width, ed.bottom - u); }
      } else r = d === 'tahta' ? this.y.tahta.getBoundingClientRect() : this.katman.yer('oyun');
      if (!r) return;
      const dik = r.width < 620, o = dik ? r.width / r.height : p.perde!.yer === 'yan' ? 960 / 1080 : 16 / 9, w = Math.min(r.width, r.height * o), h = w / o;
      const d2 = dik ? Math.round(1080 / o / 40) * 40 : 0; if (!acildi || (dik && Math.abs(d2 - this.perdeDik) > 160)) { acildi = true; this.perdeDik = d2; this.perde?.ac(p, dik ? d2 : undefined); }
      e.style.cssText = `left:${r.x}px;top:${r.y}px;width:${r.width}px;height:${r.height}px;--w:${w}px;--h:${h}px`;
      e.classList.toggle('dolu', d === 'tahta'); e.classList.toggle('yan', p.perde!.yer === 'yan' && dolu.some(([a, b]) => this.T >= a && this.T < b));
    };
    const birak = this.saat.herKare(yerles); yerles();
  }
  private perdeDik = 0;
  /** Panelde son işten beri hata veren script */
  private scriptHata: {ad: string; hata: Hata} | null = null; private sonOz = '';
  private panelBasi(v: boolean) { this.scriptHata = null; this.sonOz = v ? kurulumOzu(this.y.panel?.kurulum()) : ''; }
  /** Dünyası adıyla verilen gösterinin blokları (paket.py dersin başına koyar) */
  private dunya(o: any) { if (!o?.dunya) return o; const {dunya, ...g} = o; return {...g, bloklar: [...((this.ders as any).dunyalar?.[dunya] ?? []), ...(g.bloklar ?? [])]}; }

  /** Sayfada yapılan tek bir iş. Promise dönerse sıradaki cümle onu bekler. */
  private is(ad: string, a: any[], on: number, b: Bilet, p: Parca): Promise<unknown> | void {
    const {y, katman: k, saat, ses} = this, ed = y.ed;
    const vur = async (metin: string, sn = 0.052) => { for (const parca of metin.match(/\n? {2,}|[\s\S]/g) ?? []) { ed.yaz(parca); if (parca.trim()) ses.tus(); await saat.sur(parca === ' ' ? sn * 0.7 : sn * (0.75 + ((parca.charCodeAt(0) * 7) % 10) / 18), b); } };
    switch (ad) {
      case 'fare': k.gorunur(a[0]); if (!k.yer(a[0])) return; void k.git(a[0] as Hedef, on || 0.45, b).catch(() => {}); return;
      case 'tikla': return (async () => {
        await k.git(a[0], on || 0.45, b); k.bas(); ses.efekt('tik');
        if (a[0] === 'calistir') { const s = await Promise.race([y.calistir(), saat.sur(6, b)]) as Sonuc | undefined; b.bak(); if (s && !s.iptal) { if (s.hata) ses.efekt('yanlis'); else if (s.sohbet.length) ses.efekt('mesaj'); } await saat.sur(0.3, b); }
        else await saat.sur(0.2, b);
      })();
      case 'yaz': return (async () => { const l = ed.deger().split('\n'), n = a[0] as number; if (l.length < n) { ed.imlec(l.length); ed.yaz('\n'.repeat(n - l.length)); } ed.imlec(n); await vur(a[1]); })();
      case 'ekle': return (async () => { ed.imlec(a[0]); await vur(`\n${a[1]}`, 0.045); })();
      case 'degistir': return (async () => {
        const [n, eski, yeni] = a as [number, string, string], r = k.yer(`${n}:${eski}`), s = (ed.deger().split('\n')[n - 1] ?? '').indexOf(eski); if (!r || s < 0) { console.warn('Değiştirilecek yer yok', p.ad, n, eski); return; }
        await k.git(`${n}:${eski[0] === '/' ? eski.slice(0, 2) : eski.slice(0, 1)}`, on || 0.4, b); k.bas(); ses.efekt('tik', 0.6);
        const q = k.secim(() => k.yer(`${n}:${eski}`) ?? r); void k.git(`${n}:${eski.slice(-1) === eski[0] ? eski : eski.slice(-2)}`, 0.35, b).catch(() => {});
        try { await saat.sur(0.4, b, (o) => q.oran(yumusak(o))); await saat.sur(0.25, b); } finally { q.bitir(); }
        ed.imlec(n, s + eski.length); ed.sil(eski.length); await vur(yeni);
      })();
      // Oyuncunun işi: ['olay', {tur: 'sagtik'}] ya da ['olay', {tur: 'sohbet', yazi: 'selam'}]
      case 'olay': return (async () => { y.olay(a[0]); ses.efekt('mesaj', 0.5); await saat.sur(0.5, b); })();
      // Oyunun altındaki sohbet / komut kutusuna yazıp Enter'a basar
      case 'sohbetyaz': return (async () => {
        const i = y.kok.querySelector<HTMLInputElement>('.tz-sohbet input'); if (!i) { console.warn('Sohbet kutusu yok', p.ad); return; }
        await k.git('sohbetKutusu', on || 0.4, b); k.bas(); ses.efekt('tik', 0.6); i.value = '';
        for (const h of String(a[0])) { i.value += h; i.dispatchEvent(new Event('input', {bubbles: true})); ses.tus(); await saat.sur(0.05, b); }
        await saat.sur(0.25, b); i.form?.requestSubmit(); ses.efekt('mesaj', 0.6); await saat.sur(0.4, b);
      })();
      // Mappet paneli: fare parçaya gider, basar / yazar / seçer
      case 'panelac': y.panel?.ac(a[0]); ses.efekt('tik'); return saat.sur(0.3, b);
      case 'panelkapat': return (async () => { await k.git('panel:kapat', on || 0.4, b); k.bas(); ses.efekt('tik'); y.panel?.kapat(); await saat.sur(0.3, b); })();
      case 'panelbas': return (async () => {
        // Yükleme gibi süren bir işin düğmesi biraz sonra çıkar: hızlı oynatmada fare ondan önce varmasın
        for (let i = 0; i < 50 && !k.yer(`panel:${a[0]}`); i++) await saat.sur(0.12, b);
        await k.git(`panel:${a[0]}`, on || 0.45, b); k.bas(); ses.efekt('tik'); if (/#\d+$/.test(a[0])) kacinci(y.kok, a[0])?.click(); else if (!y.panel?.bas(a[0])) console.warn('Panelde yok:', a[0], p.ad); await saat.sur(0.3, b); })();
      case 'panelyaz': return (async () => {
        await k.git(`panel:${a[0]}`, on || 0.4, b); k.bas(); ses.efekt('tik', 0.6); if (!k.yer(`panel:${a[0]}`)) console.warn('Panelde yok:', a[0], p.ad);
        if (a[2]) { y.panel?.yaz(a[0], '', a[2] as number); await saat.sur(0.15, b); }
        const sayi = y.kok.querySelector<HTMLInputElement>(`[data-p="${a[0]}"]`)?.type === 'number'; if (sayi) { y.panel?.yaz(a[0], String(a[1])); ses.tus(); } // sayı kutusu yarım yazılmış "-" kabul etmez
        else for (const h of String(a[1])) { y.panel?.yaz(a[0], h); ses.tus(); await saat.sur(0.055 + ((h.charCodeAt(0) * 7) % 10) / 300, b); }
        await saat.sur(0.15, b);
      })();
      case 'panelsec': return (async () => { await k.git(`panel:${a[0]}`, on || 0.4, b); k.bas(); ses.efekt('tik'); await saat.sur(0.25, b); if (!y.panel?.sec(a[0], a[1])) console.warn('Panelde yok:', a[0], p.ad); await saat.sur(0.3, b); })();
      // Satırda verilen metnin önüne yazar (metin yoksa satır sonuna)
      case 'arasina': return (async () => {
        const [n, once, yeni] = a as [number, string, string], s = (ed.deger().split('\n')[n - 1] ?? '').indexOf(once); if (s < 0) return;
        await k.git(`${n}:${once.slice(0, 1)}`, on || 0.4, b); k.bas(); ses.efekt('tik', 0.6); ed.imlec(n, once ? s : undefined); await saat.sur(0.15, b); await vur(yeni);
      })();
      // Editörün renk paletini açar, rengi seçer: gerçek öğrencinin yapacağı gibi
      case 'renksec': return (async () => {
        const [n, once, harf] = a as [number, string, string], s = (ed.deger().split('\n')[n - 1] ?? '').indexOf(once), d = y.kok.querySelector<HTMLElement>('.tz-renk'), ac = (v: boolean) => { if (d && (d.getAttribute('aria-expanded') === 'true') !== v) d.click(); }; if (s < 0) return;
        const bitir = b.kesilince(() => ac(false));
        try {
          await k.git(`${n}:${once.slice(0, 1)}`, on || 0.4, b); k.bas(); ses.efekt('tik', 0.6); ed.imlec(n, s); await saat.sur(0.25, b);
          await k.git('renk', 0.4, b); k.bas(); ses.efekt('tik'); ac(true); await saat.sur(0.35, b);
          await k.git(`renk-${harf}`, 0.4, b); k.bas(); ses.efekt('tik'); ed.yaz(`§${harf}`); await saat.sur(0.2, b);
        } finally { bitir(); ac(false); }
      })();
      case 'sec': return (async () => { const ust = k.yer(`${a[0]}:`), alt = k.yer(`${a[1]}:`), kutu = k.yer('editor'); if (ust && alt && kutu && (ust.top < kutu.top || alt.bottom > kutu.bottom)) { ed.imlec(a[1]); ed.imlec(a[0]); } const r1 = k.yer(`${a[0]}:`), r2 = k.yer(`${a[1]}:`); if (!r1 || !r2) return; const l: ReturnType<Katman['secim']>[] = []; for (let n = a[0]; n <= a[1]; n++) { const r = ed.yer(n); if (r && r.width > 2) l.push(k.secim(() => ed.yer(n))); } try { await saat.sur(0.5, b, (o) => l.forEach((q, i) => q.oran(Math.max(0, Math.min(1, o * l.length - i))))); await saat.sur(0.5, b); } finally { l.forEach((q) => q.bitir()); } })();
      case 'kod': y.ed.ayarla(kodu(a[0])); ses.efekt('tus'); return;
      case 'odak': ed.isaretle(a[0] ?? []); return;
      case 'oku': return (async () => { for (const n of a[0] as number[]) { ed.isaretle([n]); await saat.sur(a[1] ?? 0.8, b); } ed.isaretle([]); })();
      case 'etiket': { const sn = typeof a[3] === 'number' ? a[3] / FPS : p.sure; k.etiket(a[0], a[1], a[2], saat.t + Math.max(0.4, sn - this.T)); return; }
      case 'isaret': k.gorunur(a[0]); k.isaret(a[0], !this.demoda && (this.bekliyor || (p as Sahne).gorev) ? Infinity : saat.t + Math.max(0.4, (typeof a[1] === 'number' ? a[1] / FPS : p.sure) - this.T)); return;
      case 'duzen': void y.duzen(a[0]); return;
      case 'kutla': k.kutla(a[0]); ses.efekt('kutlama'); return;
      case 'sohbet': void y.calistir(); ses.efekt('mesaj'); return;
      case 'kamera': {
        const h = a[0] as Bakis, sn = a[1] ?? 1.2; let o = 0; const bas = saat.t; void sn;
        y.kamera(() => { o = Math.min(1, (saat.t - bas) / sn); const e = yumusak(o), i = {x: 0.5, z: 0.5, yon: 0, egim: 3, ...(a[2] as Partial<Bakis>)}, ara = (n: 'x' | 'z' | 'yon' | 'egim') => i[n] + ((h[n] ?? i[n]) - i[n]) * e; return {x: ara('x'), z: ara('z'), yon: ara('yon'), egim: ara('egim')}; }); return; // yazılmayan yön ya da yer olduğu gibi kalır
      }
      default: console.warn('Bilinmeyen iş', ad);
    }
  }

  // ---- Cevaplar ----

  private bul(ad: string): Parca | undefined { const p = this.ders.tepki[ad] ?? this.ortak.tepki[ad]; return p && {...p, ad: `t:${ad}`}; }
  /** Bir cevabı söyler; yarıda kesilirse false döner */
  private async soyle(ad: string, b: Bilet, yer?: string): Promise<boolean> {
    const p = this.bul(ad); if (!p) return true; this.y.kok.dataset.tepki = ad;
    this.konusma?.kes(); const k = (this.konusma = new Bilet()), v = b.kesilince(() => k.kes());
    try { await this.oynat(p, k, yer); return true; } catch (e) { if (e instanceof Kesildi && !b.bitti) return false; throw e; } finally { v(); }
  }
  private olay = (o: Olay) => {
    this.bosSure = 0;
    if (o.t === 'dokundu') { this.dokunuldu(o.ne ?? ''); return; }
    if (o.t === 'adim') { this.adimaGit(o.no ?? 0); return; }
    if (o.t === 'calisti') this.scriptHata = null;
    if (o.gosteri || this.demoda) return;
    // Panelde oyunda kendiliğinden olan işler de "yazdi" yollar: kurulum aynıysa öğrenci bir şey yapmamıştır
    if (o.t === 'yazdi' && this.y.panel) { const v = this.y.panel.kurulum(), oz = v && kurulumOzu(v); if (oz) { if (oz === this.sonOz) return; this.sonOz = oz; this.scriptHata = null; } }
    if (o.t === 'yazdi') { this.yazildi = true; this.bosSev = Math.min(this.bosSev, 1); this.katman.isaretleriSil(); this.katman.gizle(); }
    if (o.t === 'oyunda') this.oyunda = !!o.acik;
    if (this.durdu && o.t !== 'yazdi' && o.t !== 'oyunda') this.devam();
    this.kuyruk.koy(o);
  };
  /** Gösteri sürerken sayfaya dokunan öğrenci: durup ne istediğini sor */
  private dokunuldu(ne: string) {
    if (this.ders.akis[this.i]?.dokun) return;
    if (this.durdu) { this.devam(); return; }
    this.dur(); this.cubuk.notYaz(ne === 'editor' || ne === 'calistir' ? 'Şu an ben gösteriyorum, senin kodun güvende. İstersen anlatımı atlayıp kendin dene.' : 'Durdurdum. Hazır olunca devam edelim.');
    this.cubuk.bekle(this.ders.akis.some((s, j) => j > this.i && s.gorev) ? ['dene'] : []);
  }
  private bosta = (dt: number) => {
    if (!this.bekliyor || this.parca || this.oyunda || this.demoda) return;
    this.bosSure += dt / this.saat.hiz; // gerçek saniye
    if (this.yazildi && this.bosSure > 8) { this.yazildi = false; this.bosSure = 0; this.kuyruk.koy({t: 'yazdidurdu'}); return; }
    if (this.bosSev < BOSTA.length && this.bosSure > BOSTA[this.bosSev]) { this.bosSure = 0; this.kuyruk.koy({t: 'bosta', no: this.bosSev++}); }
  };

  /** Sıra öğrencide: anlat, bekle, yaptığına göre cevap ver. Dönen: sıradaki sahne. */
  private async gorev(s: Sahne, i: number, b: Bilet): Promise<number> {
    const {y, cubuk, katman} = this, n = (s.gorev ?? s.soru)!, g: Gorev = this.ders.gorevler[n], bilgi = y.bilgi(n), soruMu = !!s.soru, panelMi = bilgi.tur === 'panel', listeMi = bilgi.tur === 'liste', tasiMi = bilgi.tur === 'tasi';
    const konan = new Set<number>(); let sonDurum = '', sonGecen = -1, sonHata = '';
    this.kuyruk.bosalt(); this.yazildi = false; this.oyunda = false; this.bosSure = 0; this.bosSev = 0; this.bekliyor = true; this.panelBasi(panelMi); if (n === 1) y.gec(0);
    let gecti = false, kal = false, hatali = 0, ipucuNo = 0, cumle = Promise.resolve(true); const sayac: Record<string, number> = {};
    const yardim = (): Emir[] => (gecti ? ['devam'] : [...(g.ipucu?.length || g.kilavuz || tasiMi ? ['ipucu' as const] : []), ...(g.goster ? ['goster' as const] : []), 'gec']);
    const konus = (ad: string, yer?: string) => { katman.isaretleriSil(); y.ed.isaretle([]); const p = this.soyle(ad, b, yer); p.then((t) => { if (t) this.kuyruk.koy({t: 'sustu', kod: ad}); }).catch(() => {}); cumle = p; return p; };
    // Panel görevinde ipucu, öğrencinin kaldığı yere göre seçilir; aynı yerde ikinci kez istenirse genel ipuçlarına geçer
    let sonKilavuz = '';
    let hataAdimi: string | undefined; const siradaki = () => g.kilavuz?.find((x) => ![x.bitti].flat().some((q) => kosulTutar(q, y)));
    const ipucu = () => {
      const l = g.ipucu ?? [], k = siradaki();
      if (k && (k.ad !== sonKilavuz || !l.length)) { sonKilavuz = k.ad; void konus(k.ad); return; }
      sonKilavuz = ''; if (l.length) void konus(l[ipucuNo++ % l.length]);
      else if (tasiMi) { const no = bilgi.parca!.findIndex((_, i) => !konan.has(i)); if (no >= 0) { void konus('tasi-ipucu'); katman.isaret(`parca-${no}`, Infinity); } }
    };
    // Paneldeki scriptin hatası: aynı hata aynı kodla ikinci kez gelirse susar
    const panelHatasi = (h: Hata, ad?: string) => {
      const kay = y.panel?.kurulum()?.scripts ?? {}, adlar = Object.keys(kay); ad ??= adlar.length === 1 ? adlar[0] : undefined;
      const v = ad ? kay[ad] : undefined, kod = (typeof v === 'string' ? v : v?.code) ?? (panelEditoru(y)?.deger() as string | undefined) ?? '', iz = `${h.satir}|${(h.mesaj ?? '').slice(0, 24)}|${JSON.stringify(kay)}`, sira = siradaki()?.ad;
      // Hata duruyor ama öğrenci bir adım ilerledi: sıradaki işi söyle
      if (iz === sonHata) { if (sira && hataAdimi && sira !== hataAdimi) { hataAdimi = sira; sonKilavuz = sira; void konus(sira); } return; }
      hataAdimi = sira;
      sonHata = iz; sonDurum = ''; hatali++; this.hataYasandi = true; this.ses.efekt('yanlis', 0.7);
      const dogrusu = (typeof g.kod === 'string' ? g.kod : g.kod?.[ad ?? '']) ?? '', t = tani({gecti: false, hata: h, kod, sohbet: [], denetim: []}, {ad: '', tur: 'panel', baslangic: dogrusu, cozum: dogrusu});
      // Kod doğru, dünya eski modülü tutuyor gibi durumlar: dersin bu hataya kendi cevabı
      const oz = durumBul({no: 0, gecti: false, hata: h, kod: kurulumOzu(y.panel?.kurulum()), sohbet: [], denetim: [{etiket: '', gecti: false, neden: h.mesaj ?? ''}]} as Sonuc, g.durum?.filter((x) => x.hata === 'oyunda'));
      if (oz) { cubuk.notYaz(oz.yazi); void konus(oz.ad, oz.yer); return; }
      const k = g.tani?.[t.kod] ?? (t.kod === 'bos' && !kod ? 'hata' : t.kod); cubuk.notYaz(t.yazi); void konus(this.bul(k) ? k : 'hata', t.yer); if (t.yer) y.ed.isaretle([parseInt(t.yer, 10)]);
    };
    cubuk.bekle(yardim());
    if (listeMi) cubuk.notYaz('Bunları kendi oyununda yap, bitirdikçe işaretle. Şimdi oyunun yoksa bu adımı geçebilirsin.');
    if (soruMu || listeMi || tasiMi) void this.y.duzen('soru').then(() => { if (!b.bitti) this.secenekleriGoster(); });
    // Anlatırken de dinler: erken davranan beklemez
    { const k = (this.konusma = new Bilet()), v = b.kesilince(() => k.kes()); this.oynat(s, k).then(() => { katman.duyur('Sıra sende!'); katman.gizle(); this.kuyruk.koy({t: 'sustu', kod: 'gorev'}); }, () => {}).finally(v); }
    for (;;) {
      const o = await this.kuyruk.al(b); this.bosSure = 0;
      if (o.t === 'gec') { if (gecti) return i + 1; this.konusma?.kes(); await this.soyle('atladi', b); return i + 1; }
      else if (o.t === 'devam') { this.konusma?.kes(); return i + 1; }
      else if (o.t === 'ipucu') { this.bosSev = Math.max(this.bosSev, 1); ipucu(); }
      else if (o.t === 'goster') { const de = await this.goster(g, n, s, b); cubuk.bekle(yardim()); cubuk.notYaz(); this.kuyruk.bosalt(); this.yazildi = false; this.bosSev = 1; if (de) void konus('simdisen'); }
      else if (o.t === 'yazdi' || o.t === 'oyunda') { if (gecti) kal = true; }
      else if (o.t === 'scripthatasi') { if (panelMi && !gecti) panelHatasi(o.hata!, o.ad); }
      else if (o.t === 'calisti' && panelMi) { this.yazildi = false; katman.isaretleriSil(); if (gecti) kal = true; }
      else if (o.t === 'calisti') { y.kok.classList.remove('yn-yaziyor'); if (innerWidth <= 960) (document.activeElement as HTMLElement)?.blur?.(); this.konusma?.kes(); katman.isaretleriSil(); cubuk.notYaz(); this.yazildi = false; if (gecti) kal = true; }
      else if (o.t === 'cevap' && soruMu) {
        const ad = g.soru?.[(o as any).secenek ?? -1] ?? (o.dogru ? 'dogru' : 'yanlis'); this.ses.efekt(o.dogru ? 'dogru' : 'yanlis');
        if (o.dogru) { gecti = true; cubuk.bekle(yardim()); katman.kutla({secenek: (o as any).secenek} as any); }
        requestAnimationFrame(() => this.secenekleriGoster()); void konus(ad);
      } else if (o.t === 'cevap' && tasiMi) {
        const no = (o as any).parca as number; this.ses.efekt(o.dogru ? 'dogru' : 'yanlis', o.dogru ? 0.7 : 0.6); katman.isaretleriSil();
        if (!o.dogru) { void konus(g.tasi?.[no] ?? `tasi-yanlis${konan.size % 2 ? '-2' : ''}`); continue; }
        konan.add(no); if (gecti || konan.size < bilgi.parca!.length) continue;
        gecti = true; cubuk.bekle(yardim()); katman.kutla('metin'); void konus(g.dogru?.[0] ?? 'dogru');
      } else if (o.t === 'isaret' && listeMi) {
        const {kac = 0, toplam = 1} = o as any; this.ses.efekt('dogru', 0.6);
        if (kac >= toplam && !gecti) { gecti = true; cubuk.bekle(yardim()); cubuk.notYaz(); katman.kutla('metin'); void konus(g.dogru?.[0] ?? 'dogru'); }
      } else if (o.t === 'sonuc' && panelMi && !(o as any).gecti && !(o as any).iptal) {
        // Panelde her tıklama denetlenir: yalnızca söylenecek yeni bir şey varsa konuş
        const r = {...(o as unknown as Sonuc)}; r.kod = kurulumOzu(y.panel?.kurulum()); if (gecti) continue;
        const gecen = r.denetim.filter((d) => d.gecti).length, neden = r.denetim.find((d) => !d.gecti)?.neden, oz = durumBul(r, g.durum),
          // Denetimin oyunda çalıştırdığı scriptin hatasına dersin kendi cevabı varsa o söylenir
          adli = /^"([^"]*)" scriptinde /.exec(neden ?? '')?.[1], h = r.hata ?? this.scriptHata?.hata ?? (adli && oz ? null : nedenHatasi(neden));
        if (h) panelHatasi(h, this.scriptHata?.ad ?? adli);
        else {
          sonHata = ''; if (gecen > sonGecen && sonGecen >= 0) this.ses.efekt('dogru', 0.5);
          if (oz && oz.ad !== sonDurum) { sonDurum = oz.ad; if (!oz.iyi) this.ses.efekt('yanlis', 0.4); cubuk.notYaz(oz.yazi ?? neden); void konus(oz.ad, oz.yer); } else if (gecen !== sonGecen) cubuk.notYaz(gecen ? neden : undefined);
          if (!oz) sonDurum = '';
        }
        sonGecen = gecen;
      } else if (o.t === 'sonuc' && !soruMu && !listeMi && !tasiMi) {
        const r = o as unknown as Sonuc; if (r.iptal) continue;
        if (r.gecti) {
          const ilk = !gecti; gecti = true; cubuk.bekle(yardim()); this.ses.efekt('mesaj');
          if (!ilk) { cubuk.notYaz('Bu da çalıştı. Hazır olunca devam edelim.'); continue; }
          const l = [g.dogru?.[0] ?? `dogru${['', '-2', '-3', '-4'][this.havuz++ % 4]}`];
          if (hatali && !this.soylenen.duzelttin) { l.push('duzelttin'); this.soylenen.duzelttin = 1; } else if (r.benzer === 'farkli' && g.baska !== false && !this.soylenen.baska) { l.push('baska'); this.soylenen.baska = 1; }
          void (async () => { for (const [j, ad] of l.entries()) { const t = j === l.length - 1 ? konus(ad) : this.soyle(ad, b); if (!(await t)) return; } })().catch(() => {});
        } else {
          const t = tani(r, bilgi); if (t.yazim) { hatali++; this.hataYasandi = true; }
          this.ses.efekt('yanlis', 0.7);
          // Pencereli adımda sohbet ancak düğmeye basınca dolar: boş olması yanlış değildir
          if (t.kod === 'hicsohbet' && !(g.tani && 'hicsohbet' in g.tani) && /\bcreate(?:Athena)?UI\b/.test(bilgi.cozum ?? '')) t.kod = 'eksik';
          const oz = durumBul(r, g.durum); let ad = oz?.ad ?? (g.tani && t.kod in g.tani ? g.tani[t.kod] : t.kod); if (ad === null) ad = r.hata ? 'hata' : 'eksik'; else if (!this.bul(ad ?? '')) ad = r.hata ? 'hata' : (g.tani?.eksik ?? 'eksik');
          if (oz) { t.yer = oz.yer ?? t.yer; if (oz.yazi) t.yazi = oz.yazi; }
          const kac = (sayac[ad] = (sayac[ad] ?? 0) + 1); let yer = t.yer;
          if (!yer && (t.kod === 'degismedi' || t.kod === 'hicsohbet')) { const k = (bilgi.baslangic ?? '').split('\n').findIndex((x) => /\.send\(/.test(x)); if (k >= 0) yer = `${k + 1}:${bilgi.baslangic!.split('\n')[k].trim()}`; }
          cubuk.notYaz(innerWidth > 960 && r.denetim.some((d) => d.neden === t.yazi) ? undefined : t.yazi);
          // Aynı yanlış: ikincide görevin ipucu, üçüncüde göstermeyi öner
          if (kac === 2 && g.ipucu?.length) ipucu(); else if (kac >= 3 && g.goster) void konus('tekrar', yer); else void konus(ad, yer);
          if (yer && r.hata) y.ed.isaretle([parseInt(yer, 10)]);
        }
      } else if (o.t === 'bosta') { if (gecti || listeMi) continue; if (o.no === 0 && !g.kilavuz) void konus('bosta'); else if (o.no! <= 1) ipucu(); else if (g.goster) void konus('bosta-3'); }
      else if (o.t === 'yazdidurdu') { if (gecti || soruMu || this.parca || listeMi || tasiMi) continue; if (panelMi) ipucu(); else void konus('calistirmadi'); }
      else if (o.t === 'sustu' && gecti) {
        if (kal || this.oyunda) { cubuk.notYaz('İstediğin kadar dene. Hazır olunca Devam et düğmesine bas.'); continue; }
        await this.saat.sur(0.7, b); if (!kal && !this.oyunda) return i + 1;
      }
      void cumle;
    }
  }
  /** "Ben göstereyim": öğrencinin kodu kenara alınır, çözüm sayfada yapılır, sonra her şey yerine konur */
  private async goster(g: Gorev, n: number, s: Sahne, b: Bilet) {
    const p = g.goster && this.bul(g.goster); if (!p) return false;
    this.konusma?.kes(); this.katman.temizle(); this.cubuk.bekle(['gec']); this.demo(true); if (p.duzen) await this.y.duzen(p.duzen); if (p.kurulum) this.panelKur({...p, adim: n}, true); else this.y.adim(n, {kod: kodu(p.kod), ...(p.ortam ? {ortam: this.dunya(p.ortam)} : {})});
    const k = (this.konusma = new Bilet()), v = b.kesilince(() => k.kes()), dinle = async () => { for (;;) { const o = await this.kuyruk.al(k); if (o.t === 'gec' || o.t === 'devam') { k.kes(); return; } } };
    dinle().catch(() => {});
    try { await this.oynat(p, k); } catch (e) { if (b.bitti || !(e instanceof Kesildi)) throw e; } finally { v(); k.kes(); }
    this.demo(false); this.y.adim(n); this.y.ed.isaretle([]); void this.y.duzen(s.duzen ?? 'esit'); this.katman.gizle();
    return !/sen (bas|yap|dene)/.test(p.cumleler[p.cumleler.length - 1].metin);
  }

  /** Soru ekranında uzun metin varsa şıkların hepsi görünene kadar kaydırır */
  private secenekleriGoster() {
    const e = [...this.y.kok.querySelectorAll<HTMLElement>('.soru')].find((x) => x.offsetParent);
    e?.scrollIntoView({block: 'end', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
  }

  /** Kodun üstünde bir yere dokunma sorusu */
  private async dokun(s: Sahne, i: number, b: Bilet): Promise<number> {
    const d = s.dokun!, {katman, cubuk} = this, kap = document.createElement('div'); kap.className = 'yn-dokun'; let yanlis = 0;
    const icinde = (l: string[] | undefined, x: number, y: number) => (l ?? []).some((h) => { const r = katman.yer(h); return r && x >= r.x - 8 && x <= r.right + 8 && y >= r.y - 6 && y <= r.bottom + 6; });
    const yer = () => { const r = katman.yer('editor'); if (r) kap.style.cssText = `left:${r.x}px;top:${r.y}px;width:${r.width}px;height:${r.height}px`; };
    const birak = this.saat.herKare(yer); yer(); katman.kok.append(kap); this.bekliyor = true; this.bosSev = 0; this.bosSure = 0; this.kuyruk.bosalt(); cubuk.bekle(['gec']);
    kap.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (this.durdu) this.devam(); this.kuyruk.koy({t: 'dokunus', ne: icinde(d.dogru, e.clientX, e.clientY) ? 'dogru' : icinde(d.yakin, e.clientX, e.clientY) ? 'yakin' : 'baska'}); });
    const k = (this.konusma = new Bilet()), v = b.kesilince(() => k.kes()); this.oynat(s, k).then(() => katman.duyur('Sıra sende!'), () => {}).finally(v);
    try {
      for (;;) {
        const o = await this.kuyruk.al(b); this.bosSure = 0;
        if (o.t === 'gec' || o.t === 'devam') { this.konusma?.kes(); return i + 1; }
        if (o.t === 'dokunus') {
          const dogru = o.ne === 'dogru'; this.ses.efekt(dogru ? 'dogru' : 'yanlis');
          if (dogru) { kap.remove(); katman.temizle(); katman.isaret(d.dogru[0]); katman.kutla(d.dogru[0]); await this.soyle(d.cevap.dogru, b); return i + 1; }
          if (++yanlis >= 2) katman.isaret(d.dogru[0]);
          void this.soyle(o.ne === 'yakin' ? d.cevap.yakin ?? d.cevap.baska : d.cevap.baska, b).catch(() => {});
        } else if (o.t === 'bosta') { katman.isaret(d.dogru[0]); void this.soyle(d.cevap.baska, b).catch(() => {}); }
      }
    } finally { birak(); kap.remove(); }
  }
}

/** Sayfanın çağırdığı tek işlev. basla() dokunuşla aynı anda çağrılmalı ki ses açılabilsin. */
export const ac = (yuzey: Yuzey, o: {taban: string; ders: string; surum?: string}) => { const y = new Yonetmen(yuzey, o); return {basla: (k?: string) => void y.basla(k), duraklat: () => y.dur(), kapat: () => y.kapat()}; };
