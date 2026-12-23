// 122. ders: boss arenasını tasarlamak ve bölmek. Yedi cümle, dört hal tablosu, tek ayar tablosu, kararı veren döngü, başarısızlık listesi, boş iskelet, ikinci boss. Gösterilerin örneği: küçük bir sinema (gişe, perde, sabahçı). Biçim: ../OKU.md
// Arenanın kodu uzun ve altı adımda da var: kurulumlar ders metninden okunur, burada yalnız gösterilerin değişiklikleri durur.
import {readFileSync, readdirSync} from 'node:fs';
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/\brequire\b/g, 'rikuayr'], [/\breturn\b/g, 'ritörn'], [/\bfalse\b/g, 'fols'], [/\btrue\b/g, 'tru'], [/\bNPC\b/g, 'en pi si'], [/\bsavas\b/g, 'savaş'], [/\bodul\b/g, 'ödül'], [/\bkapali\b/g, 'kapalı'], [/\bgec\b/g, 'geç'], [/\bsure\b/g, 'süre'], [/\bbossOldu\b/g, 'boss öldü'], [/\bbosaldi\b/g, 'boşaldı'], [/\bsureDoldu\b/g, 'süre doldu'], [/\bcikti\b/g, 'çıktı'], [/\bacildi\b/g, 'açıldı'], [/\blength\b/g, 'lengt'], [/\bdogur\b/g, 'doğur'], [/\bcikar\b/g, 'çıkar'], [/\bkapiya\b/g, 'kapıya'], [/\bgiris\b/g, 'giriş'], [/\buye\b/g, 'üye'], [/\btick\b/g, 'tik']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Dersin kendi kurulumları, ortamları ve çözümleri ----
const DK = new URL('../../site/bootcamp/dersler/', import.meta.url), MD = readFileSync(new URL(readdirSync(DK).find((f) => f.endsWith('-arena-tasarimi.md')), DK), 'utf8').replace(/\r/g, ''), BOL = MD.split(/^## /m).slice(1);
const BLK = (n, ad, i = 0) => [...BOL[n - 1].matchAll(new RegExp('```' + ad + '\\n([\\s\\S]*?)\\n```', 'g'))].map((m) => m[1])[i], ORT = (n) => JSON.parse(/^ortam: (.*)$/m.exec(BOL[n - 1])[1]);
const KUR = (n) => JSON.parse(BLK(n, 'kurulum')), COZ = (n, ad = 'cozum', i = 0) => { const k = KUR(n); new Function('k', 'yap', BLK(n, ad, i))(k, () => {}); return k; };
const AH = 'arena/hal', AY = 'arena/ayar', AB = 'arena/boss', AN = 'arena', PANELLI = [3, 4, 5, 6, 7, 8], BAS_K = {}, SON_K = {}, O = {}; for (const n of PANELLI) { BAS_K[n] = KUR(n); SON_K[n] = COZ(n); O[n] = {varliklar: [], ...ORT(n)}; }
export const KONTROL = SON_K;
/** Scriptte parça değiştirir; bulamazsa durur */
const DEG = (k, ad, ...d) => { let s = k.scripts[ad]; for (const [a, b] of d) { if (!s.includes(a)) throw new Error(`DEG: ${ad} içinde yok: ${a}`); s = s.replace(a, () => b); } return {...k, scripts: {...k.scripts, [ad]: s}}; };
/** Bir scriptin satırları (sondaki boş satır olmadan) */
const L = (k, ad) => k.scripts[ad].replace(/\n$/, '').split('\n');
/** Çözümün eklediği satırlar canlı yazılsın diye: çözümden o satırlar çıkmış hali */
const SIZ = (l, ...ar) => { const c = [...l]; for (const [n, kac] of [...ar].reverse()) c.splice(n - 1, kac); return c; }, ARA = (l, n, kac) => l.slice(n - 1, n - 1 + kac).join('\n');
const NO = (l, m) => { const n = l.findIndex((x) => x.includes(m)) + 1; if (!n) throw new Error('NO: yok ' + m); return n; };
// ---- Kod parçaları ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], ALT = (...l) => l.flatMap((f, i) => (i ? ['', ...f] : f)), SC = (o) => Object.fromEntries(Object.entries(o).map(([a, l]) => [a, l.join('\n') + '\n']));
const TAS = (x, ad, sagYazi, script, fonksiyon) => ({id: 'trigger', x, y: 64, z: 4, ad, sagYazi, sag: [{tur: 'script', siklik: 1, ad: script, fonksiyon}]}), DEFT_ = 'c.getServer().getStates()';
// ---- Gösterilerin örneği: sinema ----
const FILM = '    film: {sureDoldu: "kapali"}', SALON = ALT(['var GECIS =', '{', '    kapali: {bilet: "bekliyor"},', '    bekliyor: {sureDoldu: "film"}', '};'], F('hal(c)', `return ${DEFT_}.getString("salon") || "kapali";`), F('haber(c, ad)', 'var yeni = GECIS[hal(c)][ad];', '', 'if (!yeni) return c.send("§7Şimdi olmaz: " + ad);', '', `${DEFT_}.setString("salon", yeni);`, 'perde(c, yeni);'),
  F('bilet(c)', 'haber(c, "bilet");'), F('sure(c)', 'haber(c, "sureDoldu");'), ['// ---- Hazır parçalar ----', 'var RENK = {kapali: 15, bekliyor: 4, film: 3};'], F('perde(c, ad)', 'var yun = mappet.createBlockState("minecraft:wool", RENK[ad]);', '', 'c.getWorld().fill(yun, -3, 65, 11, 4, 68, 11);', 'c.send("§eSalon: §f" + ad);'));
const KSALON = {araclar: ['ayar'], scripts: SC({salon: SALON}), blocks: [TAS(2, 'Gişe', 'Bilet al', 'salon', 'bilet'), TAS(-2, 'Saat', 'Süre doldu', 'salon', 'sure')]};
const KBILET = {araclar: ['ayar'], betik: {'salon/ayar': {benzersiz: false}}, scripts: SC({salon: ALT(['var FIYAT = 5;'], F('bilet(c)', 'c.send("§eBilet: §f" + FIYAT + " altın");')), 'salon/ayar': ['module.exports =', '{', '    fiyat: 5', '};']}), blocks: [TAS(2, 'Gişe', 'Bilet al', 'salon', 'bilet')]};
const KSABAH = {araclar: ['ayar'], settings: {}, scripts: SC({salon: ALT(F('film(c)', 'yaz(c, "film");'), F('sabah(c)', 'yaz(c, "kapali");'), F('yaz(c, ad)', `${DEFT_}.setString("salon", ad);`))}), blocks: [TAS(2, 'Makine', 'Filmi başlat', 'salon', 'film')]};
const D3 = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; };
const SINEMA = [...D3('planks', -5, 63, 3, 6, 63, 11), ...D3('stonebrick', -5, 64, 11, 6, 64, 11), ...D3('stonebrick', -5, 69, 11, 6, 69, 11), ...D3('stonebrick', -5, 65, 11, -4, 68, 11), ...D3('stonebrick', 5, 65, 11, 6, 68, 11), ...D3('wool', -3, 65, 11, 4, 68, 11, 15), ['glowstone', -5, 70, 11], ['glowstone', 6, 70, 11]];
const OSIN = {bloklar: SINEMA, taze: true, kontrol: ['blok:0', 'blok:1'], defterGoster: ['salon'], varliklar: [['villager', -1.4, 8.4, {yaw: 0}], ['villager', 3.4, 8.4, {yaw: 0}]]}, OBIL = {...OSIN, kontrol: ['blok:0'], defterGoster: false}, OSAB = {...OSIN, kontrol: ['blok:0', ['kapat', 5, 'Sunucuyu kapat aç']]};
// ---- Gösterilerin arenaları: geri sayım kısa ----
const HIZ = (k, ...d) => DEG(k, AY, ['bekliyor: 5', 'bekliyor: 2'], ...d), KSON = DEG(DEG(SON_K[8], AY, ['bekliyor: 5', 'bekliyor: 2'], ['odul: 6', 'odul: 4'], ['can: 40', 'can: 14'], ['can: 60', 'can: 24']), 'arena/uye', ['AYAR.merkez.x, ', 'AYAR.merkez.x + (liste(c).length - 1) * 2, ']), KSON2 = DEG(KSON, AB, ['(U.no(c) - 1) %', 'U.no(c) %']);
const KTERS = (() => { const k = HIZ(COZ(5, 'yanlis', 0)); return {...k, scripts: {...k.scripts, arena: k.scripts.arena + ['', '// Boss ile oyuncu aynı anda düşer', ...F('ikisi(c)', 'dugme(c);', 'c.getSubject().damage(100);')].join('\n') + '\n'}, blocks: [k.blocks[0], {...k.blocks[1], ad: 'Aynı anda', sagYazi: 'İkisi birden düşsün', sag: [{...k.blocks[1].sag[0], fonksiyon: 'ikisi'}]}]}; })();
const KBAK = DEG(SON_K[3], AH, ['bekliyor: 5', 'bekliyor: 2'], ['odul: 5', 'odul: 3']), KCOK = HIZ(BAS_K[6]), KIKI = DEG(HIZ(DEG(SON_K[7], AN, ['    B.temizle(c);\n    c.scheduleScript', '    c.scheduleScript'])), AB, ['AYAR.merkez.x, AYAR.merkez.y, AYAR.merkez.z);\n\n    if', 'AYAR.merkez.x - 1.2 + (U.no(c) % 2) * 2.4, AYAR.merkez.y, AYAR.merkez.z);\n\n    if']);
const TAS0 = 'blok/0', TAS1 = 'blok/1', ECE = 'kapi/Ece/0', VUR = 'dovus/gardiyan,buzcu', KAPA = 'kapat/5', ICERI = {x: 0.5, z: 0.4, yon: 0, egim: 0};
// ---- Tahta ----
const B = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), KUTU = (x, y, boy, ad, r, an, deger, o) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger, ...o}), KART = (x, y, w, satirlar, r, an, son, punto = 60) => ({t: 'kod', x, y, w, punto, r, an, satirlar: [satirlar].flat(), ...(son ? {son} : {})});
const KAGIT = (x, y, w, baslik, isler, an, o) => ({t: 'kagit', x, y, w, baslik, isler, gir: an, goster: an, ...o}), OYUN = (ad, o) => ({t: 'oyun', x: 90, y: 40, w: 1740, h: 740, ad, gir: 2, ...o}), BY = (l) => l.map(([yazi, punto, r, an, son]) => B(90, 1740, 830, yazi, punto, r, an, son ? son + '-5' : undefined));
const KIM = (ad, x, z, o) => ({tur: 'villager', ad, x, z, yon: 180, ...o}), SEN = (ad, x, z, o) => ({tur: 'player', ad, x, z, yon: 180, ...o}), GOLEM = (x, z, o) => ({tur: 'villager_golem', ad: 'Gardiyan', x, z, yon: 180, ...o});
const BOS = D3('air', -14, 64, -4, 14, 74, 24), PERDE = (x, y, z) => D3('wool', x, y, z, x + 1, y + 1, z, 14), HAVA = (x, y, z) => D3('air', x, y, z, x + 1, y + 1, z);
const EV = [...D3('planks', -4, 64, 9, 5, 67, 9), ...D3('planks', -4, 64, 10, -4, 67, 13), ...D3('planks', 5, 64, 10, 5, 67, 13), ...D3('air', 0, 64, 9, 1, 66, 9), ...HAVA(-3, 65, 9), ...HAVA(3, 65, 9)], CATI = [...D3('brick_block', -5, 68, 8, 6, 68, 14), ...D3('brick_block', -4, 69, 9, 5, 69, 13), ...D3('brick_block', -3, 70, 10, 4, 70, 12)];
/** Küçük arena: yuvarlak taş zemin, arkasında duvar ve iki fenerli kule */
const MEYDAN = (() => { const l = [...BOS]; for (let x = -8; x <= 9; x++) for (let z = 2; z <= 18; z++) { const u = Math.hypot(x - 0.5, z - 9.5); if (u < 7.4) l.push([u > 5.4 && u < 6.4 ? 'nether_brick' : 'stonebrick', x, 63, z]); else if (u < 8.6 && z > 10) l.push(...D3('stonebrick', x, 64, z, x, 66, z)); } for (const x of [-7, 8]) l.push(...D3('stonebrick', x, 64, 11, x, 68, 11), ['glowstone', x, 69, 11]); return l; })();
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], OY = (z) => [z, 'fare', 'oyun'], SOH = (z) => [z, 'fare', 'sohbet'], GOR = (z) => [z, 'fare', 'gorev'], DEFT = (z) => [z, 'fare', 'defter'], PB = (z, ...yol) => yol.map((y) => [z, 'panelbas', y]);
const KY = (ad) => 'kayit/' + ad, IS = (z, yol) => [[z, 'fare', 'panel:' + yol], [z, 'isaret', 'panel:' + yol]], YAZ = (z, metin) => [z, 'etiket', 'gorev', metin, 'sari', '@0+900'], DOS = (z, ad) => IS(z, KY(ad));
// ---- Kurulumun JSON yazısındaki yerler ----
const Q = '\\\\"', T = `["'\\\\]*`, W = '(?:\\\\n| )*', G = '(?:[^"\\\\]|\\\\.)*', IN = (ad, x) => `"${ad}":"${G}${x}`, OL = (ad) => `olay\\(c, *${Q}${ad}${Q}`, ACIK = {acik: true}, SON = {kod: '^$'};
const GI = (bu, sonraki, x) => `giris\\.${bu}(?:(?!${sonraki}).)*${x}`, GB = (x) => GI('bekliyor', 'giris\\.savas', x), GS = (x) => GI('savas', 'giris\\.odul', x), GO = (x) => GI('odul', 'giris\\.kapali', x), GK = (x) => GI('kapali', 'Buradan', x);
/** Script hatası: hem dünya kurulurken çıkanı hem denetimde çıkanı yakalar */
const ER = (ad, neden, o) => [{hata: 'oyunda', neden, ...o, ad}, {neden, ...o, ad}], HEP = 'satırda hata';
const BAKTI = IN(AH, 'function olay(?:(?!module\\.).)*\\[ad\\]'), SLK = '"server_load":\\[\\{', SL = SLK + '[^\\]]*"ad":"arena"[^\\]]*"fonksiyon":"acildi"';
// ---- Çözüm satırları ----
const H3 = L(SON_K[3], AH), H30 = L(BAS_K[3], AH), N3S = NO(H3, 'bekliyor: {'), N3O = NO(H3, 'var yeni = GECIS'), H3B = SIZ(H3, [N3S, 3], [N3O, 7]);
const Y4 = L(SON_K[4], AY), N4Y = NO(Y4, 'sure:'), H4 = L(SON_K[4], AH), H40 = L(BAS_K[4], AH), N4G = NO(H40.slice(1), 'SURE[yeni]');
const A5 = L(SON_K[5], AN), A50 = L(BAS_K[5], AN), N5 = NO(A5, 'if (bossOldu(c) &&');
const A6 = L(SON_K[6], AN), A60 = L(BAS_K[6], AN), N6C = NO(A6, 'function cikti') + 2, N6A = NO(A6, 'function acildi') + 2;
const A7 = L(SON_K[7], AN), A70 = L(BAS_K[7], AN), N7 = ['bekliyor', 'savas', 'odul', 'kapali'].map((h) => NO(A7, `H.giris.${h} = `) + 2), U7 = [4, 2, 1, 6], A7B = SIZ(A7, ...N7.map((n, i) => [n, U7[i]]));
const Y8 = L(SON_K[8], AY), Y80 = L(BAS_K[8], AY), N8 = NO(Y80, 'npc: "gardiyan"');

