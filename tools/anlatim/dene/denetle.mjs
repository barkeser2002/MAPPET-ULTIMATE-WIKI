// Ders dosyasını tarayıcı açmadan denetler: node dene/denetle.mjs [slug...]
// Bakılanlar: zamanlardaki sözcükler, iş ve cevap adları, işaret edilen metin o an kodda var mı, metin kuralları, adımla aynı kod.
import {readFileSync, readdirSync} from 'node:fs';
import {dirname, resolve} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
const K = resolve(dirname(fileURLToPath(import.meta.url)), '..'), oku = async (s) => (await import(pathToFileURL(resolve(K, `ders/${s}.mjs`)))).default;
const ISLER = 'fare tikla yaz ekle degistir arasina renksec sec kod odak oku etiket isaret duzen kutla sohbet kamera panelac panelbas panelyaz panelsec panelkapat sohbetyaz olay'.split(' ');
const RENK = ['mavi', 'yesil', 'pembe', 'turuncu', 'sari', 'mor'];
const PARCA = [.../const TUR[^{]*\{([\s\S]*?)\n\};/.exec(readFileSync(resolve(K, 'src/Katmanlar.tsx'), 'utf8'))[1].matchAll(/(\w+): [A-Z]/g)].map((m) => m[1]);
const YER = 'editor calistir basaal basaAl oyun sohbet sohbetKutusu hotbar defter sonuc hata tetik gorev denetim metin goster renk'.split(' ');
const sade = (s) => s.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}]/gu, ''), m0 = (c) => (Array.isArray(c) ? c[0] : c);
const ortak = await oku('ortak'), secilen = process.argv.slice(2), hepsi = readdirSync(resolve(K, 'ders')).filter((f) => f.endsWith('.mjs') && f !== 'ortak.mjs').map((f) => f.slice(0, -4));
const DERS = resolve(K, '../site/bootcamp/dersler'); let toplam = 0;

// Gösteride çalıştırılan kod yazım hatası veriyorsa haber ver. Bilerek bozuk gösterilen kod da çıkar: sorun sayılmaz, bakılsın diye yazılır.
let bakilacak = new Map();
const derle = (ad, kod, z) => { try { new Function(kod); } catch (e) { if (!bakilacak.has(ad)) bakilacak.set(ad, `${z}: ${e.message}`); } };

