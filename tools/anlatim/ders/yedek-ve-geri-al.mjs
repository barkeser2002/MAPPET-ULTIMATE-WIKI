// 118. ders: yedek ve geri alma. .bak, günlük zip, yalnız kaybolan dosya, önce sunucuyu kapatmak, deneme sunucusunda prova. Sahneler: bakkalın defteri, yedek lastik. Biçim: ../OKU.md (panel adımları)
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const TEK = (h) => new RegExp(`(?<![\\p{L}\\p{N}_])${h}(?![\\p{L}\\p{N}_])`, 'gu');
const SOZ = [['mp state print ~', 'em pi, steyt print, tilda'], ['mp state print', 'em pi, steyt print'], ['mp', 'em pi'], ['states\\.json', 'steyts ceyson'], ['kopru\\.json', 'köprü ceyson'], ['kopru', 'köprü'], ['json', 'ceyson'], ['\\.bak', 'nokta bak'], ['mappet-backups', 'mappet bekaps'], ['world', 'vörld'], ['quests', 'kuests'], ['etkinlik_puani', 'etkinlik puanı'], ['zip', 'zip'], ['npcs', 'en pi siz'], ['list', 'list']].map(([a, b]) => [TEK(a), b]);
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Sunucu klasörü ----
const M = 'world/mappet/', Q = M + 'quests/', Z = (gun) => `world/mappet-backups/mappet-2026-12-${gun}.zip`, ESYA = (id, n) => ({id, n}), AVLA = (ad, n) => ({tur: 'oldur', varlik: 'minecraft:' + ad, n});
const GRV = (baslik, oyku, hedef, odul) => ({baslik, oyku, iptal: true, aninda: false, gorunur: true, hedefler: hedef ? [hedef] : [], oduller: odul ? [odul] : [], kabul: [], red: [], bitti: []}), DSY = (ic, gun = 'bugün') => ({ic, gun}), HAM = (gun) => ({boy: 1, gun}), GOREV = (o) => Object.fromEntries(Object.entries(o).map(([ad, v]) => [`${Q}${ad}.json`, DSY(v)]));
const MODLAR = Object.fromEntries(['mappet', 'mclib', 'metamorph'].map((x) => [`mods/${x}-1.12.2.jar`, HAM('1 Aralık')])), KOYLU = {default: {morph: 'villager'}}, PANO = 'function main(c)\n{\n    c.getSubject().send("§eGörev panosuna bak.");\n}\n';
const KLS = ({defter, npc, ses, once = {}, zip = {}, sonra = {}}) => ({
  ...MODLAR, 'server.properties': DSY('level-name=world\nonline-mode=true\nenable-command-block=true\nop-permission-level=4', '1 Aralık'), [M + 'states.json']: DSY(defter), [`${M}npcs/${npc}.json`]: DSY(KOYLU, '14 Aralık'), [`${M}audio/${ses}.ogg`]: HAM('3 Aralık'), ...GOREV(once),
  'world/level.dat': HAM('bugün'), 'world/playerdata/oyuncular.dat': HAM('bugün'), 'world/region/r.0.0.mca': HAM('bugün'), ...zip, ...sonra,
});
const ZIP = (gun, npc, gorev, defter) => ({[Z(gun)]: {zip: {...Object.fromEntries(Object.entries(gorev).map(([ad, v]) => [`quests/${ad}.json`, v])), 'states.json': defter, [`npcs/${npc}.json`]: KOYLU, 'scripts/pano.js': PANO}, gun: gun === 22 ? 'bugün' : gun + ' Aralık'}});
const ACILIS = '[Server thread/INFO]: Done (4.812s)! For help, type "help" or "?"', KNSL = [ACILIS, `[Mappet] Backup ${Z(22)}: 5 files, 0.1 MB`];
const ORNEK = GRV('Örnek', 'Deneme.', AVLA('zombie', 5), ESYA('diamond', 3)), BOS = {acik: false, konsol: ['Sunucu kapandı.'], dosya: {...MODLAR, 'world/level.dat': HAM('10 Aralık'), 'world/mappet-backups': {klasor: true}, [Q + 'ornek.json']: DSY(ORNEK, '10 Aralık'), [M + 'states.json']: DSY({}, '10 Aralık')}};
// ---- Adımların başı (birebir) ----
const KOPRU = (n, e, eski) => GRV('Köprü bekçisi', eski ? 'Köprüdeki zombileri temizle.' : 'Köprüdeki zombileri temizle, sonra bekçiye dön.', n && AVLA('zombie', n), e && ESYA('diamond', e)), PAZAR = GRV('Pazar borcu', 'Örümcekleri temizle, tüccara söyle.', AVLA('spider', 4), ESYA('emerald', 4)), PZR1 = GRV('Pazar borcu', 'Örümcekleri temizle.', AVLA('spider', 2), ESYA('emerald', 1));
const DEF = (acik, puan) => ({kopru_acik: acik, ...(puan ? {etkinlik_puani: puan} : {})}), BEKCI = 'bekci', ZIPLER = {...ZIP(20, BEKCI, {kopru: KOPRU(3, 1, true), pazar: PZR1}, DEF(0, 120)), ...ZIP(21, BEKCI, {kopru: KOPRU(5, 3), pazar: PZR1}, DEF(1, 260)), ...ZIP(22, BEKCI, {kopru: KOPRU(5, 3), pazar: PZR1}, DEF(1, 340))};
const SRV = (defter, sonra) => ({dosya: KLS({defter, npc: BEKCI, ses: 'ruzgar', once: {pazar: PAZAR}, zip: ZIPLER, sonra}), konsol: KNSL}), DOLU = {pazar: PAZAR, kopru: KOPRU(5, 3)}, KJS = GOREV({kopru: KOPRU(5, 3)});
const K2 = {quests: {pazar: PAZAR, kopru: KOPRU()}, sunucu: {deneme: SRV(DEF(1, 340), {...GOREV({kopru: KOPRU()}), [Q + 'kopru.json.bak']: DSY(KOPRU(5, 3))})}}, K3 = {quests: DOLU, sunucu: {deneme: SRV(DEF(1, 340), KJS)}}, K4 = {quests: DOLU, sunucu: {deneme: SRV(DEF(1), KJS)}}, K6 = {quests: DOLU, sunucu: {canli: SRV(DEF(1, 340), KJS), deneme: BOS}};
export const KURULUM = {2: K2, 3: K3, 4: K4, 6: K6};
const O = {kontrol: ['sunucu']}, O2 = {...O, sira: 2};
// ---- Gösteriler: liman sunucusu. Fener nöbeti ve ahır kapısı ----
/** Gösterideki dosyada hedef ve ödül başta: içi açılınca kaydırmadan görünür */
const GRL = (...a) => { const {baslik, hedefler, oduller, ...k} = GRV(...a); return {baslik, hedefler, oduller, ...k}; };
const FENER = (n, e) => GRL('Fener nöbeti', 'Fenerin önündeki iskeletleri temizle.', n && AVLA('skeleton', n), e && ESYA('gold_ingot', e)), AHIR = (e) => GRL('Ahır kapısı', 'Ahırdaki sürüngeni kov.', AVLA('creeper', 1), ESYA('bread', e)), BALIK = (n) => ({fener_yandi: 1, ...(n ? {balik_sayisi: n} : {})}), FNC = 'fenerci';
const LZIP = {...ZIP(20, FNC, {ahir: AHIR(2), fener: FENER(4, 1)}, BALIK(30)), ...ZIP(21, FNC, {ahir: AHIR(2), fener: FENER(6, 2)}, BALIK(52)), ...ZIP(22, FNC, {ahir: AHIR(2), fener: FENER(6, 2)}, BALIK(75))};
const LSRV = (defter, sonra = {}, ek = {}) => ({dosya: KLS({defter, npc: FNC, ses: 'dalga', once: {ahir: AHIR(5)}, zip: LZIP, sonra}), konsol: KNSL, ...ek}), FJS = GOREV({fener: FENER(6, 2)}), YALNIZ = {ahir: AHIR(5)}, IKISI = {ahir: AHIR(5), fener: FENER(6, 2)};
const L1 = {quests: IKISI, sunucu: {deneme: LSRV(BALIK(75), {...FJS, [Q + 'fener.json.bak']: DSY(FENER(4, 1))})}}, L2 = {quests: {ahir: AHIR(5), fener: FENER()}, sunucu: {deneme: LSRV(BALIK(75), {...GOREV({fener: FENER()}), [Q + 'fener.json.bak']: DSY(FENER(6, 2))})}};
const L3 = {quests: IKISI, sunucu: {deneme: LSRV(BALIK(75), FJS)}}, L3K = {quests: YALNIZ, sunucu: {deneme: LSRV(BALIK(75), {}, {acik: false, konsol: [ACILIS, 'Sunucu kapandı.']})}}, L4 = {quests: IKISI, sunucu: {deneme: LSRV(BALIK(), FJS)}}, L6 = {quests: IKISI, sunucu: {canli: LSRV(BALIK(75), FJS), deneme: BOS}};
// ---- Tahta: bakkal dükkânı, dağ yolu. x artı sol, x eksi sağ taraftır ----
const KUP = (ad, x1, y1, z1, x2, y2, z2) => { const l = [], [id, ...ek] = [ad].flat(); for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([id, x, y, z, ...ek]); return l; };
const CEK = [6, 4, 2, 0, -2, -4, -6], CEKMECE = (ad, ...l) => l.map((i) => [ad, CEK[i], 66, 10]);
const ODA = [...KUP('air', -10, 64, 1, 10, 71, 12), ...KUP('planks', -8, 63, 5, 8, 63, 11), ...KUP('brick_block', -8, 64, 11, 8, 68, 11), ...[-8, 8].flatMap((x) => KUP('log', x, 64, 10, x, 68, 10)), ...[-5, 0, 5].map((x) => ['glowstone', x, 68, 10])];
const DUKKAN = [...ODA, ...KUP('bookshelf', -7, 64, 10, 7, 65, 10), ...[['hay_block', 7, 64, 8], ['melon_block', 7, 65, 8], ['pumpkin', -7, 64, 8], ['hay_block', -7, 64, 9], ['melon_block', -6, 64, 9]]];
const RAFLI = [...ODA, ...KUP('planks', -5, 64, 9, -3, 64, 9), ...KUP('log', 3, 64, 7, 5, 64, 7), ['hay_block', 7, 64, 9], ['pumpkin', 6, 64, 9], ['melon_block', -7, 64, 9]], RAF = (renk) => [renk === undefined ? ['air', -4, 65, 9] : ['wool', -4, 65, 9, renk]], EKSIK = 14, DOGRU = 5;
const ARABA = (...tekerler) => [...KUP(['wool', 14], -3, 65, 7, 3, 65, 8), ...KUP('glass', -1, 66, 7, 1, 66, 8), ...KUP(['wool', 14], -1, 67, 7, 1, 67, 8), ['glowstone', 3, 65, 7], ...tekerler.flatMap((x) => KUP('coal_block', x, 64, 7, x, 64, 8))];
const YOL = [...KUP('air', -11, 64, 1, 11, 72, 16), ...KUP('gravel', -11, 63, 5, 11, 63, 9)], DAG = [...YOL, ...KUP('stone', -11, 64, 13, 11, 66, 14), ...KUP('stone', 2, 67, 13, 9, 69, 14), ...KUP('stone', 4, 70, 14, 7, 71, 14), ...KUP('stone', -9, 67, 14, -5, 68, 14)];
const GARAJ = [...YOL, ...KUP('planks', -7, 64, 10, 7, 69, 10), ...KUP('planks', -7, 70, 5, 7, 70, 10), ...[-7, 7].flatMap((x) => KUP('log', x, 64, 5, x, 69, 9)), ...[-4, 4].map((x) => ['glowstone', x, 69, 9]), ['crafting_table', -6, 64, 9], ['chest', 6, 64, 9]];
const KIM = (ad, x, z, o) => ({tur: 'villager', ad, x, z, yon: 180, ...o}), SEN = (x, z, o) => ({tur: 'player', ad: 'Sen', x, z, yon: 180, ...o});
const OYUN = (ad, o) => ({t: 'oyun', x: 210, y: 40, w: 1500, h: 800, ad, gir: 4, bak: [[0, 0.5, 0.2, 0, 2]], ...o}), B = (y, yazi, punto, r, an, son, o) => ({t: 'buyuk', y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), ALTI = (l) => l.map(([yazi, r, an, son]) => B(890, yazi, 110, r, an, son));
const KUTU = (x, y, boy, ad, r, an, deger, son) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger: deger.map(([z, v]) => [z, v.padStart(3 + v.length / 2).padEnd(6)]), ...(son ? {gizle: son} : {})});
const KAGIT = (x, y, w, baslik, isler, an, son) => ({t: 'kagit', x, y, w, baslik, gir: an, goster: an, ...(son ? {gizle: son} : {}), isler}), KOD = (x, y, w, punto, r, an, son, ...satirlar) => ({t: 'kod', x, y, w, punto, r, an, ...(son ? {son} : {}), satirlar});
// ---- Panel yolları ve kısa yollar ----
const D = (yol) => 'dosya/' + yol, DZ = (yol) => 'dosya/zip!' + yol, W = D('world'), MK = D('world/mappet'), QK = D('world/mappet/quests'), YK = D('world/mappet-backups'), QS = 'quests/', KJ = D(Q + 'kopru.json'), KB = KJ + '.bak';
const IS = (z, ...l) => [...l.map((y) => [z, 'fare', 'panel:' + y]), [z, 'isaret', 'panel:' + l[l.length - 1]]], KUT = ['@0', 'kutla', 'oyun'], BAS = (z, ...l) => l.map((x) => [z, 'panelbas', x]), YAZ = (z, yol, m, sil) => [z, 'panelyaz', yol, m, ...(sil ? [sil] : [])];
const KOMUT = (z, yazi) => [[z, 'fare', 'panel:snc/komut'], [z, 'etiket', 'panel:snc/komut', yazi, 'sari', '@0+900']], KN = (z, yazi) => [YAZ(z, 'snc/komut', yazi), ...BAS(z, 'snc/gonder')], PRT = 'mp state print ~';
/** Zip'e giden yol: klasörler, zip, aç */
const ZIPE = (z, gun) => BAS(z, W, YK, D(Z(gun)), 'snc/ac'), PANELE = (z, yol) => [[z, 'panelkapat'], [z, 'panelac', yol]];
// ---- Kurulumun JSON yazısındaki yerler ----
const KAPALI = '"acik":false', ACIKTIR = '"acik":true', DOSYA = (ad, ic = '') => `"world/mappet/${ad}":\\{"ic":${ic}`, KDS = (n) => DOSYA('quests/kopru\\.json', `[^\\]]*"n":${n}[,}]`), KBOS = (ek = '') => DOSYA(`quests/kopru\\.json${ek}`, '\\{[^\\[]*"hedefler":\\[\\]'), PESKI = DOSYA('quests/pazar\\.json', '[^\\]]*\\],"oduller":\\[\\{"id":"emerald","n":1[,}]'), DFT = (n) => DOSYA('states\\.json', `[^}]*"etkinlik_puani":${n}`), BEL = (n) => `"bellek":\\{[^}]*"etkinlik_puani":${n}`;
const ZK = '"quests/kopru\\.json":', HEM = (...l) => '^' + l.map((x) => `(?=.*${x})`).join(''), KVAR = DOSYA('quests/kopru\\.json'), KBAK = DOSYA('quests/kopru\\.json\\.bak'), BASKA = '"world/mappet/quests/(?!pazar)[^"]*":', SON_ = (y) => `${y}[^"]*"\\]`, TANIMAZ = SON_('Bu kopyadaki konsol şunları bilir'), DNM = (y) => `"deneme":\\{.*${y}`, CNL = (y) => `"canli":\\{(?:(?!"deneme":).)*${y}`, PARCA = `(?:"world/mappet/(?:quests/(?!ornek)|npcs/|scripts/)|${DOSYA('states\\.json', '\\{"')})`;
const BASILI = (yol) => ({panel: `${yol}"][aria-pressed="true"][data-p="${yol}`}), YAP = (r) => ({yapti: r}), SON = {kod: '^$'}, EKRAN = {ad: 'k-ac', bitti: {panel: 'snc/gonder'}};
/** Zip'in içine kadar olan kılavuz: her biri "ya da iş bitti" koşuluyla */
const YOLU = (...tamam) => [{ad: 'k-klasor', bitti: [{panel: D(Z(22))}, {panel: 'snc/cikar'}, ...tamam]}, {ad: 'k-zip', bitti: [{panel: 'snc/cikar'}, ...tamam]}];
const b = (...l) => l.map((x) => ['bas', x]), yaz = (p, m) => ['yaz', p, m], KNS = (...l) => l.flatMap((x) => [yaz('snc/komut', x), ['bas', 'snc/gonder']]), IPU = ['ipucu'], BSN = ['bas', 'bastan'], AC = ['bas', 'panelAc'], KAP = ['bas', 'kapat'], SNC = ['bas', 'sunucu'], DUR = ['bas', 'snc/durdur'], ACS = ['bas', 'snc/baslat'], KOK = ['bas', 'yol/'];
const zipe = (gun) => [KOK, ...b(W, YK, D(Z(gun)), 'snc/ac')], cikar = (gun, ...l) => [...zipe(gun), ...b(...l, 'snc/cikar')], KZ = [DZ('quests'), DZ('quests/kopru.json')], SILKOPRU = [AC, ...b('bolum/quests', 'kayit/kopru', 'sil'), KAP, SNC];
/** Canlıdan denemeye kopyala, yapıştır (zip seçili kalır) */
const KOPYA = (gun) => b('snc/canli', W, YK, D(Z(gun)), 'snc/kopyala', 'snc/deneme', W, YK, 'snc/yapistir');