// ---- Denemelerin yanlış kodları ----
const kod = (l) => ['kod', l], TK = (k, ad, ...d) => kod(L(DEG(k, ad, ...d), ad)), IPU = ['ipucu'], bas = (...l) => l.map((x) => ['bas', x]), KD = ['bas', 'kaydet'], AC = ['bas', 'panelAc'], KAPAT = ['bas', 'kapat'], BASTAN = ['bas', 'bastan'], KAY = (ad) => ['bas', KY(ad)];
const S3 = (...d) => TK(SON_K[3], AH, ...d), ILK3 = (...r) => TK(BAS_K[3], AH, ['    // Üç satır daha: bekliyor, savas, odul\n\n', r.join('')]), R3 = [0, 1, 2].map((i) => H3[N3S - 1 + i] + '\n'), SA = (k, n) => (...d) => TK(k, AN, ...d), S5 = SA(SON_K[5]), S6 = SA(SON_K[6]), S7 = SA(SON_K[7]), S4H = (...d) => TK(SON_K[4], AH, ...d), S4Y = (...d) => TK(SON_K[4], AY, ...d), S8 = (...d) => TK(SON_K[8], AY, ...d);
const Y = (n, i, ad) => kod(L(COZ(n, 'yanlis', i), ad)), K5 = [0, 1, 2].map((i) => A5[N5 - 1 + i] + '\n'), TET = 'tetik/server_load', FN = (m) => ['yaz', 'alan/fonksiyon', m], CS = '    U.cikar(c.getSubject());\n}\n\n// Sunucu', AS = '    defter(c).setString("arena", "kapali");\n';
const B7 = ARA(A7, N7[0], 4) + '\n', W7 = ARA(A7, N7[1], 2) + '\n', O7 = ARA(A7, N7[2], 1) + '\n', K7 = ARA(A7, N7[3], 6) + '\n', Y7 = ['1. Yeni', '2. Boss', '3. KAZ', '4. Boss'].map((m) => A70[NO(A70, '// ' + m) - 1] + '\n\n'), I7 = (...l) => TK(BAS_K[7], AN, ...l.map((x, i) => [Y7[i], x]));

