// 44. ders: görev paneli. Hedef, ödül, bitiş, NBT süzgeci, gezi görevi. Biçim: ../OKU.md (panel adımları)
import {GIRIS, KOY3, OZET, ders} from './sahne/arac.mjs';
/** Altyazıda NPC ve NBT yazar, ses harf harf okur */
const N = (t, sn) => [t, t.replace(/NPC['’]?/g, 'en pi si').replace(/NBT['’]?/g, 'en be te'), ...(sn === undefined ? [] : [sn])];
// ---- Öğrencinin görevleri (dersin çözümleriyle aynı) ----
const KILIC = {0: {id: 'stone_sword', ad: '', lore: []}}, BAS = '§6Köyün Koruyucusu', OYKU = 'Gece köye zombiler iniyor. Üçünü durdur.';
const ZOM = (ek) => ({tur: 'oldur', varlik: 'minecraft:zombie', n: 3, ...ek}), KEM = (ek) => ({tur: 'topla', esya: {id: 'bone', n: 5}, ...ek});
const KORU = (hedefler, ek) => ({items: KILIC, quests: {koruyucu: {baslik: BAS, oyku: OYKU, hedefler, ...ek}}}), ODUL = {oduller: [{id: 'iron_sword', n: 1}], aninda: true};
const KOMUT = 'title @p title {"text":"Köy güvende","color":"gold"}', SES = 'ui.toast.challenge_complete', MZ = '§7Zombi: §f${count}§7/${total}', MK = '§7Kemik: §f${count}§7/${total}';
const PUAN = (anahtar, deger) => ({tur: 'state', siklik: 1, mod: 'ekle', anahtar, deger, hedef: 'subject'});
const BITTI = [{tur: 'command', siklik: 1, komut: KOMUT}, {tur: 'sound', siklik: 1, ses: SES, hedef: 'subject'}, PUAN('itibar', '10')];
const G1 = {items: KILIC, quests: {}}, G2 = KORU([ZOM()]), G3 = KORU([ZOM(), KEM()], ODUL), SONUC = {...KORU([ZOM({mesaj: MZ})], {...ODUL, bitti: BITTI}), gorevler: ['koruyucu']};
const FRED = (ad, ek) => ({durumlar: {default: {morph: `{Name:"blockbuster.fred",Skin:"b.a:fred/skins/${ad}.png"}`, enCokCan: 14, hiz: 1, ...ek}}}), NBT = '{State:{Id:"haydut"}}';
const G4 = {
  items: KILIC, npcs: {haydut: FRED('haydut', {dolas: true}), koylu: FRED('koylu', {bak: true})}, canlilar: [{npc: 'haydut', x: -2.5, z: 9.5}, {npc: 'koylu', x: 3.5, z: 5.5}],
  quests: {haydut_avi: {baslik: '§cHaydudu Yakala', aninda: true, oduller: [{id: 'emerald', n: 3}], hedefler: [{tur: 'oldur', varlik: 'mappet:npc', n: 1, nbt: '', mesaj: 'Haydudu yakala'}]}},
};
const BOLGE = (ad, durum, x, z) => ({
  id: 'region', ad, x, y: 64, z, gecilir: true, varlik: false, etkin: {kip: 'kosul', bloklar: [], ifade: ''}, gecikme: 0, siklik: 3, giris: [], cikis: [], tik: [],
  durumYaz: true, durum, hedef: 'subject', eklemeli: true, birKez: true, sekiller: [{tur: 'box', x: 0, y: 1, z: 0, bx: 2.5, by: 2, bz: 1.5}],
});
const G7 = {quests: {}, blocks: [BOLGE('Kuyu', 'kose_kuyu', 0, 10), BOLGE('Batı evi', 'kose_bati', -11, 12), BOLGE('Doğu evi', 'kose_dogu', 11, 12)]};
const DUR = (id, mesaj) => ({tur: 'durum', mesaj, kosul: {kip: 'kosul', ifade: '', bloklar: [{tur: 'state', degil: false, veya: false, id, kiyas: '>=', deger: 1, metin: '', hedef: 'subject'}]}});
const PUSULA = {baslik: '§bKöyü Tanı', oyku: 'Kuyuya, batıdaki ve doğudaki eve uğra.', aninda: true, oduller: [{id: 'compass', n: 1}]};
const GEZI = {
  quests: {koyu_tani: {...PUSULA, hedefler: [DUR('kose_kuyu', 'Kuyuya uğra'), DUR('kose_bati', 'Batıya uğra'), DUR('kose_dogu', 'Doğuya uğra')]}}, gorevler: ['koyu_tani'],
  blocks: [BOLGE('Kuyu', 'kose_kuyu', 0, 3), BOLGE('Batı', 'kose_bati', -5, 6), BOLGE('Doğu', 'kose_dogu', 5, 6)],
};
// ---- Dünyalar ----
const M = {dunya: 'meydan', kip: 0, konum: [0.5, 0.5]}, ZL = [['zombie', -3.5, 13.5], ['zombie', 0.5, 14.5], ['zombie', 4.5, 13.5]], IL = [['skeleton', -6.5, 9.5], ['skeleton', 7.5, 9.5], ['skeleton', 3.5, 15]];
const KON = ['vur', 'canavar', 'gunluk', 'sohbet'], O1 = {...M, kontrol: KON, varliklar: ZL, canavar: 'hafif'}, O2 = {...O1, varliklar: [...ZL, ...IL]}, O3 = {...O2, defterGoster: true}, O4 = {...M, kontrol: ['npcVur', 'gunluk', 'sohbet']};
const O7 = {...M, kontrol: ['yuru', 'gunluk', 'sohbet'], defterGoster: true, yerler: [['Kuyuya yürü', 0.5, 9.8], ['Batıdaki eve yürü', -10.5, 12.5], ['Doğudaki eve yürü', 11.5, 12.5]]};
// Gösterilerdeki canavarların canı az: her biri bir vuruşta düşer
const YAKIN = (tur, ...l) => l.map(([x, z]) => [tur, x, z, {can: 7}]), OS = {...M, kontrol: ['vur', 'gunluk'], varliklar: YAKIN('zombie', [-1.4, 3.3], [0.5, 3.7], [2.4, 3.4])}, OI = {...OS, varliklar: YAKIN('skeleton', [-0.6, 3.4], [1.9, 3.6])};
const OG = {...O7, varliklar: [['pig', -8, 14], ['sheep', 8.5, 14.5]], yerler: [['Kuyuya yürü', 0.5, 3.4], ['Batıya yürü', -4.5, 6.2], ['Doğuya yürü', 5.5, 6.2]]};
const ARKA = {x: 0.5, z: -3.4, yon: -8, egim: 8}, GENIS = {x: 0.5, z: -5, yon: 0, egim: 16};
// ---- Örnekler: iskelet avı, demir getir, bozuk golem, pazar ----
const GOLEM = (ek) => ({durumlar: {default: {morph: '{Name:"minecraft:villager_golem"}', enCokCan: 7, hiz: 1, ...ek}}});
const DEMIR = (q) => ({npcs: {eski_golem: GOLEM({dusen: [{esya: {id: 'iron_ingot', n: 2}, sans: 1}]})}, canlilar: [{npc: 'eski_golem', x: 0.5, z: 3.6}], quests: {demir_getir: {baslik: '§7Demir Getir', oyku: 'Demirciye iki demir götür.', hedefler: [], ...q}}});
const DEMIR3 = DEMIR({hedefler: [{tur: 'topla', esya: {id: 'iron_ingot', n: 2}}], oduller: [{id: 'bread', n: 3}], aninda: true});
const OD = {...M, kontrol: ['npcVur', 'yuru', 'gunluk'], varliklar: [], yerler: [['Demirlere yürü', 0.5, 4.4]]};
const BOZUK = {npcs: {bozuk: GOLEM(), bekci: GOLEM()}, canlilar: [{npc: 'bozuk', x: -1.6, z: 4.6}, {npc: 'bekci', x: 2.8, z: 4.6}], quests: {bozuk_golem: {baslik: '§cBozuk Golem', aninda: true, oduller: [{id: 'iron_ingot', n: 4}], hedefler: [{tur: 'oldur', varlik: 'mappet:npc', n: 1, nbt: '', mesaj: 'Bozuk golemi durdur'}]}}};
const PAZAR = {quests: {pazari_bul: {baslik: '§ePazarı Bul', oyku: 'Köyün pazarına uğra.', aninda: true, oduller: [{id: 'bread', n: 2}], hedefler: []}}, blocks: [BOLGE('Pazar', 'pazar_yeri', 4, 5)]};
const OP = {...OG, yerler: [['Pazara yürü', 4.5, 5.2]]};
// ---- Kısa yollar ----
const KOY2 = KOY3.slice(1), KIM = (tur, x, z, o) => ({tur, x, z, yon: 180, ...o});
const KAPAT = ['bas', 'kapat'], AC = ['bas', 'panelAc'], KABUL = ['bas', 'calistir'], BIT = ['bas', 'bitti'], IPUCU = ['ipucu'], COZUM = ['cozum'], yaz = (y, m) => ['yaz', y, m], sec = (y, m) => ['sec', y, m], H = (n, a) => `hedef/${n}/alan/${a}`;
/** Paneldeki bir düğmeyi ya da kutuyu gösterir */
const GO = (z, yol) => [[z, 'fare', 'panel:' + yol], [z, 'isaret', 'panel:' + yol]], PA = (z) => [[z, 'fare', 'panel:panelAc']];
/** Aradığı kutu aşağıda, kaydırmadan görünmez: fare panelde durur */
const AS = (z) => [[z, 'fare', 'editor']];
const VUR = (z, yol, n) => Array.from({length: n}, () => [z, 'panelbas', yol]);
/** Durum hedefini baştan sona kurar: a ekleme, b koşul, c ayarlar, d mesaj anı */
const HEDEF = (n, id, mesaj, a, b, c, d) => [
  [a, 'panelbas', 'hedef+/durum'], [b, 'panelbas', H(n, 'kosul')], [b, 'panelbas', 'blok+'], [b, 'panelbas', 'tur/state'], [c, 'panelyaz', 'alan/id', id], [c, 'panelsec', 'alan/kiyas', '>='], [c, 'panelyaz', 'alan/deger', '1', 1], [c, 'panelsec', 'alan/hedef', 'subject'],
  [d, 'panelbas', 'bitti'], [d, 'panelyaz', H(n, 'mesaj'), mesaj],
];
const KAYIT = (ad) => [['bas', '+'], yaz('ad', ad), ['bas', 'tamam']], KOSE = (n, id, mesaj, hedef = 'subject') => [['bas', 'hedef+/durum'], ['bas', H(n, 'kosul')], ['bas', 'blok+'], ['bas', 'tur/state'], yaz('alan/id', id), sec('alan/kiyas', '>='), yaz('alan/deger', '1'), sec('alan/hedef', hedef), BIT, yaz(H(n, 'mesaj'), mesaj)];
const YAPTI = {yapti: '^(komut:\\/?mp quest accept|gorev:alindi)'}, SONRA = {kod: '^$'};

