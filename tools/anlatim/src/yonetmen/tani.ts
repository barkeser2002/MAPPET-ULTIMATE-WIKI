import type {Bilgi, Durum, Sonuc} from './tur';

/** Öğrencinin yazdığına bakıp ne olduğunu söyler. `kod` ortak cevapların adıdır; `yer` "satır:metin", `yazi` ekranda kalan kısa not. */
export type Tani = {kod: string; yer?: string; yazi?: string; yazim?: boolean};

const KIVRIK = /[“”„‟«»‘’]/;
type Parcali = {dis: string; yazilar: string[]; acik: boolean; yorum: number};
/** Satırı tırnak içi ve dışı diye ayırır; tırnak içleri aynı uzunlukta boşlukla dolar. */
export const ayir = (s: string): Parcali => {
  let dis = '', t = '', y = '', yorum = -1; const yazilar: string[] = [];
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (t) { if (c === '\\') { y += c + (s[i + 1] ?? ''); dis += '  '; i++; continue; } if (c === t) { yazilar.push(y); y = ''; t = ''; dis += c; } else { y += c; dis += ' '; } continue; }
    if (c === '"' || c === "'") { t = c; dis += c; continue; }
    if (c === '/' && s[i + 1] === '/') { yorum = i; break; }
    dis += c;
  }
  return {dis, yazilar, acik: !!t, yorum};
};
/** İki kelime arasında kaç harf farkı var (en çok 3'e kadar bakar) */
export const fark = (a: string, b: string): number => {
  if (Math.abs(a.length - b.length) > 2) return 9;
  let o = Array.from({length: b.length + 1}, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) n[j] = Math.min(o[j] + 1, n[j - 1] + 1, o[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); o = n; }
  return o[b.length];
};
const adlar = (k: string) => [...new Set(k.split('\n').flatMap((s) => ayir(s).dis.match(/[\p{L}_$][\p{L}\p{N}_$]*/gu) ?? []))];
const kucuk = (s: string) => s.replace(/[İIı]/g, 'i').toLowerCase();
const duz = (k: string) => k.replace(/\s+/g, '');