for (const slug of secilen.length ? secilen : hepsi) {
  bakilacak = new Map();
  const d = await oku(slug), l = [], de = (ad, m) => l.push(`${ad}: ${m}`), tepki = {...ortak.tepki, ...d.tepki}, adlar = new Set();
  const yol = readdirSync(DERS).find((f) => f.endsWith(`-${slug}.md`)), md = yol ? readFileSync(resolve(DERS, yol), 'utf8').replace(/\r/g, '') : '';
  if (!md) de(slug, 'sitede böyle bir ders yok');
  const adimlar = md.split(/^## /m).slice(1).map((p) => ({ad: p.split('\n')[0].trim(), blok: (n) => (new RegExp('```' + n + '\\n([\\s\\S]*?)\\n```').exec(p) ?? [])[1], p}));
  // Panel adımında öğrencinin önündeki kod: kurulumda 'ac:' ile açılan ya da tek script
  const panelKod = (a) => { try { const k = JSON.parse(a.blok('kurulum')).scripts ?? {}, y = /^ac: scripts\/(.+)$/m.exec(a.p)?.[1], v = k[y ?? Object.keys(k)[0]]; return typeof v === 'string' ? v : v?.code ?? ''; } catch (e) { return ''; } };
  const turu = (a) => (a.blok('secenek') ? 'soru' : a.blok('liste') ? 'liste' : a.blok('tasi') ? 'tasi' : a.blok('kurulum') ? 'panel' : a.blok('baslangic') !== undefined ? 'kod' : 'son');
  const zaman = (ad, c, z) => {
    const m = /^@(?:son|(\d+)(?:(!)|:([^+#-]+?)(?:#(\d+))?)?)([+-]\d+)?$/u.exec(z); if (!m) return de(ad, `anlaşılmayan zaman ${z}`); if (m[1] === undefined) return;
    const s = c[+m[1]]; if (!s) return de(ad, `${m[1]}. cümle yok (${z})`); if (!m[3]) return;
    const n = m0(s).split(/\s+/).filter((w) => sade(w).startsWith(sade(m[3]))).length; if (n < +(m[4] ?? 1)) de(ad, `"${m[3]}"${m[4] ? '#' + m[4] : ''} sözcüğü yok: ${m0(s)}`);
  };
  const gez = (v, f) => { if (typeof v === 'string') { if (/^@(son|\d)/.test(v)) f(v); } else if (Array.isArray(v)) v.forEach((x) => gez(x, f)); else if (v && typeof v === 'object') Object.values(v).forEach((x) => gez(x, f)); };
  const parca = (ad, p, bas) => {
    const c = p.c ?? []; if (!c.length) de(ad, 'cümle yok');
    for (const s of c) { const t = m0(s), o = (Array.isArray(s) && s[1]) || t; if (/^Önce\b/.test(o)) de(ad, `"Önce" ile başlıyor: ${t}`); if (/[—–→§]/.test(o)) de(ad, `okunamayan işaret: ${o}`); if (t.length > 210) de(ad, `uzun cümle (${t.length}): ${t.slice(0, 50)}`); if (/(?<![\p{L}\p{N}_])(function|main|sendTitle|sendActionBar|return|else|states?|true|false|null|[cpxyzCP])(?![\p{L}\p{N}_’'])/u.test(o)) de(ad, `okunuşu yok: ${o}`); }
    gez(p.i, (z) => zaman(ad, c, z)); gez(p.perde, (z) => zaman(ad, c, z));
    for (const g of p.perde?.gorsel ?? []) { if (!PARCA.includes(g.t)) de(ad, `bilinmeyen canlandırma ${g.t}`); for (const [t, k] of [['kutu', 'deger'], ['maddeler', 'maddeler'], ['kagit', 'isler'], ['parcali', 'parcalar'], ['kod', 'satirlar'], ['renkler', 'liste'], ['duzelt', 'duzelt']]) if (g.t === t && g[k] === undefined) de(ad, `${t}: ${k} yok`); }
    const scr = p.kurulum?.scripts, script = (y) => { const x = /^scripts\/(.+)$|^kayit\/(.+)$/.exec(y ?? ''), v = scr?.[x?.[1] ?? x?.[2]]; return v === undefined ? null : v.split('\n'); };
    let kod = p.kurulum ? script(p.panel) ?? script('scripts/' + Object.keys(scr ?? {})[0]) ?? [] : (bas ?? '').split('\n');
    if (!p.kurulum && bas === undefined) kod = [];
    const var_ = (h, is) => { if (typeof h !== 'string') return; const m = /^(\d+):([\s\S]*)$/.exec(h); if (!m) { if (!YER.includes(h) && !/^(renk|parca|kutu|madde|simge)-\w+$/.test(h) && !/^panel:./.test(h) && h !== '$yer') de(ad, `bilinmeyen yer ${h}`); return; } if (m[2] && kod.length > (kod[0] ? 0 : 1) && !(kod[m[1] - 1] ?? '').includes(m[2])) de(ad, `${is}: ${m[1]}. satırda "${m[2]}" yok: ${kod[m[1] - 1] ?? '(satır yok)'}`); };
    for (const [z, is, ...a] of p.i ?? []) {
      if (!ISLER.includes(is)) de(ad, `bilinmeyen iş ${is}`);
      if (['fare', 'tikla', 'isaret', 'kutla'].includes(is)) var_(a[0], is);
      if (is === 'etiket') { var_(a[0], is); if (!RENK.includes(a[2])) de(ad, `renk ${a[2]}`); }
      if (['degistir', 'arasina', 'renksec'].includes(is)) { var_(`${a[0]}:${a[1]}`, is); const n = a[0] - 1; if (kod[n] !== undefined) kod[n] = is === 'degistir' ? kod[n].replace(a[1], () => a[2]) : kod[n].replace(a[1], () => (is === 'renksec' ? '§' : '') + a[2] + a[1]); kod = kod.join('\n').split('\n'); }
      if (is === 'yaz') { while (kod.length < a[0]) kod.push(''); kod[a[0] - 1] += a[1]; kod = kod.join('\n').split('\n'); }
      if (is === 'ekle') kod.splice(a[0], 0, ...a[1].split('\n'));
      if (is === 'kod') kod = [...(a[0] ?? [])];
      if (is === 'panelbas' || is === 'panelac') { const y = script(a[0]); if (y) kod = y; else if (a[0] === 'tamam') kod = ['function main(c)', '{', '    // Buraya kodunu yaz', '}']; }
      if (p.gosteri && (is === 'sohbet' || is === 'sohbetyaz' || is === 'tikla' && a[0] === 'calistir' || is === 'panelbas' && (/^fonk\//.test(a[0]) || a[0] === 'kaydet'))) derle(ad, kod.join('\n'), z);
      if (/^panel(bas|yaz|sec)$/.test(is) && typeof a[0] !== 'string') de(ad, `${is}: panel yolu yazılmamış`);
    }
    if (p.gosteri) derle(ad, kod.join('\n'), 'sonunda');
    return kod.join('\n');
  };

  for (const s of d.akis) {
    if (adlar.has(s.ad)) de(s.ad, 'aynı ad iki kez'); adlar.add(s.ad);
    const n = s.gorev ?? s.soru, a = adimlar[(n ?? s.adim ?? 1) - 1]; if (!s.bitis && !a) { de(s.ad, `${n ?? s.adim}. adım yok`); continue; }
    if (s.gosteri && !s.kod && !s.kurulum) de(s.ad, 'gösteride kod yok');
    if (n !== undefined) { const t = turu(a); if (s.soru && t !== 'soru') de(s.ad, `${n}. adım soru değil, ${t}`); if (s.gorev && t === 'soru') de(s.ad, `${n}. adım soru`); if (!d.gorevler[n]) de(s.ad, `gorevler[${n}] yok`); }
    parca(s.ad, s, s.kod ? s.kod.join('\n') : a && turu(a) === 'panel' ? panelKod(a) : a?.blok('baslangic'));
    // Tahta boş açılmasın: ilk cümlede bir şey görünmeli
    if (s.duzen === 'tahta' && s.gosteri && d.no > 1) { const g = s.perde?.gorsel ?? [], ilk = (v) => typeof v === 'number' || /^@0/.test(v ?? ''); if (!g.some((x) => [x.goster ?? x.gir ?? (Array.isArray(x.an) ? x.an[0] : x.an) ?? 0].some(ilk))) de(s.ad, 'tahta ilk cümlede boş'); }
    if (s.dokun) for (const k of Object.values(s.dokun.cevap)) if (!tepki[k]) de(s.ad, `cevap yok: ${k}`);
    if (s.dokun && s.kod) for (const h of [...(s.dokun.dogru ?? []), ...(s.dokun.yakin ?? [])]) { // dokunulacak yer kodda gerçekten var mı
      const m = /^(\d+):([\s\S]*)$/.exec(h); if (m && !(s.kod[m[1] - 1] ?? '').includes(m[2])) de(s.ad, `dokunulacak yer kodda yok: ${h}`);
    }
  }
  adimlar.forEach((a, i) => { const t = turu(a); if (t !== 'son' && !d.akis.some((s) => (s.gorev ?? s.soru) === i + 1)) de(slug, `${i + 1}. adımın (${a.ad}, ${t}) sahnesi yok`); });
  for (const [n, g] of Object.entries(d.gorevler)) {
    const a = adimlar[n - 1], ad = `görev ${n}`, yer = [...(g.dogru ?? []), ...(g.ipucu ?? []), ...(g.soru ?? []), ...(g.goster ? [g.goster] : []), ...Object.values(g.tani ?? {}).filter(Boolean), ...(g.durum ?? []).map((x) => x.ad), ...(g.kilavuz ?? []).map((x) => x.ad), ...Object.values(g.tasi ?? {})];
    if (a && turu(a) === 'panel' && !g.kilavuz) de(ad, 'panel görevinde kilavuz yok');
    for (const x of g.kilavuz ?? []) if (!x.bitti) de(ad, `kilavuz ${x.ad}: bitti koşulu yok`);
    for (const k of yer) if (!tepki[k]) de(ad, `cevap yok: ${k}`);
    if (g.soru && a?.blok('secenek') && g.soru.length !== a.blok('secenek').split('\n').filter((x) => /^- \[/.test(x)).length) de(ad, 'şık sayısı tutmuyor');
    for (const x of g.durum ?? []) for (const k of ['kod', 'yok', 'sohbet', 'neden']) if (x[k] !== undefined) try { new RegExp(x[k], 'iu'); } catch (e) { de(ad, `düzenli ifade ${x[k]}: ${e.message}`); }
    // Cevaplar öğrencinin kodu üstünde söylenir; kaba denetim başlangıç koduna göre
    for (const k of new Set(yer)) if (d.tepki[k]) parca(`${ad} ${k}`, {...d.tepki[k], i: d.tepki[k].gosteri ? d.tepki[k].i : d.tepki[k].i?.map((x) => (typeof x[2] === 'string' && /^\d+:/.test(x[2]) ? x : x))}, d.tepki[k].kod ? d.tepki[k].kod.join('\n') : a && turu(a) === 'panel' ? (/dogru|kaydet/.test(k) && (typeof g.kod === 'string' ? g.kod : Object.values(g.kod ?? {})[0])) || panelKod(a) : k.endsWith('dogru') ? a?.blok('cozum') : a?.blok('baslangic'));
    if (g.goster && a && turu(a) === 'kod') { const p = d.tepki[g.goster]; const son = parca(`${ad} göster`, p, p?.kod?.join('\n')); const o = (x) => (x ?? '').replace(/\s+/g, ''); if (o(son) !== o(a.blok('cozum'))) de(ad, `gösterinin sonucu çözümle aynı değil:\n${son}`); }
  }
  for (const k of Object.keys(d.tepki)) { const kul = JSON.stringify([d.gorevler, d.akis.map((s) => s.dokun)]); if (!kul.includes(`"${k}"`)) de(k, 'hiç kullanılmıyor'); }
  const u = [...new Set(l)]; toplam += u.length; const say = (l) => l.flatMap((p) => p.c ?? []).reduce((t, c) => t + m0(c).length, 0), harf = say(d.akis), tumHarf = harf + say(Object.values(d.tepki));
  console.log(`${slug}: ${d.akis.length} sahne, ${Object.keys(d.tepki).length} cevap, yaklaşık ${(harf / 14.5 / 60).toFixed(1)} dk konuşma (cevaplarla ${(tumHarf / 14.5 / 60).toFixed(1)}), ${u.length ? u.length + ' sorun' : 'sorun yok'}`); u.forEach((x) => console.log('  - ' + x)); bakilacak.forEach((m, ad) => console.log(`  ? ${ad}: kod derlenmiyor, bilerek mi? (${m})`));
}
process.exitCode = toplam ? 1 : 0;