export default ders(oku({
  slug: 'yedek-ve-geri-al', no: 118, seviye: 'zor', baslik: 'Yedek al, geri al',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kurulum: L3, ortam: O, panel: 'quests/fener', duzen: 'oyun', on: 0.8, art: 1.4, c: [
      'Gece yarısı. Listede yanlış görevi seçtim ve sildim. İki haftalık iş gitti!',
      ['Sunucuyu durduruyorum. Yedeği açıyorum, içinden yalnız o görevi çıkarıyorum.', null, 0.2],
      ['Yeniden başlatıyorum. Görev geri geldi, bugün yaptığım öteki işler de duruyor!', null, 0.2],
    ], i: [['@0:listede', 'fare', 'panel:kayit/fener'], ...BAS('@0:sildim', 'sil'), ['@1', 'panelkapat'], ...BAS('@1', 'sunucu', 'snc/durdur'), ...ZIPE('@1:yedeği', 22), ...BAS('@1:içinden', DZ('quests'), DZ(QS + 'fener.json'), 'snc/cikar'), ...BAS('@2:başlatıyorum', 'snc/baslat'), ...PANELE('@2:görev', 'quests/fener'), ['@2:bugün', 'fare', 'panel:kayit/ahir'], ['@2:duruyor', 'kutla', 'panel:kayit/fener']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 2, kurulum: L1, ortam: O, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Sunucun artık dışarıyla bile konuşuyor. Geriye onu kaybetmemek kaldı.',
      'Yedekte ne olduğuna bakacak, silinen bir görevi geri getireceksin. Dosyayı hangi sırayla koyacağını da göreceğiz. Sonra yedeği, başın derde girmeden deneyeceksin.',
    ], perde: {gorsel: GIRIS(118, 'Zor', 'Yedek al, geri al', [['Yedekte ne var, ne yok?', '@1'], ['Silineni geri getirmek', '@1:silinen'], ['Dosyayı hangi sırayla koymalı?', '@1:dosyayı'], ['Yedeği önceden denemek', '@1:sonra']])}},
    // ---- 1: yedekte ne var ----
    {ad: 'bakkal', kisim: 'anlat', bolum: 'Bakkalın çekmeceleri', gosteri: true, adim: 2, kurulum: L1, ortam: O, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Bir bakkal düşün. Borçlar, siparişler, hepsi tek bir defterde yazılı.',
      'Her sabah defterin fotokopisini çekip bir çekmeceye koyuyor. Yedi çekmece var. Sekizinci gün, en eskisi atılır.',
      'Mappet de böyle yapar. Sunucu açıldıktan otuz saniye sonra, günde bir kez, kendi klasörünü sıkıştırıp saklar.',
    ], perde: {gorsel: [
      OYUN('Bakkal', {bak: [[0, 0.5, 1.6, 0, 3]], ek: [[0, DUKKAN], ['@1:koyuyor', CEKMECE('chest', 0)], ...[1, 2, 3, 4, 5, 6].map((i) => [`@1:yedi+${i * 5}`, CEKMECE('chest', i)]), ['@1:eskisi', CEKMECE('air', 0)], ['@1:atılır+16', CEKMECE('chest', 0)]], parcacik: [['@1:eskisi', 'explode', 6.5, 66.5, 10, 16, 0.4, 0.05]],
        canlilar: [KIM('Bakkal', 0.5, 8, {el: 'book', bit: '@1:fotokopisini', salla: ['@0:borçlar', '@0:siparişler', '@0:yazılı']}), KIM('Bakkal', 0.5, 8, {el: 'paper', bas: '@1:fotokopisini', yol: [['@1:fotokopisini', 0.5, 8], ['@1:koyuyor', 5.8, 8.6], ['@1:yedi', 5.8, 8.6], ['@1:sekizinci', 0.5, 7.6], ['@1:en', 0.5, 7.6], ['@1:atılır', 5.6, 8.4]], salla: ['@1:koyuyor']})]}),
      ...ALTI([['Her şey tek bir defterde', 'sari', '@0:hepsi', '@1-4'], ['Her sabah yeni bir fotokopi', 'mavi', '@1:sabah', '@1:yedi-4'], ['7 çekmece, 7 günlük kopya', 'yesil', '@1:yedi', '@1:sekizinci-4'], ['Sekizinci gün en eskisi atılır', 'pembe', '@1:sekizinci', '@2-4'], ['Günde bir kez, son 7 gün', 'turuncu', '@2:günde']]),
    ]}},
    {ad: 'klasor', kisim: 'anlat', gosteri: true, adim: 2, kurulum: L1, ortam: O, panel: 'sunucu', duzen: 'oyun', on: 0.5, art: 1, c: [
      'Bu, sunucunun bilgisayarı. Kurduğun her şey world içinde, mappet klasöründe. Her görev bir dosya.',
      'Sonu .bak olan da var. O, bir önceki kaydın kopyası, yalnız bu klasörde durur.',
      ['Yedekler hemen yanda. Üç gün, üç zip. Birini açıyorum. Görevler, scriptler ve defter içinde.', null, 0.2],
      ['Ama ses klasörü yok. Sonu .bak olanlar da yok. Oyuncuların çantası ve dünyanın blokları zaten başka klasörde, onlar da girmedi.', null, 0.2],
    ], i: [...BAS('@0:world', W), ...BAS('@0:mappet', MK), ...BAS('@0:görev', QK), ['@0:dosya', 'fare', 'panel:' + D(Q + 'fener.json')], ...BAS('@1:bak', D(Q + 'fener.json.bak')), ...BAS('@2', 'yol/world', YK), ...BAS('@2:üç#2', D(Z(22))), ...BAS('@2:birini', 'snc/ac'), ['@2:görevler', 'fare', 'panel:' + DZ('quests')], ['@2:scriptler', 'fare', 'panel:' + DZ('scripts')], ['@2:defter', 'fare', 'panel:' + DZ('states.json')],
      ['@3:ses', 'fare', 'panel:yol/zip'], ['@3:ses', 'isaret', 'panel:yol/zip', '@3:oyuncuların'], ...BAS('@3:oyuncuların', 'yol/world'), ['@3:çantası', 'fare', 'panel:' + D('world/playerdata')], ['@3:blokları', 'fare', 'panel:' + D('world/region')]]},
    {ad: 'sira1', gorev: 1, duzen: 'soru', c: [
      'Sıra sende. Yedi parça var. Her biri için sor. Günlük zip’in içine girer mi, yoksa onu ayrıca saklaman mı gerekir?',
    ], i: [['@0:yedi', 'fare', 'parca-0'], ['@0:içine', 'fare', 'kutu-0'], ['@0:ayrıca', 'fare', 'kutu-1']]},
    // ---- 2: bir önceki hal ----
    {ad: 'onceki', bolum: 'Bir önceki hal', gosteri: true, adim: 2, kurulum: L2, ortam: O, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Günlük zip sabahın hali. Peki, beş dakika önceki yanlış kayıt? Onun için .bak var.',
      'Panelde her kaydedişinde, eski hal yana geçer. Görevi boş kaydettin, ama dolu hali hâlâ yanda.',
      'Panikle bir kez daha kaydedersen, bu kez boş hal yana geçer. Dolu hal gitti! Yanlış kaydettiysen dur, panele dokunma.',
    ], perde: {gorsel: [
      KUTU(390, 110, 460, 'dosya', 'mavi', 4, [[10, 'dolu'], ['@1:boş', 'boş'], ['@2:daha', 'boş']]), KUTU(1070, 110, 460, '.bak', 'turuncu', '@0:bak', [['@1:dolu', 'dolu'], ['@2:geçer', 'boş']]),
      B(840, 'Yan kopya: bir önceki kayıt', 110, 'turuncu', '@0:bak', '@1:boş-4'), B(840, 'Dolu hali hâlâ yanda', 110, 'yesil', '@1:dolu', '@2-4'), B(840, 'İkisi de boş!', 130, 'pembe', '@2:dolu', '@2:yanlış-4'), B(840, 'Yanlış kaydettiysen dur', 120, 'sari', '@2:yanlış'),
    ]}},
    {ad: 'bak', gosteri: true, adim: 2, kurulum: L2, ortam: O, panel: 'sunucu', duzen: 'oyun', on: 0.5, art: 1.1, c: [
      'Fener görevini boş haliyle kaydettim. Dosyasında hedef de yok, ödül de.',
      ['Yandaki .bak dosyasında ikisi de duruyor. Altı iskelet, iki altın.', null, 0.3],
      ['Adının sonundaki .bak kısmını siliyorum. Olmadı! Bu adda bir dosya zaten var.', null, 0.3],
      ['Bozuk olan yoldan çekilmeden, iyisi yerine geçemez.', null, 0.2],
    ], i: [...BAS('@0-10', W, MK, QK), ...BAS('@0:dosyasında', D(Q + 'fener.json')), ...BAS('@1:bak', D(Q + 'fener.json.bak')), ...BAS('@2-8', 'snc/adlandir'), YAZ('@2:siliyorum', 'snc/ad', '', 4), ...BAS('@2:siliyorum', 'snc/adtamam'), ['@3:bozuk', 'fare', 'panel:' + D(Q + 'fener.json')], ['@3:bozuk', 'isaret', 'panel:' + D(Q + 'fener.json')]]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Köprü görevi de aynı kazayı geçirdi. Onu bir önceki haline döndür.',
      'İki dosyaya da bak, hangisinde hedef var? Bozuk olanı kaldır, iyisine onun adını ver.',
    ], i: [['@0:köprü', 'fare', 'gorev'], ['@1:dosyaya', 'fare', 'panel:' + W]]},
    // ---- 3: yalnız kaybolan ----
    {ad: 'sayfa', bolum: 'Üç soru', gosteri: true, adim: 3, kurulum: L3K, ortam: O, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Bu kez görevi panelden sildin. Sil düğmesi .bak dosyasını da götürür. Geriye fotokopiler kalır.',
      'Bakkalın defterinden bir sayfa koptu. Dünkü fotokopinin hepsini koyarsa, Ali’nin bugün yazılan borcu da silinir. Oysa eksik olan tek sayfa.',
      'O yüzden üç soru sor. Hangi gün, ne kadarı, sunucu kapalı mı?',
    ], perde: {gorsel: [
      KOD(490, 170, 940, 90, 'mavi', 4, '@0:götürür', 'kopru.json'), KOD(490, 430, 940, 90, 'turuncu', '@0:bak', '@0:götürür', 'kopru.json.bak'), B(760, 'Sil: ikisi birden gider', 110, 'pembe', '@0:düğmesi', '@0:geriye-4'),
      ...[20, 21, 22].map((g, i) => KOD(410, 130 + i * 230, 1100, 84, ['mor', 'mavi', 'yesil'][i], `@0:geriye+${i * 6}`, '@1-4', `mappet-2026-12-${g}.zip`)),
      KAGIT(410, 130, 1100, 'Bugünkü defter', [['Ayşe: 3 ekmek', '@1'], ['kopuk sayfa', '@1:koptu'], ['Ali: 2 süt, bugün yazıldı', '@1+6']], '@1', '@1:dünkü-4'), KAGIT(410, 130, 1100, 'Dünkü fotokopi', [['Ayşe: 3 ekmek', '@1:dünkü'], ['Naz: 5 yumurta', '@1:dünkü+6']], '@1:dünkü', '@1:oysa-4'), KAGIT(410, 130, 1100, 'Bugünkü defter', [['Ayşe: 3 ekmek', '@1:oysa'], ['Naz: 5 yumurta', '@1:tek'], ['Ali: 2 süt, bugün yazıldı', '@1:oysa+4']], '@1:oysa', '@2-4'),
      B(740, 'Bir sayfa eksik', 110, 'sari', '@1:koptu', '@1:dünkü-4'), B(740, 'Ali’nin borcu gitti!', 120, 'pembe', '@1:ali’nin', '@1:oysa-4'), B(740, 'Yalnız eksik sayfayı koy', 110, 'yesil', '@1:tek', '@2-4'),
      {t: 'maddeler', x: 360, y: 170, w: 1300, baslik: 'Geri almadan önce', an: '@2', punto: 90, maddeler: [['Hangi gün?', '@2:hangi'], ['Ne kadarı?', '@2:ne'], ['Sunucu kapalı mı?', '@2:sunucu']]},
    ]}},
    {ad: 'hepsi', gosteri: true, adim: 3, kurulum: L3K, ortam: O, panel: 'sunucu', duzen: 'oyun', on: 0.5, art: 1.1, c: [
      'Fener görevi silindi, sunucu da kapalı. Yedeği açıp hepsini çıkarıyorum, en kolayı bu.',
      ['Sunucuyu başlatıp panele bakıyorum. Fener geri geldi, güzel!', null, 0.2],
      ['Ama ahır görevi? Bugün ödülünü beş ekmek yapmıştım, ikiye dönmüş. Bir görevi kurtarırken ötekini eskittim.', null, 0.3],
    ], i: [...ZIPE('@0:yedeği', 22), ...BAS('@0:hepsini', 'snc/cikar'), ...BAS('@1:başlatıp', 'snc/baslat'), ...PANELE('@1:panele', 'quests/fener'), ['@1:geri', 'fare', 'panel:kayit/fener'], ...BAS('@2:ahır', 'kayit/ahir'), ['@2:beş', 'fare', 'panel:oduller/0/n'], ['@2:ikiye', 'isaret', 'panel:oduller/0/n']]},
    {ad: 'gun', gosteri: true, adim: 3, kurulum: L3K, ortam: O2, panel: 'sunucu', duzen: 'oyun', on: 0.5, art: 1, c: [
      'Baştan alalım, bu kez güne de bakarak. Yirmi Aralık’ın zip’inde fener dört iskelet istiyor. Bu, eski hali.',
      ['Ertesi günün zip’inde altı iskelet, iki altın. En yeni sağlam hali, bundan sonrakilerde.', null, 0.2],
      ['Düğmeye dikkat et. Dosya seçiliyken yalnız onu çıkarır. Hiçbir şey seçmezsen, hepsini.', null, 0.3],
    ], i: [...ZIPE('@0:yirmi', 20), ...BAS('@0:fener', DZ('quests'), DZ(QS + 'fener.json')), ['@0:eski', 'fare', 'panel:' + DZ(QS + 'fener.json')], ...BAS('@1:günün+8', 'yol/world/mappet-backups', D(Z(21)), 'snc/ac', DZ('quests'), DZ(QS + 'fener.json')), ['@2:düğmeye', 'fare', 'panel:snc/cikar'], ['@2:düğmeye', 'isaret', 'panel:snc/cikar', '@2:hiçbir'], ...BAS('@2:hiçbir', 'yol/zip'), ['@2:hepsini', 'fare', 'panel:snc/cikar'], ['@2:hepsini', 'isaret', 'panel:snc/cikar']]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Köprü görevini panelden kendin sil. Sonra sunucuyu durdur, yedekten yalnız onu geri getir.',
      'Son hali beş zombi istiyor, üç elmas veriyordu. Pazar görevinin bugünkü hali de kalsın.',
    ], i: [['@0:köprü', 'fare', 'panel:panelAc'], ['@0:sunucuyu', 'fare', 'panel:sunucu'], ['@1', 'fare', 'gorev']]},
    // ---- 4: bellekteki defter ----
    {ad: 'raf', bolum: 'Elindeki defter', gosteri: true, adim: 4, kurulum: L4, ortam: O, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Sıra sunucunun kendi defterinde. O, görevler gibi davranmaz.',
      'Bakkal sabah defteri raftan alır, bütün gün elindekine yazar. Akşam onu rafa, eskisinin üstüne koyar.',
      'Sen öğlen rafa doğru defteri bırakırsan ne olur? Akşam elindekini üstüne koyar, seninki kaybolur.',
      'Dükkân kapandıktan sonra bırak. Sabah gelir, seninkini alır.',
    ], perde: {gorsel: [
      OYUN('Bakkal', {bak: [[0, 0.5, 0.8, 0, 3]], ek: [[0, [...RAFLI, ...RAF(EKSIK)]], ['@1:alır', RAF()], ['@1:koyar', RAF(EKSIK)], ['@2', RAF()], ['@2:bırakırsan', RAF(DOGRU)], ['@2:koyar', RAF(EKSIK)], ['@3:bırak', RAF(DOGRU)], ['@3:alır', RAF()]], parcacik: [['@2:koyar', 'largesmoke', -3.5, 65.8, 9, 14, 0.3, 0.05], ['@3:bırak', 'happyVillager', -3.5, 65.8, 8.6, 16, 0.5, 0.05]],
        canlilar: [KIM('Bakkal', 4.5, 8.4, {bit: '@1:alır', yol: [['@0', 4.5, 8.4], ['@1', 4.5, 8.4], ['@1:raftan', -3.2, 7.6]]}), KIM('Bakkal', -3.2, 7.6, {el: 'book', bas: '@1:alır', bit: '@1:koyar', yol: [['@1:alır', -3.2, 7.6], ['@1:elindekine', 4.5, 8.4], ['@1:akşam', 4.5, 8.4], ['@1:koyar', -3.2, 7.6]], salla: ['@1:elindekine+8', '@1:yazar']}), KIM('Bakkal', 4.5, 8.4, {bas: '@1:koyar', bit: '@2', yol: [['@1:koyar', -3.2, 7.6], ['@1!', -0.5, 7.8]]}),
          KIM('Bakkal', 4.5, 8.4, {el: 'book', bas: '@2', bit: '@2:koyar', salla: ['@2:öğlen', '@2:bırakırsan'], yol: [['@2', 4.5, 8.4], ['@2:akşam', 4.5, 8.4], ['@2:koyar', -3.2, 7.6]]}), KIM('Bakkal', -3.2, 7.6, {bas: '@2:koyar', bit: '@3:kapandıktan', yol: [['@2:koyar', -3.2, 7.6], ['@3', 1, 6.4], ['@3:kapandıktan', 9, 5.6]]}), KIM('Bakkal', 9, 5.6, {bas: '@3:sabah', bit: '@3:alır', yol: [['@3:sabah', 9, 5.6], ['@3:alır', -3.2, 7.6]]}), KIM('Bakkal', -3.2, 7.6, {el: 'book', bas: '@3:alır', yol: [['@3:alır', -3.2, 7.6], ['@3!+20', 2.5, 7.8]]}),
          SEN(-6.5, 7, {el: 'book', bas: '@2', bit: '@2:bırakırsan', yol: [['@2', -6.5, 7], ['@2:bırakırsan', -4.9, 7.2]]}), SEN(-4.9, 7.2, {bas: '@2:bırakırsan', yol: [['@2:bırakırsan', -4.9, 7.2], ['@2:ne', -6.5, 7]], unlem: '@2:seninki', bit: '@3'}), SEN(-6.5, 7, {el: 'book', bas: '@3', bit: '@3:bırak', yol: [['@3', -6.5, 7], ['@3:bırak', -4.9, 7.2]]}), SEN(-4.9, 7.2, {bas: '@3:bırak', yol: [['@3:bırak', -4.9, 7.2], ['@3:sabah', -6.5, 7]]})]}),
      ...ALTI([['Sunucunun defteri: bellekte', 'sari', '@0:kendi', '@1-4'], ['Sabah alır, akşam koyar', 'mavi', '@1:sabah', '@2-4'], ['Öğlen: rafa doğru defter', 'yesil', '@2:öğlen', '@2:akşam-4'], ['Akşam: üstüne eksik defter', 'pembe', '@2:akşam', '@3-4'], ['Dükkân kapanınca koy, sonra aç', 'yesil', '@3']]),
    ]}},
    {ad: 'bellek', gosteri: true, adim: 4, kurulum: L4, ortam: O, panel: 'sunucu', duzen: 'oyun', on: 0.5, art: 1, c: [
      'Balık sayısı defterden silinmiş, dün yetmiş beşti. Konsola soruyorum, gerçekten yok.',
      ['Sunucu açıkken, yedekten iyi defteri çıkarıyorum. Mappet hemen uyarıyor.', null, 0.2],
      ['Kapatıp açıyorum, bir daha soruyorum. Yine yok! Kapanırken elindeki eksik defteri, dosyanın üstüne yazdı.', null, 0.3],
      'Hangi dosya nasıl davranır diye ezberleme. Tek kural yeter. Dosyaya dokunacaksan, ilk iş sunucuyu kapatmak.',
    ], i: [...KN('@0:konsola', PRT), ...ZIPE('@1:açıkken', 22), ...BAS('@1:iyi', DZ('states.json')), ...BAS('@1:çıkarıyorum', 'snc/cikar'), ...BAS('@2-6', 'snc/durdur'), ...BAS('@2:açıyorum', 'snc/baslat'), ...KN('@2:bir', PRT), ['@3:tek', 'fare', 'panel:snc/durdur'], ['@3:kapatmak', 'isaret', 'panel:snc/durdur']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Bu sunucuda da etkinlik puanı silinmiş. Dün akşam üç yüz kırktı, onu geri getir.',
      'Sunucuyu açınca konsola bir daha sor. Sayı orada duruyorsa, sırayı doğru kurmuşsun demektir.',
    ], i: [['@0:etkinlik', 'fare', 'gorev'], ['@1:konsola', 'fare', 'panel:snc/komut']]},
    // ---- 5: soru ----
    {ad: 'soru', soru: 5, bolum: 'Yedek var, içim rahat', duzen: 'soru', on: 0.4, c: ['Kısa bir soru. Bir sunucunun altı aydır her gün yedeği alınıyor. Hiçbiri bir kez bile açılmadı. Bu yedekler ne kadar güvenli?']},
    // ---- 6: prova ----
    {ad: 'lastik', bolum: 'Zor hali: yedeği önceden dene', gosteri: true, adim: 6, kurulum: L6, ortam: O, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Arabanın arkasında yedek lastik var. Hiç bakmadın, ama için rahat.',
      'Gece, dağ yolunda lastik patladı. Yedeği indirdin, o da inik!',
      'Garajda bir kez deneseydin, bilirdin. Yedeğin garajı da deneme sunucusudur. Oyuncusu yok, bozulsa kimse görmez.',
    ], perde: {gorsel: [
      OYUN('Köy yolu', {gizle: '@1-4', ek: [[0, [...YOL, ...ARABA(-2, 2)]], ['@0:yedek', [['coal_block', -3, 66, 7], ['coal_block', -3, 66, 8]]]], parcacik: [['@0:yedek', 'happyVillager', -2.5, 67, 7, 14, 0.4, 0.05]], canlilar: [SEN(4.6, 5.6, {yon: 150, yol: [['@0:arkasında', 4.6, 5.6], ['@0:var', -2, 5]], salla: ['@0:rahat']})]}),
      OYUN('Dağ yolu, gece', {goster: '@1', gizle: '@2-4', saat: 15600, ek: [[0, [...DAG, ...ARABA(-2, 2), ['coal_block', -3, 66, 7], ['coal_block', -3, 66, 8], ['glowstone', 6, 65, 9], ['fence', 6, 64, 9]]], ['@1:patladı', [['air', 2, 64, 7]]], ['@1:indirdin', [['air', -3, 66, 7], ['coal_block', 4, 64, 5]]], ['@1:inik', [['stone_slab', 4, 64, 5]]]], parcacik: [['@1:patladı', 'largesmoke', 2.5, 64.6, 6.6, 26, 0.6, 0.1], ['@1:inik', 'explode', 4.5, 64.8, 5, 18, 0.4, 0.05]], canlilar: [SEN(-1.6, 5, {yon: 180, yol: [['@1:patladı', -1.6, 5], ['@1:indirdin', 2.6, 4.6]], unlem: '@1:inik'})]}),
      OYUN('Garaj', {goster: '@2', ek: [[0, [...GARAJ, ...ARABA(-2, 2)]], ['@2:deneseydin', [['coal_block', 4, 64, 5]]], ['@2:bilirdin', [['stone_slab', 4, 64, 5]]]], parcacik: [['@2:bilirdin', 'explode', 4.5, 64.8, 5, 14, 0.4, 0.05]], canlilar: [SEN(1.4, 4.8, {yon: 180, yol: [['@2', 0, 4.6], ['@2:deneseydin', 2.8, 4.6]], salla: ['@2:deneseydin']})]}),
      ...ALTI([['Yedeğim var, içim çok rahat', 'sari', '@0:yedek', '@1-4'], ['Gece vakti, ıssız dağ yolunda', 'mor', '@1', '@1:inik-4'], ['Yedek lastik de inik çıktı!', 'pembe', '@1:inik', '@2-4'], ['Garajda dene, yolda öğrenme', 'yesil', '@2', '@2:yedeğin-4'], ['Garaj = deneme sunucusu', 'turuncu', '@2:yedeğin']]),
    ]}},
    {ad: 'kopyala', gosteri: true, adim: 6, kurulum: L6, ortam: O, panel: 'sunucu', duzen: 'oyun', on: 0.5, art: 1, c: [
      'İki sunucu var. Canlıda oyuncular oynuyor. Denemede ise kimse yok, içi de neredeyse boş.',
      ['Canlıda bekçinin dosyasını seçip kopyala diyorum. Üstten denemeye geçiyorum, klasöre girip yapıştırıyorum.', null, 0.2],
      ['Dosya geldi! Canlıdaki de yerinde duruyor, sunucu bir an bile durmadı.', null, 0.2],
    ], i: [['@0:canlıda', 'fare', 'panel:snc/canli'], ...BAS('@0:denemede', 'snc/deneme'), ...BAS('@1:bekçinin', 'snc/canli', W, MK, D(M + 'npcs'), D(M + 'npcs/fenerci.json')), ...BAS('@1:kopyala', 'snc/kopyala'), ...BAS('@1:denemeye', 'snc/deneme', W, MK, 'snc/yapistir'), ['@2', 'fare', 'panel:' + D(M + 'fenerci.json')], ...BAS('@2:canlıdaki', 'snc/canli'), ['@2:an', 'fare', 'panel:snc/durdur']]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Canlının bugünkü yedeğini denemeye kopyala, orada hepsini çıkar ve başlat. Canlıya dokunma.',
      ['Hepsini çıkarmak bu kez doğru, orada eskiyecek bir şey yok. En son denemenin konsoluna, mp state print ~ yaz.', null, 0.2],
    ], i: [['@0:canlının', 'fare', 'panel:snc/canli'], ['@0:denemeye', 'fare', 'panel:snc/deneme'], ...KOMUT('@1:konsoluna', PRT)]},
    // ---- 7: plan ----
    {ad: 'yangin', bolum: 'Yedek planı', gosteri: true, adim: 6, kurulum: L6, ortam: {...O, sira: 3}, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Geriye bir plan kaldı. Bakkalın çekmeceleri dükkânın içinde. Dükkân yanarsa, defter de yanar, fotokopiler de.',
      'Mappet’in zip’leri de sunucuyla aynı diskte. Bütün world klasörünün bir kopyası, başka bir bilgisayarda dursun.',
    ], perde: {gorsel: [
      OYUN('Bakkal', {bak: [[0, 0.5, 1.2, 0, 3]], ek: [[0, [...DUKKAN, ...CEKMECE('chest', 0, 1, 2, 3, 4, 5, 6)]], ['@0:yanarsa', [-6, -3, 2, 5].flatMap((x) => KUP('fire', x, 64, 7, x, 64, 7))], ['@0:defter', [...[-4, -1, 1, 4].map((x) => ['fire', x, 64, 6]), ...CEKMECE('fire', 0, 2, 4, 6)]], ['@0:fotokopiler', CEKMECE('fire', 0, 1, 2, 3, 4, 5, 6)], ['@1:bütün', [...DUKKAN, ...CEKMECE('chest', 0, 1, 2, 3, 4, 5, 6), ...[-6, -4, -3, -1, 1, 2, 4, 5].flatMap((x) => [['air', x, 64, 6], ['air', x, 64, 7]])]]],
        parcacik: [['@0:yanarsa', 'flame', 0.5, 65, 6.6, 40, 5, 0.05], ['@0:defter', 'largesmoke', 0.5, 66, 7, 40, 5, 0.05], ['@0:fotokopiler', 'flame', 0.5, 66.6, 9.4, 40, 5, 0.05]], canlilar: [KIM('Bakkal', 0.5, 8, {bit: '@1:bütün', yol: [['@0:yanarsa', 0.5, 8], ['@0:defter', 1.6, 5.8]], unlem: '@0:yanarsa'}), KIM('Bakkal', -9, 5, {el: 'paper', bas: '@1:bütün', yol: [['@1:bütün', 0.5, 7.6], ['@1:başka', -9.6, 5]]})]}),
      ...ALTI([['Çekmeceler dükkânın içinde', 'sari', '@0:bakkalın', '@0:yanarsa-4'], ['Defter de fotokopiler de yandı', 'pembe', '@0:fotokopiler', '@1-4'], ['Zip’ler de aynı diskin içinde', 'turuncu', '@1', '@1:bütün-4'], ['Bir kopya başka bilgisayarda', 'yesil', '@1:bir']]),
    ]}},
    {ad: 'sira7', gorev: 7, duzen: 'soru', c: ['Sıra sende. Dört iş, dört zaman. Hangi işi sen yapıyorsun, hangisi kendiliğinden oluyor? Her birini zamanına koy.'], i: [['@0:dört', 'fare', 'parca-0'], ['@0:zamanına', 'fare', 'kutu-0']]},
    // ---- 8: kendi oyunun ----
    {ad: 'sira8', bolum: 'Kendi oyununda yap', gorev: 8, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi dünyanda yap, bitirdikçe işaretle. Deneme dünyanda, önemsiz bir görevle başla. Dosyalara dokunurken sunucu kapalı olsun.',
    ], i: [['@0:kendi', 'fare', 'madde-0'], ['@0:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 6, kurulum: L6, ortam: {...O, sira: 4}, duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Toparlayalım. .bak bir önceki kayıt, günlük zip sabahın hali.',
      'Yalnız kaybolanı geri koy, en yeni sağlam yedekten.',
      'Dosyaya dokunacaksan, ilk iş sunucuyu kapat.',
      'Denenmemiş yedek ise yalnız bir umuttur.',
    ], perde: {gorsel: OZET([['.bak: bir önceki kayıt', '@0:bak'], ['Günlük zip: sabahın hali', '@0:günlük'], ['Yalnız kaybolanı geri koy', '@1'], ['Kapat, koy, aç', '@2'], ['Denenmemiş yedek, umuttur', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık yanlış bir tıklama iki haftanı götüremez, eline sağlık! Bugün kendi yedeğini bir kez aç, içine bak. Sıradaki derste aynı dosyaları başka bir dünyaya taşıyacaksın.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {dogru: ['s1-dogru'], ipucu: ['s1-ipucu'], tasi: {0: 's1-quests', 1: 's1-bak', 2: 's1-defter', 3: 's1-ses', 4: 's1-oyuncu', 5: 's1-kod', 6: 's1-blok'}},
    2: {
      dogru: ['s2-dogru'], goster: 's2-goster', baska: false,
      kilavuz: [EKRAN, {ad: 's2-gitti', bitti: {kod: BASKA}}, {ad: 'k2-klasor', bitti: [{panel: KJ}, {panel: KB}]}, {ad: 'k2-sil', bitti: {yok: KBOS()}}, {ad: 'k2-ad', bitti: {kod: KDS(5)}}, {ad: 's2-baslat', bitti: SON}],
      durum: [
        {yok: DOSYA('quests/pazar\\.json'), ad: 's2-pazar'}, {kod: PESKI, ad: 's2-hepsi'}, {kod: HEM(KAPALI, KDS(5)), ad: 's2-baslat', iyi: true}, {kod: KDS(3), ad: 's2-gun'},
        {neden: 'adında görev yok', kod: KBAK, ad: 's2-sil', iyi: true}, {neden: 'adında görev yok', kod: BASKA, ad: 's2-ad'}, {neden: 'adında görev yok', ad: 's2-gitti'}, {neden: '^Görevin ödülü', ad: 's2-odul'}, {kod: KBOS('\\.bak'), ad: 's2-panik'}, {neden: 'hedefi yok', yok: KBAK, ad: 's2-yanlissil'}, {kod: KAPALI, ad: 's2-durdur', iyi: true}, {kod: TANIMAZ, ad: 's-komut'}, {neden: 'hedefi yok', ad: 's2-basla', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], goster: 's3-goster', baska: false,
      kilavuz: [
        {ad: 's3-pazar', bitti: {kod: DOSYA('quests/pazar\\.json')}}, {ad: 's3-hepsi', bitti: {yok: PESKI}}, {ad: 'k3-sil', bitti: [{yok: KVAR}, {kod: KAPALI}, YAP(':cikar:')]}, {ad: 'k3-dur', bitti: [{kod: KAPALI}, YAP(':cikar:')]}, ...YOLU({kod: KDS(5)}),
        {ad: 'k3-dosya', bitti: [BASILI(DZ('quests/kopru.json')), {kod: KDS(5)}]}, {ad: 'k3-cikar', bitti: {kod: KDS(5)}}, {ad: 's3-baslat', bitti: {kod: ACIKTIR}}, {ad: 's3-hicsil', bitti: YAP('^silindi:.*/kopru\\.json$')}, {ad: 's3-acik', bitti: SON},
      ],
      durum: [
        {yok: DOSYA('quests/pazar\\.json'), ad: 's3-pazar'}, {kod: PESKI, ad: 's3-hepsi'}, {kod: KDS(3), ad: 's3-gun'}, {neden: 'sunucu açıkken koydun', kod: KDS(5), ad: 's3-acik'},
        {neden: '^Önce görevi', kod: HEM(KVAR, KAPALI), ad: 's3-silmeden'}, {neden: '^Önce görevi', kod: KAPALI, ad: 's3-cikar', iyi: true}, {neden: '^Önce görevi', yok: KVAR, ad: 's3-dur', iyi: true}, {kod: TANIMAZ, ad: 's-komut'}, {neden: '^Önce görevi', ad: 's3-basla', iyi: true},
        {neden: 'kopru görevi yok', yok: KVAR, ad: 's3-baska'}, {neden: 'kapalı kaldı', ad: 's3-baslat', iyi: true}, {neden: 'hiç silinmedi', ad: 's3-hicsil'},
      ],
    },
    4: {
      dogru: ['s4-dogru'], goster: 's4-goster', baska: false,
      kilavuz: [
        EKRAN, {ad: 's4-hepsi', bitti: {yok: PESKI}}, {ad: 'k4-sor', bitti: [YAP(':konsol:mp state print'), {kod: KAPALI}, YAP(':cikar:')]}, {ad: 'k4-dur', bitti: {kod: KAPALI}}, ...YOLU({kod: DFT(340)}),
        {ad: 'k4-dosya', bitti: [BASILI(DZ('states.json')), {kod: DFT(340)}]}, {ad: 'k4-cikar', bitti: {kod: DFT(340)}}, {ad: 's4-baslat', bitti: SON},
      ],
      durum: [
        {kod: PESKI, ad: 's4-hepsi'}, {kod: HEM(DFT(340), KAPALI), ad: 's4-baslat', iyi: true}, {kod: DFT('(?:120|260)'), ad: 's4-gun'}, {kod: BEL('(?:120|260)'), ad: 's4-gun'}, {kod: DFT(340), ad: 's4-acik'}, {kod: KAPALI, ad: 's4-cikar', iyi: true},
        {neden: 'Çalışan sunucunun', ad: 's4-uctu'}, {kod: BEL('\\d'), ad: 's4-sayi'}, {kod: '"bellek":\\{"kopru_acik":1,"', ad: 's4-ad'}, {kod: TANIMAZ, ad: 's-komut'}, {neden: 'hâlâ yok', ad: 's4-yok', iyi: true},
      ],
    },
    5: {soru: ['s5-dogru', 's5-sayi', 's5-hata'], ipucu: ['s5-ipucu']},
    6: {
      dogru: ['s6-dogru'], goster: 's6-goster', baska: false,
      kilavuz: [
        EKRAN, {ad: 'k6-zip', bitti: [BASILI(D(Z(22))), {panel: 'snc/yapistir'}, {kod: DNM(ZK)}]}, {ad: 'k6-kopyala', bitti: [{panel: 'snc/yapistir'}, {kod: DNM(ZK)}]}, {ad: 'k6-gec', bitti: [BASILI('snc/deneme'), {kod: DNM(DFT(340))}]}, {ad: 'k6-uzerine', bitti: [{yok: DNM('\\.zip":')}, {kod: DNM(ZK)}]}, {ad: 'k6-yapistir', bitti: {kod: DNM(ZK)}},
        {ad: 'k6-ac', bitti: [{panel: 'snc/cikar'}, {kod: DNM(DFT(340))}]}, {ad: 'k6-hepsi', bitti: {kod: DNM(DFT(340))}}, {ad: 's6-baslat', bitti: {kod: DNM(ACIKTIR)}}, {ad: 'k6-sor', bitti: SON},
      ],
      durum: [
        {neden: 'Canlı', ad: 's6-canli'}, {kod: DNM(KDS(3)), ad: 's6-gun'}, {kod: DNM(DFT('(?:120|260)')), ad: 's6-gun'}, {kod: HEM(DNM(DFT(340)), DNM(ACIKTIR)), yok: DNM(BEL(340)), ad: 's6-acik'},
        {neden: '^Deneme sunucusunun', kod: DNM(ACIKTIR), ad: 's6-erken'}, {neden: '^Deneme sunucusunun', kod: DNM(PARCA), ad: 's6-tek'}, {neden: '^Deneme sunucusunun', kod: DNM(ZK), ad: 's6-geldi', iyi: true}, {neden: '^Deneme sunucusunun', kod: DNM('\\.zip":'), ad: 's6-kendi'}, {neden: '^Deneme sunucusunun', kod: TANIMAZ, ad: 's-komut'}, {neden: '^Deneme sunucusunun', ad: 's6-basla', iyi: true},
        {neden: '^Deneme (sunucusu kapalı|açık)', yok: DNM(DFT(340)), ad: 's6-tek'}, {neden: '^Deneme sunucusu kapalı', ad: 's6-baslat', iyi: true}, {neden: '^Deneme konsolunda', kod: DNM(TANIMAZ), ad: 's-komut'}, {neden: '^Deneme konsolunda', ad: 's6-sor', iyi: true},
      ],
    },
    7: {dogru: ['s7-dogru'], ipucu: ['s7-ipucu'], tasi: {0: 's7-zip', 1: 's7-world', 2: 's7-dene', 3: 's7-elle'}},
    8: {dogru: ['s8-dogru']},
  },
  tepki: {
    // Ortak adımlar
    'k-ac': {c: ['Sunucu bilgisayarı düğmesine bas, klasörler orada.'], i: IS('@0:düğmesine', 'sunucu')},
    'k-klasor': {c: ['Yedekler world içinde, mappet-backups klasöründe. Oraya gir.'], i: [['@0:world', 'isaret', 'panel:' + W], ...IS('@0:klasöründe', YK)]},
    'k-zip': {c: ['Bugünün zip’ini seç, sonra zip’i aç düğmesine bas. Yirmi iki Aralık.'], i: IS('@0:bugünün', D(Z(22)), 'snc/ac')},
    's-komut': {c: ['Konsol bu komutu tanımadı. Eğik çizgi olmadan, mp state print ~ yaz.'], i: KOMUT('@0:eğik', PRT)},
    // ---- 1. Yedekte ne var ----
    's1-dogru': {c: ['Evet! Zip’e panelde kurdukların girer. Sesler, bloklar ve oyuncular için ayrı bir kopya gerekir.'], i: [['@0', 'kutla', 'metin']]},
    's1-ipucu': {c: ['Zip’in içini hatırla. Görevler, kodlar ve sunucunun defteri vardı. Geri kalanı dışarıda.']},
    's1-quests': {c: ['Burada görevlerin var, hepsini panelde kurdun. Zip’i açınca ilk ne görmüştün?']},
    's1-bak': {c: ['Zip’in içinde sonu .bak olan bir dosya var mıydı? Onlar yalnız klasörde durur.']},
    's1-defter': {c: ['Bu, sunucunun defteri. Klasörlerin hemen yanında, tek başına duruyordu.']},
    's1-ses': {c: ['Sesler çok yer kaplar. Mappet onları her gün kopyalamaz.']},
    's1-oyuncu': {c: ['Bunlar oyuncunun kendi dosyasında, mappet klasöründe değil. Zip oraya uzanmaz.']},
    's1-kod': {c: ['Kodlarını da panelde yazdın. Panelde yazılan her şey aynı klasörde durur.']},
    's1-blok': {c: ['Bloklar dünyanın kendisidir. Zip yalnız mappet klasörünü alır.']},
    // ---- 2. Bir önceki hal ----
    's2-dogru': {c: ['Beş zombi, üç elmas, yerinde! Zip açman bile gerekmedi.'], i: [KUT]},
    's2-basla': {c: ['Görev hâlâ boş. Klasörde world, mappet, quests içine gir, iki dosyayı da oku.'], i: [['@0:world', 'isaret', 'panel:' + W], ['@0:mappet', 'isaret', 'panel:' + MK], ['@0:quests', 'isaret', 'panel:' + QK]]},
    's2-sil': {c: ['Bozuk olan gitti, yeri boşaldı. Şimdi .bak dosyasını seç, adını kopru.json yap.'], i: IS('@0:bak', KB, 'snc/adlandir')},
    's2-ad': {c: ['Dosyanın adı tutmadı, panel onu tanımıyor. Adı tam olarak kopru.json olsun, sonunda .bak kalmasın.'], i: IS('@0:adı', 'snc/adlandir')},
    's2-gitti': {c: ['İki dosya da gitti. Baştan kur düğmesine bas, bu kez yalnız boş olanı sil.'], i: IS('@0:baştan', 'bastan')},
    's2-yanlissil': {c: ['Sildiğin dosya, dolu olandı. Baştan kur düğmesine bas. Silmeden iki dosyanın da içine bak.'], i: IS('@0:baştan', 'bastan')},
    's2-gun': {c: ['Görev geldi, ama yirmi Aralık’ın hali bu. Üç zombi istiyor. Bir önceki hali, .bak dosyasında duruyor.'], i: IS('@0:bak', KB)},
    's2-panik': {c: ['Panelden bir daha kaydettin, dolu hal .bak dosyasından da silindi. Baştan kur düğmesine bas, bu kez klasörden düzelt.'], i: IS('@0:baştan', 'bastan')},
    's2-odul': {c: ['Hedefi elle yazdın, ödül boş kaldı. Hatırlayarak yazmak yerine baştan kur, dolu dosyayı yerine koy.'], i: IS('@0:baştan', 'bastan')},
    's2-hepsi': {c: ['Zip’in hepsi çıktı, pazar görevi de eskidi. Baştan kur düğmesine bas. Bu kez .bak dosyası yeter.'], i: IS('@0:baştan', 'bastan')},
    's2-pazar': {c: ['Pazar görevinin dosyası silindi, o sağlamdı. Baştan kur düğmesine bas, yalnız köprüye dokun.'], i: IS('@0:baştan', 'bastan')},
    's2-durdur': {c: ['Sunucuyu kapatman iyi bir alışkanlık. Şimdi iki dosyaya bak, boş olanı sil, .bak onun adını alsın.'], i: IS('@0:dosyaya', W)},
    's2-baslat': {c: ['Dosya doğru, ama sunucu kapalı. Başlat ki panel onu okusun.'], i: IS('@0:başlat', 'snc/baslat')},
    'k2-klasor': {c: ['Klasörde sırayla world, mappet ve quests içine gir.'], i: [['@0:world', 'isaret', 'panel:' + W], ['@0:mappet', 'isaret', 'panel:' + MK], ['@0:quests', 'isaret', 'panel:' + QK]]},
    'k2-sil': {c: ['kopru.json dosyasını seç. Hedef satırı boş, bozuk olan bu. Sil düğmesine bas.'], i: IS('@0:hedef', KJ, 'snc/sil')},
    'k2-ad': {c: ['.bak dosyasını seç, yeniden adlandır düğmesine bas. Sondaki .bak kısmını sil, tamam de.'], i: IS('@0:seç', KB, 'snc/adlandir')},
    's2-goster': {gosteri: true, kurulum: K2, ortam: O, panel: 'sunucu', duzen: 'oyun', c: [
      ['Görevlerin klasörüne giriyorum. Hedefi boş olan bu, siliyorum.', null, 0.2], ['Dolu olanı seçiyorum, sonundaki .bak kısmını atıyorum.', null, 0.2], ['Panele bakalım. Beş zombi, üç elmas, geri geldi!', null, 0.3],
    ], i: [...BAS('@0', W, MK, QK), ...BAS('@0:hedefi', KJ), ...BAS('@0:siliyorum', 'snc/sil'), ...BAS('@1:olanı', KB, 'snc/adlandir'), YAZ('@1:sonundaki', 'snc/ad', '', 4), ...BAS('@1:atıyorum', 'snc/adtamam'), ...PANELE('@2:bakalım', 'quests/kopru')]},
    // ---- 3. Silineni geri getir ----
    's3-dogru': {c: ['Köprü geri geldi, pazar da bugünkü haliyle duruyor. Tek dosya, doğru gün, kapalı sunucu!'], i: [KUT]},
    's3-basla': {c: ['Köprü görevi hâlâ yerinde. Paneli aç, Görevler bölümünde onu seç ve sil.'], i: IS('@0:paneli', 'panelAc')},
    's3-dur': {c: ['Görev gitti, .bak dosyası da. Şimdi sunucu bilgisayarına geç, sunucuyu durdur.'], i: IS('@0:bilgisayarına', 'sunucu', 'snc/durdur')},
    's3-cikar': {c: ['Sunucu kapalı, dosyaya güvenle dokunabilirsin. Yedeği aç, içinden yalnız köprüyü çıkar.'], i: IS('@0:yedeği', W, YK)},
    's3-silmeden': {c: ['Sunucu durdu, ama köprü görevi hâlâ yerinde. Klasörden kopru.json dosyasını sil, sonra yedekten geri getir.'], i: IS('@0:klasörden', W)},
    's3-gun': {c: ['Bu, yirmi Aralık’ın hali. Üç zombi, bir elmas. Sunucu kapalıyken, yirmi iki Aralık’ın zip’inden bir daha çıkar.'], i: IS('@0:kapalıyken', 'snc/durdur')},
    's3-hepsi': {c: ['Yedeğin hepsi çıktı, pazar görevi eski haline döndü. Baştan kur, bu kez dosyayı seçmeden çıkar düğmesine basma.'], i: IS('@0:baştan', 'bastan')},
    's3-pazar': {c: ['Silinen, pazar görevi oldu. Baştan kur düğmesine bas, listeden köprüyü seçip sil.'], i: IS('@0:baştan', 'bastan')},
    's3-baska': {c: ['Bir dosya çıktı, ama aradığın o değil. Zip’in içinde quests klasörüne gir, kopru.json dosyasını seç.'], i: IS('@0:zip', YK)},
    's3-acik': {c: ['Görev geldi, ama sunucu açıktı. Bu her dosyada tutmaz. Sunucuyu durdur, aynı dosyayı bir daha çıkar, sonra başlat.'], i: IS('@0:sunucuyu', 'snc/durdur')},
    's3-hicsil': {c: ['Dosya geldi, ama köprüyü hiç silmemiştin, geri gelen bir şey yok. Görevler bölümünde köprüyü sil, aynı yolu yürü.'], i: IS('@0:görevler', 'panelAc')},
    's3-baslat': {c: ['Dosya yerinde, sunucu kapalı. Başlat düğmesine bas, oyuncular beklemesin.'], i: IS('@0:düğmesine', 'snc/baslat')},
    'k3-sil': {c: ['Paneli aç, Görevler bölümünde köprüyü seç ve sil düğmesine bas.'], i: IS('@0:paneli', 'panelAc', 'bolum/quests', 'kayit/kopru', 'sil')},
    'k3-dur': {c: ['Görev silindi. Sunucu bilgisayarında, sunucuyu durdur düğmesine bas.'], i: IS('@0:bilgisayarında', 'sunucu', 'snc/durdur')},
    'k3-dosya': {c: ['Zip açık. quests klasörüne gir, kopru.json dosyasına dokun.'], i: IS('@0:klasörüne', DZ('quests'), DZ('quests/kopru.json'))},
    'k3-cikar': {c: ['Beş zombi, üç elmas, aradığın bu. İçine çıkar düğmesine bas.'], i: IS('@0:düğmesine', 'snc/cikar')},
    's3-goster': {gosteri: true, kurulum: K3, ortam: O, panel: 'quests/kopru', duzen: 'oyun', c: [
      ['Köprü görevini siliyorum, paneli kapatıyorum.', null, 0.2], ['Sunucuyu durduruyorum. Bugünün yedeğini açıp içinden yalnız köprüyü çıkarıyorum.', null, 0.2], ['Yeniden başlatıyorum. Beş zombi, üç elmas. Pazar da bugünkü haliyle!', null, 0.3],
    ], i: [...BAS('@0:siliyorum', 'sil'), ['@0:kapatıyorum', 'panelkapat'], ...BAS('@1', 'sunucu', 'snc/durdur'), ...ZIPE('@1:bugünün', 22), ...BAS('@1:içinden', ...KZ), ...BAS('@1:çıkarıyorum', 'snc/cikar'), ...BAS('@2', 'snc/baslat'), ...PANELE('@2:beş', 'quests/kopru'), ...BAS('@2:pazar', 'kayit/pazar')]},
    // ---- 4. Defter ----
    's4-dogru': {c: ['Üç yüz kırk! Sunucu kapanırken de aynısını yazacak, bu sayı artık kalıcı.'], i: [['@0', 'kutla', 'panel:snc/komut']]},
    's4-yok': {c: ['Defterde etkinlik puanı yok. Onu geri koymadan sunucuyu durdur.'], i: IS('@0:sunucuyu', 'snc/durdur')},
    's4-cikar': {c: ['Sunucu kapalı, defteri de rafta. Şimdi bugünün zip’inden yalnız states.json çıkar.'], i: IS('@0:bugünün', W, YK)},
    's4-baslat': {c: ['Doğru defter rafta. Sunucuyu başlat, açılırken onu okusun.'], i: IS('@0:başlat', 'snc/baslat')},
    's4-acik': {c: ['Dosya doğru, ama sunucu açık, elindeki eksik deftere bakıyor. Durdur, dosyayı bir daha çıkar, sonra başlat.'], i: IS('@0:durdur', 'snc/durdur')},
    's4-uctu': {c: ['Koyduğun defter kayboldu. Sunucu kapanırken, elindekini üstüne yazdı. Bu kez ilk iş durdur, dosyayı ondan sonra çıkar.'], i: IS('@0:durdur', 'snc/durdur')},
    's4-gun': {c: ['Bu defter daha eski bir günden. Aradığın sayı üç yüz kırk, yirmi iki Aralık’ın zip’inde.'], i: IS('@0:yirmi', YK, D(Z(22)))},
    's4-hepsi': {c: ['Defterle birlikte görevler de eskidi. Baştan kur düğmesine bas, zip’in içinden yalnız states.json seç.'], i: IS('@0:baştan', 'bastan')},
    's4-sayi': {c: ['Konsoldan elle yazmak da bir yol. Yalnız sayı tutmadı, son hali üç yüz kırktı.'], i: KOMUT('@0:sayı', 'mp state set ~ etkinlik_puani 340')},
    's4-ad': {c: ['Deftere başka bir ad yazıldı. Adın tamamı, alt çizgisiyle etkinlik_puani.'].map((x) => [x, x.replace('etkinlik_puani', 'etkinlik puanı')]), i: KOMUT('@0:adın', 'mp state set ~ etkinlik_puani 340')},
    'k4-sor': {c: ['Bir bakalım, gerçekten yok mu? Konsola mp state print ~ yaz.'], i: KOMUT('@0:konsola', PRT)},
    'k4-dur': {c: ['Dosyaya dokunacaksın, ilk iş sunucuyu durdurmak.'], i: IS('@0:sunucuyu', 'snc/durdur')},
    'k4-dosya': {c: ['Zip açık. Listedeki states.json dosyasına dokun, içinde üç yüz kırk yazıyor.'], i: IS('@0:listedeki', DZ('states.json'))},
    'k4-cikar': {c: ['Dosya seçili. İçine çıkar düğmesine bas.'], i: IS('@0:düğmesine', 'snc/cikar')},
    's4-goster': {gosteri: true, kurulum: K4, ortam: O, panel: 'sunucu', duzen: 'oyun', c: [
      ['İlk iş sunucuyu durduruyorum.', null, 0.2], ['Bugünün yedeğini açıp içinden yalnız defteri çıkarıyorum.', null, 0.2], ['Başlatıyorum ve soruyorum. Üç yüz kırk!', null, 0.4],
    ], i: [...BAS('@0:sunucuyu', 'snc/durdur'), ...ZIPE('@1:yedeğini', 22), ...BAS('@1:yalnız', DZ('states.json')), ...BAS('@1:çıkarıyorum', 'snc/cikar'), ...BAS('@2', 'snc/baslat'), ...KN('@2:soruyorum', PRT)]},
    // ---- 5. Soru ----
    's5-dogru': {c: ['Evet, bilemezsin. Geri yüklemeyi bir kez denemeden, elindeki yalnız bir umut.']},
    's5-sayi': {c: ['Yüz seksen zip de boş olabilir, sayı bunu göstermez. Hem Mappet yalnız son yediyi tutuyordu.']},
    's5-hata': {c: ['Zip düzgün yazılır, ama aradığın şey içinde olmayabilir. Ses klasörünü hatırla. Bunu nasıl öğrenirsin?']},
    's5-ipucu': {c: ['Yedek olan bir şeyin çalıştığını nasıl anlarsın? Saymakla mı, denemekle mi?']},
    // ---- 6. Prova ----
    's6-dogru': {c: ['Yedek çalışıyor, artık biliyorsun. Canlıdaki oyuncular da hiçbir şey fark etmedi!'], i: [['@0', 'kutla', 'panel:snc/komut']]},
    's6-basla': {c: ['Yedek daha denemeye gelmedi. Canlıya geç, world içinden mappet-backups klasörüne gir, bugünün zip’ini kopyala.'], i: IS('@0:canlıya', 'snc/canli')},
    's6-geldi': {c: ['Zip denemeye geldi. Şimdi onu aç, hiçbir şey seçmeden hepsini çıkar.'], i: IS('@0:aç', 'snc/ac')},
    's6-erken': {c: ['Deneme açıldı, ama içi daha boş. Onu durdur, yedeği koy, sonra başlat.'], i: IS('@0:durdur', 'snc/deneme', 'snc/durdur')},
    's6-kendi': {c: ['Denemedeki zip, onun kendi yedeği. Boşken açıldığı için içi de boş. Canlıdakini kopyala, üzerine yaz de.'], i: IS('@0:canlıdakini', 'snc/canli')},
    's6-tek': {c: ['Yedeğin yalnız bir parçası çıktı. Burada hepsi lazım. Zip’in en üstüne dön, hiçbir şey seçmeden çıkar.'], i: IS('@0:üstüne', 'yol/zip', 'snc/cikar')},
    's6-gun': {c: ['Bu, daha eski bir günün yedeği. Canlıdan yirmi iki Aralık’ın zip’ini kopyala, denemede onu çıkar.'], i: IS('@0:canlıdan', 'snc/canli')},
    's6-acik': {c: ['Dosyalar geldi, ama deneme açıktı, defterini okumadı. Durdur, hepsini bir daha çıkar, sonra başlat.'], i: IS('@0:durdur', 'snc/deneme', 'snc/durdur')},
    's6-baslat': {c: ['Hepsi yerinde. Yedeğin çalıştığını görmek için denemeyi başlat.'], i: IS('@0:başlat', 'snc/deneme', 'snc/baslat')},
    's6-sor': {c: ['Deneme açıldı. Bir de deftere kendi gözünle bak, denemenin konsoluna mp state print ~ yaz.'], i: KOMUT('@0:konsoluna', PRT)},
    's6-canli': {c: ['Bu canlı sunucuydu, orada oyuncular var. Baştan kur düğmesine bas. Canlıdan yalnız kopyala, gerisini denemede yap.'], i: IS('@0:baştan', 'bastan')},
    'k6-zip': {c: ['Canlı seçiliyken world, sonra mappet-backups içine gir. Yirmi iki Aralık’ın zip’ini seç.'], i: IS('@0:canlı', 'snc/canli', W, YK, D(Z(22)))},
    'k6-kopyala': {c: ['Bugünün zip’i seçili. Kopyala düğmesine bas.'], i: IS('@0:kopyala', 'snc/kopyala')},
    'k6-gec': {c: ['Kopya elinde. Şimdi üstten denemeye geç.'], i: IS('@0:denemeye', 'snc/deneme')},
    'k6-yapistir': {c: ['Denemede de world, sonra mappet-backups içine gir. Buraya yapıştır düğmesine bas.'], i: IS('@0:world', W, YK, 'snc/yapistir')},
    'k6-uzerine': {c: ['Denemenin kendi boş yedeği aynı adı taşıyor. Aynı klasöre yapıştır, sorunca üzerine yaz de.'], i: IS('@0:klasöre', W, YK, 'snc/yapistir')},
    'k6-ac': {c: ['Zip’i seç, zip’i aç düğmesine bas.'], i: IS('@0:düğmesine', D(Z(22)), 'snc/ac')},
    'k6-hepsi': {c: ['Bu kez hiçbir şey seçme. Hepsini çıkar düğmesine bas.'], i: IS('@0:hepsini', 'snc/cikar')},
    'k6-sor': {c: ['Deneme açık. Konsoluna mp state print ~ yaz, defter dolu mu gör.'], i: KOMUT('@0:konsoluna', PRT)},
    's6-goster': {gosteri: true, kurulum: K6, ortam: O, panel: 'sunucu', duzen: 'oyun', c: [
      ['Canlıda bugünün yedeğini seçip kopyalıyorum.', null, 0.2], ['Denemeye geçiyorum, aynı klasöre yapıştırıyorum.', null, 0.2], ['Zip’i açıp hepsini çıkarıyorum, sonra başlatıyorum.', null, 0.2], ['Defterini soruyorum. Üç yüz kırk, yedek çalışıyor!', null, 0.4],
    ], i: [...BAS('@0', W, YK, D(Z(22))), ...BAS('@0:kopyalıyorum', 'snc/kopyala'), ...BAS('@1:geçiyorum', 'snc/deneme', W, YK), ...BAS('@1:yapıştırıyorum', 'snc/yapistir'), ...BAS('@2', 'snc/ac'), ...BAS('@2:hepsini', 'snc/cikar'), ...BAS('@2:başlatıyorum', 'snc/baslat'), ...KN('@3:soruyorum', PRT)]},
    // ---- 7. Plan ----
    's7-dogru': {c: ['İşte planın bu! Yanına bir de ad yazarsan, unutulmaz.'], i: [['@0', 'kutla', 'metin']]},
    's7-ipucu': {c: ['Kendine sor. Bunu Mappet zaten yapıyor mu? Yapmıyorsa, ne kadar sık gerekir?']},
    's7-zip': {c: ['Bunu sen yapmıyorsun, sunucu açılınca kendisi oluyor.']},
    's7-world': {c: ['Bu büyük bir kopya, her gün taşınmaz. Ama ayda bir de çok seyrek kalır.']},
    's7-dene': {c: ['Bu, garajda lastiği denemek. Arada bir yeter, ama kimin yapacağı belli olsun.']},
    's7-elle': {c: ['Günlük zip öğleden sonraki işini bilmez. Elle kopya sana en çok ne zaman gerekir?']},
    // ---- 8. Kendi oyunun ----
    's8-dogru': {c: ['Yedeğini aldın, denedin, planını da yazdın. Bu gece rahat uyursun!'], i: [['@0', 'kutla', 'metin']]},
  },
  dene: {
    1: [['s1-ipucu', [IPU]], ...[['quests', 2], ['bak', 1], ['defter', 2], ['ses', 1], ['oyuncu', 1], ['kod', 2], ['blok', 1]].map(([a, k], i) => ['s1-' + a, [['tasi', i + 1, k]]]), ['s1-dogru', [1, 2, 1, 2, 2, 1, 2].map((k, i) => ['tasi', i + 1, k])]],
    2: [
      ['k-ac', [KAP, IPU]], ['k2-klasor', [SNC, IPU]], ['s2-basla', KNS('list')], ['s-komut', KNS('state print')], ['k2-sil', [...b(W, MK, QK), IPU]], ['s2-sil', b(KJ, 'snc/sil')], ['k2-ad', [IPU]], ['s2-ad', [...b(KB, 'snc/adlandir'), yaz('snc/ad', 'kopru'), ...b('snc/adtamam')]],
      ['s2-gitti', [BSN, ...b(W, MK, QK, KJ, 'snc/sil', KB, 'snc/sil')]], ['s2-yanlissil', [BSN, ...b(W, MK, QK, KB, 'snc/sil')]], ['s2-gun', [BSN, ...cikar(20, ...KZ)]], ['s2-hepsi', [BSN, ...cikar(22)]], ['s2-pazar', [BSN, ...b(W, MK, QK, D(Q + 'pazar.json'), 'snc/sil')]],
      ['s2-panik', [BSN, KAP, AC, ...b('bolum/quests', 'kayit/kopru'), yaz('alan/baslik', 'Köprü'), ...b('kaydet')]], ['s2-odul', [BSN, KAP, AC, ...b('bolum/quests', 'kayit/kopru', 'hedef+/oldur'), yaz('hedef/0/alan/n', '5'), ...b('kaydet')]], ['s2-durdur', [BSN, DUR]], ['s2-baslat', [...b(W, MK, QK, KJ, 'snc/sil', KB, 'snc/adlandir'), yaz('snc/ad', 'kopru.json'), ...b('snc/adtamam')]], ['s2-dogru', [ACS]],
    ],
    3: [
      ['k3-sil', [IPU]], ['s3-basla', [SNC, ...KNS('list')]], ['s-komut', KNS('state print')], ['s3-silmeden', [DUR]], ['s3-pazar', [BSN, AC, ...b('bolum/quests', 'kayit/pazar', 'sil')]], ['s3-dur', [BSN, ...SILKOPRU.slice(0, 4)]], ['k3-dur', [IPU]], ['s3-cikar', [KAP, SNC, DUR]], ['k-klasor', [IPU]], ['k-zip', [...b(W, YK), IPU]],
      ['k3-dosya', [...b(D(Z(22)), 'snc/ac'), IPU]], ['k3-cikar', [...b(...KZ), IPU]], ['s3-baska', [KOK, ...cikar(22, DZ('states.json')).slice(1)]], ['s3-gun', cikar(20, ...KZ)], ['s3-baslat', cikar(22, ...KZ)], ['s3-hepsi', [BSN, ...SILKOPRU, DUR, ...cikar(22)]], ['s3-hicsil', [BSN, SNC, DUR, ...cikar(22, ...KZ), ACS]], ['s3-acik', [BSN, ...SILKOPRU, ...cikar(22, ...KZ)]], ['s3-dogru', [DUR, ...cikar(21, ...KZ), ACS]],
    ],
    4: [
      ['k-ac', [KAP, IPU]], ['k4-sor', [SNC, IPU]], ['s4-yok', KNS(PRT)], ['k4-dur', [IPU]], ['s-komut', KNS('state print')], ['s4-ad', KNS('mp state set ~ etkinlik 340')], ['s4-sayi', KNS('mp state set ~ etkinlik_puani 34')], ['s4-acik', [BSN, ...cikar(22, DZ('states.json'))]], ['s4-cikar', [DUR]], ['k-klasor', [KOK, IPU]], ['k-zip', [...b(W, YK), IPU]],
      ['k4-dosya', [...b(D(Z(22)), 'snc/ac'), IPU]], ['k4-cikar', [...b(DZ('states.json')), IPU]], ['s4-gun', cikar(20, DZ('states.json'))], ['s4-baslat', cikar(22, DZ('states.json'))], ['s4-hepsi', [BSN, DUR, ...cikar(22)]], ['s4-uctu', [BSN, ...cikar(22, DZ('states.json')), DUR, ACS]], ['s4-dogru', [DUR, ...cikar(22, DZ('states.json')), ACS]],
    ],
    5: [['s5-ipucu', [IPU]], ['s5-sayi', 1], ['s5-hata', 2], ['s5-dogru', 0]],
    6: [
      ['k-ac', [KAP, IPU]], ['k6-zip', [SNC, IPU]], ['s6-basla', KNS('list')], ['s-komut', KNS('state print')], ['k6-kopyala', [...b(W, YK, D(Z(22))), IPU]], ['k6-gec', [...b('snc/kopyala'), IPU]], ['k6-yapistir', [...b('snc/deneme'), IPU]], ['s6-geldi', b(W, YK, 'snc/yapistir')], ['k6-ac', [KOK, IPU]], ['k6-hepsi', [...b(W, YK, D(Z(22)), 'snc/ac'), IPU]],
      ['s6-tek', b(DZ('quests'), 'snc/cikar')], ['s6-baslat', b('yol/zip', 'snc/cikar')], ['s6-sor', [ACS]], ['k6-sor', [IPU]], ['s6-canli', [...b('snc/canli'), DUR]], ['s6-erken', [BSN, ...b('snc/deneme'), ACS]], ['s6-kendi', [DUR]], ['k6-uzerine', [...KOPYA(22).slice(0, 6), IPU]], ['s6-acik', [ACS, ...b(W, YK, 'snc/yapistir', 'snc/uzerine', 'snc/ac', 'snc/cikar')]], ['s6-gun', [BSN, ...KOPYA(20), ...b('snc/ac', 'snc/cikar')]], ['s6-dogru', [BSN, ...KOPYA(22), ...b('snc/ac', 'snc/cikar'), ACS, ...KNS(PRT)]],
    ],
    7: [['s7-ipucu', [IPU]], ...[['zip', 2], ['world', 1], ['dene', 4], ['elle', 1]].map(([a, k], i) => ['s7-' + a, [['tasi', i + 1, k]]]), ['s7-dogru', [1, 2, 3, 4].map((k, i) => ['tasi', i + 1, k])]],
  },
}));