export const tani = (s: Pick<Sonuc, 'gecti' | 'hata' | 'kod' | 'sohbet' | 'denetim' | 'degismedi'>, b: Bilgi): Tani => {
  if (s.gecti) return {kod: 'dogru'};
  const kod = s.kod.replace(/\r/g, ''), L = kod.split('\n'), P = L.map(ayir), h = s.hata, bilinen = adlar(`${b.baslangic ?? ''}\n${b.cozum ?? ''}`), once = (b.baslangic ?? '').split('\n');
  const yer = (i: number, metin?: string) => `${i + 1}:${metin ?? L[i]?.trim() ?? ''}`, bul = (f: (p: Parcali, i: number) => unknown) => P.findIndex((p, i) => f(p, i));
  const hs = h?.satir ? h.satir - 1 : -1;
  if (!kod.trim()) return {kod: 'bos'};
  if (h?.tur === 'sonsuz') return {kod: 'sonsuz', yer: hs >= 0 ? yer(hs) : undefined, yazi: 'Kod durmadan dönüyordu, durdurdum.'};

  if (h) {
    const y = h.tur === 'yazim';
    // Tırnaklar: önce bunlar, çünkü eksik tırnak satırın geri kalanını da bozar
    let i = bul((p) => KIVRIK.test(p.dis));
    if (y && i >= 0) return {kod: 'egik', yer: yer(i), yazim: true, yazi: `${i + 1}. satır: eğik tırnakları düz tırnak (") ile değiştir.`};
    i = bul((p) => p.acik);
    if (y && i >= 0) return {kod: 'tirnak', yer: yer(i), yazim: true, yazi: `${i + 1}. satır: yazı bir tırnakla başlayıp bir tırnakla bitmeli.`};
    // send(Merhaba); tırnaksız yazı
    i = bul((p, j) => /\b(send|sendAs|executeCommand|setTitle|broadcast\w*)\s*\(\s*[\p{L}]/u.test(p.dis) && !p.yazilar.length && p.dis !== ayir(once[j] ?? '').dis && !/\(\s*[\p{L}_$][\p{L}\p{N}_$]*\s*[),.+[(]/u.test(p.dis.replace(/\(\s*([\p{L}]+)\s*\)/u, (m, w) => (bilinen.includes(w) ? m : '(? ?)'))));
    if (i >= 0) return {kod: 'disarida', yer: yer(i), yazim: true, yazi: `${i + 1}. satır: cümleni iki tırnağın arasına al.`};
    i = bul((p) => /"\s*[\p{L}\p{N}][^,;)+]*\)/u.test(p.dis.replace(/"\s*"/g, '"" ').replace(/""\s*/g, '"')) && p.yazilar.length === 1);
    if (y && i >= 0 && /"[^"]*"\s*[\p{L}]/u.test(L[i])) return {kod: 'disarida', yer: yer(i), yazim: true, yazi: `${i + 1}. satır: tırnağın dışında kalan yazıyı içine al.`};
    // Parantezler
    const say = (c: string) => P.reduce((t, p) => t + p.dis.split(c).length - 1, 0);
    if (y) {
      const a = say('(') - say(')'), k = say('{') - say('}');
      i = bul((p) => p.dis.split('(').length > p.dis.split(')').length && !/\bfunction\b[^)]*$/.test(p.dis));
      if (a > 0) { if (i < 0) i = bul((p) => p.dis.split('(').length > p.dis.split(')').length); return {kod: 'parantez', yer: yer(Math.max(0, i)), yazim: true, yazi: `${Math.max(0, i) + 1}. satır: açılan parantez kapanmamış, bir ) eksik.`}; }
      if (a < 0) { i = bul((p) => p.dis.split(')').length > p.dis.split('(').length); return /\w\s*"/.test(P[i]?.dis ?? '') ? {kod: 'parantez', yer: yer(i), yazim: true, yazi: `${i + 1}. satır: yazıdan önceki ( eksik.`} : {kod: 'fazla', yer: yer(i, ')'), yazim: true, yazi: `${i + 1}. satır: fazladan bir ) var.`}; }
      if (k > 0) return {kod: 'suslu', yer: yer(L.length - 1), yazim: true, yazi: 'Kodun en sonunda bir } eksik.'};
      if (k < 0) { i = bul((p) => /\{/.test(p.dis)); return i < 0 ? {kod: 'suslu', yer: yer(0), yazim: true, yazi: 'İlk satırın altında { eksik.'} : {kod: 'fazla', yer: yer(L.map((x) => x.trim()).lastIndexOf('}'), '}'), yazim: true, yazi: 'Fazladan bir } var.'}; }
      // p send("...") ya da psend("...")
      i = bul((p) => /\b[a-z_]\w*\s+(send|get\w+|set\w+)\s*\(/.test(p.dis) && !/\b(var|return|new|function|else|typeof)\s+\w+\s*\(/.test(p.dis));
      if (i >= 0) return {kod: 'nokta', yer: yer(i, L[i].trim().split('(')[0]), yazim: true, yazi: `${i + 1}. satır: araya nokta koy, örneğin p.send(...)`};
    }
    // Tanınmayan kelimeler: çözümdeki adlarla karşılaştır
    const yeni = adlar(kod).filter((w) => !bilinen.includes(w)), satirda = (w: string) => P.findIndex((p) => new RegExp(`(^|[^\\p{L}\\p{N}_$])${w.replace(/\$/g, '\\$')}(?![\\p{L}\\p{N}_$])`, 'u').test(p.dis));
    const sirali = [...yeni].sort((a, c) => Number(satirda(c) === hs) - Number(satirda(a) === hs));
    for (const w of sirali) { const o = bilinen.find((x) => x !== w && kucuk(x) === kucuk(w)); if (o) return {kod: 'harf', yer: yer(satirda(w), w), yazim: true, yazi: `${satirda(w) + 1}. satır: ${w} yerine ${o} yaz.`}; }
    for (const w of sirali) {
      const bit = bilinen.find((x) => x.length > 3 && bilinen.some((q) => q !== x && kucuk(w) === kucuk(q + x))); // psend
      if (bit) { const q = w.slice(0, w.length - bit.length); return {kod: 'nokta', yer: yer(satirda(w), w), yazim: true, yazi: `${satirda(w) + 1}. satır: ${q} ile ${bit} arasına nokta koy.`}; }
      const o = bilinen.filter((x) => x.length > 2).map((x) => [fark(kucuk(x), kucuk(w)), x] as const).sort((a, c) => a[0] - c[0])[0];
      if (o && o[0] <= (o[1].length > 5 ? 2 : 1)) return {kod: 'taninmadi', yer: yer(satirda(w), w), yazim: true, yazi: `${satirda(w) + 1}. satır: ${w} yerine ${o[1]} yazmak istedin herhalde.`};
    }
    if (!/\bfunction\s+main\b/.test(P.map((p) => p.dis).join('\n')) && (h.cins === 'main-yok' || !y)) return {kod: 'mainyok', yazim: true, yazi: 'İlk satır böyle başlamalı: function main(c)'};
    const w = sirali.find((x) => satirda(x) === hs);
    if (!y && w) return {kod: 'taninmadi', yer: yer(hs, w), yazim: true, yazi: h.aciklama ?? `${hs + 1}. satır: Mappet ${w} kelimesini tanımıyor.`};
    return {kod: 'hata', yer: hs >= 0 ? yer(hs) : undefined, yazim: true, yazi: h.aciklama};
  }

  // Hata yok ama görev tamam değil
  const neden = s.denetim.find((d) => !d.gecti)?.neden;
  let i = L.findIndex((x) => /^\s*\/\/.*\w\s*\(.*\)/.test(x) && !once.includes(x));
  if (i >= 0) return {kod: 'yorumda', yer: yer(i, '//'), yazi: `${i + 1}. satır: baştaki // işaretini sil.`};
  if (s.degismedi ?? duz(kod) === duz(b.baslangic ?? '')) return {kod: 'degismedi', yazi: neden};
  if (!/\bfunction\s+main\b/.test(P.map((p) => p.dis).join('\n'))) return {kod: 'mainyok', yazi: 'İlk satır böyle başlamalı: function main(c)'};
  i = bul((p, j) => p.yazilar.some((x) => !x.trim()) && !ayir(once[j] ?? '').yazilar.some((x) => !x.trim()));
  if (i >= 0) return {kod: 'bostirnak', yer: yer(i), yazi: neden};
  if (!s.sohbet.length && /\.send\(/.test(b.cozum ?? '')) return {kod: 'hicsohbet', yazi: neden};
  return {kod: 'eksik', yazi: neden};
};

/** Göreve özel durumlardan ilk uyanı. `yer` "~metin" ise metnin geçtiği satır bulunur. */
export const durumBul = (s: Pick<Sonuc, 'hata' | 'kod' | 'sohbet' | 'denetim'>, l: Durum[] = []): (Durum & {yer?: string}) | undefined => {
  const kod = s.kod.replace(/\r/g, ''), var_ = (r: string | undefined, m: string) => r === undefined || new RegExp(r, 'iu').test(m);
  const d = l.find((x) => (x.hata === null || !!x.hata === !!s.hata) && var_(x.kod, kod) && (x.yok === undefined || !new RegExp(x.yok, 'iu').test(kod)) && var_(x.sohbet, s.sohbet.join('\n')) && var_(x.neden, s.denetim.filter((q) => !q.gecti).map((q) => q.neden).join('\n')));
  if (!d?.yer?.startsWith('~')) return d;
  const m = d.yer.slice(1), n = kod.split('\n').findIndex((x) => x.includes(m));
  return {...d, yer: n < 0 ? undefined : `${n + 1}:${m}`};
};