export default ders({
  slug: 'gorev-paneli', no: 44, seviye: 'orta', baslik: 'Görev paneli',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kurulum: SONUC, ortam: {...OS, defterGoster: true}, duzen: 'oyun', on: 0.8, art: 0.9, c: [
      'Köye zombiler indi. Ne yapacağım sağ üstte yazıyor.',
      ['Vuruyorum. Kaç tane kaldığını görev kendisi sayıyor.', null, 0.6],
      ['Üçü de bitti! Kılıç geldi, köy de kutluyor.', null, 0.4],
    ], i: [['@0', 'kamera', ARKA, 1.2], ['@0:sağ', 'fare', 'oyun'], ['@1:vuruyorum', 'panelbas', 'vur'], ['@1:görev', 'panelbas', 'vur'], ['@2-8', 'panelbas', 'vur'], ['@2:bitti', 'kutla', 'oyun'], ['@2:kılıç', 'fare', 'hotbar']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 7, kurulum: GEZI, ortam: OG, duzen: 'oyun', art: 0.9, c: [
      ['Bu görevde dövüş yok, köyü geziyorum. Uğradığım her köşe listede yeşile dönüyor.', null, 1.2],
      ['Üçüncüye de vardım. Pusula benim!', null, 0.6],
    ], i: [['@0', 'kamera', GENIS, 1], ['@0:köyü', 'panelbas', 'yer/0'], ['@0:köşe', 'panelbas', 'yer/1'], ['@1-10', 'panelbas', 'yer/2'], ['@1:pusula', 'kutla', 'oyun'], ['@1:pusula', 'fare', 'hotbar']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: G1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Görevi kodla yazsan sayacı, ödülü ve kontrolü senin kurman gerekir. Görev paneli bunları hazır yapar.',
      'Bugün hedef koyacağız, ödül vereceğiz, bitişi kutlayacağız. Sonra yalnız haydudu sayacağız ve köyü gezdireceğiz.',
    ], perde: {gorsel: GIRIS(44, 'Orta', 'Görev paneli', [['Hedef koymak', '@1:hedef'], ['Ödül vermek', '@1:ödül'], ['Bitişi kutlamak', '@1:bitişi'], ['Yalnız haydudu saymak', '@1:haydudu'], ['Köyü gezdirmek', '@1:köyü']])}},
    {ad: 'ilan', kisim: 'anlat', bolum: 'İlk görev', gosteri: true, adim: 1, kurulum: G1, ortam: O1, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Görevi, köy meydanına asılan bir ilan gibi düşün.',
      'Ne yapılacak, karşılığında ne var, bitince ne olacak? Panel senden yalnız bunları ister.',
      'Yapılacak işe hedef denir. Öldürmek, toplamak, bir durumun gerçekleşmesi ya da biriyle konuşmak olabilir.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 100, y: 130, w: 820, baslik: 'Köyün ilanı', gir: '@0:asılan', goster: '@0:asılan', isler: [['Ne yapılacak?', '@1:ne'], ['Karşılığı ne?', '@1:karşılığında'], ['Bitince ne olacak?', '@1:bitince']]},
      {t: 'oyun', x: 980, y: 130, w: 840, h: 800, ad: 'Meydan', gir: 4, gizle: '@2-4', bak: [[0, 0.5, 1.4, 0, 6]], canlilar: [...KOY2, KIM('player', 0.5, 4.8, {ad: 'Sen', yol: [[0, -4, 6.5], ['@0:köy', -4, 6.5], ['@0:ilan', 0.2, 5]], unlem: '@1:ne'}), KIM('villager', 3, 6, {yon: 200, salla: ['@1:panel']})]},
      {t: 'maddeler', x: 980, y: 150, w: 840, baslik: 'Hedef türleri', simge: 'numara', r: 'turuncu', punto: 72, an: '@2-2', maddeler: [['Öldür', '@2:öldürmek'], ['Topla', '@2:toplamak'], ['Durum gerçekleşsin', '@2:durumun'], ['Biriyle konuş', '@2:biriyle']]},
    ]}},
    {ad: 'sifir', kisim: 'anlat', gosteri: true, adim: 1, kurulum: G1, ortam: O1, duzen: 'tahta', art: 0.8, c: [
      'Panelde küçük bir tuzak var. Yeni eklediğin hedefin sayısı sıfır gelir.',
      'Öyle bırakırsan daha kılıcı çekmeden iş biter, çünkü sıfırda sıfır tamam demektir.',
      'Sayıyı sen doldurunca gerçek bir görev olur.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 140, y: 230, boy: 340, ad: 'Öldürülen', r: 'mavi', gir: '@0:yeni', deger: [['@0:yeni+10', '0']]},
      {t: 'kutu', x: 600, y: 230, boy: 340, ad: 'Sayı', r: 'sari', gir: '@0:yeni+6', deger: [['@0:sıfır', '0'], ['@2:doldurunca', '3']]},
      {t: 'oyun', x: 1060, y: 110, w: 760, h: 840, ad: 'Köy', gir: 4, bak: [[0, 0.5, 1, 0, 7]], canlilar: [...KOY2, KIM('player', 0.5, 4, {ad: 'Sen', salla: ['@1:kılıcı', '@2:gerçek']}), ...[[-2.4, 8], [0.6, 9], [3.6, 8]].map(([x, z], n) => KIM('zombie', x, z, {bas: `@2:doldurunca+${n * 6}`}))], parcacik: [['@1:iş', 'crit', 0.5, 65.4, 4, 20, 0.5, 0.5]]},
      {t: 'buyuk', x: 120, w: 840, y: 700, yazi: 'Hemen tamam!', punto: 100, r: 'pembe', an: '@1:iş', son: '@2-4'}, {t: 'buyuk', x: 120, w: 840, y: 700, yazi: 'Üç zombi var', punto: 100, r: 'yesil', an: '@2:gerçek'},
    ]}},
    {ad: 'canli1', kisim: 'anlat', gosteri: true, adim: 1, kurulum: G1, panel: 'quests', ortam: OI, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['Bir iskelet avı kuralım. Ekliyorum, kimliğini yazıyorum, sonra da oyuncunun göreceği başlığı.', null, 0.3],
      ['Öldürme hedefi ekleyip iskeleti seçiyorum. Sayısına da hemen iki yazıyorum.', null, 0.2],
      ['İlan asıldı ama henüz kimse üstlenmedi. Bu düğme görevi bana verir.', null, 0.2],
      ['Kapatınca takipçi sağ üstte çıktı. Vuruyorum, biri gitti, öteki de gitti. Kendisi saydı!', null, 0.4],
    ], i: [
      ['@0:ekliyorum', 'panelbas', '+'], ['@0:kimliğini', 'panelyaz', 'ad', 'iskelet_avi'], ['@0:sonra', 'panelbas', 'tamam'], ['@0:başlığı', 'panelyaz', 'alan/baslik', '§fİskelet Avı'],
      ['@1:öldürme', 'panelbas', 'hedef+/oldur'], ['@1:iskeleti', 'panelsec', H(0, 'varlik'), 'minecraft:skeleton'], ['@1:hemen', 'panelyaz', H(0, 'n'), '2', 1], ['@1:yazıyorum', 'etiket', 'panel:kayit/iskelet_avi', 'Sayı: 2', 'sari', '@2:düğme'],
      ['@2:ilan', 'fare', 'panel:kayit/iskelet_avi'], ['@2:düğme', 'panelbas', 'calistir'], ['@3:kapatınca', 'panelkapat'], ['@3:kapatınca', 'kamera', ARKA, 1], ['@3:sağ', 'fare', 'oyun'], ['@3:vuruyorum', 'panelbas', 'vur'], ['@3:öteki', 'panelbas', 'vur'], ['@3:kendisi', 'fare', 'oyun'],
    ]},
    {ad: 'gunluk', kisim: 'anlat', gosteri: true, adim: 1, kurulum: {...G2, gorevler: ['koruyucu']}, ortam: OS, duzen: 'oyun', art: 0.6, c: [
      ['Ayrıntılar günlükte durur, onu J tuşu açar.', 'Ayrıntılar günlükte durur, onu je tuşu açar.', 0.2],
      'Açıklama, hedefler ve ödül burada. Vazgeçen oyuncu da görevi buradan bırakır.',
    ], i: [['@0:onu', 'panelbas', 'gunluk'], ['@1:açıklama', 'fare', 'panel:gunluk/koruyucu'], ['@1:görevi', 'fare', 'panel:gunluk/birak'], ['@1:görevi', 'isaret', 'panel:gunluk/birak', '@1!']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Kimliği koruyucu olan bir görev kur, üç zombi öldürmeyi istesin.',
      'Ona güzel bir başlık ver. Sonra görevi kabul et, paneli kapat ve yaklaşan zombilere vur.',
    ], i: [['@0:görev', 'fare', 'panel:+'], ['@0:görev', 'isaret', 'panel:+'], ['@1:güzel', 'fare', 'metin'], ['@1:paneli', 'fare', 'panel:kapat']]},
    {ad: 'teslim', kisim: 'anlat', bolum: 'Ödül koy', gosteri: true, adim: 2, kurulum: G2, ortam: O2, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Zombiler bitti ama ödül gelmedi. Ödül yazmamıştık, üstelik işi teslim alan da yoktu.',
      'Normalde görevi verene döner, işi teslim edersin. O da ödülünü verir.',
      'Teslim alacak kimse yoksa Anında kutusunu işaretlersin. Son hedef tutunca görev kendini teslim eder.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 90, w: 1000, h: 880, ad: 'Köy', gir: 4, gizle: '@1-2', bak: [[0, 0.5, 1.2, 0, 6]], canlilar: [...KOY2, KIM('player', -1.5, 6, {ad: 'Sen', salla: ['@0:gelmedi', '@0:ödül', '@0:teslim']})]},
      {t: 'oyun', x: 100, y: 90, w: 1000, h: 880, ad: 'Köy', goster: '@1-2', gir: '@1-2', bak: [[0, 0.5, 1.2, 0, 6]], canlilar: [...KOY2, KIM('villager', 2.4, 6, {ad: 'Muhtar', yon: 150, bit: '@2:kimse', salla: ['@1:görevi', '@1:ödülünü']}), KIM('player', -1.5, 6, {ad: 'Sen', salla: ['@1:ödülünü', '@2:kendini'], yol: [[0, -1.5, 6], ['@1:görevi', -1.5, 6], ['@1:teslim', 1, 5.8], ['@2:son', 1, 5.8], ['@2:tutunca', -0.6, 5]]})], parcacik: [['@1:ödülünü', 'crit', 1, 65.4, 5.8, 14, 0.4, 0.4], ['@2:kendini', 'crit', -0.6, 65.4, 5, 24, 0.5, 0.5]]},
      {t: 'buyuk', x: 1140, w: 680, y: 220, yazi: 'Ödül yok', punto: 120, r: 'pembe', an: '@0:ödül#2', alt: 'Teslim alan da yok', altAn: '@0:teslim', son: '@1-4'},
      {t: 'buyuk', x: 1140, w: 680, y: 220, yazi: 'Teslim et', punto: 120, r: 'sari', an: '@1:edersin', alt: 'Ödülü o verir', altAn: '@1:ödülünü', son: '@2:alacak'},
      {t: 'buyuk', x: 1140, w: 680, y: 220, yazi: 'Anında', punto: 140, r: 'yesil', an: '@2:alacak+6', alt: 'Kendini teslim eder', altAn: '@2:kendini'},
    ]}},
    {ad: 'takas', kisim: 'anlat', gosteri: true, adim: 2, kurulum: G2, ortam: O2, duzen: 'tahta', art: 0.8, c: [
      'Toplama hedefi eşyayı yalnız saymaz. Teslimde istediği kadarını çantandan alır.',
      'Pazarda takas yapmak gibi. Elmaları verirsin, ekmek sana kalır.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 90, w: 860, h: 880, ad: 'Pazar', gir: 4, bak: [[0, 0.5, 1.4, 0, 6]], canlilar: [...KOY2, KIM('villager', 2, 5.6, {ad: 'Pazarcı', yon: 130, salla: ['@0:alır', '@1:verirsin', '@1:ekmek']}), KIM('player', -1, 5.6, {ad: 'Sen', yon: 230, salla: ['@1:elmaları']})], parcacik: [['@1:verirsin', 'crit', 0.5, 65.2, 5.6, 14, 0.4, 0.3]]},
      {t: 'kutu', x: 1040, y: 280, boy: 360, ad: 'Elma', r: 'pembe', gir: '@0:yalnız', deger: [['@0:yalnız+8', '5'], ['@1:verirsin', '0']], not: 'Görev alır'},
      {t: 'kutu', x: 1460, y: 280, boy: 360, ad: 'Ekmek', r: 'yesil', gir: '@0:yalnız+6', deger: [['@0:yalnız+14', '0'], ['@1:ekmek', '1']], not: 'Sana kalır'},
    ]}},
    {ad: 'canli2', kisim: 'anlat', gosteri: true, adim: 2, kurulum: DEMIR(), panel: 'quests/demir_getir', ortam: OD, duzen: 'esit', on: 0.4, art: 0.8, c: [
      ['Demirciye iki demir götürelim. Toplama hedefi ekliyorum. Eşyası demir, sayısı iki.', null, 0.2],
      ['Ödüle üç ekmek koyuyorum. Teslim alan yok, Anında kutusunu da işaretliyorum.', null, 0.2],
      ['Kabul edip kapatıyorum. Eski golemin içi demir dolu, bir vuruş yetti.', null, 0.2],
      ['Üstünden geçiyorum. Ekmek geldi, demirleri de görev aldı!', null, 0.4],
    ], i: [
      ['@0:toplama', 'panelbas', 'hedef+/topla'], ['@0:eşyası', 'panelsec', H(0, 'esya/id'), 'iron_ingot'], ['@0:sayısı', 'panelyaz', H(0, 'esya/n'), '2', 1], ['@1:ödüle', 'panelbas', 'oduller+'], ['@1:ekmek', 'panelsec', 'oduller/0/id', 'bread'], ['@1:koyuyorum', 'panelyaz', 'oduller/0/n', '3', 1], ['@1:koyuyorum', 'etiket', 'panel:kayit/demir_getir', 'Ödül: 3 ekmek', 'yesil', '@2:kapatıyorum'], ['@1:anında', 'panelbas', 'alan/aninda'],
      ['@2:kabul', 'panelbas', 'calistir'], ['@2:kapatıyorum', 'panelkapat'], ['@2:kapatıyorum', 'kamera', ARKA, 1], ['@2:bir', 'panelbas', 'vur/eski_golem'], ['@3:üstünden', 'panelbas', 'yer/0'], ['@3:ekmek', 'fare', 'hotbar'], ['@3:ekmek', 'kutla', 'oyun'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Koruyucu görevine ikinci bir hedef ekle, beş kemik toplansın.',
      'Ödülü bir demir kılıç olsun ve kendiliğinden gelsin. Sonra kabul edip dövüşe gir.',
    ], i: [['@0:ikinci', 'fare', 'editor'], ['@1:ödülü', 'fare', 'metin'], ['@1:sonra', 'fare', 'panel:calistir']]},
    {ad: 'odulsuz', kisim: 'anlat', bolum: 'Bitişi kutla', gosteri: true, adim: 3, kurulum: G3, ortam: O3, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Ödüller listesine yalnız eşya girer. Puan, ses ya da ekrandaki başlık eşya değildir.',
      'Onları Tamamlandığında tetikleyicisine koyarsın. Görev bittiği an çalışır.',
    ], perde: {gorsel: [
      {t: 'maddeler', x: 100, y: 90, w: 780, baslik: 'Ödüller', simge: 'kup', r: 'turuncu', punto: 66, an: 4, son: '@1:görev-4', maddeler: [['Demir kılıç', '@0:eşya'], ['Üç ekmek', '@0:girer']]},
      {t: 'maddeler', x: 1000, y: 90, w: 820, baslik: 'Tamamlandığında', simge: 'onay', r: 'yesil', punto: 66, an: '@0:puan', son: '@1:görev-4', maddeler: [['Puan', '@0:puan'], ['Ses', '@0:ses'], ['Başlık', '@0:ekrandaki']]},
      {t: 'oyun', x: 360, y: 60, w: 1200, h: 920, ad: 'Köy', goster: '@1:görev', gir: '@1:görev', bak: [[0, 0.5, 1, 0, 6]], baslik: ['@1:bittiği', 'Köy güvende'], sohbet: [['@1:çalışır', '§e+10 itibar']], canlilar: [...KOY2, KIM('player', 0.5, 5, {ad: 'Sen', salla: ['@1:bittiği', '@1:çalışır']})], parcacik: [['@1:bittiği', 'crit', 0.5, 65.4, 5, 30, 0.8, 0.6]]},
    ]}},
    {ad: 'defter', kisim: 'anlat', gosteri: true, adim: 3, kurulum: G3, ortam: O3, duzen: 'tahta', art: 0.8, c: [
      'Puanı yazarken hedefi özne yap. Özne, görevi bitiren oyuncudur.',
      'Genel kalırsa puan sunucunun defterine gider. Biri kazanır, herkes kazanmış görünür.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 90, w: 840, h: 880, ad: 'Köy', gir: 4, bak: [[0, 0.5, 1, 0, 6]], canlilar: [...KOY2, KIM('player', 0.5, 5, {ad: 'Sen', unlem: '@0:görevi', salla: ['@0:oyuncudur']}), KIM('player', -2.6, 6.6, {ad: 'Kerem', salla: ['@1:herkes'], unlem: '@1:herkes'}), KIM('player', 3.6, 6.6, {ad: 'Elif', unlem: '@1:herkes', salla: ['@1:herkes']})]},
      {t: 'kagit', x: 1000, y: 110, w: 820, baslik: 'Senin defterin', gir: '@0:özne', goster: '@0:özne', isler: [['itibar: 10', '@0:bitiren']]},
      {t: 'kagit', x: 1000, y: 540, w: 820, baslik: 'Sunucunun defteri', gir: '@1:genel', goster: '@1:genel', isler: [['itibar: 10', '@1:sunucunun']]},
    ]}},
    {ad: 'satir', kisim: 'anlat', gosteri: true, adim: 3, kurulum: G3, ortam: O3, duzen: 'tahta', art: 0.8, c: [
      'Takipçideki satırın metnini de sen yazabilirsin. Değişecek yerlere iki kalıp koyarsın.',
      'Biri şimdiye kadarki sayı, öteki istenen sayı. Oyun bunları her vuruşta yeniden doldurur.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 100, y: 110, w: 1720, punto: 96, gir: 4, parcalar: [['Zombi: '], ['${count}', 'şimdiye kadar', '@1:şimdiye', 'sari'], [' / '], ['${total}', 'istenen', '@1:istenen', 'yesil']]},
      {t: 'oyun', x: 100, y: 470, w: 900, h: 500, ad: 'Köy', gir: 10, bak: [[0, 0.5, 2, 0, 8]], canlilar: [...KOY2, KIM('player', -1, 5, {ad: 'Sen', yon: 270, salla: ['@1:oyun', '@1:vuruşta', '@1:doldurur']}), KIM('zombie', 1.2, 5, {yon: 90, bit: '@1:oyun+14'}), KIM('zombie', 2.4, 5.6, {yon: 90, bit: '@1:vuruşta+14'}), KIM('zombie', 3.4, 4.8, {yon: 90, bit: '@1:doldurur+14'})], parcacik: [['@1:oyun+14', 'cloud', 1.2, 65, 5, 14, 0.4, 0.4], ['@1:vuruşta+14', 'cloud', 2.4, 65, 5.6, 14, 0.4, 0.4], ['@1:doldurur+14', 'cloud', 3.4, 65, 4.8, 14, 0.4, 0.4]]},
      {t: 'kutu', x: 1220, y: 500, boy: 380, ad: 'Zombi', r: 'mavi', gir: 14, deger: [[20, '0 / 3'], ['@1:oyun+14', '1 / 3'], ['@1:vuruşta+14', '2 / 3'], ['@1:doldurur+14', '3 / 3']]},
    ]}},
    {ad: 'canli3', kisim: 'anlat', gosteri: true, adim: 3, kurulum: DEMIR3, panel: 'quests/demir_getir', ortam: {...OD, defterGoster: true}, duzen: 'esit', on: 0.4, art: 0.8, c: [
      ['Demir görevi bitince cesaretim beş artsın. En alttaki Tamamlandığında satırını açıp durum ekliyorum.', null, 0.2],
      ['İşlem ekle, anahtar cesaret, değer beş.', null, 0.2],
      ['Hedef genel geldi, onu özne yapıyorum.', null, 0.2],
      ['Tamam deyip hedefin mesajına kendi satırımı yazıyorum. Kalıplar süslü parantezle kapanıyor.', null, 0.2],
      ['Kabul ettim. Vuruyorum, demirleri alıyorum. Defterimde cesaret beş oldu!', null, 0.4],
    ], i: [
      ['@0:alttaki', 'panelbas', 'alan/bitti'], ['@0:durum', 'panelbas', 'blok+'], ['@0:durum', 'panelbas', 'tur/state'], ['@1:işlem', 'panelsec', 'alan/mod', 'ekle'], ['@1:anahtar', 'panelyaz', 'alan/anahtar', 'cesaret'], ['@1:değer', 'panelyaz', 'alan/deger', '5', 1],
      ['@2:hedef', 'isaret', 'panel:alan/hedef', '@2:onu'], ['@2:özne', 'panelsec', 'alan/hedef', 'subject'], ['@3:tamam', 'panelbas', 'bitti'], ['@3:mesajına', 'panelyaz', H(0, 'mesaj'), '§7Demir: §f${count}§7/${total}'], ['@3:kalıplar', 'etiket', 'panel:kayit/demir_getir', 'Demir: ${count}/${total}', 'sari', '@4:kabul'],
      ['@4:kabul', 'panelbas', 'calistir'], ['@4:kabul', 'panelkapat'], ['@4:kabul', 'kamera', ARKA, 1], ['@4:vuruyorum', 'panelbas', 'vur/eski_golem'], ['@4:alıyorum', 'panelbas', 'yer/0'], ['@4:defterimde', 'fare', 'defter'], ['@4:cesaret', 'kutla', 'oyun'],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Koruyucu görevi bitince oyuncunun itibarı on artsın, bir de ses çalsın.',
      'Zombi hedefinin satırına kendi metnini yaz, iki kalıp da içinde olsun. Sonra görevi kabul et.',
    ], i: [['@0:itibarı', 'fare', 'metin'], ['@1:zombi', 'fare', 'editor'], ['@1:sonra', 'fare', 'panel:calistir']]},
    {ad: 'kart', kisim: 'anlat', bolum: 'Yalnız haydut', gosteri: true, adim: 4, kurulum: G4, ortam: O4, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      N('Köyde bir haydut, bir de köylü var. Görev ikisini ayıramaz, çünkü türleri aynı, Mappet NPC.'),
      'Böyle bırakırsan köylüye vuran da ödülü alır.',
      N('Ama her NPC yakasında bir isim kartı taşır. Eşleşen NBT kutusu görevi o karta baktırır.'),
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 90, w: 980, h: 880, ad: 'Köy', gir: 4, bak: [[0, 0.5, 1.4, 0, 6]], canlilar: [...KOY2, KIM('player', -1.4, 5.2, {ad: 'Haydut', salla: ['@0:haydut', '@2:karta']}), KIM('villager', 2.4, 5.2, {ad: 'Köylü', salla: ['@0:köylü', '@1:köylüye', '@1:vuran']})], parcacik: [['@1:köylüye', 'crit', 2.4, 65, 5.2, 18, 0.4, 0.4], ['@2:baktırır', 'crit', -1.4, 65.4, 5.2, 18, 0.4, 0.4]]},
      {t: 'buyuk', x: 1120, w: 700, y: 200, yazi: 'Türleri aynı', punto: 100, r: 'pembe', an: '@0:türleri', alt: 'mappet:npc', altAn: '@0:mappet', son: '@2-4'},
      {t: 'kagit', x: 1130, y: 130, w: 690, baslik: 'Haydut', gir: '@2:yakasında', goster: '@2:yakasında', isler: [['Kimlik: haydut', '@2:isim']]},
      {t: 'kagit', x: 1130, y: 560, w: 690, baslik: 'Köylü', gir: '@2:yakasında+8', goster: '@2:yakasında+8', isler: [['Kimlik: koylu', '@2:isim+8']]},
    ]}},
    {ad: 'zarf', kisim: 'anlat', gosteri: true, adim: 4, kurulum: G4, ortam: O4, duzen: 'tahta', art: 0.9, c: [
      ['Yazısı iç içe iki zarf gibidir. Dışta State, onun içinde Id, en içte de kimlik.', 'Yazısı iç içe iki zarf gibidir. Dışta steyt, onun içinde ay di, en içte de kimlik.'],
      'Zarfların baş harfi büyüktür, kimlik ise panelde nasılsa öyledir. İki süslü parantez de sonda kapanır.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 100, y: 130, w: 1720, punto: 96, gir: 4, parcalar: [['{State:', 'dış zarf', '@0:dışta', 'mavi'], ['{Id:', 'iç zarf', '@0:onun', 'turuncu', 'ust'], ['"haydut"', 'kimlik', '@0:kimlik', 'yesil'], ['}}', 'ikisi de kapanır', '@1:iki', 'pembe', 'ust']]},
      {t: 'duzelt', x: 260, y: 600, w: 1400, baslik: 'Harfine dikkat', yanlis: '{state:{id:"Haydut"}}', dogru: '{State:{Id:"haydut"}}', an: '@1:zarfların', duzelt: '@1:kimlik'},
    ]}},
    {ad: 'canli4', kisim: 'anlat', gosteri: true, adim: 4, kurulum: BOZUK, panel: 'quests/bozuk_golem', ortam: {...O4, varliklar: []}, duzen: 'esit', on: 0.4, art: 0.8, c: [
      ['Burada iki golem var. Biri bozuk, öteki bekçi. Görev yalnız bozuk olanı saysın.', null, 0.2],
      N('Eşleşen NBT kutusuna bozuk golemin kimliğini yazıyorum.', 0.2),
      ['Kabul edip kapatıyorum. Bekçiye vurdum, görev kıpırdamadı.', null, 0.3],
      ['Şimdi bozuk olana. Görev bitti, demirler geldi!', null, 0.4],
    ], i: [
      ['@0:görev', 'fare', 'panel:' + H(0, 'varlik')], ['@0:yalnız', 'isaret', 'panel:' + H(0, 'varlik'), '@0!'], ['@1:kutusuna', 'panelyaz', H(0, 'nbt'), '{State:{Id:"bozuk"}}'], ['@1:kimliğini', 'etiket', 'panel:kayit/bozuk_golem', '{State:{Id:"bozuk"}}', 'yesil', '@2:kapatıyorum'], ['@2:kabul', 'panelbas', 'calistir'], ['@2:kapatıyorum', 'panelkapat'], ['@2:kapatıyorum', 'kamera', ARKA, 1],
      ['@2:bekçiye', 'panelbas', 'vur/bekci'], ['@2:görev', 'fare', 'oyun'], ['@3:bozuk', 'panelbas', 'vur/bozuk'], ['@3:demirler', 'kutla', 'oyun'],
    ]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Haydut avı görevi yalnız haydudu saysın, köylü sayılmasın.',
      N('Aşağı kaydır ve Eşleşen NBT kutusunu doldur. Sonra kabul et, kapat ve hayduda vur.'),
    ], i: [['@0:yalnız', 'fare', 'metin'], ['@1:aşağı', 'fare', 'editor'], ['@1:kapat', 'fare', 'panel:kapat']]},
    {ad: 'sira5', bolum: 'Hangisi nereye?', gorev: 5, duzen: 'soru', on: 0.4, c: ['Bir görevin beş parçası var. Her birini panelde gireceği bölüme taşı.'], i: [['@0:beş', 'fare', 'parca-0'], ['@0:bölüme', 'fare', 'kutu-0']]},
    {ad: 'soru', bolum: 'Kısa soru', soru: 6, duzen: 'soru', on: 0.4, c: ['Kısa bir soru. Oyuncu görevi aldı, oynuyor. Sen panelde üç zombiyi on yaptın. Onun takipçisinde ne yazar?']},
    {ad: 'gezi', bolum: 'Zor hali: köyü gezdir', gosteri: true, adim: 7, kurulum: G7, ortam: O7, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Son görevde dövüş yok, yeni gelen oyuncu köyü gezecek. Kuyuya ve iki eve uğrayacak.',
      'Üç bölge hazır. İçine giren oyuncunun defterine bir satır yazıyorlar.',
      'Durum hedefi, deftere bakan bir kapıcı gibidir. Aradığı satırı görünce geç der.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 90, w: 980, h: 880, ad: 'Köy', gir: 4, bak: [[0, 0.5, -1, 0, 14]], canlilar: [...KOY2, KIM('player', 0.5, 3, {ad: 'Yeni gelen', yol: [[0, 0.5, 3], ['@0:köyü', 0.5, 3], ['@0:kuyuya', 0.4, 4.6], ['@0:uğrayacak', -4.4, 7], ['@1:içine', -4.4, 7], ['@1:satır', 5.4, 7]]}), KIM('villager', -1.6, 4.4, {ad: 'Kapıcı', bas: '@2:durum', yon: 200, salla: ['@2:satırı', '@2:geç']})], parcacik: [['@0:kuyuya', 'crit', 0.4, 65, 4.6, 14, 0.5, 0.5], ['@0:uğrayacak', 'crit', -4.4, 65, 7, 14, 0.5, 0.5], ['@1:satır', 'crit', 5.4, 65, 7, 14, 0.5, 0.5]]},
      {t: 'kagit', x: 1130, y: 130, w: 690, baslik: 'Oyuncunun defteri', gir: '@1-2', goster: '@1-2', isler: [['kose_kuyu: 1', '@1:giren'], ['kose_bati: 1', '@1:defterine'], ['kose_dogu: 1', '@1:satır']]},
    ]}},
    {ad: 'huy', gosteri: true, adim: 7, kurulum: G7, ortam: O7, duzen: 'tahta', art: 0.8, c: [
      'İki huyu var. Ne istediğini kendisi yazmaz, mesajını sen yazarsın. Yoksa takipçide boş bir satır durur.',
      'Bir de deftere yalnız yeni bir şey yazılınca bakar. Görevi almadan uğradığın yer hemen sayılmaz.',
    ], perde: {gorsel: [
      {t: 'maddeler', x: 100, y: 130, w: 860, baslik: 'Durum hedefi', simge: 'numara', r: 'mor', punto: 66, an: 4, maddeler: [['Mesajını sen yaz', '@0:mesajını'], ['Değişince bakar', '@1:yeni']]},
      {t: 'kagit', x: 1040, y: 130, w: 780, baslik: 'Takipçi', gir: '@0:yoksa', goster: '@0:yoksa', gizle: '@1-4', isler: [['', '@0:takipçide'], ['Batıdaki eve uğra', '@0:boş']]},
      {t: 'oyun', x: 1040, y: 130, w: 780, h: 800, ad: 'Köy', goster: '@1-2', gir: '@1-2', bak: [[0, 0.5, 0.6, 0, 8]], canlilar: [...KOY2, KIM('player', 0.5, 4.6, {ad: 'Sen', yol: [[0, 0.5, 4.8], ['@1:görevi', 0.5, 4.8], ['@1:uğradığın', 4.2, 6.4]], unlem: '@1:hemen'})]},
    ]}},
    {ad: 'canli7', gosteri: true, adim: 7, kurulum: PAZAR, panel: 'quests/pazari_bul', ortam: OP, duzen: 'esit', on: 0.4, art: 0.8, c: [
      ['Pazarı bulan oyuncu ekmek kazansın. Başlık, ödül ve Anında hazır. Durum hedefi ekliyorum.', null, 0.2],
      ['Koşulunu düzenliyorum, içine bir durum bloğu. Anahtar, bölgenin yazdığı satırın adı.', null, 0.2],
      ['Eşit sıfır geldi, büyük eşit bir yapıyorum. Hedefi de genelden özneye çeviriyorum.', null, 0.2],
      ['Tamam deyip mesajını yazıyorum.', null, 0.2],
      ['Kabul edip pazara yürüyorum. Satır tuttu, ekmekler geldi!', null, 0.6],
    ], i: [
      ['@0:başlık', 'fare', 'panel:alan/baslik'], ['@0:durum', 'panelbas', 'hedef+/durum'], ['@1:koşulunu', 'panelbas', H(0, 'kosul')], ['@1:içine', 'panelbas', 'blok+'], ['@1:durum', 'panelbas', 'tur/state'], ['@1:anahtar', 'panelyaz', 'alan/id', 'pazar_yeri'],
      ['@2:büyük', 'panelsec', 'alan/kiyas', '>='], ['@2:bir', 'panelyaz', 'alan/deger', '1', 1], ['@2:hedefi', 'panelsec', 'alan/hedef', 'subject'], ['@3:tamam', 'panelbas', 'bitti'], ['@3:mesajını', 'panelyaz', H(0, 'mesaj'), 'Pazara uğra'], ['@3:yazıyorum', 'etiket', 'panel:' + H(0, 'kosul'), 'Mesaj: Pazara uğra', 'sari', '@4:kabul'],
      ['@4:kabul', 'panelbas', 'calistir'], ['@4:kabul', 'panelkapat'], ['@4:kabul', 'kamera', GENIS, 1], ['@4:pazara', 'panelbas', 'yer/0'], ['@4:satır', 'fare', 'oyun'], ['@4:ekmekler', 'kutla', 'oyun'],
    ]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      ['Sıra sende. Kimliği koyu_tani olan görevi kur. Üç köşeye de uğrayan oyuncu pusula kazansın.', 'Sıra sende. Kimliği koyu tani olan görevi kur. Üç köşeye de uğrayan oyuncu pusula kazansın.'],
      'Her köşe için bir durum hedefi ekle, mesajını da yaz. Anahtarların adı soldaki metinde.',
    ], i: [['@0:görevi', 'fare', 'panel:+'], ['@0:görevi', 'isaret', 'panel:+'], ['@1:anahtarların', 'fare', 'metin']]},
    {ad: 'sira8', bolum: 'Kendi oyununda', gorev: 8, duzen: 'soru', c: [
      'Şimdi kendi oyununda, beş madde var. Görevi kur, kemiği çantandan sürükle, günlüğü dene.',
      'Son maddedeki komut hedeflere hiç bakmaz, görevi bitirir. Onu yalnız sen kullan.',
    ], i: [['@0:görevi', 'fare', 'madde-0'], ['@0:görevi', 'isaret', 'madde-0'], ['@0:günlüğü', 'fare', 'madde-2'], ['@1:son', 'fare', 'madde-4']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 7, kurulum: G7, ortam: O7, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Görev üç şeyden oluşur. Hedef, ödül ve bitiş.',
      'Yeni hedefin sayısı sıfır gelir, hemen doldur.',
      'Teslim alan yoksa Anında kutusunu işaretle.',
      'Oyuncuya yazılan her puanda hedef özne olsun.',
    ], perde: {gorsel: OZET([['Hedef, ödül ve bitiş.', '@0:hedef'], ['Sayı sıfır gelir, doldur.', '@1:sayısı'], ['Teslim alan yoksa Anında.', '@2:anında'], ['Puanın hedefi özne.', '@3:özne']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Köyün ilk görevleri hazır. Sayan, ödül veren, kutlayan hep onlar. Eline sağlık! Sırada görevi muhtarın ağzına koymak var.'], i: [['@0:sağlık', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false,
      kilavuz: [
        {ad: 'k-panel', bitti: [{acik: true}, {kod: '"tur":"oldur"[^}]*"n":[1-9]'}]}, {ad: 'k1-ekle', bitti: [{panel: 'ad'}, {kod: '"koruyucu":'}]}, {ad: 'k1-ad', bitti: {kod: '"koruyucu":'}}, {ad: 'k-kayit', bitti: [{panel: 'alan/baslik'}, {acik: false}]}, {ad: 'k1-baslik', bitti: {kod: '"baslik":"[^"]'}},
        {ad: 'k1-hedef', bitti: {kod: '"tur":"oldur"'}}, {ad: 'k1-varlik', bitti: {kod: '"varlik":"minecraft:zombie"'}}, {ad: 'k1-sayi', bitti: {kod: '"n":3'}}, {ad: 'k-kabul', bitti: YAPTI}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k-oyna', bitti: SONRA},
      ],
      durum: [
        {neden: 'adında bir görev yok', kod: '"quests":\\{"', ad: 's1-ad'}, {neden: 'adında bir görev yok', ad: 's1-yok'}, {neden: 'başlığı boş', ad: 's1-baslik', iyi: true}, {neden: 'hedefi eklenmemiş', kod: '"tur":"(topla|durum)"', ad: 's1-tur'}, {neden: 'hedefi eklenmemiş', ad: 's1-hedef'},
        {neden: '^(?![\\s\\S]*Görevi ver)[\\s\\S]*(varlık zombi değil|varlık seçilmemiş|sayısı 0|İki zombide|hâlâ tamam değil)', ad: 's1-eski'}, {neden: 'varlık seçilmemiş', ad: 's1-secim'}, {neden: 'varlık zombi değil', ad: 's1-varlik'}, {neden: 'sayısı 0 kalmış', ad: 's1-sifir'}, {neden: 'İki zombide bitti', ad: 's1-az'}, {neden: 'hâlâ tamam değil', ad: 's1-cok'}, {neden: 'Görevi ver', ad: 's1-ver', iyi: true}, {neden: '^Görev sende', ad: 's1-oyna', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], goster: 's2-goster', baska: false,
      kilavuz: [
        {ad: 'k-panel', bitti: [{acik: true}, {kod: '"tur":"topla".*"oduller":\\[\\{.*'}]}, {ad: 'k-kayit', bitti: [{panel: 'alan/baslik'}, {acik: false}]}, {ad: 'k2-kemik', bitti: {kod: '"tur":"topla"'}}, {ad: 'k2-esya', bitti: {kod: '"esya":\\{"id":"bone"'}}, {ad: 'k2-sayi', bitti: {kod: '"id":"bone","n":5'}},
        {ad: 'k2-odul', bitti: {kod: '"oduller":\\[\\{'}}, {ad: 'k2-kilic', bitti: {kod: '"oduller":\\[\\{"id":"iron_sword"'}}, {ad: 'k2-aninda', bitti: {kod: '"aninda":true'}}, {ad: 'k-kabul', bitti: YAPTI}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k-oyna', bitti: SONRA},
      ],
      durum: [
        {neden: 'Zombi hedefi gitmiş', ad: 's2-zombi'}, {neden: 'Toplama hedefi yok', ad: 's2-yok'}, {neden: 'eşya kemik olmalı', ad: 's2-esya'}, {neden: 'kemik sayısı 5', ad: 's2-sayi'}, {neden: 'Anında kapalı', ad: 's2-aninda', iyi: true}, {neden: 'hâlâ sürüyor', ad: 's2-suruyor'},
        {neden: 'kılıç gelmedi', kod: '"oduller":\\[\\{', ad: 's2-baska'}, {neden: 'kılıç gelmedi', ad: 's2-odul'}, {neden: 'Görevi al', ad: 's2-al', iyi: true}, {neden: '^Görev sende', ad: 's2-oyna', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], goster: 's3-goster', baska: false,
      kilavuz: [
        {ad: 'k-panel', bitti: [{acik: true}, {kod: '"mesaj":"[^"]*\\$\\{count\\}.*"tur":"state"'}]}, {ad: 'k3-bitti', bitti: [{panel: 'blok+'}, {kod: '"bitti":\\[\\{'}]}, {ad: 'k3-durum', bitti: {kod: '"bitti":\\[[^\\]]*"tur":"state"'}}, {ad: 'k3-mod', bitti: {kod: '"mod":"ekle"'}}, {ad: 'k3-anahtar', bitti: {kod: '"anahtar":"itibar"'}},
        {ad: 'k3-deger', bitti: {kod: '"deger":"?10'}}, {ad: 'k3-hedef', bitti: {kod: '"tur":"state"[^}]*"hedef":"subject"'}}, {ad: 'k3-ses', bitti: {kod: '"tur":"sound"'}}, {ad: 'k3-sec', bitti: {kod: '"ses":"[^"]'}}, {ad: 'k3-mesaj', bitti: {kod: '"tur":"oldur"[^\\]]*"mesaj":"[^"]*\\$\\{count\\}[^"]*\\$\\{total\\}'}}, {ad: 'k-kabul', bitti: YAPTI}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k-oyna', bitti: SONRA},
      ],
      durum: [
        {neden: 'Görev bitmedi', ad: 's3-bitmedi'}, {neden: 'sunucunun defterine', ad: 's3-genel'}, {neden: 'itibar durumu|Ses olayı yok', kod: '"(kabul|red)":\\[\\{', ad: 's3-olay'}, {neden: 'itibar durumu', kod: '"tur":"state"[^}]*"anahtar":"(?!itibar")', ad: 's3-anahtar'},
        {neden: 'itibar durumu', kod: '"bitti":\\[[^\\]]*"tur":"state"', ad: 's3-deger'}, {neden: 'itibar durumu', ad: 's3-durum'}, {neden: 'Ses olayı yok', kod: '"tur":"sound"', ad: 's3-sessiz'}, {neden: 'Ses olayı yok', ad: 's3-ses', iyi: true},
        {neden: 'mesajı boş', kod: '"tur":"topla"[^\\]]*"mesaj":"[^"]', ad: 's3-satir'}, {neden: 'mesajı boş', ad: 's3-mesaj', iyi: true}, {neden: 'Süslü parantez', ad: 's3-suslu'}, {neden: 'Görevi ver', ad: 's3-ver', iyi: true}, {neden: 'işlemini Ekle yap', ad: 's3-ekle'}, {neden: '^Görev sende', ad: 's3-oyna', iyi: true},
      ],
    },
    4: {
      dogru: ['s4-dogru'], goster: 's4-goster', baska: false,
      kilavuz: [{ad: 'k-panel', bitti: [{acik: true}, {kod: '"nbt":"[^,]*haydut'}]}, {ad: 'k-kayit', bitti: [{panel: 'alan/baslik'}, {acik: false}]}, {ad: 'k4-nbt', bitti: {kod: '"nbt":"\\{State: *\\{Id: *\\\\"haydut\\\\" *\\} *\\}"'}}, {ad: 'k-kabul', bitti: YAPTI}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k4-oyna', bitti: SONRA}],
      durum: [
        {neden: 'Haydut öldü', kod: '"varlik":"(?!mappet)', ad: 's4-varlik'}, {neden: 'Haydut öldü', kod: '"nbt":"[^,]*koylu', ad: 's4-koylu'}, {neden: 'Haydut öldü', kod: '"nbt":"\\{ *Id', ad: 's4-tek'}, {neden: 'Haydut öldü', ad: 's4-harf'},
        {neden: 'Köylü ölünce', kod: '"nbt":""', ad: 's4-bos'}, {neden: 'Köylü ölünce', kod: '"nbt":"[^,]*haydut', ad: 's4-yazim'}, {neden: 'Köylü ölünce', ad: 's4-genel'}, {neden: 'Görevi ver', ad: 's4-ver', iyi: true}, {neden: '^Görev sende', ad: 's4-oyna', iyi: true},
      ],
    },
    5: {dogru: ['s5-dogru'], ipucu: ['s5-ipucu'], tasi: {0: 's5-oldur', 1: 's5-kilic', 2: 's5-altin', 3: 's5-at', 4: 's5-vazgec'}},
    6: {soru: ['s6-dogru', 's6-hemen', 's6-silinir'], ipucu: ['s6-ipucu']},
    7: {
      dogru: ['s7-dogru'], goster: 's7-goster', baska: false,
      kilavuz: [
        {ad: 'k-panel', bitti: [{acik: true}, {kod: '(?:"id":"kose_.*){3}'}]}, {ad: 'k7-ekle', bitti: [{panel: 'ad'}, {kod: '"koyu_tani":'}]}, {ad: 'k7-ad', bitti: {kod: '"koyu_tani":'}}, {ad: 'k7-baslik', bitti: {kod: '"baslik":"[^"]'}}, {ad: 'k7-aninda', bitti: {kod: '"aninda":true'}},
        {ad: 'k7-pusula', bitti: {kod: '"oduller":\\[\\{"id":"compass"'}}, {ad: 'k7-hedef', bitti: {kod: '"tur":"durum"'}}, {ad: 'k7-kosul', bitti: [{panel: 'blok+'}, {kod: '"tur":"state"'}]}, {ad: 'k7-blok', bitti: {kod: '"tur":"state"'}}, {ad: 'k7-id', bitti: {kod: '"id":"kose_(kuyu|bati|dogu)"'}},
        {ad: 'k7-kiyas', bitti: {kod: '"id":"kose_[^}]*"kiyas":">=","deger":"?1'}}, {ad: 'k7-ozne', bitti: {kod: '"id":"kose_[^}]*"hedef":"subject"'}}, {ad: 'k7-mesaj', bitti: {kod: '"mesaj":"[^"]'}}, {ad: 'k7-iki', bitti: {kod: '(?:"id":"kose_.*){2}'}}, {ad: 'k7-uc', bitti: {kod: '(?:"id":"kose_.*){3}'}}, {ad: 'k7-son', bitti: SONRA},
      ],
      durum: [
        {neden: 'adında bir görev yok', kod: '"quests":\\{"', ad: 's7-ad'}, {neden: 'adında bir görev yok', ad: 's7-yok'}, {neden: 'İki yerden sonra|Tek yere', kod: '"id":"kose_[^}]*"deger":"?0', ad: 's7-sifir'}, {neden: 'İki yerden sonra|Tek yere', ad: 's7-eksik'},
        {neden: 'görev bitmedi', kod: '"hedefler":\\[\\]', ad: 's7-hedefsiz', iyi: true}, {neden: 'görev bitmedi', kod: '"kosul":\\{"kip":"kosul","bloklar":\\[\\]', ad: 's7-bos'}, {neden: 'görev bitmedi', kod: '"id":"kose_[^}]*"hedef":"global"', ad: 's7-genel'},
        {neden: 'görev bitmedi', kod: '"id":"kose_[^}]*"kiyas":"(==|<|<=)"', ad: 's7-kiyas'}, {neden: 'Anında kutusu kapalı', ad: 's7-aninda'}, {neden: 'görev bitmedi', ad: 's7-anahtar'}, {neden: 'pusula gelmedi', ad: 's7-pusula'}, {neden: 'mesajı boş', ad: 's7-mesaj', iyi: true}, {neden: 'Kuyuya uğramadan', ad: 's7-kuyu'}, {neden: 'başlığı boş', ad: 's7-baslik', iyi: true},
      ],
    },
    8: {dogru: ['s8-dogru']},
  },
  tepki: {
    // ---- Ortak yönlendirmeler ----
    'k-panel': {c: ['İlk iş paneli açmak. Oyunun altındaki düğmeye bas.'], i: GO('@0:oyunun', 'panelAc')},
    'k-oyna': {c: ['Görev sende, gerisi oyunda. Yakında canavar yoksa canavar çağır düğmesine bas.'], i: GO('@0:canavar', 'canavar')},
    'k4-oyna': {c: ['Görev sende. Hayduda düşene kadar vur, köylüye dokunma.'], i: GO('@0:hayduda', 'vur/haydut')},
    'k-kapat': {c: ['Hepsi yerinde. Paneli kapat, kendisi kaydolur.'], i: GO('@0:kapat', 'kapat')},
    'k-kayit': {c: ['Soldaki listeden görevin adına bas, ayarları açılsın.'], i: [['@0:soldaki', 'fare', 'editor']]},
    'k-kabul': {c: ['Görev hazır ama henüz kimsede değil. Paneldeki görevi kabul et düğmesine bas.'], i: GO('@0:kabul', 'calistir')},
    // ---- 1. Üç zombi ----
    's1-oyna': {c: ['Görev hazır, artık senin.', 'Şimdi paneli kapat, zombilere üçer kez vur ve sağ üstü izle.'], i: [['@1:kapat', 'fare', 'panel:kapat'], ['@1:kapat', 'isaret', 'panel:kapat']]},
    's1-dogru': {c: ['Bir zombi düştü, takipçi hemen saydı!', ['İlk görevin çalışıyor. İstersen ötekileri de devir.', null, 3]], i: [['@0', 'kutla', 'oyun'], ['@0', 'fare', 'oyun']]},
    'k1-ekle': {c: ['Görev listesi boş. Ekle düğmesine bas.'], i: GO('@0:ekle', '+')},
    'k1-ad': {c: ['Kutuya koruyucu yaz, hepsi küçük harfle. Sonra tamam de.'], i: GO('@0:kutuya', 'ad')},
    'k1-baslik': {c: ['Başlık kutusunu doldur. Oyuncu takipçide bu yazıyı görecek.'], i: GO('@0:başlık', 'alan/baslik')},
    'k1-hedef': {c: ['Şimdi yapılacak işi söyle. Öldürme hedefi ekle düğmesine bas.'], i: GO('@0:öldürme', 'hedef+/oldur')},
    'k1-varlik': {c: ['Hedef eklendi. Biraz aşağı kaydır ve varlık kutusundan zombiyi seç.'], i: AS('@0:aşağı')},
    'k1-sayi': {c: ['Varlığın altındaki sayı kutusuna üç yaz. Sıfır kalırsa görev hemen tamam sayılır.'], i: AS('@0:sayı')},
    's1-yok': {c: ['Listede henüz görev yok. Paneli aç, ekle düğmesiyle koruyucu adında bir görev oluştur.'], i: PA('@0:paneli')},
    's1-ad': {c: ['Görev var ama kimliği başka yazılmış. Komut onu koruyucu diye arıyor, hepsi küçük harf olmalı.'], i: PA('@0:kimliği')},
    's1-baslik': {c: ['Görev listede, ama daha başlığı yok. Takipçide görünsün diye ona bir başlık ver.'], i: PA('@0:başlık')},
    's1-tur': {c: ['Hedef var ama başka türden. Zombiler için öldürme hedefi eklemelisin.'], i: PA('@0:öldürme')},
    's1-hedef': {c: ['Görev duruyor ama yapılacak iş yok. Hedefler bölümünden öldürme hedefi ekle.'], i: PA('@0:hedefler')},
    's1-secim': {c: ['Hedef neyi sayacağını bilmiyor. Varlık kutusundan zombiyi seç.'], i: PA('@0:varlık')},
    's1-varlik': {c: ['Görev başka bir yaratığı sayıyor. Varlık kutusunda zombi seçili olsun.'], i: PA('@0:varlık')},
    's1-sifir': {c: ['Görev alındığı an tamam oldu, çünkü sayı sıfır kalmış. Kutuya üç yaz.'], i: PA('@0:kutuya')},
    's1-eski': {c: ['Elindeki görev istediğimiz gibi değil. Hedefi üç zombi yap, eskisini günlükten bırak ve yeniden kabul et.'], i: PA('@0:hedefi')},
    's1-az': {c: ['Görev erken bitiyor, üçüncü zombi daha ayakta. Sayıyı üç yap.'], i: PA('@0:sayıyı')},
    's1-cok': {c: ['Üç zombi düştü ama görev daha fazlasını istiyor. Sayıyı üç yap.'], i: PA('@0:sayıyı')},
    's1-ver': {c: ['Görev kusursuz, ama henüz kimse üstlenmedi. Paneli aç ve kabul et düğmesine bas.'], i: PA('@0:paneli')},
    's1-goster': {gosteri: true, kurulum: G1, panel: 'quests', ortam: {...OS, kontrol: KON}, c: [
      ['Ekle deyip kimliği yazıyorum. Sonra başlık ve küçük bir açıklama.', null, 0.2], ['Öldürme hedefi ekliyorum. Varlık zombi, sayı üç.', null, 0.2], ['Kabul edip kapatıyorum. Takipçi saymaya başladı!', null, 0.8],
    ], i: [
      ['@0:ekle', 'panelbas', '+'], ['@0:kimliği', 'panelyaz', 'ad', 'koruyucu'], ['@0:sonra', 'panelbas', 'tamam'], ['@0:başlık', 'panelyaz', 'alan/baslik', BAS], ['@0:açıklama', 'panelyaz', 'alan/oyku', OYKU],
      ['@1:öldürme', 'panelbas', 'hedef+/oldur'], ['@1:varlık', 'panelsec', H(0, 'varlik'), 'minecraft:zombie'], ['@1:sayı', 'panelyaz', H(0, 'n'), '3', 1], ['@2:kabul', 'panelbas', 'calistir'], ['@2:kapatıyorum', 'panelkapat'], ['@2:kapatıyorum', 'kamera', ARKA, 1], ['@2:takipçi', 'panelbas', 'vur'], ['@2:saymaya', 'panelbas', 'vur'], ['@2!', 'panelbas', 'vur'],
    ]},
    // ---- 2. Kemik ve kılıç ----
    's2-oyna': {c: ['Görev artık ödülünü kendisi verecek.', 'Kapat, zombileri ve iskeletleri yen, kemiklerin üstünden geç.', 'Takipçide eski hali duruyorsa günlükten bırak, yeniden kabul et.'], i: [['@1:kapat', 'fare', 'panel:kapat'], ['@1:kapat', 'isaret', 'panel:kapat']]},
    's2-dogru': {c: ['Zombiler bitti, kemikler tamam, kılıç senin!', 'Ödülü görev kendisi verdi.'], i: [['@0', 'kutla', 'oyun'], ['@0', 'fare', 'oyun']]},
    'k2-kemik': {c: ['Zombi hedefi dursun. Aşağı kaydır, altına bir de toplama hedefi ekle.'], i: AS('@0:aşağı')},
    'k2-esya': {c: ['Toplama hedefi geldi. Aşağı kaydır ve eşya kutusundan kemiği seç.'], i: AS('@0:aşağı')},
    'k2-sayi': {c: ['Kemiğin yanındaki sayı bir duruyor, beş yap.'], i: AS('@0:sayı')},
    'k2-odul': {c: ['Hedefler tamam. Biraz daha aşağıda, ödüller bölümünde yeni bir ödül ekle.'], i: AS('@0:aşağıda')},
    'k2-kilic': {c: ['Ödül satırı boş duruyor. Kutudan demir kılıcı seç.'], i: AS('@0:kutudan')},
    'k2-aninda': {c: ['Görevi teslim alacak kimse yok. Yukarı çık, genel bölümünde Anında kutusunu işaretle.'], i: AS('@0:yukarı')},
    's2-zombi': {c: ['Kemik hedefi var ama zombi hedefi kaybolmuş. Öldürme hedefini geri ekle, zombi ve üç.'], i: PA('@0:öldürme')},
    's2-yok': {c: ['Görev hâlâ yalnız zombileri istiyor. Hedeflerin altına bir toplama hedefi ekle.'], i: PA('@0:toplama')},
    's2-esya': {c: ['Toplama hedefi başka bir eşyaya bakıyor. Kutudan kemiği seç.'], i: PA('@0:kutudan')},
    's2-sayi': {c: ['Kemik sayısı tutmuyor. Toplama hedefinin sayısını beş yap.'], i: PA('@0:toplama')},
    's2-aninda': {c: ['Bütün hedefler tutuyor, ama görev teslim edilmeyi bekliyor. Anında kutusunu işaretle.'], i: PA('@0:anında')},
    's2-suruyor': {c: ['Üç zombi ve beş kemik yetmedi. Hedeflerin sayılarına bir daha bak.'], i: PA('@0:hedeflerin')},
    's2-baska': {c: ['Görev bitti ama gelen ödül bir demir kılıç değil. Ödül satırının eşyasına ve sayısına bak.'], i: PA('@0:ödül#2')},
    's2-odul': {c: ['Görev bitiyor ama karşılığı yok. Ödüller bölümüne demir kılıç ekle.'], i: PA('@0:ödüller')},
    's2-al': {c: ['Görev hazır! Paneli aç, kabul et düğmesine bas ve dövüşe gir.'], i: PA('@0:paneli')},
    's2-goster': {gosteri: true, kurulum: G2, panel: 'quests/koruyucu', ortam: {...OS, kontrol: KON}, c: [
      ['Toplama hedefi ekliyorum. Kemik, beş tane.', null, 0.2], ['Ödüle demir kılıcı koyuyorum. Anında kutusunu da işaretliyorum.', null, 0.2], ['Kabul edip kapatıyorum. Artık iki satırım var!', null, 0.6],
    ], i: [
      ['@0:toplama', 'panelbas', 'hedef+/topla'], ['@0:kemik', 'panelsec', H(1, 'esya/id'), 'bone'], ['@0:beş', 'panelyaz', H(1, 'esya/n'), '5', 1], ['@1:ödüle', 'panelbas', 'oduller+'], ['@1:demir', 'panelsec', 'oduller/0/id', 'iron_sword'], ['@1:anında', 'panelbas', 'alan/aninda'],
      ['@2:kabul', 'panelbas', 'calistir'], ['@2:kapatıyorum', 'panelkapat'], ['@2:kapatıyorum', 'kamera', ARKA, 1], ['@2:iki', 'fare', 'oyun'],
    ]},
    // ---- 3. Bitişi kutla ----
    's3-oyna': {c: ['Eşya, puan ve ses, hepsi aynı anda gelecek.', 'Kapat, görevi bitir ve defterindeki itibarı izle.', 'Takipçide eski hali duruyorsa günlükten bırak, yeniden kabul et.'], i: [['@1:kapat', 'fare', 'panel:kapat'], ['@1:kapat', 'isaret', 'panel:kapat']]},
    's3-dogru': {c: ['Kılıç geldi, ses çaldı, itibarın da on arttı!'], i: [['@0', 'kutla', 'oyun'], ['@0', 'fare', 'oyun']]},
    'k3-bitti': {c: ['En aşağı kaydır, tetikleyiciler bölümünde Tamamlandığında satırına bas.'], i: AS('@0:aşağı')},
    'k3-durum': {c: ['Ekle düğmesine bas ve türlerden durumu seç.'], i: GO('@0:ekle', 'blok+')},
    'k3-mod': {c: ['Puan artacak, o yüzden işlem kutusunda ekle seçili olsun.'], i: GO('@0:işlem', 'alan/mod')},
    'k3-anahtar': {c: ['Durum anahtarına itibar yaz, küçük harfle.'], i: GO('@0:anahtarına', 'alan/anahtar')},
    'k3-deger': {c: ['Değer kutusuna on yaz.'], i: GO('@0:değer', 'alan/deger')},
    'k3-hedef': {c: ['Hedef genel duruyor. Özneyi seç ki puan görevi bitiren oyuncuya yazılsın.'], i: GO('@0:hedef', 'alan/hedef')},
    'k3-ses': {c: ['Puan tamam. Aynı listeye bir daha ekle de, bu kez ses olayını seç.'], i: GO('@0:ekle', 'blok+')},
    'k3-sec': {c: ['Ses olayı geldi ama sesi yok. Kutudan beğendiğin birini seç.'], i: GO('@0:kutudan', 'alan/ses')},
    'k3-mesaj': {c: ['Tamam deyip pencereyi kapat. Sonra zombi hedefinin mesaj kutusuna iki kalıplı satırını yaz.'], i: GO('@0:tamam', 'bitti')},
    's3-bitmedi': {c: ['Görev artık bitmiyor, bir ayarı değişmiş. Üç zombi, beş kemik ve Anında kutusu yerinde olmalı.'], i: PA('@0:ayarı')},
    's3-genel': {c: ['Puan sunucunun defterine yazıldı. Durum bloğunu aç, hedefini özne yap.'], i: PA('@0:durum')},
    's3-olay': {c: ['Blok başka bir tetikleyicide duruyor. Bitince çalışsın istiyorsan yeri Tamamlandığında satırıdır.'], i: PA('@0:yeri')},
    's3-anahtar': {c: ['Puan başka bir satıra yazılıyor. Durum anahtarı tam olarak itibar olmalı.'], i: PA('@0:durum')},
    's3-deger': {c: ['Görev bitince itibar on olmuyor. Durum bloğunda işlem ekle, değer on olsun.'], i: PA('@0:durum')},
    's3-durum': {c: ['Görev bitiyor ama itibar değişmiyor. Tamamlandığında satırına bir durum bloğu ekle.'], i: PA('@0:tamamlandığında')},
    's3-sessiz': {c: ['Ses bloğu eklenmiş ama hangi ses olduğu seçilmemiş. Bloğu aç ve kutudan seç.'], i: PA('@0:bloğu')},
    's3-ses': {c: ['İtibar doğru yere yazılıyor, güzel! Aynı listeye bir de ses olayı ekle.'], i: PA('@0:aynı')},
    's3-satir': {c: ['Metni kemik satırına yazmışsın. Zombi hedefinin mesaj kutusu da dolmalı.'], i: PA('@0:zombi')},
    's3-mesaj': {c: ['Bitiş harika oldu! Geriye zombi hedefinin mesaj kutusunu doldurmak kaldı.'], i: PA('@0:zombi')},
    's3-suslu': {c: ['Oyuncu kaç tane kaldığını göremiyor. İki kalıbı da dolar işareti ve süslü parantezle yaz.'], i: PA('@0:iki')},
    's3-ekle': {c: ['Eski itibar silindi. Durum bloğunun işlemini ekle yap ki yeni puan üstüne binsin.'], i: PA('@0:durum')},
    's3-ver': {c: ['Görev tam istediğin gibi! Paneli aç, kabul et düğmesine bas ve takipçiye bak.'], i: PA('@0:paneli')},
    's3-goster': {gosteri: true, kurulum: G3, panel: 'quests/koruyucu', ortam: {...OS, kontrol: KON, defterGoster: true}, c: [
      ['Bitişe üç şey koyuyorum. Ekrana bir başlık.', null, 0.2], ['Bir ses, hedefi özne.', null, 0.2], ['Bir de itibar. Ekle, on ve yine özne.', null, 0.2], ['Zombi ve kemik satırlarına kendi metnimi yazıyorum.', null, 0.2], ['Kabul edip kapatıyorum. Satırlar artık benim!', null, 0.6],
    ], i: [
      ['@0:bitişe', 'panelbas', 'alan/bitti'], ['@0:ekrana', 'panelbas', 'blok+'], ['@0:ekrana', 'panelbas', 'tur/command'], ['@0:başlık', 'panelyaz', 'alan/komut', KOMUT], ['@1:ses', 'panelbas', 'blok+'], ['@1:ses', 'panelbas', 'tur/sound'], ['@1:ses', 'panelsec', 'alan/ses', SES], ['@1:özne', 'panelsec', 'alan/hedef', 'subject'],
      ['@2:itibar', 'panelbas', 'blok+'], ['@2:itibar', 'panelbas', 'tur/state'], ['@2:ekle', 'panelsec', 'alan/mod', 'ekle'], ['@2:ekle', 'panelyaz', 'alan/anahtar', 'itibar'], ['@2:on', 'panelyaz', 'alan/deger', '10', 1], ['@2:özne', 'panelsec', 'alan/hedef', 'subject'],
      ['@3', 'panelbas', 'bitti'], ['@3:zombi', 'panelyaz', H(0, 'mesaj'), MZ], ['@3:kemik', 'panelyaz', H(1, 'mesaj'), MK], ['@4:kabul', 'panelbas', 'calistir'], ['@4:kapatıyorum', 'panelkapat'], ['@4:kapatıyorum', 'kamera', ARKA, 1], ['@4:satırlar', 'fare', 'oyun'],
    ]},
    // ---- 4. Yalnız haydut ----
    's4-oyna': {c: ['Görev artık yalnız haydudu tanıyor.', 'Kapat, köylüye dokunma, hayduda düşene kadar vur.', 'Takipçide eski hali duruyorsa günlükten bırak, yeniden kabul et.'], i: [['@1:kapat', 'fare', 'panel:kapat'], ['@1:kapat', 'isaret', 'panel:kapat']]},
    's4-dogru': {c: ['Haydut yakalandı, köylü de güvende!', 'Görev doğru kişiyi saydı.'], i: [['@0', 'kutla', 'oyun'], ['@0', 'fare', 'oyun']]},
    'k4-nbt': {c: [N('Aşağı kaydır, Eşleşen NBT kutusunu bul. Dış zarf, iç zarf, tırnak içinde haydut.')], i: AS('@0:aşağı')},
    's4-varlik': {c: [N('Hedefin varlığı değişmiş. Haydut da bir NPC, varlık kutusunda Mappet NPC seçili olmalı.')], i: PA('@0:varlık')},
    's4-koylu': {c: ['Görev şimdi köylünün peşinde! Tırnağın içine haydudun kimliğini yaz.'], i: PA('@0:tırnağın')},
    's4-tek': {c: [['İçteki zarf doğru, dıştaki eksik. Kimlik satırı State zarfının içinde durur.', 'İçteki zarf doğru, dıştaki eksik. Kimlik satırı steyt zarfının içinde durur.']], i: PA('@0:dıştaki')},
    's4-harf': {c: ['Haydut düştü ama görev onu tanımadı. Zarfların baş harfi büyük, haydut küçük harfle yazılır.'], i: PA('@0:zarfların')},
    's4-bos': {c: [N('Köylüye vuran da görevi bitiriyor. Eşleşen NBT kutusu boş kalmasın.')], i: PA('@0:eşleşen')},
    's4-yazim': {c: ['Yazı yarım kalmış, oyun onu okuyamıyor. Çift tırnaklara ve sondaki iki süslü paranteze bak.'], i: PA('@0:çift')},
    's4-genel': {c: ['Bu yazı kimliğe bakmıyor, köylü de sayılıyor. En içte tırnak içinde haydut olmalı.'], i: PA('@0:en')},
    's4-ver': {c: ['Süzgeç doğru takıldı! Paneli aç, görevi kabul et ve hayduda vur.'], i: PA('@0:paneli')},
    's4-goster': {gosteri: true, kurulum: G4, panel: 'quests/haydut_avi', ortam: O4, c: [
      [...N('Eşleşen NBT kutusuna haydudun kimliğini iki zarfın içinde yazıyorum.'), 0.2], ['Kabul edip kapatıyorum. İki vuruş, haydut yakalandı!', null, 0.6],
    ], i: [
      ['@0:eşleşen', 'panelyaz', H(0, 'nbt'), NBT], ['@1:kabul', 'panelbas', 'calistir'], ['@1:kapatıyorum', 'panelkapat'], ['@1:kapatıyorum', 'kamera', ARKA, 1], ...VUR('@1:iki', 'vur/haydut', 2), ['@1:yakalandı', 'fare', 'oyun'],
    ]},
    // ---- 5. Hangisi nereye? ----
    's5-dogru': {c: ['Beşi de yerinde! İstenen iş, verilen eşya ve üç ayrı an.']},
    's5-ipucu': {c: ['Şunu sor. Bu, oyuncudan istenen bir iş mi, eline geçen bir eşya mı, yoksa bir anda olan bir şey mi?']},
    's5-oldur': {c: ['Bu, oyuncudan istenen iş. İlanda ne yapılacak sorusunun cevabı.']},
    's5-kilic': {c: ['Kılıç bir eşya ve oyuncunun eline geçiyor. Eşya listesi hangi bölümdeydi?']},
    's5-altin': {c: ['Puan çantaya girmez, deftere yazılır. Hangi anda yazılması gerekir?']},
    's5-at': {c: ['At, oyuncu işi üstlendiği an gelmeli. Yolculuk daha başlamadı.']},
    's5-vazgec': {c: ['Burada görev bitmiyor, oyuncu günlükten bırakıyor. O anın da kendi satırı var.']},
    // ---- 6. Soru ----
    's6-dogru': {c: ['Doğru! Oyuncu ilanın bir kopyasını cebinde taşır. Bırakıp yeniden alınca yeni hali gelir.']},
    's6-hemen': {c: ['Panodaki ilanı değiştirdin. Peki oyuncunun cebindeki kâğıt ne oldu?']},
    's6-silinir': {c: ['Silinmez, oyuncu oynamayı sürdürür. Elindeki kâğıtta ne yazdığını düşün.']},
    's6-ipucu': {c: ['Görevi alan oyuncu panoya bakmaz, cebindeki kâğıda bakar.']},
    // ---- 7. Köyü tanı ----
    's7-kuyu': {c: [['Kuyuya hiç uğramadan bitti. kose_kuyu için de bir durum hedefi ekle.', 'Kuyuya hiç uğramadan bitti. Köse kuyu için de bir durum hedefi ekle.']], i: PA('@0:hedefi')},
    's7-baslik': {c: ['Görevin başlığı boş kalmış. Takipçinin ilk satırında o yazacak, bir ad ver.'], i: PA('@0:başlığı')},
    's7-dogru': {c: ['Üç köşe, bir pusula. Tek canavar bile yok!', ['Şimdi paneldeki düğmeyle görevi kabul et, kapat ve köyü dolaş.', null, 6]], i: [['@0', 'kutla', 'oyun'], ['@1:paneldeki', 'fare', 'panel:panelAc']]},
    'k7-ekle': {c: ['Görev listesi boş. Ekle düğmesine bas.'], i: GO('@0:ekle', '+')},
    'k7-ad': {c: [['Kutuya koyu_tani yaz, arada alt çizgi var. Sonra tamam de.', 'Kutuya koyu tani yaz, arada alt çizgi var. Sonra tamam de.']], i: GO('@0:kutuya', 'ad')},
    'k7-baslik': {c: ['Göreve bir başlık ver.'], i: GO('@0:başlık', 'alan/baslik')},
    'k7-aninda': {c: ['Teslim alacak kimse yok, Anında kutusunu işaretle.'], i: GO('@0:anında', 'alan/aninda')},
    'k7-pusula': {c: ['Aşağı kaydır, ödüller bölümüne bir satır ekle ve pusulayı seç.'], i: AS('@0:aşağı')},
    'k7-hedef': {c: ['Şimdi ilk köşe. Hedefler bölümünde durum hedefi ekle düğmesine bas.'], i: AS('@0:hedefler')},
    'k7-kosul': {c: ['Hedefin koşulu boş. Koşulu düzenle düğmesine bas.'], i: AS('@0:koşulu')},
    'k7-blok': {c: ['Ekle düğmesine bas ve türlerden durumu seç.'], i: GO('@0:ekle', 'blok+')},
    'k7-id': {c: [['Durum anahtarına bölgenin yazdığı satırın adını yaz. Kuyununki kose_kuyu.', 'Durum anahtarına bölgenin yazdığı satırın adını yaz. Kuyununki köse kuyu.']], i: GO('@0:durum', 'alan/id')},
    'k7-kiyas': {c: ['Karşılaştırma eşit sıfır duruyor. Büyük eşit seç, değere bir yaz.'], i: GO('@0:büyük', 'alan/kiyas')},
    'k7-ozne': {c: ['Hedef genel duruyor. Bölgeler oyuncunun defterine yazıyor, özneyi seç.'], i: GO('@0:hedef', 'alan/hedef')},
    'k7-mesaj': {c: ['Tamam deyip pencereyi kapat, hedefin mesaj kutusuna ne yapılacağını yaz.'], i: GO('@0:tamam', 'bitti')},
    'k7-iki': {c: ['Kuyu tamam. Aşağıda, aynı yolla batıdaki ev için bir hedef daha ekle.'], i: AS('@0:aşağıda')},
    'k7-uc': {c: ['Bir köşe kaldı. Doğudaki ev için de bir durum hedefi ekle.'], i: AS('@0:doğudaki')},
    'k7-son': {c: ['Üç hedef de duruyor. Mesajların dolu olduğuna bak, sonra paneli kapat.'], i: GO('@0:paneli', 'kapat')},
    's7-yok': {c: [['Listede henüz görev yok. Paneli aç, ekle düğmesiyle koyu_tani görevini oluştur.', 'Listede henüz görev yok. Paneli aç, ekle düğmesiyle koyu tani görevini oluştur.']], i: PA('@0:paneli')},
    's7-ad': {c: [['Görev var ama kimliği tutmuyor. Tam olarak koyu_tani yaz, noktalı i ile.', 'Görev var ama kimliği tutmuyor. Tam olarak koyu tani yaz, noktalı i ile.']], i: PA('@0:tam')},
    's7-sifir': {c: ['Sıfır yazılı koşul, uğramadan da tutuyor. Değere bir yaz.'], i: PA('@0:değere')},
    's7-eksik': {c: ['Pusula erken geldi, oyuncu üç yere de uğramadı. Kuyu, batı ve doğu için birer koşul gerekli.'], i: PA('@0:kuyu')},
    's7-aninda': {c: ['Üç köşe gezildi ama görev teslim edilmeyi bekliyor. Anında kutusunu işaretle.'], i: PA('@0:anında')},
    's7-hedefsiz': {c: ['Görev listede. Başlığını, Anında kutusunu ve pusulasını ayarla. Sonra her köşe için bir durum hedefi ekle.'], i: PA('@0:her')},
    's7-bos': {c: ['Bir hedefin koşulu boş kalmış, hiç tutmuyor. İçine durum bloğu koy.'], i: PA('@0:içine')},
    's7-genel': {c: ['Koşul sunucunun defterine bakıyor. Bölgeler oyuncununkine yazıyor, hedefi özne yap.'], i: PA('@0:hedefi')},
    's7-kiyas': {c: ['Oyuncu uğradı ama koşul tutmadı. Karşılaştırmayı büyük eşit, değeri bir yap.'], i: PA('@0:karşılaştırmayı')},
    's7-anahtar': {c: ['Üç yere uğrandı, görev bitmedi. Durum anahtarları soldaki adlarla harfi harfine aynı olmalı.'], i: PA('@0:durum')},
    's7-pusula': {c: ['Görev bitti ama pusula gelmedi. Ödüller bölümüne bir pusula koy.'], i: PA('@0:ödüller')},
    's7-mesaj': {c: ['Görev çalışıyor! Ama takipçide boş satır var, her hedefin mesajını yaz.'], i: PA('@0:her')},
    's7-goster': {gosteri: true, kurulum: G7, panel: 'quests', ortam: O7, c: [
      ['Görevi açıyorum. Başlık, açıklama, Anında ve ödül olarak pusula.', null, 0.2], ['İlk köşe kuyu. Durum hedefi, koşulu, bloğu ve mesajı.', null, 0.2], ['Batıdaki ev için aynısı.', null, 0.2], ['Doğudaki ev için de.', null, 0.2], ['Kabul edip kapatıyorum. Üç satır, üç köşe!', null, 0.6],
    ], i: [
      ['@0:görevi', 'panelbas', '+'], ['@0:görevi', 'panelyaz', 'ad', 'koyu_tani'], ['@0:açıyorum', 'panelbas', 'tamam'], ['@0:başlık', 'panelyaz', 'alan/baslik', PUSULA.baslik], ['@0:açıklama', 'panelyaz', 'alan/oyku', PUSULA.oyku], ['@0:anında', 'panelbas', 'alan/aninda'], ['@0:ödül', 'panelbas', 'oduller+'], ['@0:pusula', 'panelsec', 'oduller/0/id', 'compass'],
      ...HEDEF(0, 'kose_kuyu', 'Kuyuya uğra', '@1:durum', '@1:koşulu', '@1:bloğu', '@1:mesajı'), ...HEDEF(1, 'kose_bati', 'Batıdaki eve uğra', '@2:batıdaki', '@2:batıdaki', '@2:ev', '@2:aynısı'), ...HEDEF(2, 'kose_dogu', 'Doğudaki eve uğra', '@3:doğudaki', '@3:doğudaki', '@3:ev', '@3:de'),
      ['@4:kabul', 'panelbas', 'calistir'], ['@4:kapatıyorum', 'panelkapat'], ['@4:kapatıyorum', 'kamera', GENIS, 1], ['@4:üç', 'fare', 'oyun'],
    ]},
    's8-dogru': {c: ['İlk görevin gerçek oyunda da çalışıyor! Köyde artık yapılacak iş var.']},
  },
  dene: {
    1: [
      ['k1-ekle', [IPUCU]], ['s1-yok', [KAPAT, ['sohbet', 'selam']]], ['k1-ad', [AC, ['bas', '+'], IPUCU]], ['k1-baslik', [yaz('ad', 'koruyucu'), ['bas', 'tamam'], IPUCU]], ['k1-hedef', [yaz('alan/baslik', 'Köyün Koruyucusu'), IPUCU]], ['s1-hedef', [KAPAT]], ['k1-varlik', [AC, ['bas', 'hedef+/oldur'], IPUCU]], ['s1-secim', [yaz(H(0, 'n'), '3'), KAPAT]],
      ['k1-sayi', [AC, sec(H(0, 'varlik'), 'minecraft:zombie'), yaz(H(0, 'n'), '0'), IPUCU]], ['s1-sifir', [KAPAT]], ['s1-varlik', [AC, sec(H(0, 'varlik'), 'minecraft:skeleton'), yaz(H(0, 'n'), '3'), KAPAT]], ['s1-cok', [AC, sec(H(0, 'varlik'), 'minecraft:zombie'), yaz(H(0, 'n'), '5'), KAPAT]], ['s1-az', [AC, yaz(H(0, 'n'), '1'), KAPAT]],
      ['s1-baslik', [AC, yaz(H(0, 'n'), '3'), yaz('alan/baslik', ''), KAPAT]], ['k-kabul', [AC, yaz('alan/baslik', 'Köyün Koruyucusu'), IPUCU]], ['s1-ver', [KAPAT]], ['s1-tur', [AC, ['bas', 'hedef/0/sil'], ['bas', 'hedef+/topla'], KAPAT]], ['k-panel', [['bas', 'bastan'], KAPAT, IPUCU]], ['s1-ad', [AC, ...KAYIT('Koruyucu'), KAPAT]],
      ['s1-eski', [AC, ...KAYIT('koruyucu'), yaz('alan/baslik', 'Bekçi'), ['bas', 'hedef+/oldur'], sec(H(0, 'varlik'), 'minecraft:zombie'), KABUL]], ['k-kapat', [yaz(H(0, 'n'), '3'), IPUCU]], ['s1-oyna', [KAPAT]], ['k-oyna', [IPUCU]], ['s1-dogru', [COZUM]],
    ],
    2: [
      ['k2-kemik', [IPUCU]], ['k2-esya', [['bas', 'hedef+/topla'], IPUCU]], ['s2-esya', [KAPAT]], ['k2-sayi', [AC, sec(H(1, 'esya/id'), 'bone'), IPUCU]], ['s2-sayi', [KAPAT]], ['k2-odul', [AC, yaz(H(1, 'esya/n'), '5'), IPUCU]], ['s2-aninda', [KAPAT]], ['s2-odul', [AC, ['bas', 'alan/aninda'], KAPAT]], ['k2-kilic', [AC, ['bas', 'oduller+'], IPUCU]],
      ['s2-baska', [sec('oduller/0/id', 'diamond_sword'), KAPAT]], ['k2-aninda', [AC, sec('oduller/0/id', 'iron_sword'), ['bas', 'alan/aninda'], IPUCU]], ['k-kabul', [['bas', 'alan/aninda'], IPUCU]], ['s2-al', [KAPAT]], ['s2-suruyor', [AC, yaz(H(0, 'n'), '10'), KAPAT]], ['s2-zombi', [AC, ['bas', 'hedef/0/sil'], KAPAT]],
      ['s2-yok', [['bas', 'bastan'], ['bas', 'alan/aninda'], KAPAT]], ['s2-oyna', [AC, ['bas', 'hedef+/topla'], sec(H(1, 'esya/id'), 'bone'), yaz(H(1, 'esya/n'), '5'), ['bas', 'oduller+'], sec('oduller/0/id', 'iron_sword'), KABUL]], ['s2-dogru', [COZUM]],
    ],
    3: [
      ['k3-bitti', [IPUCU]], ['k3-durum', [['bas', 'alan/bitti'], IPUCU]], ['k3-mod', [['bas', 'blok+'], ['bas', 'tur/state'], IPUCU]], ['k3-anahtar', [sec('alan/mod', 'ekle'), IPUCU]], ['k3-deger', [yaz('alan/anahtar', 'itibar'), IPUCU]], ['k3-hedef', [yaz('alan/deger', '10'), IPUCU]], ['s3-genel', [BIT, KAPAT]],
      ['k3-ses', [AC, ['bas', 'alan/bitti'], ['bas', 'blok/0'], sec('alan/hedef', 'subject'), IPUCU]], ['s3-ses', [BIT, KAPAT]], ['k3-sec', [AC, ['bas', 'alan/bitti'], ['bas', 'blok+'], ['bas', 'tur/sound'], IPUCU]], ['s3-sessiz', [BIT, KAPAT]], ['k3-mesaj', [AC, ['bas', 'alan/bitti'], ['bas', 'blok/1'], sec('alan/ses', 'block.note.bell'), sec('alan/hedef', 'subject'), IPUCU]],
      ['s3-mesaj', [BIT, KAPAT]], ['s3-satir', [AC, yaz(H(1, 'mesaj'), 'Kemik: ${count}/${total}'), KAPAT]], ['s3-suslu', [AC, yaz(H(0, 'mesaj'), 'Zombi: $count/$total'), KAPAT]], ['k-kabul', [AC, yaz(H(0, 'mesaj'), 'Zombi: ${count}/${total}'), IPUCU]], ['s3-ver', [KAPAT]], ['s3-bitmedi', [AC, ['bas', 'alan/aninda'], KAPAT]],
      ['s3-deger', [AC, ['bas', 'alan/aninda'], ['bas', 'alan/bitti'], ['bas', 'blok/0'], yaz('alan/deger', '1'), BIT, KAPAT]], ['s3-anahtar', [AC, ['bas', 'alan/bitti'], ['bas', 'blok/0'], yaz('alan/deger', '10'), yaz('alan/anahtar', 'puan'), BIT, KAPAT]], ['s3-durum', [AC, ['bas', 'alan/bitti'], ['bas', 'blok/0'], ['bas', 'kaldir'], BIT, KAPAT]],
      ['s3-olay', [AC, ['bas', 'alan/kabul'], ['bas', 'blok+'], ['bas', 'tur/state'], BIT, KAPAT]], ['s3-ekle', [AC, ['bas', 'alan/kabul'], ['bas', 'blok/0'], ['bas', 'kaldir'], BIT, ['bas', 'alan/bitti'], ['bas', 'blok+'], ['bas', 'tur/state'], sec('alan/mod', 'ayarla'), yaz('alan/anahtar', 'itibar'), yaz('alan/deger', '10'), sec('alan/hedef', 'subject'), BIT, KABUL]], ['s3-oyna', [['bas', 'alan/bitti'], ['bas', 'blok/1'], sec('alan/mod', 'ekle'), BIT, KAPAT]], ['s3-dogru', [COZUM]],
    ],
    4: [
      ['k4-nbt', [IPUCU]], ['s4-harf', [yaz(H(0, 'nbt'), '{State:{Id:"Haydut"}}'), KAPAT]], ['s4-tek', [AC, yaz(H(0, 'nbt'), '{Id:"haydut"}'), KAPAT]], ['s4-koylu', [AC, yaz(H(0, 'nbt'), '{State:{Id:"koylu"}}'), KAPAT]], ['s4-yazim', [AC, yaz(H(0, 'nbt'), '{State:{Id:"haydut"}'), KAPAT]], ['s4-genel', [AC, yaz(H(0, 'nbt'), '{State:{}}'), KAPAT]], ['s4-bos', [AC, yaz(H(0, 'nbt'), ''), KAPAT]],
      ['k-kabul', [AC, yaz(H(0, 'nbt'), NBT), IPUCU]], ['s4-ver', [KAPAT]], ['s4-varlik', [AC, sec(H(0, 'varlik'), 'minecraft:zombie'), KAPAT]], ['s4-oyna', [AC, sec(H(0, 'varlik'), 'mappet:npc'), KABUL]], ['k4-oyna', [KAPAT, IPUCU]], ['s4-dogru', [COZUM]],
    ],
    6: [['s6-ipucu', [IPUCU]], ['s6-hemen', 1], ['s6-silinir', 2], ['s6-dogru', 0]],
    7: [
      ['k7-ekle', [IPUCU]], ['s7-yok', [KAPAT, ['sohbet', 'selam']]], ['k7-ad', [AC, ['bas', '+'], IPUCU]], ['s7-hedefsiz', [yaz('ad', 'koyu_tani'), ['bas', 'tamam']]], ['k7-baslik', [IPUCU]], ['k7-aninda', [yaz('alan/baslik', 'Köyü Tanı'), IPUCU]], ['k7-pusula', [['bas', 'alan/aninda'], IPUCU]], ['k7-hedef', [['bas', 'oduller+'], sec('oduller/0/id', 'compass'), IPUCU]], ['k7-kosul', [['bas', 'hedef+/durum'], IPUCU]],
      ['s7-bos', [KAPAT]], ['k7-blok', [AC, ['bas', H(0, 'kosul')], IPUCU]], ['k7-id', [['bas', 'blok+'], ['bas', 'tur/state'], IPUCU]], ['k7-kiyas', [yaz('alan/id', 'kose_kuyu'), IPUCU]], ['k7-ozne', [sec('alan/kiyas', '>='), yaz('alan/deger', '1'), IPUCU]], ['s7-genel', [BIT, KAPAT]],
      ['k7-mesaj', [AC, ['bas', H(0, 'kosul')], ['bas', 'blok/0'], sec('alan/hedef', 'subject'), IPUCU]], ['k7-iki', [BIT, yaz(H(0, 'mesaj'), 'Kuyuya uğra'), IPUCU]], ['s7-eksik', [KAPAT]], ['k7-uc', [AC, ...KOSE(1, 'kose_bati', 'Batıya uğra'), IPUCU]], ['s7-anahtar', [...KOSE(2, 'dogu_evi', 'Doğuya uğra'), KAPAT]],
      ['s7-aninda', [AC, ['bas', H(2, 'kosul')], ['bas', 'blok/0'], yaz('alan/id', 'kose_dogu'), BIT, ['bas', 'alan/aninda'], KAPAT]], ['s7-pusula', [AC, ['bas', 'alan/aninda'], sec('oduller/0/id', 'bread'), KAPAT]], ['s7-kiyas', [AC, sec('oduller/0/id', 'compass'), ['bas', H(0, 'kosul')], ['bas', 'blok/0'], sec('alan/kiyas', '=='), yaz('alan/deger', '0'), BIT, KAPAT]],
      ['s7-sifir', [AC, ['bas', H(0, 'kosul')], ['bas', 'blok/0'], sec('alan/kiyas', '>='), BIT, ['bas', H(1, 'kosul')], ['bas', 'blok/0'], yaz('alan/deger', '0'), BIT, ['bas', H(2, 'kosul')], ['bas', 'blok/0'], yaz('alan/deger', '0'), BIT, KAPAT]],
      ['s7-ad', [['bas', 'bastan'], ...KAYIT('koyu_tanı'), KAPAT]], ['s7-mesaj', [AC, ...KAYIT('koyu_tani'), ['bas', 'alan/aninda'], ['bas', 'oduller+'], sec('oduller/0/id', 'compass'), ...KOSE(0, 'kose_kuyu', 'Kuyuya uğra'), ...KOSE(1, 'kose_bati', 'Batıya uğra'), ...KOSE(2, 'kose_dogu', ''), KAPAT]], ['k7-son', [AC, yaz('alan/baslik', 'Köyü Tanı'), yaz(H(2, 'mesaj'), 'Doğuya uğra'), IPUCU]], ['s7-baslik', [yaz('alan/baslik', ''), KAPAT]], ['s7-dogru', [AC, yaz('alan/baslik', 'Köyü Tanı'), KAPAT]],
    ],
  },
});