export default ders(oku({
  slug: 'arena-tasarimi', no: 122, seviye: 'zor', baslik: 'Tasarla ve böl',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 8, kurulum: KSON, ortam: O[8], duzen: 'oyun', on: 0.9, art: 1.6, c: [
      'Kapı taşına dokunuyorum, Ece de geliyor. Geri sayım başladı.',
      ['Savaş! Heykele birlikte vuruyoruz. Devrildi, kazandık!', null, 0.8],
    ], i: [...PB('@0:dokunuyorum', TAS0), ...PB('@0:geliyor', ECE), OY('@0:geri'), ...PB('@1:heykele', VUR), ...PB('@1:vuruyoruz', VUR, VUR), ...PB('@1:devrildi', VUR), ['@1:kazandık', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 8, kurulum: KSON2, ortam: O[8], duzen: 'oyun', on: 1.6, art: 1.5, c: [
      'Kapı kendiliğinden kapandı. Yeniden dokunuyorum, bu kez Buz Devi geliyor.',
      'Bu arenanın iskeletini bugün sen kuracaksın.',
    ], i: [...PB('@0:dokunuyorum', TAS0), OY('@0:buz'), ['@1:sen', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 3, kurulum: BAS_K[3], ortam: O[3], duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste yeni özelliği kapalı koyup üç kişiye açtın. Bugün büyük iş başlıyor.',
      'Dört derste bir boss arenası kuracaksın. Bugün onu kâğıda döküyor, hallere bölüyor, boş haliyle baştan sona döndürüyoruz.',
    ], perde: {gorsel: GIRIS(122, 'Zor', 'Tasarla ve böl', [['Arenayı kâğıtta tasarlamak', '@1:kâğıda'], ['Dört hal, tek ayar tablosu', '@1:hallere'], ['Kararı tek yere vermek', '@1:boş'], ['Baştan sona dönen iskelet', '@1:baştan']])}},
    {ad: 'usta', kisim: 'anlat', bolum: 'Evin kabası', gosteri: true, adim: 3, kurulum: BAS_K[3], ortam: O[3], duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Ev yapan usta işe perdeyi asarak başlamaz. Temeli atar, duvarı örer, çatıyı kapatır.',
      'Evin içi bomboştur, ama kapıdan girip bütün odaları gezersin. Perde en sona kalır.',
    ], perde: {gorsel: [
      OYUN('Boş arsa', {bak: [[0, 0.6, 0, 0, -3]], ek: [[0, BOS], ['@0:perdeyi', [...PERDE(-3, 65, 9), ...PERDE(3, 65, 9)]], ['@0:temeli', [...HAVA(-3, 65, 9), ...HAVA(3, 65, 9), ...D3('stonebrick', -5, 63, 8, 6, 63, 14)]], ['@0:duvarı', EV], ['@0:çatıyı', CATI], ['@1:perde', [...PERDE(-3, 65, 10), ...PERDE(3, 65, 10)]]],
        canlilar: [KIM('Usta', 6.8, 6.6, {el: 'brick', yon: 150, salla: ['@0:perdeyi', '@0:temeli', '@0:duvarı', '@0:çatıyı', '@1:perde'], unlem: '@0:perdeyi'}), KIM('Ev sahibi', -6, 6, {bas: '@1', yol: [['@1', -6, 6], ['@1:kapıdan', 1, 6.4], ['@1:odaları', 1, 11], ['@1:gezersin', 3.4, 11.4]]})], parcacik: [['@0:temeli', 'cloud', 0.5, 65, 8.4, 24, 2.4, 0.04], ['@1:perde', 'happyVillager', 0.5, 66, 8.4, 20, 3, 0.05]]}),
      ...BY([['Perdeyle işe başlanmaz', 130, 'pembe', '@0:perdeyi', '@0:temeli'], ['Temel, sonra duvar ve çatı', 124, 'sari', '@0:temeli', '@1'], ['İçi boş, ama her yeri gezilir', 112, 'yesil', '@1', '@1:perde'], ['Perde en son, süs en sona', 124, 'mavi', '@1:perde']]), B(90, 1740, 830, 'Usta işe nereden başlar?', 124, undefined, 6, '@0:perdeyi-5'),
    ]}},
    // ---- 1: yedi cümle ----
    {ad: 'kagit', kisim: 'anlat', bolum: 'Koddan önce kâğıt', gosteri: true, adim: 3, kurulum: BAS_K[3], ortam: O[3], duzen: 'tahta', on: 0.5, art: 1, c: [
      'Arenanın temeli kâğıtta atılır. Oyuncunun gördüğünü kısa cümlelerle yaz, içinde kod sözcüğü olmasın.',
      'Örneğim bir sinema. Kapıda bekleriz, film başlar, ortasında ara verilir, herkes dağılır.',
      'Sonra her cümlenin yanına, salonun o anki halini yazarım. Bak, arada bile hal hâlâ film. Yeni cümle, yeni hal demek değildir.',
    ], perde: {gorsel: [
      KAGIT(310, 90, 830, 'Oyuncu ne görür?', [['Kapıda bekleriz', '@1:kapıda'], ['Işık söner, film başlar', '@1:film'], ['Ortasında ara verilir', '@1:ortasında'], ['Herkes evine dağılır', '@1:herkes']], 4), B(1150, 560, 100, 'Hal', 84, undefined, '@2:yanına'),
      ...[['bekliyor', 'sari', '@2:yanına+10'], ['film', 'mavi', '@2:salonun'], ['film', 'mavi', '@2:arada'], ['kapalı', 'pembe', '@2:halini']].map(([y, r, an], i) => B(1150, 560, 206 + i * 96, y, 74, r, an)),
      B(90, 1740, 760, 'Kod yok, yalnız görünen', 110, 'sari', '@0:kod', '@2:yeni-5'), B(90, 1740, 760, 'Yeni cümle, eski hal olabilir', 112, 'yesil', '@2:yeni'),
    ]}},
    {ad: 'sira1', gorev: 1, duzen: 'soru', c: [
      'Sıra sende. Arenanın yedi cümlesi hazır, dört de hali var. Her cümleyi ait olduğu hale taşı.',
      'Takılırsan kendine sor. O anda kapı açık mı, boss ayakta mı?',
    ], i: [['@0:yedi', 'fare', 'parca-0'], ['@0:yedi', 'isaret', 'parca-0'], ['@0:hale', 'fare', 'kutu-0'], ['@1:kapı', 'fare', 'kutu-1'], ['@1:boss', 'fare', 'kutu-2']]},
    {ad: 'soru', bolum: 'İlk ne yazılır?', soru: 2, duzen: 'soru', c: ['Kâğıt tamam. İçinden bir ses, hemen şu ateş topunu yapayım diyor. Ustayı hatırla. İlk ne yazılmalı?']},
    // ---- 3: dört hal ----
    {ad: 'tablo', kisim: 'anlat', bolum: 'Dört hal, bir tablo', gosteri: true, adim: 3, kurulum: BAS_K[3], ortam: O[3], duzen: 'tahta', on: 0.5, art: 1.2, c: [
      'Geçiş tablosunu hatırla. Solda hal, yanında gelen haber ve gidilecek yer. Arenanınki bu.',
      'Kapalıyken biri girerse, bekliyor. Beklerken süre dolarsa savaş, içerisi boşalırsa yine kapalı.',
      'Savaşta boss ölürse ödül. Herkes giderse ya da süre dolarsa kapalı. Ödülün de süresi dolar, kapanır.',
      'Tabloda yazmayan haber, hiç gelmemiş sayılır.',
    ], perde: {gorsel: [
      KART(230, 50, 720, ['kapali', '  girildi: bekliyor'], 'pembe', 6, null, 54), KART(970, 50, 720, ['bekliyor', '  sureDoldu: savas', '  bosaldi: kapali'], 'sari', '@1:bekliyor', null, 54),
      KART(230, 410, 720, ['savas', '  bossOldu: odul', '  bosaldi: kapali', '  sureDoldu: kapali'], 'turuncu', '@1:savaş', null, 54), KART(970, 410, 720, ['odul', '  sureDoldu: kapali'], 'yesil', '@2:ödül', null, 54),
      B(60, 1800, 900, 'Tabloda yoksa, yok sayılır', 112, 'mavi', '@3'),
    ]}},
    {ad: 'canli3', kisim: 'anlat', gosteri: true, adim: 3, kurulum: KSALON, panel: 'scripts/salon', ortam: OSIN, duzen: 'esit', on: 0.4, art: 0.9, c: [
      'Sinemanın tablosunda film satırı eksik. Süre dolunca salon kapansın.',
      ['Tabloya bakan satır bu. İlk köşeli parantez halin satırını, ikincisi haberin karşılığını bulur.', null, 0.2],
      'Karşılığı yoksa çıkar, hiçbir şeye dokunmaz.',
      ['Bilet alıyorum, salon bekliyor. Bir bilet daha. Şimdi olmaz, dedi!', null, 0.2],
      ['Süre doldu, film başladı. Bir daha doldu, salon kapandı.', null, 0.2],
    ], i: [
      ['@0:film', 'fare', '4:bekliyor'], ['@0:süre', 'yaz', 4, ','], ['@0:süre', 'ekle', 4, FILM], ['@1:bakan', 'fare', '15:var yeni'], ['@1:ilk', 'isaret', '15:GECIS[hal(c)]', '@1:ikincisi'], ['@1:ikincisi', 'isaret', '15:[ad]', '@1!'], ['@2:yoksa', 'fare', '17:if (!yeni)'], ['@2:yoksa', 'isaret', '17:if (!yeni) return', '@2!'],
      ...PB('@3', 'kaydet'), ['@3', 'panelkapat'], ...PB('@3:bilet', TAS0), ...PB('@3:bir', TAS0), SOH('@3:şimdi'), ...PB('@4', TAS1), ...PB('@4:bir', TAS1), ['@4:kapandı', 'kutla', 'oyun'],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Arenanın tablosunda üç satır eksik. Bekliyor, savas ve odul.',
      'Olay fonksiyonu da boş. Tabloya bak, karşılığı yoksa false döndür. Varsa gec ile yeni hale geç, true döndür.',
    ], i: [['@0:üç', 'fare', `${NO(H30, '// Üç satır')}:// Üç satır`], ['@0:üç', 'isaret', `${NO(H30, '// Üç satır')}:// Üç satır daha`, '@1'], ['@1:olay', 'fare', `${NO(H30, 'function olay')}:function olay`], ['@1:tabloya', 'isaret', `${NO(H30, '// Satırı oku')}:// Satırı oku.`, '@1!']]},
    {ad: 'bak3', gosteri: true, adim: 3, kurulum: KBAK, ortam: {...O[3], sira: 2}, duzen: 'oyun', on: 0.4, art: 2, c: [
      'Boş arena baştan sona dönüyor. Taşa dokunuyorum, geri sayım aktı.',
      ['Savaş! Boss yerine düğmeye basıyorum. Ödül geldi, birazdan kendiliğinden kapanır.', null, 0.9],
    ], i: [...PB('@0:dokunuyorum', TAS0), DEFT('@0:geri'), ...PB('@1:basıyorum', TAS1), DEFT('@1:ödül'), ['@1!', 'kutla', 'oyun']]},
    // ---- 4: ayar tablosu ----
    {ad: 'canli4', kisim: 'anlat', bolum: 'İki saatten biri yalan', gosteri: true, adim: 4, kurulum: KBILET, panel: 'scripts/salon/ayar', ortam: OBIL, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Sinemanın ayar dosyasında bilet beş altın. Sekiz yapıyor, gişeye gidiyorum.',
      ['Beş altın, dedi! Meğer scriptin kendi sayısı da varmış. Duvarda iki saat varsa, biri mutlaka yalan söyler.', null, 0.2],
      ['Scriptteki sayıyı siliyorum. Yerine ayar dosyasını çağırıyorum, adını klasörüyle yazarak.', null, 0.2],
      ['Bir bilet daha. Sekiz! Artık sayı tek yerde.', null, 0.3],
    ], i: [
      ['@0:beş', 'fare', '3:fiyat'], ['@0:sekiz', 'degistir', 3, '5', '8'], ...PB('@0:sekiz', 'kaydet'), ['@0:gişeye', 'panelkapat'], ...PB('@0!', TAS0), SOH('@1'), ...PB('@1:meğer', 'panelAc'), ...PB('@1:scriptin', KY('salon')), ['@1:sayısı', 'fare', '1:FIYAT'], ['@1:sayısı', 'isaret', '1:var FIYAT = 5;', '@1!'],
      ['@2:siliyorum', 'degistir', 1, '5', 'require("salon/ayar").fiyat'], ...PB('@2!', 'kaydet'), ['@3', 'panelkapat'], ...PB('@3:bilet', TAS0), SOH('@3:sekiz'), ['@3:tek', 'kutla', 'oyun'],
    ]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Arenanın üç süresi hâlâ hal dosyasında. Onları ayar tablosuna, sure adıyla taşı.',
      'Hal dosyası süreyi oradan okusun, kendi tablosu silinsin.',
    ], i: [['@0:ayar', 'fare', `${NO(L(BAS_K[4], AY), '// sure')}:// sure`], ['@0:ayar', 'isaret', `${NO(L(BAS_K[4], AY), '// sure')}:// sure: üç halin`, '@1'], ...DOS('@1:hal', AH)]},
    // ---- 5: karar ----
    {ad: 'hakem', kisim: 'anlat', bolum: 'Kararı kim veriyor?', gosteri: true, adim: 5, kurulum: BAS_K[5], ortam: O[5], duzen: 'tahta', on: 0.5, art: 1, c: [
      'Son vuruşu yaptın, aynı anda boss da seni yere serdi. Kazandın mı, kaybettin mi?',
      'İki haber peş peşe gelir, hangisinin önce geleceğini sen seçemezsin.',
      'O yüzden haberci karar vermez, kutuya not bırakır. Hakem notları hep aynı sırayla okur.',
      'Bizim hakemimiz döngü. Boss öldü mü? İçerisi boş mu? Süre doldu mu? İlk evet kazanır.',
    ], perde: {gorsel: [
      OYUN('Arena', {gizle: '@3-4', bak: [[0, 0.6, 0.6, 0, 2]], ek: [[0, [...MEYDAN, ['chest', 0, 64, 7]]]], canlilar: [GOLEM(1.6, 9, {salla: ['@0:boss'], unlem: '@0:vuruşu', bit: '@1'}), SEN('Sen', -1, 7.4, {yon: -30, el: 'iron_sword', salla: ['@0:vuruşu'], unlem: '@0:seni', bit: '@1'}),
        KIM('Boss öldü!', -5, 7, {bas: '@1', yol: [['@1', -7, 7], ['@1:peş', -2.4, 7]], yon: -90, el: 'paper', salla: ['@2:kutuya']}), KIM('Oyuncu düştü!', 6, 7, {bas: '@1', yol: [['@1', 8, 7], ['@1:peşe', 3.4, 7]], yon: 90, el: 'paper', salla: ['@2:not']}), KIM('Hakem', 0.6, 9, {bas: '@2:hakem', el: 'book', salla: ['@2:notları', '@2:okur']})]}),
      ...BY([['Kazandın mı, kaybettin mi?', 120, 'pembe', '@0:kazandın', '@1'], ['İki haber aynı anda gelir', 124, 'sari', '@1', '@2'], ['Haberci yalnız not bırakır', 122, 'mavi', '@2', '@2:hakem'], ['Hakem hep aynı sırayla okur', 116, 'yesil', '@2:hakem', '@3']]), B(90, 1740, 830, 'Son vuruş, aynı anda', 124, undefined, 6, '@0:kazandın-5'),
      KAGIT(360, 90, 1200, 'Hakemin üç sorusu', [['Boss öldü mü?', '@3:boss'], ['İçerisi boş mu?', '@3:içerisi'], ['Süre doldu mu?', '@3:süre']], '@3', {okuma: [[1, '@3:boss'], [2, '@3:içerisi'], [3, '@3:süre']]}), B(90, 1740, 740, 'İlk evet kazanır, gerisi susar', 116, 'yesil', '@3:ilk'),
    ]}},
    {ad: 'canli5', kisim: 'anlat', gosteri: true, adim: 5, kurulum: KTERS, panel: 'scripts/arena', ortam: {...O[5], kontrol: ['blok:0', 'blok:1']}, duzen: 'esit', on: 0.4, art: 1, c: [
      'Burada soruları ters dizdim, içerisi boş mu sorusu en üstte. Savaşa giriyorum.',
      ['Boss ile ben aynı anda düşüyoruz. Ödül yok, arena kapandı! Emek boşa gitti.', null, 1.4],
      'Bir sorunun kalıbı şöyle. Cevap evetse ve tablo bu olayı kabul ettiyse, orada bitir.',
    ], i: [['@0:içerisi', 'fare', `${N5}:U.liste(c).length`], ['@0:içerisi', 'isaret', `${N5}:if (U.liste(c).length === 0`, '@0:savaşa'], ['@0:savaşa', 'panelkapat'], ...PB('@0:giriyorum', TAS0), ...PB('@1:düşüyoruz', TAS1), DEFT('@1:kapandı'),
      ...PB('@2', 'panelAc'), ['@2:cevap', 'fare', `${N5 + 1}:bossOldu(c)`], ['@2:cevap', 'isaret', `${N5 + 1}:bossOldu(c)`, '@2:tablo'], ['@2:tablo', 'isaret', `${N5 + 1}:H.olay(c, "bossOldu")`, '@2:orada'], ['@2:orada', 'isaret', `${N5 + 1}:return;`, '@son']]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Karar fonksiyonuna üç soruyu doğru sırayla yaz. Boss öldü mü, içerisi boş mu, süre doldu mu?',
      'İçeridekileri, büyük U noktayla liste verir. Boşsa uzunluğu sıfırdır.',
    ], i: [['@0:karar', 'fare', `${NO(A50, 'function karar')}:function karar`], ['@0:üç', 'isaret', `${NO(A50, '// Üç soru')}:// Üç soru, doğru`, '@0!'], ['@1', 'etiket', `${NO(A50, '// Üç soru')}:// Üç soru`, 'U.liste(c).length === 0', 'sari', '@1!']]},
    // ---- 6: başarısızlık listesi ----
    {ad: 'canli6', kisim: 'anlat', bolum: 'Ne ters gidebilir?', gosteri: true, adim: 6, kurulum: KCOK, ortam: O[6], duzen: 'oyun', on: 0.5, art: 0.9, c: [
      'İyi giden oyunu herkes tasarlar. İyi usta, ne ters gidebilir diye sorar.',
      ['Savaşın tam ortasında sunucu kapanıp açılsın.', null, 0.6],
      ['Taşa dokunuyorum. Savaş sürüyor, sıradakini bekle! Kim savaşıyor? İçeride kimse yok!', null, 0.4],
    ], i: [...PB('@0', TAS0), OY('@0:iyi#2'), ...PB('@1:sunucu', KAPA), ...PB('@2', TAS0), ['@2:kim', 'fare', 'oyun'], DEFT('@2:içeride')]},
    {ad: 'defter', kisim: 'anlat', gosteri: true, adim: 6, kurulum: BAS_K[6], ortam: O[6], duzen: 'tahta', on: 0.4, art: 1, c: [
      'Defterde savaş yazısı kaldı, onu yürüten döngü gitti. Zaman aşımı dersindeki kilitli kapının aynısı.',
      'Çaresi, sunucu açılınca hali kapalı yapmak. O anda kimse taşa dokunmaz, bu işi açılış olayı başlatır.',
      'Bir de kaçan var. Yumruk gelirken çıkıp geri dönen hiç yara almasın mı? Olmaz. Çıkan, düşmüş sayılır.',
    ], perde: {gorsel: [
      KAGIT(110, 90, 760, 'Sunucu defteri', [['arena: savas', 4]], 4, {gizle: '@1:kapalı-2'}), KAGIT(110, 90, 760, 'Sunucu defteri', [['arena: kapali', '@1:kapalı']], '@1:kapalı-2', {gizle: '@2-4'}), KAGIT(110, 90, 760, 'Ece’nin defteri', [['arena: 7', '@2:çıkıp']], '@2', {gizle: '@2:olmaz'}), KAGIT(110, 90, 760, 'Ece’nin defteri', [['boş', '@2:olmaz']], '@2:olmaz'),
      {t: 'oyun', x: 950, y: 60, w: 870, h: 640, ad: 'Arena', gir: 6, bak: [[0, 0.6, 1.4, 0, 2]], ek: [[0, MEYDAN]], canlilar: [KIM('Döngü', 0, 7.4, {yol: [[0, -2, 7.4], ['@0:yazısı', 2.6, 7.4], ['@0:yürüten', -1.6, 7.4]], el: 'clock', bit: '@0:gitti', unlem: '@0:yürüten'}), KIM('Açılış', 0.6, 7, {bas: '@1:açılınca', bit: '@2', el: 'book', salla: ['@1:kapalı', '@1:olayı']}), GOLEM(1.8, 9, {bas: '@2', salla: ['@2:yumruk', '@2:geri']}), SEN('Ece', -0.6, 7, {bas: '@2', bit: '@2:çıkıp', yon: -30}), SEN('Ece', -3.6, 5, {bas: '@2:olmaz'})]},
      ...BY([['Defter kalır, döngü gider', 124, 'pembe', '@0', '@1'], ['Açılışta kapalı başla', 130, 'yesil', '@1:çaresi', '@2'], ['Çıkıp dönen yara almasın mı?', 112, 'pembe', '@2', '@2:olmaz'], ['Çıkan oyuncu düşmüş sayılır', 114, 'yesil', '@2:olmaz']]),
    ]}},
    {ad: 'sabahci', kisim: 'anlat', gosteri: true, adim: 6, kurulum: KSABAH, ortam: OSAB, duzen: 'esit', on: 0.4, art: 1, c: [
      'Sinemada bu iş sabahçının. Film sürerken defterde film yazıyor.',
      ['Sunucu ayarlarında yüklendi olayını buluyor, salon scriptini ekliyorum. Fonksiyonu sabah.', null, 0.2],
      ['Kapatıp açıyorum. Salon kapalı, yeni güne hazır!', null, 0.3],
    ], i: [...PB('@0:film', TAS0), DEFT('@0:defterde'), ...PB('@1', 'panelAc', 'bolum/settings', KY('server_load'), 'tetik/server_load', 'blok+', 'tur/script'), ['@1:salon', 'panelsec', 'alan/ad', 'salon'], ['@1:fonksiyonu', 'panelyaz', 'alan/fonksiyon', 'sabah'], ...PB('@1!', 'bitti'), ['@2', 'panelkapat'], ...PB('@2:kapatıp', KAPA), DEFT('@2:salon'), ['@2:hazır', 'kutla', 'oyun']]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Çıkan oyuncu oturumdan düşsün. Sunucu açılınca hal kapali olsun.',
      'Son iş, açılış fonksiyonunu sunucu ayarlarına bağlamak. Yazman yetmez, onu biri çağırmalı.',
    ], i: [['@0:çıkan', 'fare', `${N6C}:// Oturumdan`], ['@0:çıkan', 'isaret', `${N6C}:// Oturumdan düşür`, '@0:sunucu'], ['@0:sunucu', 'isaret', `${NO(A60, '// Arena kapalıdan')}:// Arena kapalıdan`, '@1'], ...IS('@1:sunucu', 'bolum/settings')]},
    // ---- 7: iskelet ----
    {ad: 'sef', kisim: 'anlat', bolum: 'Görev: iskeleti kur', gosteri: true, adim: 7, kurulum: BAS_K[7], ortam: O[7], duzen: 'tahta', on: 0.5, art: 1, c: [
      'Arena artık beş dosya. Ayar sayıları bilir, hal sırayı, uye içeridekileri, boss da kendini.',
      'Beşincisi ana script, orkestra şefi. Hiçbir çalgıyı çalmaz, kime ne zaman gireceğini gösterir.',
      'Şefin dört işareti var. Her hale girince ne yapılacağını giris kutusuna yazarız.',
    ], perde: {gorsel: [
      OYUN('Orkestra', {bak: [[0, 0.6, 0.4, 0, 1]], ek: [[0, [...MEYDAN, ...D3('planks', -4, 63, 8, 5, 63, 11)]]], canlilar: [KIM('ayar', 4.4, 9, {el: 'book', salla: ['@0:ayar', '@2:dört'], yon: 160}), KIM('hal', 1.9, 9.6, {el: 'clock', salla: ['@0:hal', '@2:dört+8'], yon: 170}), KIM('uye', -0.7, 9.6, {el: 'name_tag', salla: ['@0:uye', '@2:dört+16'], yon: 190}), GOLEM(-3.2, 9.2, {ad: 'boss', salla: ['@0:boss', '@2:dört+24'], yon: 200}),
        KIM('arena', 0.6, 6, {bas: '@1:beşincisi', yon: 0, el: 'stick', salla: ['@1:orkestra', '@1:çalmaz', '@1:gösterir', '@2:dört', '@2:hale', '@2:yazarız']})], parcacik: [['@1:gösterir', 'note', 0.5, 67, 9, 10, 2.6, 0.5], ['@2:dört', 'note', 0.5, 67, 9, 12, 2.6, 0.5]]}),
      ...BY([['ayar, hal, uye ve boss', 130, 'sari', 6, '@1'], ['Ana script: orkestra şefi', 124, 'mavi', '@1', '@2'], ['Dört işaret: H.giris kutusu', 116, 'yesil', '@2']]),
    ]}},
    {ad: 'canli7', kisim: 'anlat', gosteri: true, adim: 7, kurulum: KIKI, ortam: {...O[7], oyuncular: []}, duzen: 'oyun', on: 0.4, art: 1.2, c: [
      'Boss artık gerçek bir NPC, vurmayan bir heykel. Savaş başladı. Şimdi sunucuyu kapatıp açıyorum.',
      ['Taşa dokunuyorum, yeni savaş. Aa, iki Gardiyan! Eskisi dünyayla birlikte kaydedilmiş.', null, 0.3],
      'Demek ki arena yalnız kapanırken değil, açılırken de temizlenir.',
    ], i: [...PB('@0', TAS0), OY('@0:heykel'), ...PB('@0:sunucuyu', KAPA), ...PB('@1:dokunuyorum', TAS0), OY('@1:iki')]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende, büyük iş bu. Beklerken yeni numara al, eski boss’u temizle, döngüyü on tick sonra başlat. Hemen başlarsa, içeride kimseyi göremez.',
      'Savaşta boss’u doğur, ekrana savaş yaz. Ödülde kazandınız yaz.',
      'Kapanışta boss’u temizle, içeridekileri tek tek çıkar ve kapıya yolla.',
    ], i: [...[['@0:beklerken', '// 1.', 'B.temizle(c)', '@0!'], ['@1:savaşta', '// 2.', 'B.dogur(c), U.duyur(c, "...")', '@1:ödülde'], ['@1:ödülde', '// 3.', 'U.duyur(c, "...")', '@1!'], ['@2', '// 4.', 'U.cikar(p), U.kapiya(p)', '@2!']].flatMap(([z, m, yazi, son]) => [[z, 'fare', `${NO(A70, m)}:${m}`], [z, 'etiket', `${NO(A70, m)}:${m}`, yazi, 'sari', son]])]},
    // ---- 8: ikinci boss ----
    {ad: 'menu', kisim: 'anlat', bolum: 'Zor hali: tek satır', gosteri: true, adim: 8, kurulum: BAS_K[8], ortam: O[8], duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Sınav şu. Yeni bir boss kaç dosyaya dokunur? Arenayı doğru yerden böldüysen, tek bir satıra.',
      'Okul yemeği gibi. Birinci gün ilk satır, ikinci gün ikinci satır. Üçüncü gün liste biter, başa dönülür.',
    ], perde: {gorsel: [
      KAGIT(290, 90, 800, 'Yemek listesi', [['Mercimek çorbası', 6], ['Makarna', 12]], 4, {okuma: [[1, '@1:birinci'], [2, '@1:ikinci'], [1, '@1:başa']]}), KUTU(1210, 110, 400, 'gün', 'mavi', 8, [['@1:birinci', '1'], ['@1:ikinci', '2'], ['@1:üçüncü', '3']]),
      ...BY([['Yeni boss, kaç dosya?', 130, 'sari', '@0:yeni', '@0:tek'], ['Doğru bölündüyse tek satır', 118, 'yesil', '@0:tek', '@1'], ['Bugün mercimek çorbası var', 116, 'turuncu', '@1:birinci', '@1:ikinci#2'], ['Bugün makarna günü, oh be', 116, 'turuncu', '@1:ikinci#2', '@1:üçüncü'], ['Liste bitti, yine mercimek', 118, 'mavi', '@1:üçüncü']]),
    ]}},
    {ad: 'sira8', gorev: 8, duzen: 'esit', c: [
      'Sıra sende. Boss tablosuna Buz Devi’ni ekle. Paneldeki NPC adı buzcu, canı altmış. Başka hiçbir dosyaya dokunma.',
    ], i: [['@0:tablosuna', 'fare', `${N8}:npc: "gardiyan"`], ['@0:tablosuna', 'isaret', `${N8}:{npc: "gardiyan", ad:`, '@0:paneldeki'], ['@0:paneldeki', 'fare', 'panel:bolum/npcs'], GOR('@0:canı')]},
    {ad: 'sira9', bolum: 'Kendi oyununda yap', gorev: 9, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi dünyanda yedi madde var. Kâğıttan başla, kaba bir daire yeter. Duvarı süslemek son iş.',
    ], i: [['@0:yedi', 'fare', 'madde-0'], ['@0:kâğıttan', 'isaret', 'madde-0'], ['@0:duvarı', 'fare', 'madde-6']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 8, kurulum: SON_K[8], ortam: O[8], duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Toparlayalım. Boş hali baştan sona dönsün, süs en sona.',
      'Sayılar ve adlar tek tabloda. Yeni boss, yeni satırdır.',
      'Olaylar not bırakır, kararı hep aynı sırayla tek yer verir.',
      'Defter kalır, döngü gider. Açılışta hali sen düzelt.',
    ], perde: {gorsel: OZET([['Boş iskelet dönsün, süs en sona', '@0:boş'], ['Sayılar ve adlar tek tabloda', '@1'], ['Olay not bırakır, döngü karar verir', '@2'], ['Açılışta hali sen düzelt', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Arenanın kabası bitti, eline sağlık! Ama heykel sıkıldı. Sıradaki derste gözlerini açacak, kükreyecek ve sana ilk ateş topunu atacak.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {dogru: ['s1-dogru'], ipucu: ['s1-ipucu'], tasi: {0: 's1-ilk', 1: 's1-geri', 2: 's1-boss', 3: 's1-hizli', 4: 's1-dusen', 5: 's1-pay', 6: 's1-son'}},
    2: {soru: ['s2-saldiri', 's2-dogru', 's2-panel', 's2-model'], ipucu: ['s2-ipucu']},
    3: {
      dogru: ['s3-dogru'], goster: 's3-goster', baska: false, kod: {[AH]: H3.join('\n')}, tani: {hata: 's3-virgul', taninmadi: 's3-tirnak', mainyok: 's3-hata'},
      kilavuz: [
        {ad: 'k-panel', bitti: [ACIK]}, {ad: 'k3-bekliyor', bitti: {kod: IN(AH, `bekliyor${T}: *${W}\\{`)}}, {ad: 'k3-savas', bitti: {kod: IN(AH, `savas${T}: *${W}\\{`)}}, {ad: 'k3-odul', bitti: {kod: IN(AH, `odul${T}: *${W}\\{`)}},
        {ad: 'k3-bak', bitti: {kod: BAKTI}}, {ad: 'k3-yoksa', bitti: {kod: IN(AH, 'return false')}}, {ad: 'k3-gec', bitti: {kod: IN(AH, 'function olay(?:(?!module).)*gec\\(c,')}}, {ad: 'k-kaydet', bitti: SON},
      ],
      durum: [
        ...ER('s3-tirnak', 'is not defined'), {neden: 'beklenmiyordu', ad: 's3-virgul'}, {neden: HEP, ad: 's3-hata'}, {neden: '^Arena kapalıyken|^Geri sayım sürerken', yok: 'return false|!yeni|if *\\(', ad: 's3-kontrol', iyi: true}, {neden: '^Arena kapalıyken', ad: 's3-kontrol', iyi: true}, {neden: '^Geri sayım sürerken', ad: 's3-erken'},
        {neden: '^Beklenen.*Olan: .*[şöü]', ad: 's3-harf'}, {neden: '^Beklenen.*Olan: kapali', kod: BAKTI, ad: 's3-gecmedi'}, {neden: '^Beklenen.*Olan: kapali', ad: 's3-bos', iyi: true}, {neden: '^Beklenen.*Olan: bekliyor, bekliyor', ad: 's3-bekliyor'}, {neden: '^Beklenen.*Olan: bekliyor, savas, savas', ad: 's3-savas'}, {neden: '^Beklenen.*Olan: bekliyor, savas, odul, bekliyor', ad: 's3-basa'}, {neden: '^Beklenen.*Olan: bekliyor, savas, odul, odul', ad: 's3-odul'}, {neden: '^Beklenen yol', ad: 's3-yol'},
        {neden: '^Savaş süresi dolalı', ad: 's3-sure', iyi: true},
      ],
    },
    4: {
      dogru: ['s4-dogru'], goster: 's4-goster', baska: false, kod: {[AY]: Y4.join('\n'), [AH]: H4.join('\n')}, tani: {hata: 's4-virgul', mainyok: 's4-hata', taninmadi: 's4-eski'},
      kilavuz: [
        {ad: 'k-panel', bitti: [ACIK]}, {ad: 'k4-tablo', bitti: {kod: IN(AY, `bekliyor${T}: *\\d`)}}, {ad: 'k4-iste', bitti: {kod: IN(AH, 'require\\(')}}, {ad: 'k4-klasor', bitti: {kod: IN(AH, `require\\(${T}arena/ayar`)}}, {ad: 'k4-oku', bitti: [{yok: IN(AH, '\\(SURE\\[yeni\\]')}, {kod: IN(AH, 'SURE *= *require')}]}, {ad: 'k4-sil', bitti: {yok: IN(AH, 'SURE *= *\\{')}}, {ad: 'k-kaydet', bitti: SON},
      ],
      durum: [
        ...ER('s4-eski', 'SURE\\W+is not defined'), ...ER('s4-kutusuz', 'AYAR\\W+is not defined'), ...ER('s4-klasor', 'module .* not found'),         ...ER('s4-ad', 'from undefined', {kod: IN(AY, `(?:bekliyor|savas)${T}: *\\d`)}), ...ER('s4-once', 'from undefined', {iyi: true}), {neden: 'beklenmiyordu', ad: 's4-virgul'}, {neden: HEP, ad: 's4-hata'}, {neden: '^Beklenen yol', ad: 's4-anahtar'},
        {neden: '^arena/ayar içinde bekliyor', ad: 's4-bos', iyi: true}, {neden: '^Tabloda bekliyor', ad: 's4-kopya', iyi: true}, {neden: '^arena/hal içinde kendi', ad: 's4-sil', iyi: true},
      ],
    },
    5: {
      dogru: ['s5-dogru'], goster: 's5-goster', baska: false, kod: {[AN]: A5.join('\n')}, tani: {hata: 's5-parantez', mainyok: 's5-hata', taninmadi: 's5-hata'},
      kilavuz: [{ad: 'k-panel', bitti: [ACIK]}, {ad: 'k5-boss', bitti: {kod: OL('bossOldu')}}, {ad: 'k5-bos', bitti: {kod: OL('bosaldi')}}, {ad: 'k5-sure', bitti: {kod: OL('sureDoldu')}}, {ad: 'k-kaydet', bitti: SON}],
      durum: [
        {hata: null, kod: 'olay\\(c, *(?:bossOldu|bosaldi|sureDoldu)', ad: 's5-tirnak'}, ...ER('s5-uzunluk', HEP, {kod: 'liste\\(c\\)\\.(?:size|length) *\\('}), {neden: 'beklenmiyordu', ad: 's5-parantez'}, {neden: HEP, ad: 's5-hata'}, {neden: '^Geri sayım bitti.*hal kapali', kod: 'kalan\\(c\\) *>', ad: 's5-terssure'}, {neden: '^Geri sayım bitti.*hal kapali', ad: 's5-tersbos'}, {neden: '^Geri sayım bitti', ad: 's5-suresiz', iyi: true},
        {neden: '^Boss öldü ama', ad: 's5-bossuz'}, {neden: '^Boss ile son', ad: 's5-sira'}, {neden: '^Yalnız Ece', ad: 's5-erken'}, {neden: '^İçeride kimse', ad: 's5-dolu', iyi: true}, {neden: '^Boss tam süre', ad: 's5-son'}, {neden: '^Ödül süresi', ad: 's5-odul'},
      ],
    },
    6: {
      dogru: ['s6-dogru'], goster: 's6-goster', baska: false, kod: {[AN]: A6.join('\n')}, tani: {hata: 's5-parantez', mainyok: 's6-hata', taninmadi: 's6-hata'},
      kilavuz: [
        {ad: 'k-panel', bitti: [ACIK]}, {ad: 'k6-cikti', bitti: {kod: 'function cikti\\(c\\)[^}]*(?:cikar|dustu|reset)'}}, {ad: 'k6-acildi', bitti: {kod: 'function acildi\\(c\\)[^}]*(?:setString|reset)'}}, {ad: 'k6-ayar', bitti: [{panel: KY('server_load')}, {panel: 'blok+'}, {panel: 'alan/ad'}, {kod: SL}]},
        {ad: 'k6-olay', bitti: [{panel: 'tetik/server_load'}, {panel: 'blok+'}, {panel: 'alan/ad'}, {kod: SL}]}, {ad: 'k6-tetik', bitti: [{panel: 'blok+'}, {panel: 'alan/ad'}, {kod: SL}]}, {ad: 'k6-ekle', bitti: [{panel: 'alan/ad'}, {kod: SLK}]}, {ad: 'k6-ad', bitti: {kod: SLK + '[^\\]]*"ad":"arena"'}}, {ad: 'k6-fonk', bitti: {kod: SL}}, {ad: 'k6-bitti', bitti: SON},
      ],
      durum: [
        ...ER('s6-kim', HEP, {kod: 'function cikti\\(c\\)[^}]*cikar\\(c\\)'}), {neden: 'savaşın kapandı', kod: SL, ad: 's6-fazla'}, {kod: '"(?!server_load)[a-z]+_[a-z_]+":\\[[^\\]]*"fonksiyon":"acildi"', ad: 's6-olay'}, ...ER('s6-main', 'NoSuchMethodException.*function main'), {kod: SLK + '[^\\]]*"ad":""', ad: 's6-secilmedi'}, ...ER('s6-ad', 'NoSuchMethodException'), {neden: 'beklenmiyordu', ad: 's5-parantez'}, {neden: HEP, ad: 's6-hata'},
        {neden: '^Ece çıkınca', ad: 's6-herkes'}, {neden: '^Ece çıktı', ad: 's6-uyelik', iyi: true}, {neden: '^Sunucu açıldıktan', yok: SLK, ad: 's6-bagla', iyi: true}, {neden: '^Sunucu açıldıktan.*[ışö]"', ad: 's6-harf'}, {neden: '^Sunucu açıldıktan', kod: 'function acildi\\(c\\)[^}]*(?:setString|reset)', ad: 's6-yanlis'}, {neden: '^Sunucu açıldıktan', ad: 's6-acildi', iyi: true},
      ],
    },
    7: {
      dogru: ['s7-dogru'], goster: 's7-goster', baska: false, kod: {[AN]: A7.join('\n')}, tani: {hata: 's5-parantez', mainyok: 's7-hata', taninmadi: 's7-hata'},
      kilavuz: [
        {ad: 'k-panel', bitti: [ACIK]}, {ad: 'k7-numara', bitti: {kod: GB('add\\(')}}, {ad: 'k7-don', bitti: {kod: GB('don\\(')}}, {ad: 'k7-dogur', bitti: {kod: GS('dogur')}}, {ad: 'k7-savas', bitti: {kod: GS('duyur')}}, {ad: 'k7-odul', bitti: {kod: GO('duyur')}}, {ad: 'k7-kapali', bitti: {kod: GK('cikar')}}, {ad: 'k7-kapiya', bitti: {kod: GK('kapiya')}}, {ad: 'k7-temiz', bitti: {kod: GK('temizle')}}, {ad: 'k7-eski', bitti: {kod: GB('temizle')}}, {ad: 'k-kaydet', bitti: SON},
      ],
      durum: [
        ...ER('s7-sarma', HEP, {kod: 'scheduleScript\\( *\\d+ *, *don\\('}), ...ER('s7-no', '\\bno\\b\\W+is not defined'), {neden: 'beklenmiyordu', ad: 's5-parantez'}, {neden: HEP, ad: 's7-hata'}, {neden: '^Kapı taşına.*olmalıydı, bekliyor', ad: 's7-don', iyi: true}, {neden: '^Kapı taşına.*olmalıydı, kapali', ad: 's7-hemen'}, {neden: '^Kapı taşına.*olmalıydı, odul|^İkinci oyunun numarası', ad: 's7-numara'},
        {neden: '^Savaş başladı(?:, arenada 0| ama arenada boss yok)', ad: 's7-dogur', iyi: true}, {neden: '^SAVAŞ ve', ad: 's7-yazi', iyi: true}, {neden: '^Arena kapandı ama oyuncular', ad: 's7-kapi', iyi: true}, {neden: '^Arena kapandı ama boss', ad: 's7-temiz', iyi: true}, {neden: '^Sunucu savaşta', ad: 's7-iki', iyi: true},
      ],
    },
    8: {
      dogru: ['s8-dogru'], goster: 's8-goster', baska: false, kod: {[AY]: Y8.join('\n')}, tani: {hata: 's8-virgul', mainyok: 's8-virgul', taninmadi: 's8-tirnak'},
      kilavuz: [{ad: 'k-panel', bitti: [ACIK]}, {ad: 'k8-satir', bitti: {kod: IN(AY, 'buzcu')}}, {ad: 'k8-ad', bitti: {kod: IN(AY, 'Buz Devi')}}, {ad: 'k8-can', bitti: {kod: IN(AY, 'can: *60')}}, {ad: 'k-kaydet', bitti: SON}],
      durum: [
        ...ER('s8-tirnak', 'is not defined'), {neden: 'beklenmiyordu', ad: 's8-virgul'}, {neden: '^\\d\\. oyunda arenada', ad: 's8-npc'}, {neden: '^Beklenen.*Olan: buzcu, buzcu', ad: 's8-sildi'}, {neden: '^Beklenen.*Olan: buzcu, gardiyan', ad: 's8-ustte'}, {neden: '^Beklenen.*Olan: gardiyan, gardiyan', ad: 's8-yok', iyi: true}, {neden: '^İkinci boss.un adı', ad: 's8-ad'}, {neden: '^İkinci boss.un canı', ad: 's8-can', iyi: true}, {neden: '^"arena.*adı geçiyor', ad: 's8-dosya'},
      ],
    },
    9: {dogru: ['s9-dogru']},
  },
  tepki: {
    // ---- Ortak yönlendirmeler ----
    'k-panel': {c: ['Panel kapalı. Oyunun altındaki düğmeyle aç, kaldığın yerden sürdürelim.'], i: IS('@0:düğmeyle', 'panelAc')},
    'k-kaydet': {c: ['Her şey yerinde görünüyor. Kaydet düğmesine bas, bakalım arena ne diyecek.'], i: IS('@0:kaydet', 'kaydet')},
    // ---- 1. Yedi cümle ----
    's1-dogru': {c: ['Hepsi yerinde! Son cümle ilk cümleye bağlandı, arena durmadan dönebilir. Kod da bu dört parçaya bölünecek.']},
    's1-ipucu': {c: ['Bir cümle seç ve o anı gözünde canlandır. Kapı açık mı? Boss ortada mı? Yoksa her şey bitti mi?']},
    's1-ilk': {c: ['İlk dokunan gelene kadar içeride kimse yoktu. Arena o sırada ne yapıyordu?']},
    's1-geri': {c: ['Arkadaşlar hâlâ yetişebiliyor, boss ise ortada yok. Bu hangi hal?']},
    's1-boss': {c: ['Boss belirdiyse geri sayım bitmiştir. Saldırı hangi halin işi?']},
    's1-hizli': {c: ['Yeni bir şey görmek, yeni hal demek değil. Sinemadaki arayı hatırla. Boss hâlâ ayakta mı?']},
    's1-dusen': {c: ['Bir kişi düştü, ötekiler hâlâ vuruyor. Arena bitti mi, sürüyor mu?']},
    's1-pay': {c: ['Pay dağıtmak için boss’un ölmüş olması gerekir. Ondan sonraki birkaç saniye hangisi?']},
    's1-son': {c: ['Herkes dışarıda, içerisi boş. Arena yeni birini bekliyor. Hangi hale dönmüş oldu?']},
    // ---- 2. İlk ne yazılır? ----
    's2-dogru': {c: ['Doğru! Boş haliyle dönmeyen arena, süslü haliyle hiç dönmez. Sonra eklediğin her parçayı gerçek yerinde denersin.']},
    's2-saldiri': {c: ['Saldırı savaşın içinde yaşar. Savaş ne zaman başlar, ne zaman biter, daha belli değil. Usta perdeyi nereye asacaktı?']},
    's2-panel': {c: ['Henüz ayarlanacak bir şey yok. Ayar tablosunu birazdan yazacaksın, ama ondan önce gelen bir şey var.']},
    's2-model': {c: ['Model de ses de perde gibidir, en kolay o değişir. Arena onlarla da dönmüyor olacak.']},
    's2-ipucu': {c: ['Evin kabasını düşün. Hangi seçenekle kapıdan girip sonuna kadar gidebilirsin?']},
    // ---- 3. Dört hal ----
    's3-dogru': {c: ['Üç satır, bir fonksiyon, dört hal! Boss yerine şimdilik bir düğme duruyor. Bakalım nasıl dönüyor.'], i: [KUT]},
    's3-hata': {c: ['Modül hata verdi. Kırmızı yazıdaki satıra bak, bir ad ya da nokta eksik olabilir.'], i: [['@0:satıra', 'fare', 'editor']]},
    's3-virgul': {c: ['Tabloda bir işaret eksik. Satırların arasına virgül, her satırın sonuna süslü parantez ister.'], i: [['@0', 'isaret', '$yer']]},
    's3-tirnak': {c: ['Mappet bu adı tanımadı. Gidilecek halin adı tırnak içinde yazılır, çünkü o bir yazıdır.'], i: [['@0', 'isaret', '$yer']]},
    's3-kontrol': {c: ['Arena dönüyor, güzel. Ama tabloda karşılığı olmayan olay da kabul edildi. Yeni hal boşsa, geçmeden false döndür.'], i: [['@0:false', 'fare', 'editor'], YAZ('@0:boşsa', 'if (!yeni) return false;')]},
    's3-erken': {c: ['Geri sayım sürerken boss ölemez ki. Bekliyor satırından o olayı çıkar, orada yalnız iki haber var.'], i: [['@0:bekliyor', 'fare', 'editor']]},
    's3-harf': {c: ['Hal adında Türkçe harf kalmış. Kapıdaki kod savas ve odul diye arıyor, harfi harfine aynı yaz.'], i: [['@0:harfi', 'fare', 'editor']]},
    's3-bos': {c: ['Taşa dokundum, arena kımıldamadı. Çünkü olay fonksiyonunun içi daha boş. Tabloya bakan satırı yaz.'], i: [YAZ('@0:tabloya', 'var yeni = GECIS[hal(c)][ad];')]},
    's3-gecmedi': {c: ['Tabloya baktın, ama arena yerinden oynamadı. Karşılığı varsa gec ile yeni hale geçirmelisin.'], i: [YAZ('@0:geçirmelisin', 'gec(c, yeni);')]},
    's3-bekliyor': {c: ['Geri sayım bitti, savaş gelmedi. Bekliyor satırında süre dolunca savas yazmalı.'], i: [YAZ('@0:süre', 'sureDoldu: "savas"')]},
    's3-savas': {c: ['Savaş başladı, boss öldü, ödül gelmedi. Savas satırında boss ölünce odul yazmalı.'], i: [YAZ('@0:ölünce', 'bossOldu: "odul"')]},
    's3-basa': {c: ['Ödülden sonra arena kendi kendine yeniden başladı. Kimse taşa dokunmadı ki! Oradan gidilecek yer kapali olsun.'], i: [YAZ('@0:kapali', 'odul: {sureDoldu: "kapali"}')]},
    's3-odul': {c: ['Ödül hiç bitmiyor. Odul satırını ekle, süre dolunca kapali olsun.'], i: [YAZ('@0:satırını', 'odul: {sureDoldu: "kapali"}')]},
    's3-yol': {c: ['Arena dönüyor, ama yolu şaşırdı. Kırmızı yazı gittiği halleri sırayla sayıyor. Şaşırdığı halin satırına bak.'], i: [['@0:kırmızı', 'fare', 'denetim']]},
    's3-sure': {c: ['Kimse kazanamazsa bu savaş hiç bitmiyor. Savas satırına bir haber daha ekle. Süre dolunca kapali.'], i: [YAZ('@0:süre', 'sureDoldu: "kapali"')]},
    'k3-bekliyor': {c: ['Tabloya bekliyor satırını yaz. İki haberi var. Süre dolarsa savas, içerisi boşalırsa kapali.'], i: [['@0:tabloya', 'fare', `${NO(H30, '// Üç satır')}:`], YAZ('@0:iki', 'bekliyor: {sureDoldu: "savas", bosaldi: "kapali"},')]},
    'k3-savas': {c: ['Sırada savas satırı. Üç haberi var. Boss ölürse odul, içerisi boşalırsa ya da süre dolarsa kapali.'], i: [['@0:satırı', 'fare', 'editor'], YAZ('@0:üç', 'bossOldu, bosaldi, sureDoldu')]},
    'k3-odul': {c: ['Son satır odul. Tek haberi var, süre dolunca kapali.'], i: [['@0:satır', 'fare', 'editor'], YAZ('@0:tek', 'odul: {...}')]},
    'k3-bak': {c: ['Tablo tamam. Şimdi olay fonksiyonunda, şu anki halin satırından bu olayın karşılığını al.'], i: [['@0:olay', 'fare', 'editor'], YAZ('@0:karşılığını', 'var yeni = GECIS[hal(c)][ad];')]},
    'k3-yoksa': {c: ['Karşılığı yoksa hiçbir şeye dokunma, false döndürüp çık.'], i: [['@0:karşılığı', 'fare', 'editor'], YAZ('@0:false', 'if (!yeni) return false;')]},
    'k3-gec': {c: ['Karşılığı varsa gec ile o hale geç, en sonda da true döndür.'], i: [['@0:karşılığı', 'fare', 'editor'], YAZ('@0:hale', 'gec(c, yeni);')]},
    's3-goster': {gosteri: true, kurulum: BAS_K[3], panel: 'scripts/arena/hal', ortam: O[3], c: [
      ['Üç satırı yazıyorum. Her satırda o halin haberleri var.', null, 0.2],
      ['Olay tabloya bakıyor. Karşılığı yoksa false deyip çıkıyor, varsa geçip true diyor.', null, 0.2],
      ['Kaydediyor, taşa dokunuyorum. Geri sayım aktı!', null, 0.3],
    ], i: [['@0', 'kod', H3B], ['@0:yazıyorum', 'ekle', N3S - 1, ARA(H3, N3S, 3)], ['@1', 'ekle', N3O - 1, ARA(H3, N3O, 7)], ...PB('@2', 'kaydet'), ['@2:taşa', 'panelkapat'], ...PB('@2:dokunuyorum', TAS0), DEFT('@2:aktı')]},
    // ---- 4. Ayar tablosu ----
    's4-dogru': {c: ['Sayılar tek yerde! Savaşı uzatmak isteyen artık kod okumayacak, tek satıra bakacak.'], i: [KUT, ['@0:tek#2', 'fare', 'editor']]},
    's4-hata': {c: ['Hal dosyası ayar tablosunda aradığını bulamadı. İki dosyada da adı sure mi, bir karşılaştır.'], i: DOS('@0:iki', AY)},
    's4-virgul': {c: ['Bir işaret eksik kalmış. Süslü parantezler çift mi, satırların sonu tamam mı, bir bak.'], i: [['@0', 'isaret', '$yer']]},
    's4-eski': {c: ['Eski tabloyu sildin, ama bir satır hâlâ onu soruyor. Gec fonksiyonunda süreyi ayardan oku.'], i: [...DOS('@0:satır', AH), YAZ('@0:oku', 'AYAR.sure[yeni]')]},
    's4-kutusuz': {c: ['Ayarı okuyorsun, ama onu daha çağırmadın. Dosyanın en üstünde require ile iste.'], i: [...DOS('@0:dosyanın', AH), YAZ('@0:iste', 'var AYAR = require("arena/ayar");')]},
    's4-klasor': {c: ['Böyle bir modül yok, adresin sokağı eksik. Başına klasörünü yaz.'], i: [...DOS('@0:başına', AH), YAZ('@0:klasörünü', '"arena/ayar"')]},
    's4-bos': {c: ['Ayar tablosunda süreler daha yok. Yorumun yerine sure adıyla üç sayıyı yaz.'], i: [...DOS('@0:ayar', AY), YAZ('@0:sure', 'sure: {bekliyor: 5, savas: 20, odul: 5}')]},
    's4-once': {c: ['Hal dosyası hazır, güzel. Ama ayar tablosunda sure diye bir satır bulamadı. Onu oraya ekle.'], i: [...DOS('@0:ayar', AY), YAZ('@0:ekle', 'sure: {bekliyor: 5, savas: 20, odul: 5}')]},
    's4-kopya': {c: ['İşte iki saat! Tabloyu iki yaptım, arena duymadı. Hal hâlâ kendi sayısına bakıyor, onu ayardan okut.'], i: [...DOS('@0:hal', AH), YAZ('@0:okut', 'AYAR.sure[yeni]')]},
    's4-sil': {c: ['Arena artık ayara bakıyor! Yalnız eski tablo duruyor, bir gün birini kandırır. Hal dosyasından sil.'], i: DOS('@0:hal', AH)},
    's4-ad': {c: ['Sayılar tabloda, ama hal onları başka bir adla arıyor. Tablodaki ad sure olsun, okuyan satır da aynısını yazsın.'], i: [...DOS('@0:tablodaki', AY), YAZ('@0:sure', 'sure: {...}')]},
    's4-anahtar': {c: ['Bir hal göz açıp kapayana dek geçti, süresini bulamamış. Tabloda bekliyor, savas ve odul adları harfi harfine aynı olmalı.'], i: DOS('@0:tabloda', AY)},
    'k4-tablo': {c: ['Ayar dosyasında, yorumun yerine süreleri yaz. Adı sure, içinde üç hal ve üç sayı.'], i: [...DOS('@0:ayar', AY), YAZ('@0:sure', 'sure: {bekliyor: 5, savas: 20, odul: 5}')]},
    'k4-iste': {c: ['Tablo hazır. Şimdi hal dosyasını aç. En üstteki süre satırının yerine, ayar modülünü require ile çağır.'], i: [...DOS('@0:hal', AH), YAZ('@0:çağır', 'var AYAR = require("arena/ayar");')]},
    'k4-klasor': {c: ['Modülün adresi klasörüyle yazılır. Arena, düz bölü, ayar.'], i: [...DOS('@0:adresi', AH), YAZ('@0:arena', 'require("arena/ayar")')]},
    'k4-oku': {c: ['Gec fonksiyonunda süreyi hâlâ eski tablodan alıyorsun. Onu ayarın içinden oku.'], i: [...DOS('@0:süreyi', AH), YAZ('@0:ayarın', 'AYAR.sure[yeni]')]},
    'k4-sil': {c: ['Eski süre tablosu artık boşuna duruyor. Hal dosyasının en üstünden sil.'], i: DOS('@0:hal', AH)},
    's4-goster': {gosteri: true, kurulum: BAS_K[4], panel: 'scripts/arena/ayar', ortam: O[4], c: [
      ['Süreleri ayar tablosuna yazıyorum.', null, 0.2],
      ['Hal dosyasında eski tablonun yerine ayarı çağırıyorum.', null, 0.2],
      ['Gec de süreyi oradan okuyor. Kaydediyorum, taşınma bitti!', null, 0.2],
    ], i: [['@0', 'kod', SIZ(Y4, [N4Y, 1])], ['@0:yazıyorum', 'ekle', N4Y - 1, Y4[N4Y - 1]], ...PB('@1', KY(AH)), ['@1:eski', 'kod', H40.slice(1)], ['@1:yerine', 'degistir', 1, H40[1], H4[0]], ['@2:süreyi', 'degistir', N4G, 'SURE[yeni]', 'AYAR.sure[yeni]'], ...PB('@2:kaydediyorum', 'kaydet')]},
    // ---- 5. Karar ----
    's5-dogru': {c: ['Hakem artık şaşmıyor! Boss ile sen aynı anda düşsen bile, emeğin yanmıyor.'], i: [KUT, ['@0:hakem', 'fare', 'editor']]},
    's5-hata': {c: ['Kırmızı yazıdaki satırda bir ad tutmuyor. Fonksiyonların başındaki H ve U kutularını unutma.'].map((x) => [x, x.replace('H ve U', 'haş ve u')]), i: [['@0:kırmızı', 'fare', 'editor']]},
    's5-parantez': {c: ['Bu satırda bir işaret eksik. Aradaki virgülleri ve parantezleri say, bir yanlışlık olmalı.'], i: [['@0', 'isaret', '$yer']]},
    's5-tirnak': {c: ['Olayın adını tırnaksız yazmışsın. O bir yazı, tırnak içinde olmalı. Tırnaksızı, aynı adlı fonksiyonun kendisi.'], i: [YAZ('@0:tırnak', 'H.olay(c, "bossOldu")')]},
    's5-uzunluk': {c: ['Bu liste düz bir dizi. Uzunluğu length ile alınır, sonunda parantez olmaz.'], i: [YAZ('@0:length', 'U.liste(c).length === 0')]},
    's5-terssure': {c: ['Daha süre dolmadan doldu dedin, arena anında kapandı. Kalan süre sıfır ya da altındaysa dolmuştur.'], i: [YAZ('@0:kalan', 'H.kalan(c) <= 0')]},
    's5-tersbos': {c: ['Sen içerideyken boşaldı dedi ve kapandı. Boş liste, uzunluğu sıfır olandır.'], i: [YAZ('@0:boş', 'U.liste(c).length === 0')]},
    's5-suresiz': {c: ['Geri sayım bitti, kimse savaşı başlatmadı. Üçüncü soru eksik. Kalan süre sıfırsa, süre doldu.'], i: [YAZ('@0:üçüncü', 'if (H.kalan(c) <= 0 && H.olay(c, "sureDoldu")) return;')]},
    's5-bossuz': {c: ['Boss öldü, ödül gelmedi. İlk soru bu olmalı. Olayın adını da harfi harfine yaz.'], i: [YAZ('@0:ilk', 'if (bossOldu(c) && H.olay(c, "bossOldu")) return;')]},
    's5-sira': {c: ['Üç soru da tamam, yalnız sıra ters. İkisi birden düşünce ödül yandı! Boss sorusunu en üste al.'], i: [['@0:boss', 'fare', 'editor']]},
    's5-erken': {c: ['Yalnız Ece düştü, savaş senin için de bitti. İçeride bir kişi bile kaldıysa arena sürmeli.'], i: [YAZ('@0:kişi', 'U.liste(c).length === 0')]},
    's5-dolu': {c: ['Herkes düştü, arena hâlâ savaş diyor. Boşuna bekliyor! İkinci soru eksik. İçerisi boş mu?'], i: [YAZ('@0:ikinci', 'if (U.liste(c).length === 0 && H.olay(c, "bosaldi")) return;')]},
    's5-son': {c: ['Boss tam son saniyede öldü, ama önce süre soruldu ve ödül yandı. Boss sorusu sürenin üstüne çıksın.'], i: [['@0:boss#2', 'fare', 'editor']]},
    's5-odul': {c: ['Ödül hali hiç bitmiyor. Süre sorusunu yalnız savaşta değil, her halde sor.'], i: [YAZ('@0:süre', 'H.kalan(c) <= 0')]},
    'k5-boss': {c: ['İlk soru, boss öldü mü? Öldüyse ve tablo bu olayı kabul ettiyse, fonksiyondan çık.'], i: [['@0:ilk', 'fare', `${NO(A50, 'function karar')}:function karar`], YAZ('@0:öldüyse', 'if (bossOldu(c) && H.olay(c, "bossOldu")) return;')]},
    'k5-bos': {c: ['İkinci soru, içerisi boş mu? Aynı kalıp. Soru, listenin uzunluğu sıfır mı. Olayın adı bosaldi.'], i: [['@0:ikinci', 'fare', 'editor'], YAZ('@0:uzunluğu', 'U.liste(c).length === 0')]},
    'k5-sure': {c: ['Üçüncü soru, süre doldu mu? Kalan süre sıfır ya da altındaysa, olayın adı sureDoldu.'], i: [['@0:üçüncü', 'fare', 'editor'], YAZ('@0:kalan', 'H.kalan(c) <= 0')]},
    's5-goster': {gosteri: true, kurulum: BAS_K[5], panel: 'scripts/arena', ortam: O[5], c: [
      ['İlk soru boss. Ödül hakkı hiç yanmasın.', null, 0.2], ['İkinci soru, içerisi boş mu? Üçüncü soru, süre doldu mu?', null, 0.2], ['Üçü de aynı kalıpta. Kaydediyorum.', null, 0.2],
    ], i: [['@0:boss', 'degistir', N5, A50[N5 - 1].trim(), A5[N5 - 1].trim()], ['@1:içerisi', 'ekle', N5, A5[N5]], ['@1:üçüncü', 'ekle', N5 + 1, A5[N5 + 1]], ['@2:kalıpta', 'oku', [N5, N5 + 1, N5 + 2], 1.5], ...PB('@2:kaydediyorum', 'kaydet')]},
    // ---- 6. Başarısızlık listesi ----
    's6-dogru': {c: ['Artık nasıl terk edilirse edilsin, arena temiz kalıyor. Kaçan da dışarıda uyanıyor!'], i: [KUT]},
    's6-hata': {c: ['Kırmızı yazı bir adı tanımıyor. Üyeleri büyük U bilir, hali defter tutar. O satırı bir daha oku.'], i: [['@0:kırmızı', 'fare', 'editor']]},
    's6-kim': {c: ['Çıkarma işi c değil, oyuncu ister. Çıkan oyuncu, olayın öznesidir.'].map((x) => [x, x.replace(' c ', ' ce ')]), i: [YAZ('@0:oyuncu', 'U.cikar(c.getSubject());')]},
    's6-olay': {c: ['Bu başka bir olay, sunucu açılınca çalışmaz. Oradan kaldır, sunucu yüklendi satırına ekle.'], i: [...IS('@0:sunucu', 'bolum/settings'), ['@0:yüklendi', 'fare', 'panel:' + KY('server_load')]]},
    's6-fazla': {c: ['Ece içeri girdi ve savaşın kapandı! Açılış fonksiyonunu giriş olayından kaldır. O, yalnız sunucu yüklenirken çalışsın.'], i: [...IS('@0:giriş', 'bolum/settings'), ['@0:giriş', 'fare', 'panel:' + KY('player_login')]]},
    's6-main': {c: ['Fonksiyon kutusu boş kalmış. O zaman main aranır, bizde ise main yok. Kutuya acildi yaz.'].map((x) => [x, x.replaceAll('main', 'meyn')]), i: IS('@0:kutuya', 'tetik/server_load')},
    's6-secilmedi': {c: ['Tetikleyici eklendi, ama içi boş. Onu aç, script kutusundan arena seç.'], i: IS('@0:onu', 'tetik/server_load')},
    's6-ad': {c: ['Bu adda bir fonksiyon yok. Türkçe harf olmadan, acildi yaz.'], i: IS('@0:türkçe', 'tetik/server_load')},
    's6-herkes': {c: ['Ece çıktı, savaş senin için de bitti! Çıkış, arenanın haline karışmasın. Yalnız çıkanı oturumdan düşür.'], i: [YAZ('@0:yalnız', 'U.cikar(c.getSubject());')]},
    's6-uyelik': {c: ['Ece çıkıp döndü, hâlâ içeride sayılıyor. Yumruktan böyle kaçılır! Cikti fonksiyonunda üyeliğini sil.'].map((x) => [x, x.replace('Cikti', 'Çıktı')]), i: [YAZ('@0:üyeliğini', 'U.cikar(c.getSubject());')]},
    's6-bagla': {c: ['Fonksiyonlar hazır. Ama açılışı kimse çağırmıyor. Sunucu ayarlarında, yüklendi olayına bağla.'], i: IS('@0:sunucu', 'bolum/settings')},
    's6-harf': {c: ['Defterde Türkçe harfli bir hal var, tablo onu tanımaz. Noktalı i ile, kapali yaz.'], i: [YAZ('@0:kapali', 'setString("arena", "kapali")')]},
    's6-yanlis': {c: ['Açılış fonksiyonun çalıştı, ama hal kapanmadı. Deftere, arena adıyla kapali yaz.'], i: [YAZ('@0:deftere', 'defter(c).setString("arena", "kapali");')]},
    's6-acildi': {c: ['Bağlantı tamam, ama açılış fonksiyonunun içi boş. Hali orada kapali yap.'], i: [...DOS('@0:açılış', AN), YAZ('@0:kapali', 'defter(c).setString("arena", "kapali");')]},
    'k6-cikti': {c: ['En alttaki cikti fonksiyonuna bir satır yaz. Çıkan oyuncu, oturumdan düşsün.'], i: [['@0:fonksiyonuna', 'fare', `${N6C - 2}:function cikti`], YAZ('@0:çıkan', 'U.cikar(c.getSubject());')]},
    'k6-acildi': {c: ['Şimdi acildi fonksiyonu. Defterdeki arena satırına kapali yaz.'], i: [['@0:acildi', 'fare', 'editor'], YAZ('@0:defterdeki', 'defter(c).setString("arena", "kapali");')]},
    'k6-ayar': {c: ['Kod hazır, sıra bağlamakta. Soldan sunucu ayarları bölümünü aç.'], i: IS('@0:sunucu', 'bolum/settings')},
    'k6-olay': {c: ['Listeden sunucu yüklendi olayını seç.'], i: IS('@0:yüklendi', KY('server_load'))},
    'k6-tetik': {c: ['Tetikleyicileri düzenle düğmesine bas.'], i: IS('@0:düğmesine', 'tetik/server_load')},
    'k6-ekle': {c: ['Ekle de ve türünü script seç.'], i: [...IS('@0:ekle', 'blok+'), ['@0:script', 'fare', 'panel:tur/script']]},
    'k6-ad': {c: ['Script kutusundan arena seç.'], i: IS('@0:kutusundan', 'alan/ad')},
    'k6-fonk': {c: ['Fonksiyon kutusuna, Türkçe harf olmadan, acildi yaz. Sonra tamam de.'], i: IS('@0:kutusuna', 'alan/fonksiyon')},
    'k6-bitti': {c: ['Hepsi yerinde görünüyor. Tamam de, sonra paneli kapat.'], i: [['@0:tamam', 'fare', 'panel:bitti'], ['@0:kapat', 'fare', 'panel:kapat']]},
    's6-goster': {gosteri: true, kurulum: BAS_K[6], panel: 'scripts/arena', ortam: O[6], c: [
      ['Çıkan oyuncu oturumdan düşüyor. Açılışta hal kapalı oluyor.', null, 0.2],
      ['Sunucu ayarlarında yüklendi olayına arenayı ekliyor, fonksiyonuna acildi yazıyorum.', null, 0.2],
      ['Bitti. Artık arenayı kimse kilitleyemez.', null, 0.2],
    ], i: [['@0', 'kod', SIZ(A6, [N6C, 1], [N6A, 1])], ['@0:çıkan', 'ekle', N6C - 1, A6[N6C - 1]], ['@0:açılışta', 'ekle', N6A - 1, A6[N6A - 1]], ...PB('@0!', 'kaydet'), ...PB('@1', 'bolum/settings', KY('server_load'), 'tetik/server_load', 'blok+', 'tur/script'), ['@1:arenayı', 'panelsec', 'alan/ad', AN], ['@1:fonksiyonuna', 'panelyaz', 'alan/fonksiyon', 'acildi'], ...PB('@2', 'bitti')]},
    // ---- 7. İskelet ----
    's7-dogru': {c: ['Çatı kapandı! Kapıdan girip sonuna kadar gidebiliyorsun. Boss’un yerinde bir heykel var, içini sonraki derslerde dolduracağız.'], i: [KUT]},
    's7-hata': {c: ['Kırmızı yazıdaki satırda bir ad tutmuyor. H hali, U üyeleri, B boss’u bilir.'].map((x) => [x, x.replace('H hali, U üyeleri, B boss', 'Haş hali, u üyeleri, be boss')]), i: [['@0:kırmızı', 'fare', 'editor']]},
    's7-sarma': {c: ['Döngüyü sonraya bırakmadın, hemen çalıştırdın. Onu bir fonksiyonun içine sar.'], i: [YAZ('@0:sar', 'function (c2) { don(c2, no); }')]},
    's7-no': {c: ['Numarayı aldın mı? Çıkan sayıyı bir kutuya koy, döngü onu tanısın.'], i: [YAZ('@0:kutuya', 'var no = defter(c).add("arena_no", 1);')]},
    's7-don': {c: ['Geri sayım doldu, kimse savaşı başlatmadı. Çünkü döngü yok. Beklemeye girince, on tick sonraya kur.'], i: [YAZ('@0:kur', 'c.scheduleScript(10, function (c2) { don(c2, no); });')]},
    's7-hemen': {c: ['Arena açıldığı gibi kapandı. Döngü çok erken baktı, sen daha üye olmamıştın. On tick sonra başlat.'], i: [YAZ('@0:on', 'c.scheduleScript(10, function (c2) { don(c2, no); });')]},
    's7-numara': {c: ['İkinci oyun, ilkinin numarasını taşıyor. Eski boss öldü notu ona da geçerli olur. Her oyun bir artırsın, kimse sıfırlamasın.'], i: [YAZ('@0:artırsın', 'defter(c).add("arena_no", 1)')]},
    's7-dogur': {c: ['Savaş başladı, ama ortada boss yok! Savaşa girince onu doğur.'], i: [YAZ('@0:doğur', 'B.dogur(c);')]},
    's7-yazi': {c: ['Boss doğuyor, ölüyor, ama ekranda yazı yok. Savaşta ve ödülde, içerideki herkese duyur.'], i: [YAZ('@0:duyur', 'U.duyur(c, "§c§lSAVAŞ");')]},
    's7-kapi': {c: ['Arena kapandı, siz içeride kaldınız. Kapanışta herkesi tek tek çıkar ve kapıya yolla.'], i: [YAZ('@0:kapıya', 'U.cikar(p); U.kapiya(p);')]},
    's7-temiz': {c: ['Herkes gitti, boss tek başına duruyor. Zavallı heykel! Kapanışta onu temizle.'], i: [YAZ('@0:temizle', 'B.temizle(c);')]},
    's7-iki': {c: ['İki heykel oldu! Sunucu savaşta kapanınca eskisi dünyada kaldı. Beklemeye girince de temizle.'], i: [YAZ('@0:temizle', 'B.temizle(c);')]},
    'k7-numara': {c: ['Birinci işaret, bekliyor. Yeni oturum numarasını al ve bir kutuya koy.'], i: [['@0:bekliyor', 'fare', `${N7[0]}:`], YAZ('@0:numarasını', 'var no = defter(c).add("arena_no", 1);')]},
    'k7-don': {c: ['Döngüyü on tick sonraya kur. İçine sayıyı da ver.'], i: [['@0:döngüyü', 'fare', 'editor'], YAZ('@0:kur', 'c.scheduleScript(10, function (c2) { don(c2, no); });')]},
    'k7-dogur': {c: ['İkinci işaret, savaş. Boss’u doğur.'], i: [['@0:savaş', 'fare', 'editor'], YAZ('@0:doğur', 'B.dogur(c);')]},
    'k7-savas': {c: ['Boss doğuyor. Altına, içeridekilere savaş yazısını duyur.'], i: [['@0:altına', 'fare', 'editor'], YAZ('@0:duyur', 'U.duyur(c, "§c§lSAVAŞ");')]},
    'k7-odul': {c: ['Üçüncü işaret, ödül. Herkesin ekranına kazandınız yaz.'], i: [['@0:ödül', 'fare', 'editor'], YAZ('@0:kazandınız', 'U.duyur(c, "§6§lKAZANDINIZ");')]},
    'k7-kapali': {c: ['Dördüncü işaret, kapanış. İçeridekileri gez, her birini oturumdan çıkar.'], i: [['@0:kapanış', 'fare', 'editor'], YAZ('@0:gez', 'U.liste(c).forEach(function (p) { U.cikar(p); });')]},
    'k7-kapiya': {c: ['Çıkardığın oyuncu hâlâ içeride duruyor. Aynı yerde kapıya da yolla.'], i: [['@0:aynı', 'fare', 'editor'], YAZ('@0:kapıya', 'U.kapiya(p);')]},
    'k7-temiz': {c: ['Kapanışta bir iş daha var. Boss’u temizle.'], i: [['@0:kapanışta', 'fare', 'editor'], YAZ('@0:temizle', 'B.temizle(c);')]},
    'k7-eski': {c: ['Beklerken de temizle. Yarım kalan eski savaştan bir heykel kalmış olabilir.'], i: [['@0:beklerken', 'fare', 'editor'], YAZ('@0:temizle', 'B.temizle(c);')]},
    's7-goster': {gosteri: true, kurulum: BAS_K[7], panel: 'scripts/arena', ortam: O[7], c: [
      ['Beklerken yeni numara, temizlik, sonra döngü.', null, 0.2], ['Savaşta boss doğuyor ve yazı çıkıyor. Ödülde de kazandınız.', null, 0.2], ['Kapanışta boss gidiyor, herkes tek tek kapıya dönüyor.', null, 0.2], ['Kaydedip giriyorum. Çatı kapandı!', null, 0.3],
    ], i: [['@0', 'kod', A7B], ['@0:yeni', 'ekle', N7[0] - 1, ARA(A7, N7[0], 4)], ['@1', 'ekle', N7[1] - 1, ARA(A7, N7[1], 2)], ['@1:ödülde', 'ekle', N7[2] - 1, ARA(A7, N7[2], 1)], ['@2', 'ekle', N7[3] - 1, ARA(A7, N7[3], 6)], ...PB('@3', 'kaydet'), ['@3:giriyorum', 'panelkapat'], ...PB('@3:çatı', TAS0)]},
    // ---- 8. İkinci boss ----
    's8-dogru': {c: ['Yeni boss geldi, kodun tek satırı bile değişmedi! Arenayı doğru yerden bölmüşsün.'], i: [KUT]},
    's8-virgul': {c: ['İki satırın arasında virgül olmalı. Gardiyan satırının sonuna bir tane koy.'], i: [YAZ('@0:virgül', '{npc: "gardiyan", ...},')]},
    's8-tirnak': {c: ['Bir ad tırnaksız kalmış. Buzcu da Buz Devi de tırnak içinde yazılır.'], i: [['@0', 'isaret', '$yer']]},
    's8-npc': {c: ['İkinci oyunda ortaya kimse çıkmadı. O alana paneldeki adını yaz, başının üstündekini değil. Yani buzcu.'], i: [['@0:paneldeki', 'fare', 'panel:bolum/npcs'], YAZ('@0:yani', 'npc: "buzcu"')]},
    's8-sildi': {c: ['Buz Devi geldi, Gardiyan kayboldu! Onu silme, yeni satırı altına ekle.'], i: [YAZ('@0:altına', '{npc: "gardiyan", ad: "Gardiyan", can: 40},')]},
    's8-ustte': {c: ['İkisi de geliyor, yalnız sıra ters. İlk oyun Gardiyan’ın. Buz Devi alt satıra insin.'], i: [['@0:alt', 'fare', 'editor']]},
    's8-yok': {c: ['Hep Gardiyan geliyor, çünkü listede ondan başkası yok. Altına buzcu için bir satır ekle.'], i: [YAZ('@0:altına', '{npc: "buzcu", ad: "Buz Devi", can: 60}')]},
    's8-ad': {c: ['Boss geldi, başının üstündeki ad tutmuyor. Orada Buz Devi yazmalı, arada boşluk var.'], i: [YAZ('@0:buz', 'ad: "Buz Devi"')]},
    's8-can': {c: ['Buz Devi hazır, ama canı Gardiyan’dan kopya kalmış. O daha dayanıklı, altmış yap.'], i: [YAZ('@0:altmış', 'can: 60')]},
    's8-dosya': {c: ['Buz Devi çalışıyor, ama adı başka bir dosyaya da girmiş. Oradan sil. Bilgi yalnız ayar tablosunda dursun.'], i: DOS('@0:ayar', AY)},
    'k8-satir': {c: ['Gardiyan satırının sonuna virgül koy. Altına aynı kalıpla yeni bir satır aç, NPC adı buzcu.'], i: [['@0:sonuna', 'fare', `${N8}:can: 40`], YAZ('@0:altına', '{npc: "buzcu", ad: "...", can: ...}')]},
    'k8-ad': {c: ['Şimdi başının üstünde yazacak ad. Buz Devi, büyük harfle.'], i: [['@0:ad', 'fare', 'editor'], YAZ('@0:buz', 'ad: "Buz Devi"')]},
    'k8-can': {c: ['Bir de can. Buz Devi’nin canı altmış.'], i: [['@0:can', 'fare', 'editor'], YAZ('@0:altmış', 'can: 60')]},
    's8-goster': {gosteri: true, kurulum: BAS_K[8], panel: 'scripts/arena/ayar', ortam: O[8], c: [
      ['Gardiyan’ın sonuna virgül. Altına Buz Devi’nin satırı.', null, 0.2], ['Kaydediyorum. Başka hiçbir dosyayı açmadım.', null, 0.2],
    ], i: [['@0:virgül', 'yaz', N8, ','], ['@0:altına', 'ekle', N8, Y8[N8]], ...PB('@1', 'kaydet')]},
    's9-dogru': {c: ['Kendi arenan ayakta! Şimdi savaşın ortasında çıkıp dönsen bile kapısı açılıyor.']},
  },
  dene: {
    1: [['s1-ipucu', [IPU]], ...[2, 3, 2, 4, 1, 3, 4].map((k, i) => ['s1-' + ['ilk', 'geri', 'boss', 'hizli', 'dusen', 'pay', 'son'][i], [['tasi', i + 1, k]]]), ['s1-dogru', [1, 2, 3, 3, 3, 4, 1].map((k, i) => ['tasi', i + 1, k])]],
    2: [['s2-ipucu', [IPU]], ['s2-saldiri', 0], ['s2-panel', 2], ['s2-model', 3], ['s2-dogru', 1]],
    3: [
      ['k3-bekliyor', [IPU]], ['k-panel', [KAPAT, IPU]], ['s3-bos', [AC, ILK3(...R3), KD]], ['k3-savas', [ILK3(R3[0]), IPU]], ['k3-odul', [ILK3(R3[0], R3[1]), IPU]], ['k3-bak', [ILK3(...R3), IPU]], ['s3-virgul', [S3([R3[0], R3[0].replace('},', '}')]), KD]], ['s3-tirnak', [S3(['sureDoldu: "savas"', 'sureDoldu: savas']), KD]],
      ['s3-hata', [S3(['GECIS[hal(c)][ad]', 'GECIS[hal][ad]']), KD]], ['s3-gecmedi', [S3(['    gec(c, yeni);\n\n', '']), KD]], ['s3-kontrol', [Y(3, 0, AH), KD]], ['s3-erken', [S3(['bekliyor: {sureDoldu', 'bekliyor: {bossOldu: "odul", sureDoldu']), KD]], ['s3-harf', [S3(['sureDoldu: "savas"', 'sureDoldu: "savaş"']), KD]],
      ['s3-bekliyor', [S3([R3[0], '']), KD]], ['s3-savas', [S3(['bossOldu: "odul", ', '']), KD]], ['s3-basa', [Y(3, 2, AH), KD]], ['s3-odul', [S3([R3[2], '']), KD]], ['s3-yol', [S3(['sureDoldu: "savas"', 'sureDoldu: "odul"']), KD]], ['s3-sure', [Y(3, 1, AH), KD]],
      ['k3-yoksa', [S3(['    if (!yeni) return false;\n\n', '']), IPU]], ['k3-gec', [S3(['    gec(c, yeni);\n\n    return true;\n', '']), IPU]], ['k-kaydet', [kod(L(COZ(3, 'baska'), AH)), IPU]], ['s3-dogru', [KD]],
    ],
    4: [
      ['k4-tablo', [IPU]], ['k-panel', [KAPAT, IPU]], ['s4-bos', [AC, S4Y(['{bekliyor: 5, savas: 20, odul: 5}', '{}']), KD]], ['k4-iste', [kod(Y4), IPU]], ['s4-kopya', [KD]], ['s4-klasor', [kod(Y4), KAY(AH), Y(4, 1, AH), KD]], ['k4-klasor', [IPU]], ['s4-eski', [S4H(['AYAR.sure[yeni]', 'SURE[yeni]']), KD]], ['k4-oku', [IPU]],
      ['s4-kutusuz', [S4H(['var AYAR = require("arena/ayar");\n\n', '']), KD]], ['s4-hata', [S4H(['AYAR.sure[yeni]', 'AYAR.sure(yeni)']), KD]], ['s4-sil', [S4H(['var GECIS', 'var SURE = {bekliyor: 5, savas: 20, odul: 5};\n\nvar GECIS']), KD]], ['k4-sil', [IPU]], ['s4-ad', [KAY(AY), Y(4, 2, AY), KAY(AH), kod(H4), KD]], ['s4-anahtar', [KAY(AY), S4Y(['bekliyor: 5', 'bekleme: 5']), KD]], ['s4-virgul', [S4Y(['yaricap: 9,', 'yaricap: 9']), KD]],
      ['s4-once', [kod(L(BAS_K[4], AY)), KD]], ['k-kaydet', [KAY(AH), kod(L(COZ(4, 'baska'), AH)), KAY(AY), kod(L(COZ(4, 'baska'), AY)), IPU]], ['s4-dogru', [KD]],
    ],
    5: [
      ['k5-boss', [IPU]], ['k-panel', [KAPAT, IPU]], ['s5-suresiz', [AC, S5([K5[1], ''], [K5[2], '']), KD]], ['k5-bos', [S5([K5[1], ''], [K5[2], '']), IPU]], ['k5-sure', [S5([K5[2], '']), IPU]], ['s5-tirnak', [S5(['"bossOldu"', 'bossOldu']), KD]], ['s5-uzunluk', [S5(['.length === 0', '.size() === 0']), KD]], ['s5-parantez', [S5(['(c, "bossOldu")', '(c "bossOldu")']), KD]], ['s5-hata', [S5(['H.kalan(c) <=', 'suresi(c) <=']), KD]],
      ['s5-terssure', [S5(['H.kalan(c) <=', 'H.kalan(c) >=']), KD]], ['s5-tersbos', [S5(['.length === 0', '.length']), KD]], ['s5-bossuz', [S5([K5[0], '']), KD]], ['s5-sira', [Y(5, 0, AN), KD]], ['s5-erken', [S5(['.length === 0', '.length < 2']), KD]], ['s5-dolu', [Y(5, 1, AN), KD]], ['s5-son', [Y(5, 2, AN), KD]], ['s5-odul', [S5(['if (H.kalan(c)', 'if (H.hal(c) !== "odul" && H.kalan(c)']), KD]],
      ['k-kaydet', [kod(A5), IPU]], ['s5-dogru', [KD]],
    ],
    6: [
      ['k6-cikti', [IPU]], ['k-panel', [KAPAT, IPU]], ['s6-uyelik', [AC, S6([CS, '}\n\n// Sunucu']), KD]], ['k6-acildi', [S6([AS, '\n']), IPU]], ['s6-kim', [S6([CS, CS.replace('c.getSubject()', 'c')]), KD]], ['s6-herkes', [Y(6, 2, AN), KD]], ['s6-bagla', [kod(A6), KD]], ['k6-ayar', [IPU]], ['k6-olay', [...bas('bolum/settings'), IPU]], ['k6-tetik', [KAY('server_load'), IPU]], ['k6-ekle', [...bas(TET), IPU]], ['k6-ad', [...bas('blok+', 'tur/script'), IPU]],
      ['s6-secilmedi', [...bas('bitti'), KAPAT]], ['s6-main', [AC, ...bas(TET, 'blok/0'), ['sec', 'alan/ad', AN], ...bas('bitti'), KAPAT]], ['s6-ad', [AC, ...bas(TET, 'blok/0'), FN('açıldı'), ...bas('bitti'), KAPAT]], ['k6-fonk', [AC, ...bas(TET, 'blok/0'), IPU]], ['s6-acildi', [...bas('bitti', 'bolum/scripts'), KAY(AN), S6([AS, '\n']), ...bas('bolum/settings'), KAY('server_load'), ...bas(TET, 'blok/0'), FN('acildi'), ...bas('bitti'), KAPAT]],
      ['s6-harf', [AC, ...bas('bolum/scripts'), KAY(AN), S6([AS, AS.replace('kapali', 'kapalı')]), KD]], ['s6-yanlis', [S6([AS, AS.replace('"arena"', '"hal"')]), KD]], ['s6-hata', [S6(['U.cikar(c.getSubject());\n}\n\n// Sunucu', 'Uye.cikar(c.getSubject());\n}\n\n// Sunucu']), KD]],
      ['s6-olay', [BASTAN, KAY(AN), kod(A6), ...bas('bolum/settings'), KAY('player_chat'), ...bas('tetik/player_chat', 'blok+', 'tur/script'), ['sec', 'alan/ad', AN], FN('acildi'), ...bas('bitti'), KAPAT]], ['s6-fazla', [AC, BASTAN, KAY(AN), kod(A6), ...bas('bolum/settings'), ...['player_login', 'server_load'].flatMap((o) => [KAY(o), ...bas('tetik/' + o, 'blok+', 'tur/script'), ['sec', 'alan/ad', AN], FN('acildi'), ...bas('bitti')]), KAPAT]], ['s6-dogru', [AC, BASTAN, ['cozum']]],
    ],
    7: [
      ['k7-numara', [IPU]], ['k-panel', [KAPAT, IPU]], ['s7-don', [AC, I7('    B.temizle(c);\n'), KD]], ['k7-don', [I7('    var no = defter(c).add("arena_no", 1);\n'), IPU]], ['s7-sarma', [S7(['function (c2) { don(c2, no); });\n};', 'don(c, no));\n};']), KD]], ['s7-no', [S7(['    var no = defter(c)', '    defter(c)']), KD]], ['s7-hata', [S7(['B.temizle(c);', 'Boss.temizle(c);']), KD]], ['s7-hemen', [Y(7, 1, AN), KD]], ['s7-numara', [Y(7, 2, AN), KD]],
      ['s7-dogur', [I7(B7), KD]], ['k7-dogur', [IPU]], ['k7-savas', [I7(B7, '    B.dogur(c);\n'), IPU]], ['s7-yazi', [KD]], ['k7-odul', [I7(B7, W7), IPU]], ['k7-kapali', [I7(B7, W7, O7), IPU]], ['s7-kapi', [KD]], ['k7-kapiya', [S7(['        U.kapiya(p);\n', '']), IPU]], ['s7-temiz', [Y(7, 0, AN), KD]], ['k7-temiz', [IPU]], ['s7-iki', [S7(['    B.temizle(c);\n    c.sched', '    c.sched']), KD]], ['k7-eski', [IPU]],
      ['k-kaydet', [kod(L(COZ(7, 'baska'), AN)), IPU]], ['s7-dogru', [KD]],
    ],
    8: [
      ['k8-satir', [IPU]], ['k-panel', [KAPAT, IPU]], ['s8-yok', [AC, S8([',\n        {npc: "buzcu", ad: "Buz Devi", can: 60}', ',']), KD]], ['s8-virgul', [S8(['can: 40},', 'can: 40}']), KD]], ['s8-tirnak', [S8(['"buzcu"', 'buzcu']), KD]], ['s8-npc', [Y(8, 1, AY), KD]], ['s8-sildi', [Y(8, 0, AY), KD]], ['s8-ustte', [S8(['{npc: "gardiyan", ad: "Gardiyan", can: 40}', '@'], ['{npc: "buzcu", ad: "Buz Devi", can: 60}', '{npc: "gardiyan", ad: "Gardiyan", can: 40}'], ['@', '{npc: "buzcu", ad: "Buz Devi", can: 60}']), KD]],
      ['s8-ad', [S8(['Buz Devi', 'Buzcu']), KD]], ['k8-ad', [IPU]], ['s8-can', [Y(8, 2, AY), KD]], ['k8-can', [IPU]], ['s8-dosya', [KAY(AB), TK(BAS_K[8], AB, ['"§c" + s.ad', '"§c" + (s.npc === "buzcu" ? "Buz Devi" : s.ad)']), KAY(AY), kod(Y8), KD]], ['k-kaydet', [KAY(AB), kod(L(BAS_K[8], AB)), IPU]], ['s8-dogru', [KD]],
    ],
  },
}));
