// 99. ders: panelden veri almak. Pencere oyuncunun evinde, sunucuya yalnız mektup gelir: zarfın üstü getLast, içi getData. Gösterilerin örnekleri: pizza siparişi, zıplatma şakası. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/getLast/g, 'getlast'], [/getData/g, 'getdeyta'], [/stringify/g, 'stringifay'], [/\bindex\b/g, 'indeks'], [/\btrue\b/g, 'tru'], [/\bfalse\b/g, 'fols'], [/\breturn\b/g, 'ritörn'], [/Enter/g, 'entır'], [/Esc/g, 'esk'], [/\bmain\b/g, 'meyn']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], BL = (bas, ...ic) => [bas, '{', ...IC(ic), '}'], ALT = (...l) => l.flatMap((f, i) => (i ? ['', ...f] : f));
const RENK = 'var RENK = ["Kırmızı", "Mavi", "Yeşil"];', KODT = 'var KOD = ["§c", "§9", "§a"];', P = 'var p = c.getSubject();', CTX = 'var ctx = p.getUIContext();', VERI = 'var veri = ctx.getData();', UI = 'var ui = mappet.createUI(c, "handler").background();', AC = 'p.openUI(ui);', ACT = 'p.openUI(ui, true);';
const ANA = ({d, tus, ad = '"Kartallar"', renk = '0', dugme, ac = AC} = {}) => F('main(c)', P, ...(d ? ['var d = p.getStates();'] : []), UI, 'var form = ui.column(5);', '', ...(tus ? ['ui.getCurrent().keybind(28, "kur", "Kur");'] : []), 'form.getCurrent().rxy(0.5, 0.12).w(160).anchor(0.5, 0);', 'form.label("§lKlan kur").h(12);', `form.textbox(${ad}, 16).id("ad").h(18);`, `form.stringList(RENK, ${renk}).id("renk").h(48);`, ...(dugme ? [`form.button("${dugme}").id("kur").h(18);`] : []), '', ac);
const KAPAN = (...l) => BL('if (ctx.isClosed())', ...l, 'return;'), EL = (...g) => F('handler(c)', P, CTX, ...g), GOVDE = (...g) => EL('', ...KAPAN(), '', ...g);
// 1: mektuplar
const LAST = 'p.send("§7Değişen: §f" + ctx.getLast());', DATA = 'p.send("§7Veri: §f" + ctx.getData().stringify());', K1 = (...g) => ALT([RENK], ANA(), GOVDE(...g)), B1 = K1(''), C1 = K1(LAST, DATA);
// 4: ne zaman, neyle
const KURSA = 'if (ctx.getLast() === "kur")', AD = 'var ad = veri.getString("ad");', SIRA = 'var renk = veri.getInt("renk.index");', KURDU = 'p.send("Klan kuruldu: " + KOD[renk] + ad);', K4 = (...g) => ALT([RENK, KODT], ANA({dugme: 'Kur'}), GOVDE(...g)), B4 = K4('var ad = ctx.getLast();', '', 'p.send("Klan kuruldu: " + ad);'), C4 = K4(...BL(KURSA, VERI, AD, SIRA, '', KURDU));
// 5: dokunmadan
const K5 = (ac, o) => ALT([RENK, KODT], ANA({tus: 1, dugme: 'Kur (Enter)', ac, ...o}), GOVDE(...BL('if (ctx.getLast() === "kur" || ctx.getHotkey() === "kur")', VERI, '', 'p.send("Klan kuruldu: " + KOD[veri.getInt("renk.index")] + veri.getString("ad"));'))), B5 = K5(AC), C5 = K5(ACT);
// 6: kimin için
const NOT = 'p.getStates().setString("odul_hedef", hedef.getName());', OKU = 'var ad = p.getStates().getString("odul_hedef");', BUL = 'var hedef = c.getServer().getPlayer(ad);', YOKSA = BL('if (!hedef)', 'p.send("§c" + ad + " oyunda değil");', 'return;'), VER = 'hedef.giveItem(mappet.createItem("minecraft:diamond", 5));', ALDI = 'p.send("§a" + ad + " ödülünü aldı");';
const HEDEFLI = (komut, ...g) => F('main(c)', P, 'var parca = String(c.getValue("message")).split(" ");', 'var hedef = c.getServer().getPlayer(parca[1] || "");', '', ...BL(`if (parca[0] !== "${komut}" || !hedef)`, 'return;'), '', ...g);
const K6 = (not, ...g) => ALT(HEDEFLI('!odul', not, '', UI, 'var kutu = ui.column(5);', '', 'kutu.getCurrent().rxy(0.5, 0.35).w(160).anchor(0.5, 0);', 'kutu.label("Ödül: §l" + hedef.getName()).h(12);', 'kutu.button("5 elmas ver").id("ver").h(18);', '', AC), GOVDE(...BL('if (ctx.getLast() === "ver")', ...g))), B6 = K6('', ''), G6 = [OKU, BUL, '', ...YOKSA, '', VER, ALDI], C6 = K6(NOT, ...G6);
// 7: taslak
const TAD = 'd.getString("taslak_ad")', TRENK = 'd.getNumber("taslak_renk")', SAD = 'p.getStates().setString("taslak_ad", veri.getString("ad"));', SRENK = 'p.getStates().setNumber("taslak_renk", veri.getInt("renk.index"));', K7 = (o, ...g) => ALT([RENK], ANA({d: 1, ad: '""', ...o}), EL(VERI, '', ...KAPAN(...g))), B7 = K7({}), TAM = {ad: TAD, renk: TRENK, ac: ACT}, C7 = K7(TAM, SAD, SRENK);
export const KONTROL = {1: [B1, C1], 4: [B4, C4], 5: [B5, C5], 6: [B6, C6], 7: [B7, C7]};
// ---- Gösterilerin örnekleri: form sağda durur, sohbet açıkta kalır ----
const BOY = 'var BOY = ["Küçük", "Orta", "Büyük"];', PIZZA = ({d, isim = '"Efe"', liste = 1, dugme} = {}) => F('main(c)', P, ...(d ? ['var d = p.getStates();'] : []), 'var ui = mappet.createUI(c, "handler");', 'var form = ui.column(5);', '', `form.getCurrent().rxy(0.8, ${liste ? 0.06 : 0.36}).w(100).anchor(0.5, 0);`, 'form.label(" §lPizza").background(0xaa000000).h(12);', `form.textbox(${isim}, 16).id("isim").h(18);`, ...(liste ? ['form.stringList(BOY, 0).background().id("boy").h(48);'] : []), ...(dugme ? ['form.button("Sipariş ver").id("ver").h(18);'] : []), '', AC);
const D1 = ALT([BOY], PIZZA(), GOVDE('')), D3 = ALT([BOY], PIZZA(), GOVDE(VERI, '', 'p.send("§7Boyun sırası: §f" + veri.getInt("boy"));')), D4S = 'p.send("Sipariş: " + ctx.getLast());', D4 = ALT([BOY, 'var FIYAT = [50, 80, 110];'], PIZZA({dugme: 1}), GOVDE(D4S)), D4B = ALT([BOY, 'var FIYAT = [50, 80, 110];'], PIZZA({dugme: 1}), GOVDE(...BL('if (ctx.getLast() === "ver")', VERI, 'var isim = veri.getString("isim");', 'var boy = veri.getInt("boy");', '', 'p.send("§6" + isim + ": " + FIYAT[boy] + " altın");'))), D7 = ALT(PIZZA({d: 1, isim: '""', liste: 0}), EL(VERI, '', ...KAPAN()));
const D6 = ALT(HEDEFLI('!zipla', 'var ui = mappet.createUI(c, "handler");', 'var kutu = ui.column(5);', '', 'kutu.getCurrent().rxy(0.8, 0.4).w(90).anchor(0.5, 0);', 'kutu.button("Zıplat").id("zipla").h(18);', '', AC), GOVDE(...BL('if (ctx.getLast() === "zipla")', 'hedef.setMotion(0, 0.9, 0);')));
// ---- Dünyalar ----
const O6 = {tetik: 'sohbet', mesaj: '!odul Ece', oyuncular: ['Ece', 'Kaan'], defterGoster: true}, O7 = {defterGoster: true}, OE = {kontrol: ['paket'], paketler: [["Enter'a bas", {}, 'kur']]}, OZ = {tetik: 'sohbet', mesaj: '!zipla Ece', oyuncular: [{ad: 'Ece', x: 1, z: 5, yaw: 180}], defterGoster: true}, OZOM = {defterGoster: true, varliklar: [['zombie', 0.5, 4.6, {yaw: 180}], ['villager', 3.4, 9]]};
// ---- Tahta: x artı sol, x eksi sağ taraftır ----
const D_ = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; }, BOS = [...D_('air', -14, 64, -4, 14, 74, 24), ...D_('grass', -9, 63, -3, 9, 63, 16)];
const EV = (x, renk) => [...D_('planks', x, 64, 10, x + 3, 66, 10), ...D_('planks', x, 64, 8, x, 66, 10), ...D_('planks', x + 3, 64, 8, x + 3, 66, 10), ...D_('wool', x, 67, 8, x + 3, 67, 10, renk), ['glowstone', x + 1, 66, 9]], EVLER = [...BOS, ...EV(3, 11), ...EV(-6, 14), ...D_('gravel', -5, 63, 6, 5, 63, 6)];
const B = (y, yazi, r, an, son, punto = 130) => ({t: 'buyuk', x: 0, w: 1920, y, yazi, punto, r, an, ...(son ? {son} : {})}), ALTA = (y, l, punto) => l.map(([yazi, r, an], i) => B(y, yazi, r, an, l[i + 1]?.[2], punto)), KART = (x, y, w, yazi, r, an, son, punto = 76) => ({t: 'kod', x, y, w, punto, r, an, satirlar: [yazi].flat(), ...(son ? {son} : {})}), KAGIT = (x, y, w, baslik, isler, an) => ({t: 'kagit', x, y, w, baslik, isler, gir: an, goster: an});
const OYUN = (y, h, ad, o) => ({t: 'oyun', x: 310, y, w: 1300, h, ad, gir: 2, olcek: 0.62, bak: [[0, 0.5, 0.8, 0, 8, 1.9]], ...o}), TOP = (an, x, y, z, n = 14, d = 0.4, ad = 'happyVillager') => [an, ad, x, y, z, n, d, 0], KOYLU = (x, z, ad, o) => ({tur: 'villager', x, z, yon: 180, ad, ...o}), KISI = (x, z, ad, o) => ({tur: 'player', x, z, yon: 180, ad, ...o});
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], SOH = (z) => [z, 'fare', 'sohbet'], GOR = (z) => [z, 'fare', 'gorev'], DEFT = (z) => [z, 'fare', 'defter'], BAS = (z, yol) => [z, 'panelbas', yol], UB = (z, id) => BAS(z, 'ui/' + id), ESC = (z) => BAS(z, 'ui-kapat'), YAZ = (z, id, metin, sil = 0) => [z, 'panelyaz', 'ui/' + id, metin, sil], CAL = (z) => [z, 'tikla', 'calistir'], IPU = [['ipucu']], G = '        ';
/** Denenecek yanlışların kısa yazılışı */
const T4 = (ic, soru = KURSA) => K4(...BL(soru, ...ic)), IKAME = (l, a, b) => l.join('\n').replaceAll(a, () => b).split('\n');
/** Bir fonksiyonun içinde geçiyor */
const ICI = (f, x) => `function ${f}\\([^)]*\\)\\s*\\{(?:(?!\\n\\})[\\s\\S])*?(?:${x})`, KAPALI = '\\{(?:(?!\\}|return)[\\s\\S])*?';

export default ders(oku({
  slug: 'panelden-veri', no: 99, seviye: 'zor', baslik: 'Panelden veri almak',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 4, kod: C4, duzen: 'oyun', on: 0.9, art: 1, c: [
      'Bir klan kurma formu. Adını Kurtlar yazıyorum, rengi de yeşil olsun.',
      ['Kur! Adı da rengi de formdan geldi, klan hazır.', null, 0.4],
    ], i: [CAL(4), YAZ('@0:kurtlar', 'ad', 'Kurtlar', 9), UB('@0:yeşil', 'renk/2'), UB('@1', 'kur'), ESC('@1:adı'), SOH('@1:formdan'), ['@1:klan', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 7, kod: C7, ortam: OZOM, duzen: 'oyun', on: 0.7, art: 1.2, c: [
      'Bu formda ise tam yazarken bir zombi geldi. Pencereyi kapatıp kaçıyorum!',
      ['Dönüp yeniden açtım. Yazdığım da, seçtiğim renk de duruyor. İkisini de sen yapacaksın.', null, 0.4],
    ], i: [CAL(4), YAZ('@0:yazarken-20', 'ad', 'Aslanlar'), UB('@0:zombi', 'renk/1'), ESC('@0:kapatıp+10'), CAL('@1'), ['@1:yazdığım', 'fare', 'panel:ui/ad'], ['@1:seçtiğim', 'fare', 'panel:ui/renk/1'], ['@1:ikisini', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste formdan bir ad okudun. O ad oyuncunun klavyesinden sana nasıl geldi, hiç düşündün mü?',
      'Bugün gelen mektupları izleyecek, içindekini doğru türde okuyacaksın. Pencereyi kimin için açtığını hatırlayacak, yarım kalan yazıyı saklayacaksın.',
    ], perde: {gorsel: GIRIS(99, 'Zor', 'Panelden veri almak', [['Mektuplar ne zaman gelir?', '@1:mektupları'], ['Her değer doğru türde', '@1:içindekini'], ['Pencere kimin için açıldı?', '@1:pencereyi'], ['Yarım kalan yazı kaybolmasın', '@1:yarım']])}},
    // ---- 1: mektup ----
    {ad: 'mektup', kisim: 'anlat', bolum: 'Pencereden mektup var', gosteri: true, adim: 1, kod: B1, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Açtığın pencere oyuncunun evinde durur. Sunucu başka bir evdedir, içini göremez.',
      'Oyuncu bir şeye dokununca, postacı sunucuya küçük bir mektup götürür.',
      'Zarfın üstünde tek bir ad yazar, son dokunulan parçanın adı.',
      'Zarfın içinde ise formun tamamı durur. İkisini karıştırmak, panel yazarken en çok yapılan hatadır.',
    ], perde: {gorsel: [
      OYUN(30, 660, 'İki ev', {gizle: '@2-6', canlilar: [KISI(4.6, 7, 'Oyuncu', {salla: ['@0:oyuncunun', '@1:dokununca']}), KOYLU(-4, 7, 'Sunucu', {salla: ['@0:sunucu', '@1:götürür']}), KOYLU(2.6, 6.2, 'Postacı', {el: 'paper', yol: [[0, 2.6, 6.2], ['@1:postacı', 2.6, 6.2], ['@1:götürür', -2.4, 6.2]]})], ek: [[0, EVLER]], parcacik: [TOP('@1:dokununca', 4.6, 66.2, 6.8), TOP('@1:götürür+8', -3, 66, 6.4, 18)]}),
      ...ALTA(780, [['Pencere oyuncunun evinde', 'mavi', 8], ['Sunucu içini göremez', 'pembe', '@0:sunucu'], ['Her dokunuşta bir mektup', 'yesil', '@1:postacı']]).map((x, i) => (i === 2 ? {...x, son: '@2-6'} : x)),
      KAGIT(330, 90, 560, 'Zarfın üstü', [['renk', '@2:tek']], '@2'), KAGIT(1030, 90, 600, 'Zarfın içi', [['ad: Kartallar', '@3:tamamı'], ['renk: Mavi', '@3:tamamı+10'], ['renk.index: 1', '@3:tamamı+20']], '@3'),
      KART(330, 560, 560, 'getLast()', 'sari', '@2:son', undefined, 84), KART(1030, 560, 600, 'getData()', 'mor', '@3:formun', undefined, 84), B(800, 'Üstünde ad, içinde form', 'yesil', '@3:ikisini'),
    ]}},
    {ad: 'izle', gosteri: true, adim: 1, kod: D1, duzen: 'esit', on: 0.5, art: 1.1, c: [
      'Bu benim pizza formum. Kapanış sorusunun altına iki satır yazıyorum. Biri zarfın üstünü yollar.',
      ['Öteki zarfın içini. İçi bir kutudur, stringify onu yazıya çevirir.', null, 0.2],
      ['Çalıştırıp büyük boyu seçiyorum. Zarfın üstünde yalnız boy yazıyor.', null, 0.2],
      ['İçinde isim de var! Oysa o kutuya hiç dokunmadım.', null, 0.2],
    ], i: [['@0:kapanış', 'fare', '22:isClosed'], ['@0:iki', 'yaz', 27, '    p.send("§eZarfın üstü: §f" + ctx.getLast());'], ['@1', 'ekle', 27, '    p.send("§bİçi: §f" + ctx.getData().stringify());'], CAL('@2'), UB('@2:büyük+16', 'boy/2'), SOH('@2:zarfın'), ['@3:isim', 'isaret', 'sohbet', '@son'], ['@3:hiç', 'fare', 'panel:ui/isim']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Kapanış sorusunun altına aynı iki satırı yaz. Birinin başında Değişen, ötekinin başında Veri yazsın.',
      'Çalıştırınca listeden bir renk seç, sonra kutuya hızlıca bir ad yaz. Haber ne zaman geliyor, izle.',
    ], i: [['@0:kapanış', 'isaret', '22:if (ctx.isClosed())', '@1'], GOR('@0:değişen'), ['@1', 'fare', 'calistir']]},
    // ---- 2: soru ----
    {ad: 'soru2', bolum: 'Neden bekledi?', soru: 2, duzen: 'soru', c: ['Renk seçince haber hemen geldi. Kutuya Aslan yazınca ise beş harf için tek haber geldi. Sence neden?']},
    // ---- 3: türler ----
    {ad: 'turler', bolum: 'Doğru gişeye git', gosteri: true, adim: 4, kod: B4, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Mektuptaki her değerin bir türü var. Postanede dört gişe düşün. Yazı, tam sayı, virgüllü sayı, bir de açık mı kapalı mı.',
      'Elinde bir yazı var, ama sayı gişesine gittin. Memur kızmaz, sana gülümseyip sıfır uzatır.',
      'Hata görmezsin, yalnız sonuç hep sıfır çıkar. Her değeri kendi gişesinde oku.',
    ], perde: {gorsel: [
      OYUN(30, 560, 'Postane', {bak: [[0, 0.5, 0.6, 0, 8, 1.9]], canlilar: [[5, 'Yazı', '@0:yazı', []], [2, 'Tam sayı', '@0:tam', ['@1:memur', '@1:uzatır']], [-1, 'Virgüllü', '@0:virgüllü', []], [-4, 'Açık mı?', '@0:açık', []]].map(([x, ad, an, ek]) => KOYLU(x, 7, ad, {salla: [an, ...ek]})).concat(KISI(6.6, 3.4, 'Sen', {yon: 0, el: 'paper', yol: [[0, 6.6, 3.4], ['@1:elinde', 6.6, 3.4], ['@1:gişesine', 2, 4.4], ['@2:her', 2, 4.4], ['@2:kendi', 5, 4.4]]})), ek: [[0, [...BOS, ...D_('planks', -5, 64, 6, 6, 64, 6), ...[[5, 11], [2, 14], [-1, 10], [-4, 13]].flatMap(([x, r]) => D_('wool', x - 1, 64, 9, x + 1, 67, 9, r))]]], parcacik: [TOP('@1:sıfır', 2, 65.6, 5.6, 10, 0.3, 'cloud'), TOP('@2:gişesinde', 5, 65.6, 5.6, 20, 0.5)]}),
      ...[['getString', 'mavi', '@0:yazı'], ['getInt', 'pembe', '@0:tam'], ['getDouble', 'mor', '@0:virgüllü'], ['getBoolean', 'yesil', '@0:açık']].map(([yazi, r, an], i) => KART(230 + i * 370, 630, 350, yazi, r, an, undefined, 48)),
      ...ALTA(820, [['Her değerin bir türü var', 'mavi', 8], ['Yazıyı sayı gişesine verdin', 'turuncu', '@1'], ['Cevap: 0', 'pembe', '@1:sıfır'], ['Hata yok, ama sonuç sıfır', 'pembe', '@2'], ['Her değer kendi gişesinde', 'yesil', '@2:her']]).map((x, i) => (i ? x : {...x, son: '@0:yazı-8'})),
    ]}},
    {ad: 'liste', gosteri: true, adim: 4, kod: D3, duzen: 'esit', on: 0.5, art: 1, c: [
      'Pizza formunda boyun sırasını okuyorum. Büyüğü seçtim, sıfır yazdı!',
      ['Çünkü liste iki değer yollar. Boy adıyla seçtiğin yazı gelir. Sırası ise boy, nokta, index adıyla.', null, 0.2],
      ['Adını düzeltip bir daha seçiyorum. İki! Sıra sıfırdan başlar, büyük sonuncu.', null, 0.2],
    ], i: [CAL('@0'), UB('@0:büyüğü', 'boy/2'), SOH('@0:sıfır'), ['@1:boy', 'fare', '29:"boy"'], ['@1:index-20', 'degistir', 29, '"boy"', '"boy.index"'], CAL('@2'), UB('@2:daha+10', 'boy/2'), SOH('@2:iki')]},
    {ad: 'sira3', gorev: 3, duzen: 'soru', c: ['Sıra sende. Altı değer, dört gişe var. Her değeri kendi gişesine taşı. Takılırsan sor, bunun içinde ne taşınıyor?'], i: [['@0:altı', 'fare', 'parca-0'], ['@0:altı', 'isaret', 'parca-0'], ['@0:gişesine', 'fare', 'kutu-0']]},
    // ---- 4: ne zaman, neyle ----
    {ad: 'bozuk4', bolum: 'Ne zaman, neyle?', gosteri: true, adim: 4, kod: B4, ortam: {sira: 2}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Klan formuna döndük. Adı Aslan yapıp Kur’a basıyorum.',
      ['İki klan kuruldu! Birinin adı ad, ötekinin adı kur. Kod, zarfın üstünü klanın adı sanıyor.', null, 0.3],
    ], i: [CAL('@0'), YAZ('@0:aslan', 'ad', 'Aslan', 9), UB('@0:basıyorum+20', 'kur'), ESC('@1'), SOH('@1:birinin'), ['@1:zarfın', 'fare', '29:getLast']]},
    {ad: 'pizza4', gosteri: true, adim: 4, kod: D4, duzen: 'esit', on: 0.5, art: 1.1, c: [
      'Pizzacıda iki soru sorarım. Ne zaman ve neyle? Ne zaman, zarfın üstünde yazar. Yalnız ver düğmesi gelince çalışsın.',
      ['Neyle, zarfın içinde. İsmi yazı, boyun sırasını tam sayı diye okuyorum.', null, 0.2],
      ['Fiyat tablosu boylarla aynı sırada. Sırayı köşeli paranteze koyunca, doğru fiyat çıkar.', null, 0.2],
      ['Selin yazıyorum, büyük boy seçiyorum. Ses yok. Sipariş ver! Selin, yüz on altın.', null, 0.2],
    ], i: [['@0:üstünde', 'degistir', 29, D4S, 'if (ctx.getLast() === "ver")\n    {\n        var veri = ctx.getData();\n    }'], ['@1:ismi', 'ekle', 31, G + 'var isim = veri.getString("isim");'], ['@1:boyun', 'ekle', 32, G + 'var boy = veri.getInt("boy.index");'], ['@2:tablosu', 'fare', '2:FIYAT'], ['@2:sırayı', 'ekle', 33, '\n' + G + 'p.send("§6" + isim + ": " + FIYAT[boy] + " altın");'], CAL('@2!-10'), YAZ('@3', 'isim', 'Selin', 3), UB('@3:büyük', 'boy/2'), UB('@3:sipariş', 'ver'), SOH('@3:yüz'), ['@3:altın', 'kutla', 'oyun']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Klan yalnız Kur’a basılınca kurulsun. Adı ve rengin sırasını zarfın içinden oku.',
      'Renk kodları hazır bir tabloda, sırası renklerle aynı. Doğru kodu adın hemen önüne koy.',
    ], i: [['@0:yalnız', 'isaret', '29:var ad = ctx.getLast();', '@1'], ['@1:kodları', 'fare', '2:KOD'], GOR('@1:önüne')]},
    {ad: 'dokun', bolum: 'Küçük bir soru', gosteri: true, adim: 4, kod: D4B, duzen: 'esit', on: 0.5, c: [
      'Küçük bir soru. Başka bir pizzacı da aynı formu yazmış. Büyük boy istiyorum, küçük boyun fiyatını söylüyor!',
      ['Hata yazısı da yok. Suçlu satır hangisi? Üstüne dokun.', null, 0.2],
    ], i: [CAL('@0'), UB('@0:büyük', 'boy/2'), UB('@0:küçük#2', 'ver'), SOH('@0:fiyatını'), ['@1:suçlu', 'fare', '29:if']],
      dokun: {dogru: ['33:var boy = veri.getInt("boy")'], yakin: ['35:p.send(', '32:var isim'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    // ---- 5: dokunmadan ----
    {ad: 'adsiz', bolum: 'Adsız klan', gosteri: true, adim: 5, kod: B5, ortam: OE, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Bu formda Enter tuşu da klanı kuruyor. İlk değerleri beğendim. Hiçbir şeye dokunmadan Enter’a basıyorum.',
      ['Klan kuruldu, ama adı yok! Oysa kutuda Kartallar yazıyordu.', null, 0.3],
    ], i: [CAL('@0'), ['@0:değerleri', 'fare', 'panel:ui/ad'], BAS('@0:basıyorum', 'paket/0'), ESC('@1'), SOH('@1:adı'), ['@1:kartallar', 'fare', '13:"Kartallar"']]},
    {ad: 'neden5', gosteri: true, adim: 5, kod: B5, ortam: OE, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Sebep yine postada. Formun ilk değerleri hemen yola çıkmaz. Oyuncunun ilk dokunuşunu bekler.',
      'Kısayol ise tek satırlık bir nottur. Üstünde kur yazar, içine form konmaz. Sunucunun elinde hiçbir değer yoktur.',
      'Çözüm, pencereyi açarken bir kopyasını sunucuda bırakmak. Açma emrine ikinci bilgi olarak true yazarsın.',
    ], perde: {gorsel: [
      OYUN(30, 560, 'İki ev', {canlilar: [KISI(4.6, 7, 'Oyuncu', {salla: ['@0:oyuncunun', '@1:kısayol']}), KOYLU(-4, 7, 'Sunucu', {salla: ['@1:sunucunun', '@2:bırakmak']}), KOYLU(2.6, 6.2, 'Postacı', {el: 'paper', yol: [[0, 2.6, 6.2], ['@1', 2.6, 6.2], ['@1:üstünde', -2.4, 6.2], ['@1:yoktur', -2.4, 6.2], ['@2', 2.6, 6.2], ['@2:açarken', 2.6, 6.2], ['@2:bırakmak', -2.4, 6.2]]})], ek: [[0, EVLER], ['@2:bırakmak', [['bookshelf', -4, 64, 9], ['bookshelf', -5, 64, 9]]]], parcacik: [TOP('@1:sunucunun', -4, 66.4, 6.8, 8, 0.3, 'angryVillager'), TOP('@2:bırakmak', -4, 66, 7, 24, 0.6)]}),
      ...ALTA(660, [['İlk değerler bekliyor', 'mavi', 8], ['Dokunuş yok, mektup yok', 'turuncu', '@0:oyuncunun'], ['Kısayol: yalnız "kur"', 'sari', '@1'], ['İçi boş!', 'pembe', '@1:içine'], ['Bir kopyası sunucuda', 'yesil', '@2']], 120), KART(460, 850, 1000, 'p.openUI(ui, true);', 'yesil', '@2:açma', undefined, 80),
    ]}},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Yalnız pencereyi açan satır değişecek.',
      'Çalıştır, hiçbir şeye dokunmadan Enter’a bas. Telefonda Enter’ı senin yerine denetim dener.',
    ], i: [['@0:açan', 'isaret', '17:p.openUI(ui);', '@1'], ['@1', 'fare', 'calistir']]},
    // ---- 6: kimin için ----
    {ad: 'not', bolum: 'Kimin için açıldı?', gosteri: true, adim: 6, kod: B6, ortam: O6, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Yönetici, Ece için bir ödül penceresi açtı. Düğmeye basınca yeni bir olay başlar. Ece adını artık kimse hatırlamaz.',
      'Adı meydandaki duvara yazsan? İkinci yönetici gelir, üstüne Kaan yazar. Birincisi düğmeye basar, ödül Kaan’a gider!',
      'Oysa herkesin cebinde kendi defteri var. Adı, pencereyi açanın defterine yaz. Kimse üstüne yazamaz.',
    ], perde: {gorsel: [
      OYUN(30, 560, 'Meydan', {bak: [[0, 0.5, 0, 0, 7, 1.9]], canlilar: [KISI(4, 5.6, '1. yönetici', {salla: ['@0:basınca', '@1:basar', '@2:cebinde']}), KISI(-6.5, 5.6, '2. yönetici', {yol: [[0, -6.5, 5.6], ['@1:ikinci', -6.5, 5.6], ['@1:üstüne', -2.6, 5.6]], salla: ['@1:yazar', '@2:defteri']})], ek: [[0, [...BOS, ...D_('stonebrick', -1, 64, 8, 2, 66, 8)]], ['@1:yazsan', D_('wool', 0, 65, 7, 1, 66, 7, 11)], ['@1:kaan', D_('wool', 0, 65, 7, 1, 66, 7, 14)], ['@2', D_('air', 0, 65, 7, 1, 66, 7)]], parcacik: [TOP('@0:hatırlamaz', 4, 66.4, 5.4, 8, 0.3, 'cloud'), TOP('@1:yazsan', 1, 66, 6.6, 12), TOP('@1:kaan', 1, 66, 6.6, 16, 0.5, 'angryVillager'), TOP('@2:defterine', 4, 66, 5.4, 16, 0.5), TOP('@2:defterine', -2.6, 66, 5.4, 16, 0.5)]}),
      ...ALTA(700, [['Düğme yeni bir olaydır', 'mavi', 8], ['Kimin içindi?', 'pembe', '@0:ece#2'], ['Duvarda: Ece', 'sari', '@1'], ['Duvarda: Kaan', 'pembe', '@1:kaan']], 140).map((x, i) => (i === 3 ? {...x, son: '@2-4'} : x)),
      KAGIT(400, 640, 520, '1. yönetici', [['hedef: Ece', '@2:açanın']], '@2:herkesin'), KAGIT(1000, 640, 520, '2. yönetici', [['hedef: Kaan', '@2:açanın+12']], '@2:herkesin+8'),
    ]}},
    {ad: 'zipla', gosteri: true, adim: 6, kod: D6, ortam: OZ, duzen: 'esit', on: 0.5, art: 1.1, c: [
      'Bir şaka yapalım. Komutu yazınca bir düğme açılıyor. Basınca Ece zıplamalı.',
      ['Hata! Düğmenin fonksiyonu, yukarıdaki hedef kutusunu görmüyor.', null, 0.3],
      ['Pencereyi açmadan adı kendi defterime yazıyorum. Düğme gelince o adı okuyup oyuncuyu buluyorum.', null, 0.2],
      ['Ece oyundan çıkmışsa bulamam. O zaman söyleyip çıkıyorum.', null, 0.2],
      ['Bir daha. Hop, Ece uçtu!', null, 0.2],
    ], i: [CAL('@0:komutu'), UB('@0:basınca+16', 'zipla'), ['@1:düğmenin', 'fare', '33:hedef'], ['@1:yukarıdaki', 'fare', '5:hedef'], ['@2', 'ekle', 11, '    p.getStates().setString("zipla_kim", hedef.getName());\n'], ['@2:düğme', 'ekle', 34, G + 'var ad = p.getStates().getString("zipla_kim");\n' + G + 'var hedef = c.getServer().getPlayer(ad);\n'], ['@3', 'ekle', 36, G + 'if (!hedef) return p.send(ad + " çıkmış");'], CAL('@4'), UB('@4:hop', 'zipla'), DEFT('@4:uçtu+14'), ['@4:uçtu', 'kutla', 'oyun']]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Hedefin adını yöneticinin defterine yaz. Satırın adı görevde yazıyor.',
      'Düğme gelince adı oku, oyuncuyu bul, beş elmas ver. Oyunda değilse bunu yöneticiye söyle ve çık.',
    ], i: [['@0:hedefin', 'isaret', '5:var hedef', '@1'], GOR('@0:satırın'), ['@1', 'isaret', '34:if (ctx.getLast() === "ver")'], GOR('@1:söyle')]},
    // ---- 7: taslak ----
    {ad: 'bozuk7', bolum: 'Yarım kalan form', gosteri: true, adim: 7, kod: B7, ortam: OZOM, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Son derdimiz yarım kalan form. Aslanlar yazıyorum, zombi geldi, Esc!',
      ['Geri döndüm, kutu bomboş. Baştan yaz bakalım.', null, 0.3],
    ], i: [CAL('@0'), YAZ('@0:aslanlar', 'ad', 'Aslanlar'), ESC('@0:esc+8'), CAL('@1'), ['@1:kutu', 'fare', 'panel:ui/ad']]},
    {ad: 'pizza7', gosteri: true, adim: 7, kod: D7, ortam: O7, duzen: 'esit', on: 0.5, art: 1.1, c: [
      'Pizzacıda düzeltelim. Pencere kapanırken fonksiyon bir kez daha çalışır, zarfın içinde de son hal vardır.',
      ['İsmi tam o anda defterime yazıyorum. Açarken kutunun ilk değerini defterden veriyorum.', null, 0.2],
      ['Selin yazıp kapattım. Yeniden açıyorum, duruyor!', null, 0.2],
      ['Şimdi hiç dokunmadan kapatıp açıyorum. Silindi! Bu tuzağı az önce gördün, çözümü sende.', null, 0.2],
    ], i: [['@0:kapanırken', 'fare', '21:isClosed'], ['@1:ismi', 'ekle', 22, G + 'p.getStates().setString("siparis", veri.getString("isim"));'], ['@1:açarken', 'degistir', 10, '""', 'd.getString("siparis")'], CAL('@1!-20'), YAZ('@2', 'isim', 'Selin'), ESC('@2:kapattım'), CAL('@2:yeniden'), ['@2:duruyor', 'fare', 'panel:ui/isim'], ESC('@3:dokunmadan'), CAL('@3:kapatıp+20'), DEFT('@3:silindi')]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende, dersin en zoru. Kapanışta adı ve rengin sırasını deftere yaz. Form ikisiyle birden açılsın.',
      'Açıp hemen kapatmak taslağı silmesin. Adsız kurulan klanı hatırla.',
      'Denerken Esc’e iki kez bas. İlki yalnız yazı kutusundan çıkarır.',
    ], i: [['@0:kapanışta', 'isaret', '24:if (ctx.isClosed())', '@1'], ['@0:form', 'fare', '12:""'], GOR('@1')]},
    // ---- Kendi oyununda ----
    {ad: 'sira8', bolum: 'Kendi oyununda yap', gorev: 8, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi dünyana geç. Mektupları izleyen scripti çalıştır, kutuya bir hızlı, bir yavaş yaz.',
      'Yazıp hemen Esc’e basarsan son harfler kaybolabilir. Önemli bilgi için bir düğme koy. Yaptıkça işaretle.',
    ], i: [['@0:mektupları', 'fare', 'madde-0'], ['@1', 'fare', 'madde-1'], ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 7, kod: C7, ortam: O7, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Toparlayalım. Zarfın üstü ne zaman çalışacağını, içi neyle çalışacağını söyler.',
      'Yanlış türde okursan hata değil, sıfır alırsın. İlk değerler dokunuşu bekler, true dersen beklemez. Kimin için açtığını da açanın defterine yaz.',
    ], perde: {gorsel: OZET([['getLast: ne zaman. getData: neyle', '@0:zarfın'], ['Yanlış tür hata vermez, 0 verir', '@1:yanlış'], ['Dokunmadan oku: openUI(ui, true)', '@1:ilk'], ['Hedef, açanın defterinde', '@1:kimin']], 66)}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: [
      'Artık formdan gelen her mektubu okuyabiliyorsun. Eline sağlık! Ama formun her şeyi kabul ediyor, boş adı bile. Sıradaki derste yanlış girişi kapıda durduracaksın.',
    ], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-bos'},
      durum: [
        {hata: null, kod: ICI('main', 'ctx\\.get'), ad: 's1-main', yer: '~ctx.get', yazi: 'ctx yalnız handler içinde var, satırları oraya taşı'}, {hata: null, kod: '(?<!ctx\\.)\\bget(?:Last|Data)\\(', ad: 's1-kimden', yer: '~send(', yazi: 'Mektup ctx kutusunda: ctx.getLast()'},
        {kod: 'send\\("[^"\\n]*get(?:Last|Data)', ad: 's1-tirnak', yer: '~ctx.get'}, {kod: 'isClosed\\(\\)\\)\\s*\\{(?:(?!\\})[\\s\\S])*send\\(', ad: 's1-icinde', yer: '~isClosed'}, {neden: "^Esc'e", kod: 'send\\([\\s\\S]*isClosed', ad: 's1-ustte', yer: '~isClosed', iyi: true}, {neden: "^Esc'e", ad: 's1-silindi', yer: '~var ctx', iyi: true},
        {kod: 'Değişen[^\\n]*getData[\\s\\S]*Veri[^\\n]*getLast', ad: 's1-ters', yer: '~getData'}, {neden: '^Listeden', kod: 'Değişen[^\\n]*getData', ad: 's1-ters2', yer: '~getData'}, {neden: '^Dört harflik', kod: 'getLast\\(\\)[^\\n]*getData', ad: 's1-tek', yer: '~getLast', iyi: true}, {neden: '^Listeden|^Dört harflik', kod: 'getLast\\(\\)', ad: 's1-etiket', yer: '~getLast', iyi: true}, {neden: '^"Veri"', kod: 'getLast\\(\\)', ad: 's1-veri', yer: '~getLast', iyi: true}, {neden: '^Listeden', kod: 'getData', ad: 's1-last', yer: '~getData', iyi: true},
      ],
    },
    2: {soru: ['s2-dogru', 's2-enter', 's2-yavas'], ipucu: ['s2-ipucu']},
    3: {dogru: ['s3-dogru'], tasi: {0: 's3-ad', 1: 's3-mavi', 2: 's3-sira', 3: 's3-tam', 4: 's3-virgul', 5: 's3-anahtar'}},
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-bos'},
      durum: [
        {kod: 'return;\\s*\\}\\s*var ad = ctx\\.getLast\\(\\);\\s*p\\.send[^\\n]*\\s*\\}', ad: 's4-bos', yer: '~getLast'}, {hata: null, kod: 'getLast\\(\\) *= *"', ad: 's4-tekesit', yer: '~getLast() =', yazi: 'Sormak için üç eşittir: ctx.getLast() === "kur"'}, {hata: null, kod: 'ctx\\.get(?:String|Int)\\(', ad: 's4-kutu', yer: '~ctx.get', yazi: 'Değerler zarfın içinde: ctx.getData().getString("ad")'},
        {neden: '^Daha Kur', yok: 'getLast\\(\\) *!?==', ad: 's4-hersey', yer: '~var veri', iyi: true}, {neden: '^Daha Kur', ad: 's4-disarida', yer: '~getLast', iyi: true}, {kod: 'getLast\\(\\) *!==?', ad: 's4-tersi', yer: '~!='}, {neden: '^Ad Kurtlar', kod: '=== *"[^"]*"[\\s\\S]*(?:\\+|ad *=) *ctx\\.getLast', ad: 's4-adi', yer: '~kuruldu', iyi: true},
        {kod: 'getInt\\("ad"\\)', ad: 's4-adsayi', yer: '~getInt("ad")'}, {neden: 'yazan "[^"]*undefined|yazan "[^"]*Kurtlar"[^"]*renk', kod: 'KOD\\[[^\\]]*getString|renk *= *veri\\.getString', ad: 's4-yazi', yer: '~getString("renk")'}, {neden: '^Yeşil', kod: 'getInt\\("renk"\\)', ad: 's4-renk', yer: '~getInt("renk")', iyi: true}, {neden: '^Ad Kurtlar|^Yeşil', kod: 'RENK\\[', ad: 's4-tablo', yer: '~RENK['}, {neden: '^Yeşil', kod: 'ad *\\+ *KOD', ad: 's4-sonda', yer: '~+ KOD', iyi: true},
        {neden: '^Yeşil', yok: 'KOD\\[', ad: 's4-renksiz', yer: '~kuruldu', iyi: true}, {neden: '^Formdaki', kod: 'kuruldu: *§', ad: 's4-elle', yer: '~kuruldu: §', iyi: true}, {neden: '^Ad Kurtlar', kod: 'getString\\("(?!ad"|renk")', ad: 's4-isim', yer: '~getString("'}, {neden: '^Ad Kurtlar[^\\n]*yazan "[^"]', ad: 's4-metin', yer: '~p.send('}, {neden: '^Ad Kurtlar', kod: '=== *"(?!kur")', ad: 's4-id', yer: '~=== "'}, {neden: '^Ad Kurtlar', ad: 's4-sessiz', yer: '~getLast'},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', tani: {degismedi: 's5-bos'}, baska: false,
      durum: [
        {hata: null, kod: 'openUI\\( *true', ad: 's5-sira', yer: '~openUI(', yazi: 'Sırası: p.openUI(ui, true)'}, {hata: null, neden: 'is not defined', kod: 'openUI\\([^)]*, *\\w+ *\\)', ad: 's5-harf', yer: '~openUI(', yazi: 'Küçük harflerle, tırnaksız: true'}, {kod: '(?:keybind|createUI|textbox|stringList|button)\\([^\\n]*\\btrue\\b', ad: 's5-yer', yer: '~true', iyi: true}, {neden: '^Enter tuşu', ad: 's5-tus', yer: '~createUI'}, {kod: 'openUI\\( *ui *, *false', ad: 's5-false', yer: '~openUI(', iyi: true}, {kod: 'openUI\\( *ui *\\) *,? *true', ad: 's5-disari', yer: '~openUI('}, {yok: 'openUI\\(', ad: 's5-yok', yer: '~form.button'},
        {neden: '^Hiçbir', ad: 's5-bos', yer: '~openUI('},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', tani: {degismedi: 's6-bos'},
      durum: [
        {hata: null, kod: ICI('handler', 'getValue\\("message"\\)|\\bparca\\['), ad: 's6-mesaj', yer: '~ver")', yazi: 'Düğme olayında sohbet mesajı yok, adı defterden oku'}, {hata: null, kod: '\\bad\\.giveItem', ad: 's6-yazi', yer: '~ad.giveItem', yazi: 'ad bir yazı. Oyuncu: c.getServer().getPlayer(ad)'}, {hata: null, kod: 'setString\\([^\\n]*, *hedef *\\)', ad: 's6-nesne', yer: '~, hedef)', yazi: 'Deftere oyuncu değil, adı yazılır: hedef.getName()'},
        {kod: '=== "ver"\\)\\s*\\{\\s*\\}', yok: '\\bset\\w*\\(|hedef *= *hedef', ad: 's6-bos', yer: '~if (parca[0]'}, {neden: '^Sen Ece', kod: 'getServer\\(\\)\\.getStates', ad: 's6-sunucu', yer: '~getServer().getStates', iyi: true}, {neden: '^Sen Ece', ad: 's6-herkes', yer: '~HEDEF', iyi: true}, {kod: '\\bp\\.giveItem', ad: 's6-kime', yer: '~p.giveItem'}, {hata: null, kod: 'hedef\\.getStates', ad: 's6-kimin', yer: '~hedef.getStates'},
        {hata: null, kod: ICI('handler', 'hedef\\.giveItem'), yok: ICI('handler', 'getPlayer'), ad: 's6-gormez', yer: '~hedef.giveItem', yazi: 'handler, main içindeki hedefi görmez'}, {neden: "^Ece'nin", kod: '\\bset(?:String)?\\(', yok: ICI('handler', 'getString|giveItem'), ad: 's6-ver', yer: '~ver")', iyi: true}, {hata: null, neden: "^Ece'nin|^Ver|hata", kod: ICI('handler', 'getString'), yok: 'setString', ad: 's6-yazmadi', yer: '~createUI', iyi: true}, {neden: "^Ece'nin", kod: 'setString\\("(\\w+)"(?![\\s\\S]*getString\\("\\1"\\))[\\s\\S]*getString', ad: 's6-anahtar', yer: '~getString('},
        {neden: "^Ece'nin çantasında (?!0|5)", ad: 's6-sayi', yer: '~giveItem'}, {hata: null, neden: 'satırda hata', kod: '! *hedef\\b[^\\n]*\\)\\s*\\{?\\s*p\\.send', ad: 's6-don', yer: '~değil', iyi: true}, {hata: null, neden: '^Ece oyundan|satırda hata', yok: ICI('handler', '! *hedef|hedef *(?:===?|!==?) *null|if *\\( *hedef *\\)'), ad: 's6-yok', yer: '~giveItem', iyi: true}, {neden: '^Ece oyundan', ad: 's6-metin', yer: '~!hedef', iyi: true}, {neden: "^Ece'nin", ad: 's6-genel', yer: '~ver")'},
      ],
    },
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu', 's7-ipucu2'], goster: 's7-goster', tani: {degismedi: 's7-bos'},
      durum: [
        {kod: 'isClosed\\(\\)\\)\\s*\\{\\s*return;\\s*\\}\\s*\\}', yok: 'taslak', ad: 's7-bos', yer: '~isClosed'}, {hata: null, kod: ICI('handler', '\\bd\\.set'), ad: 's7-d', yer: '~d.set', yazi: 'd kutusu main içinde kaldı: p.getStates().setString(...)'}, {kod: 'return;\\s*[^}\\s][^}]*set(?:String|Number)', ad: 's7-donus', yer: '~return;'}, {neden: '^Kurtlar ve', kod: 'getInt\\("renk"\\)', ad: 's7-index', yer: '~getInt("renk")', iyi: true}, {neden: '^Kurtlar ve', kod: 'setString\\("taslak_renk"|setNumber\\("taslak_ad"', ad: 's7-tur', yer: '~"taslak_renk", veri'},
        {hata: null, kod: 'set(?:String|Number)\\("taslak', yok: ICI('main', '\\("taslak'), ad: 's7-acmadi', yer: '~form.textbox', iyi: true}, {hata: null, kod: ICI('main', 'getString\\("taslak'), yok: 'set(?:String|Number)\\(', ad: 's7-saklamadi', yer: '~isClosed', iyi: true}, {neden: '^Kurtlar ve[^\\n]*"Kurtlar / ', kod: 'stringList\\(RENK, 0\\)', yok: 'setNumber\\(', ad: 's7-yarim', yer: '~stringList', iyi: true}, {neden: '^Kurtlar ve[^\\n]*"Kurtlar / ', kod: 'stringList\\(RENK, 0\\)', ad: 's7-liste', yer: '~stringList', iyi: true}, {neden: '^Kurtlar ve[^\\n]*"Kurtlar / ', ad: 's7-renk', yer: '~stringList', iyi: true}, {neden: '^Kurtlar ve[^\\n]*" / Yeşil', ad: 's7-ad', yer: '~textbox', iyi: true}, {neden: '^Kurtlar ve', ad: 's7-anahtar', yer: '~"taslak_'},
        {neden: '^Taslakta', yok: 'openUI\\(ui, *true', ad: 's7-true', yer: '~openUI(', iyi: true},
      ],
    },
    8: {dogru: ['s8-dogru']},
  },
  tepki: {
    'dokun-dogru': {c: ['Tam orası! Boy adıyla gelen, seçilen yazıdır. Sayı diye okununca sıfır olur, sıfır da küçük boydur.'], i: [['@0:sayı', 'odak', [33]]]},
    'dokun-yakin': {c: ['Bu satır, eline geleni kullanıyor. Eline yanlış sıra gelmiş. Boyun okunduğu satıra bak.'], i: [['@0:okunduğu', 'odak', [31, 32, 33]]]},
    'dokun-uzak': {c: ['Orası görevini yapıyor. Boyun okunduğu yeri ara, yazı mı okunmuş, sıra mı?'], i: [['@0:okunduğu', 'odak', [31, 32, 33]]]},
    // ---- 1. Mektuplar ----
    's1-dogru': {c: ['Her mektubu görüyorsun! Mavi seçiyorum, sonra hızlıca Aslan yazıyorum.', ['Renk için bir haber geldi. Beş harf için de yalnız bir haber!', null, 0.4]], i: [KUT, UB('@0:mavi', 'renk/1'), YAZ('@0:aslan', 'ad', 'Aslan', 9), ESC('@1'), SOH('@1:haber')]},
    's1-bos': {c: ['Mektuplar geliyor, ama kimse okumuyor. Kapanış sorusunun altına bir gönderme satırı yaz, zarfın üstünü yollasın.'], i: YER('@0:kapanış')},
    's1-main': {c: ['Pencere açılırken daha mektup yok. Bu iki satırı aşağıdaki fonksiyona, kapanış sorusunun altına taşı.'], i: YER('@0:satırı')},
    's1-kimden': {c: ['Zarfı kimden istediğin belli değil. Mektup ctx kutusunda durur, başına onu ve bir nokta koy.', ].map((x) => [x, x.replace('ctx', 'ce te iks')]), i: YER('@0:başına')},
    's1-tirnak': {c: ['Tırnağın içindeki her şey düz yazıdır, okunmadan yollanır. Tırnağı Değişen yazısından sonra kapat, artıyla ekle.'], i: YER('@0:tırnağı')},
    's1-icinde': {c: ['Satırlar kapanış sorusunun içinde kaldı, yalnız Esc’e basınca çalışıyor. İkisini de süslü parantezin altına taşı.'], i: YER('@0:süslü')},
    's1-ustte': {c: ['Haberler geliyor, güzel! Ama Esc’e basınca da yazıyor. Kapanış sorusunu iki satırın üstüne taşı.'], i: YER('@0:kapanış')},
    's1-silindi': {c: ['Haberler geliyor, güzel! Ama kapanış sorusu kalkmış, Esc’e basınca da yazıyor. Onu en başa geri koy.'], i: YER('@0:onu')},
    's1-ters': {c: ['İkisi yer değiştirmiş. Değişen satırına zarfın üstünü, Veri satırına içini koy.'], i: YER('@0:değişen')},
    's1-ters2': {c: ['Değişen satırına zarfın içini yazdırdın. Orada yalnız dokunulan parçanın adı olmalı, yani zarfın üstü.'], i: YER('@0:orada')},
    's1-tek': {c: ['İki bilgi tek satıra sığmış, okuması zor. Ayır, her biri kendi gönderme satırında dursun.'], i: YER('@0:ayır')},
    's1-etiket': {c: ['Zarfın üstünü okudun! Yazının başı tutmuyor. Değişen, iki nokta, bir boşluk olsun.'], i: YER('@0:değişen')},
    's1-veri': {c: ['Zarfın üstü tamam! Altına ikinci satırı yaz, zarfın içini yazıya çevirip yollasın.'], i: YER('@0:altına')},
    's1-last': {c: ['Zarfın içi tamam! Üstüne bir satır daha yaz, son dokunulan parçanın adını yollasın.'], i: YER('@0:üstüne')},
    's1-ipucu': {c: ['İki gönderme satırı gerek. Birincisi Değişen yazısı, artı, zarfın üstü. Yani getLast.'], i: [GOR('@0:değişen')]},
    's1-ipucu2': {c: ['İkincisi Veri yazısı, artı, zarfın içi. getData çağır, sonuna da stringify ekle.'], i: [GOR('@0:veri')]},
    's1-goster': {gosteri: true, kod: B1, duzen: 'esit', c: [
      ['Kapanış sorusunun altına zarfın üstünü, sonra içini yolluyorum.', null, 0.2], ['Yeşili seçip kapatıyorum. İkisi de sohbette!', null, 0.3],
    ], i: [['@0:kapanış', 'yaz', 27, '    ' + LAST], ['@0:sonra', 'ekle', 27, '    ' + DATA], CAL('@0!-10'), UB('@1:yeşili', 'renk/2'), ESC('@1:kapatıyorum+16'), SOH('@1:ikisi+20')]},
    // ---- 2. Neden bekledi ----
    's2-dogru': {c: ['Evet! Oyuncunun oyunu, sen durana kadar bekler. Liste ve düğme hiç beklemez. Düğmeye basarsan bekleyen yazı da onunla gider.']},
    's2-enter': {c: ['Az önce Enter’a hiç basılmadı, haber yine geldi. Son harften sonra ne yaptın?']},
    's2-yavas': {c: ['Sunucu yavaş olsaydı, listenin haberi de geç gelirdi. Bekleyen oyuncunun kendi bilgisayarı. Neyi bekliyor?']},
    's2-ipucu': {c: ['Her harfte postacı çağırsan ne olurdu? Yazan kişi, sence ne zaman postacıyı çağırır?']},
    // ---- 3. Türler ----
    's3-dogru': {c: ['Hepsi doğru gişede! Bir gün sayın hep sıfır gelirse, bakacağın ilk yer burası.']},
    's3-ad': {c: ['Kutuya on iki bile yazsan, klavyeden gelen şey yazıdır. Yazıyı hangi gişe okur?']},
    's3-mavi': {c: ['Listenin kendi adıyla gelen değer, seçtiğin sözcüktür. Sözcük sayı gişesinde ne olurdu?']},
    's3-sira': {c: ['Kaçıncı diye soruyorsun. Cevap sıfır, bir ya da iki. Bunlar virgülsüz sayılar.']},
    's3-tam': {c: ['Bu alan virgül kabul etmez. İçinden hep bütün bir sayı çıkar.']},
    's3-virgul': {c: ['İki buçuğu tam sayı gişesine verirsen, yarımı kaybolur. Kesri de okuyan gişeyi ara.']},
    's3-anahtar': {c: ['Anahtarın iki hali var, açık ya da kapalı. Evet ya da hayır diyen gişe hangisi?']},
    // ---- 4. Ne zaman, neyle ----
    's4-dogru': {c: ['Yazarken klan kurulmuyor! Kurtlar yazıp maviyi seçiyorum, sonra Kur.', ['Klan mavi adıyla kuruldu. Ne zaman ve neyle, artık ayrı ayrı.', null, 0.4]], i: [KUT, YAZ('@0:kurtlar', 'ad', 'Kurtlar', 9), UB('@0:maviyi+10', 'renk/1'), UB('@0:kur#3+16', 'kur'), ESC('@1'), SOH('@1:mavi')]},
    's4-bos': {c: ['Klanın adı hâlâ zarfın üstünden geliyor. Bir soruyla başla. Son dokunulan parça kur mu?'], i: YER('@0:soruyla')},
    's4-sessiz': {c: ['Kur’a bastım, hiçbir şey olmadı. Düğmenin adına bak, sorduğun adla harfi harfine aynı olmalı.'], i: [['@0:düğmenin', 'fare', '14:id("kur")']]},
    's4-tekesit': {c: ['Tek eşittir soru sormaz. Karşılaştırmak için üç eşittir yaz.'], i: YER('@0:karşılaştırmak')},
    's4-kutu': {c: ['Zarfı açmadan içindekini okuyamazsın. Araya getData çağrısını koy, değeri ondan iste.'], i: YER('@0:araya')},
    's4-hersey': {c: ['Ad da renk de doğru okunuyor! Ama daha yazarken klan kuruluyor. Hepsini, son dokunulan kur mu sorusunun içine al.'], i: YER('@0:hepsini')},
    's4-disarida': {c: ['Soru var, ama gönderme satırı onun dışında kalmış. Satırı süslü parantezlerin içine taşı.'], i: YER('@0:satırı')},
    's4-tersi': {c: ['Soru ters duruyor, Kur dışında her şeyde çalışıyor. Ünlemi kaldır, üç eşittir yaz.'], i: YER('@0:ünlemi')},
    's4-adi': {c: ['Doğru anda çalışıyor! Ama ad hâlâ zarfın üstünden geliyor. Onu zarfın içinden, yazı olarak oku.'], i: YER('@0:onu')},
    's4-adsayi': {c: ['Ad bir yazı, sen onu sayı gişesine götürdün. Yazı okuyan gişeyi kullan.'], i: YER('@0:yazı')},
    's4-yazi': {c: ['Bu değer Yeşil yazısının kendisi, tabloda öyle bir sıra yok. Rengin sırasını tam sayı olarak iste.'], i: YER('@0:rengin')},
    's4-renk': {c: ['Az kaldı! Renk hep kırmızı çıkıyor, çünkü yazıyı sayı diye okudun. Adının sonuna nokta index ekle.'], i: YER('@0:adının')},
    's4-tablo': {c: ['Bu tabloda renklerin adları var. Renk kodları alttaki tabloda, onu kullan.'], i: [['@0:kodları', 'fare', '2:KOD'], ...YER('@0:onu')]},
    's4-sonda': {c: ['Renk kodu kendinden sonrasını boyar. Kodu adın önüne al.'], i: YER('@0:kodu')},
    's4-renksiz': {c: ['Ad geldi, güzel! Sıra renkte. Rengin sırasını oku, tablodan kodunu alıp adın önüne koy.'], i: [['@0:tablodan', 'fare', '2:KOD'], ...YER('@0:adın')]},
    's4-elle': {c: ['Yeşil çalışıyor, ama hangi rengi seçsem yeşil kalıyor. Kodu elle yazma, seçilen sırayla tablodan al.'], i: [['@0:kodu', 'fare', '2:KOD'], ...YER('@0:seçilen')]},
    's4-isim': {c: ['Zarfın içinde böyle bir ad yok, boş geldi. Formdaki kutunun adına bak, aynısını yaz.'], i: [['@0:kutunun', 'fare', '12:id("ad")'], ...YER('@0:aynısını')]},
    's4-metin': {c: ['Klan kuruldu, ama yazı tutmuyor. Klan kuruldu, iki nokta, bir boşluk, hemen ardından renk kodu ve ad.'], i: YER('@0:yazı')},
    's4-id': {c: ['Sorduğun ad düğmenin adı değil. Formda düğmenin adı kur, küçük harflerle. Aynısını yaz.'], i: [['@0:formda', 'fare', '14:id("kur")'], ...YER('@0:aynısını')]},
    's4-ipucu': {c: ['İki parça gerek. Dışta bir soru, son dokunulan kur mu? İçinde zarfı aç, adı yazı olarak oku.'], i: [['@0:dışta', 'fare', '29:var ad']]},
    's4-ipucu2': {c: ['Rengin sırası, renk nokta index adıyla gelir. Tam sayı olarak oku, kod tablosuna köşeli parantezle ver.'], i: [['@0:tablosuna', 'fare', '2:KOD']]},
    's4-goster': {gosteri: true, kod: B4, duzen: 'esit', c: [
      ['Son dokunulan kur mu diye soruyor, zarfı içeride açıyorum.', null, 0.2], ['Adı yazı, rengin sırasını tam sayı diye okuyorum. Kodu tablodan alıp adın önüne koyuyorum.', null, 0.2], ['Yeşil ve Kur. Yeşil Kartallar kuruldu!', null, 0.3],
    ], i: [['@0:diye', 'degistir', 29, 'var ad = ctx.getLast();', KURSA + '\n    {\n' + G + VERI], ['@1:adı', 'ekle', 31, G + AD], ['@1:rengin', 'ekle', 32, G + SIRA], ['@1:kodu', 'degistir', 35, 'p.send("Klan kuruldu: " + ad);', '    ' + KURDU + '\n    }'], CAL('@1!-10'), UB('@2:yeşil+14', 'renk/2'), UB('@2:kur+16', 'kur'), ESC('@2:kartallar+16'), SOH('@2:kuruldu+26')]},
    // ---- 5. Dokunmadan ----
    's5-dogru': {c: ['Tek sözcük yetti! Formun kopyası artık pencereyle birlikte sunucuda.', ['Oyuncu hiçbir şeye dokunmasa da adı hazır.', null, 0.2]], i: [KUT, ['@0:kopyası', 'fare', '17:true'], ['@1:adı', 'fare', 'panel:ui/ad']]},
    's5-bos': {c: ['Pencere hâlâ kopyasız açılıyor, klan adsız kalır. Açma satırında parantezin içine virgül ve true ekle.'], i: YER('@0:açma')},
    's5-sira': {c: ['İkisinin yeri karışmış. Birinci sırada pencere, ikinci sırada true olmalı.'], i: YER('@0:birinci')},
    's5-harf': {c: ['Mappet bu sözcüğü tanımadı. Küçük harflerle true yaz.'], i: YER('@0:küçük')},
    's5-tus': {c: ['Enter’ı bağlayan satır silinmiş, tuş çalışmıyor. Baştan başla düğmesiyle geri getir, yalnız açma satırını değiştir.'], i: [['@0:baştan', 'fare', 'basaal']]},
    's5-false': {c: ['Doğru yerdesin! Ama false, kopya bırakma demek. Tersini yaz.'], i: YER('@0:tersini')},
    's5-disari': {c: ['true parantezin dışında kalmış, pencere onu görmüyor. İçeri al, ui sözcüğünün yanına.'].map((x) => [x, x.replace('ui sözcüğünün', 'yu ay sözcüğünün')]), i: YER('@0:içeri')},
    's5-yok': {c: ['Pencereyi açan satır kalkmış, ekranda hiçbir şey yok. Üst fonksiyonun sonuna geri yaz, bu kez true ile.'], i: YER('@0:üst')},
    's5-yer': {c: ['true doğru sözcük, ama yanlış satırda. Onu pencereyi açan emrin içine, ikinci sıraya koy.'], i: YER('@0:onu')},
    's5-ipucu': {c: ['Yalnız üst fonksiyonun son satırı değişecek. Pencereyi açan emir ikinci bir bilgi alabilir.'], i: [['@0:son', 'fare', '17:p.openUI(ui)']]},
    's5-ipucu2': {c: ['Parantezin içinde pencereden sonra virgül koy, true yaz. İlk değerler baştan sunucuya gider.'], i: YER('@0:virgül')},
    's5-goster': {gosteri: true, kod: B5, ortam: OE, duzen: 'esit', c: [
      ['Açma emrine ikinci bilgiyi veriyorum.', null, 0.2], ['Hiçbir şeye dokunmadan Enter. Kartallar kuruldu!', null, 0.3],
    ], i: [['@0:ikinci', 'arasina', 17, ');', ', true'], CAL('@0!-10'), BAS('@1:enter', 'paket/0'), ESC('@1:kartallar'), SOH('@1:kuruldu+10')]},
    // ---- 6. Kimin için ----
    's6-dogru': {c: ['Ödül doğru kişiye gidiyor! Ver’e basıyorum.', ['Ece aldı. Yüz yönetici aynı anda açsa da karışmaz, herkesin notu kendi defterinde.', null, 0.4]], i: [KUT, UB('@0:basıyorum', 'ver'), ESC('@1'), SOH('@1:aldı+16'), DEFT('@1:notu')]},
    's6-bos': {c: ['Düğme hâlâ kime vereceğini bilmiyor. Pencereyi açmadan, hedefin adını yöneticinin defterine yazarak başla.'], i: YER('@0:hedefin')},
    's6-mesaj': {c: ['Düğmeye basılınca ortada sohbet mesajı yok, bu yeni bir olay. Adı üst fonksiyonda deftere yaz, burada defterden oku.'], i: YER('@0:adı')},
    's6-yazi': {c: ['Elindeki yalnız bir yazı, ona elmas verilmez. O adla sunucudan oyuncuyu bul, elması ona ver.'], i: YER('@0:sunucudan')},
    's6-nesne': {c: ['Deftere oyuncunun kendisi sığmaz, yalnız yazı sığar. Oyuncunun adını iste, onu yaz.'], i: YER('@0:adını')},
    's6-sunucu': {c: ['Tek yönetici için çalışıyor! Ama bu defter bütün sunucunun, ikinci yönetici üstüne yazar. Pencereyi açanın defterini kullan.'], i: YER('@0:pencereyi')},
    's6-herkes': {c: ['Tek yönetici için çalışıyor! Ama en üstteki kutu, meydandaki duvar gibi. İkinci yönetici üstüne yazdı. Adı açanın defterine koy.'], i: YER('@0:adı')},
    's6-kime': {c: ['Elmaslar pencereyi açana gitti. Adı defterden oku, o adla oyuncuyu bul, ona ver.'], i: YER('@0:adı')},
    's6-kimin': {c: ['Not Ece’nin defterine yazılıyor. Düğmeye basan ise yönetici, kendi defterine bakacak. Onun defterine yaz.'], i: YER('@0:onun')},
    's6-gormez': {c: ['Buradaki fonksiyon, yukarıdaki hedef kutusunu görmez. Adı defterden oku, oyuncuyu o adla yeniden bul.'], i: YER('@0:adı')},
    's6-ver': {c: ['Ad deftere yazıldı, ilk yarı tamam! Şimdi düğmenin içinde o adı oku, oyuncuyu bul, elması ver.'], i: [DEFT('@0:ad'), ...YER('@0:düğmenin')]},
    's6-yazmadi': {c: ['Defterden okuyorsun, ama oraya kimse yazmadı. Üst fonksiyonda, pencereden hemen önce hedefin adını yaz.'], i: [DEFT('@0:oraya'), ...YER('@0:pencereden')]},
    's6-anahtar': {c: ['Yazdığın satırla okuduğun satırın adı farklı. İkisini de görevdeki adla yaz.'], i: [DEFT('@0:satırla'), ...YER('@0:ikisini')]},
    's6-sayi': {c: ['Doğru kişi, yanlış sayı. Görev beş elmas istiyor. Eşyayı oluştururken sayısını da yaz.'], i: YER('@0:eşyayı')},
    's6-don': {c: ['Mesajı yazdı, sonra yine de vermeye kalktı. Mesajın altına return koy, orada bitsin.'], i: YER('@0:mesajın')},
    's6-yok': {c: ['Ödül doğru kişiye gidiyor! Ama Ece çıkınca bulunamadı, kod boş kutuya elmas veriyor. Vermeden önce, hedef yoksa söyle ve çık.'], i: YER('@0:hedef')},
    's6-metin': {c: ['Az kaldı! Ece çıkınca yönetici bunu okumalı. Ad, bir boşluk, oyunda değil.'], i: YER('@0:ad')},
    's6-genel': {c: ['Ver’e basıldı, Ece’ye elmas gelmedi. Adı defterden oku, sunucudan oyuncuyu bul, ona ver.'], i: YER('@0:adı')},
    's6-ipucu': {c: ['Pencereden önce, yöneticinin defterine hedefin adını yaz. Bu bir yazı. Düğmenin içinde aynı satırı oku.'], i: [['@0:hedefin', 'fare', '5:hedef']]},
    's6-ipucu2': {c: ['Elindeki addan oyuncuya geçmek için sunucuya sor. Bulamazsa söyle, return ile çık. Bulursa elması ver.'], i: [['@0:sunucuya', 'fare', '5:getPlayer']]},
    's6-goster': {gosteri: true, kod: B6, ortam: O6, duzen: 'esit', c: [
      ['Pencereden önce hedefin adını yöneticinin defterine yazıyorum.', null, 0.2], ['Düğme gelince adı okuyor, oyuncuyu buluyorum. Yoksa söyleyip çıkıyorum.', null, 0.2], ['Varsa beş elmas. Bas bakalım, Ece aldı!', null, 0.3],
    ], i: [['@0:hedefin', 'yaz', 12, '    ' + NOT], ['@1:adı', 'yaz', 36, IC(IC([OKU, BUL])).join('\n')], ['@1:yoksa', 'ekle', 37, '\n' + IC(IC(YOKSA)).join('\n')], ['@2', 'ekle', 43, '\n' + IC(IC([VER, ALDI])).join('\n')], CAL('@2:bas'), UB('@2:bakalım+20', 'ver'), ESC('@2:ece+16'), SOH('@2:aldı+30')]},
    // ---- 7. Taslak ----
    's7-dogru': {c: ['Zor hali çözdün! Kurtlar yazıp kapatıyorum.', ['Taslak defterde duruyor. Dokunmadan kapatmak da onu silmiyor.', null, 0.4]], i: [KUT, YAZ('@0:kurtlar', 'ad', 'Kurtlar'), ESC('@0:kapatıyorum+16'), DEFT('@1')]},
    's7-bos': {c: ['Form kapanınca yazılanlar uçuyor. Saklamayla başla. Kapanış sorusunun içinde, çıkmadan önce adı deftere yaz.'], i: YER('@0:kapanış')},
    's7-d': {c: ['O kısa ad yalnız üst fonksiyonda var. Burada defteri oyuncudan yeniden iste.'], i: YER('@0:burada')},
    's7-donus': {c: ['return dediğin anda çıkıyorsun, altındaki satırlara sıra gelmiyor. Yazma satırlarını return’ün üstüne al.'].map((x) => [x, x.replace('return’ün', 'ritörnün')]), i: YER('@0:yazma')},
    's7-index': {c: ['Renk hep sıfırıncı sırada saklanıyor. Yazıyı sayı diye okudun. Adının sonuna nokta index ekle.'], i: YER('@0:adının')},
    's7-tur': {c: ['Deftere yazdığın türle okuduğun tür aynı olmalı. Ad yazıdır, rengin sırası sayıdır. Emirleri ona göre seç.'], i: YER('@0:emirleri')},
    's7-acmadi': {c: ['Taslak deftere yazılıyor, güzel! Ama form ona bakmadan açılıyor. Kutunun ilk değeri yerine, defterdeki adı ver.'], i: [DEFT('@0:deftere'), ...YER('@0:kutunun')]},
    's7-saklamadi': {c: ['Form deftere bakıyor, güzel! Ama oraya kimse yazmıyor. Kapanış sorusunun içinde adı ve rengi sakla.'], i: [DEFT('@0:deftere'), ...YER('@0:kapanış')]},
    's7-yarim': {c: ['Ad duruyor, yarısı tamam! Aynısını renk için yap. Sırasını sakla, listeyi de o sırayla aç.'], i: YER('@0:listeyi')},
    's7-liste': {c: ['Ad duruyor! Rengi de sakladın, ama liste hep ilk satırla açılıyor. Oradaki sıfırın yerine defterdeki sayıyı koy.'], i: YER('@0:oradaki')},
    's7-renk': {c: ['Ad duruyor, renk durmuyor. Yazdığın satırın adıyla okuduğun aynı mı? Rengin sırası sayı olarak gitmeli.'], i: [DEFT('@0:satırın'), ...YER('@0:rengin')]},
    's7-ad': {c: ['Renk duruyor, ad durmuyor. Kapanışta adı da sakla, kutunun ilk değerine defterdeki adı ver.'], i: [DEFT('@0:sakla'), ...YER('@0:kutunun')]},
    's7-anahtar': {c: ['Yazdım, kapattım, açtım. Form yine eski halinde. Deftere yazdığın adlarla okuduğun adlar aynı mı, bak.'], i: [DEFT('@0:deftere'), ...YER('@0:okuduğun')]},
    's7-true': {c: ['Taslak duruyor, son bir tuzak kaldı! Dokunmadan kapatınca zarfın içi boş, boşluğu saklıyorsun. Pencereyi kopyasıyla birlikte aç.'], i: YER('@0:pencereyi')},
    's7-ipucu': {c: ['Üç iş var. Kapanışta çıkmadan önce iki değeri deftere yaz. Ad yazı, rengin sırası tam sayı olarak okunur.'], i: [['@0:kapanışta', 'fare', '24:isClosed']]},
    's7-ipucu2': {c: ['Açarken kutuya defterdeki adı, listeye defterdeki sayıyı ver. Taslak dokunmadan siliniyorsa, açma emrine true ekle.'], i: [['@0:kutuya', 'fare', '12:""']]},
    's7-goster': {gosteri: true, kod: B7, ortam: O7, duzen: 'esit', c: [
      ['Kapanışta, çıkmadan önce adı ve rengin sırasını saklıyorum.', null, 0.2], ['Açarken ikisini defterden veriyorum. Bir de true, dokunulmasa da dolu gelsin.', null, 0.2], ['Kurtlar yazıp kapatıyorum. Açıyorum, duruyor!', null, 0.3],
    ], i: [['@0:adı', 'ekle', 25, G + SAD], ['@0:rengin', 'ekle', 26, G + SRENK], ['@1', 'degistir', 12, '""', TAD], ['@1:defterden', 'degistir', 13, 'RENK, 0', 'RENK, ' + TRENK], ['@1:true', 'arasina', 15, ');', ', true'], CAL('@1!-10'), YAZ('@2', 'ad', 'Kurtlar'), ESC('@2:kapatıyorum+10'), CAL('@2:açıyorum'), ['@2:duruyor', 'fare', 'panel:ui/ad']]},
    's8-dogru': {c: ['Form artık senin dünyanda da çalışıyor. Bundan sonra oyuncuların ne yazarsa, sen okursun!'], i: [['@0', 'kutla', 'gorev']]},
  },
  dene: {
    1: [
      ['s1-bos', B1], ['s1-main', ALT([RENK], IKAME(ANA(), '    ' + AC, '    ' + AC + '\n    ' + LAST), GOVDE(''))], ['s1-kimden', K1(LAST.replace('ctx.', ''), DATA)], ['s1-tirnak', K1('p.send("Değişen: ctx.getLast()");', DATA)], ['s1-icinde', ALT([RENK], ANA(), EL('', ...KAPAN(LAST, DATA), ''))], ['s1-ustte', ALT([RENK], ANA(), EL('', LAST, DATA, '', ...KAPAN()))], ['s1-silindi', ALT([RENK], ANA(), EL('', LAST, DATA))],
      ['s1-ters', K1(LAST.replace('getLast()', 'getData().stringify()'), DATA.replace('getData().stringify()', 'getLast()'))], ['s1-ters2', K1(LAST.replace('getLast()', 'getData().stringify()'))], ['s1-tek', K1('p.send("Değişen: " + ctx.getLast() + " Veri: " + ctx.getData().stringify());')], ['s1-etiket', K1(LAST.replace('Değişen', 'Degisen'), DATA)], ['s1-veri', K1(LAST)], ['s1-last', K1(DATA)], ['s1-ipucu', IPU], ['s1-ipucu2', IPU],
      ['s1-dogru', K1('var son = ctx.getLast();', VERI, '', 'p.send("Değişen: " + son);', 'p.send("Veri: " + veri.stringify());')],
    ],
    2: [['s2-enter', 1], ['s2-yavas', 2], ['s2-ipucu', IPU], ['s2-dogru', 0]],
    3: [['s3-ad', [['tasi', 1, 2]]], ['s3-mavi', [['tasi', 2, 2]]], ['s3-sira', [['tasi', 3, 1]]], ['s3-tam', [['tasi', 4, 1]]], ['s3-virgul', [['tasi', 5, 2]]], ['s3-anahtar', [['tasi', 6, 2]]], ['s3-dogru', [[1, 1], [2, 1], [3, 2], [4, 2], [5, 3], [6, 4]].map((x) => ['tasi', ...x])]],
    4: [
      ['s4-bos', B4], ['s4-sessiz', T4([VERI, AD, SIRA, '', KURDU], KURSA.replace('"kur"', '"Kur"'))], ['s4-id', T4([VERI, AD, SIRA, '', KURDU], KURSA.replace('"kur"', '"dugme"'))], ['s4-tekesit', T4([VERI, AD, SIRA, '', KURDU], KURSA.replace('===', '='))], ['s4-kutu', T4(['var ad = ctx.getString("ad");', SIRA, '', KURDU])], ['s4-hersey', K4(VERI, AD, SIRA, '', KURDU)], ['s4-disarida', K4(VERI, AD, SIRA, '', ...BL(KURSA, ''), KURDU)], ['s4-tersi', T4([VERI, AD, SIRA, '', KURDU], KURSA.replace('===', '!=='))],
      ['s4-adi', T4(['p.send("Klan kuruldu: " + ctx.getLast());'])], ['s4-adsayi', T4([VERI, AD.replace('String', 'Int'), SIRA, '', KURDU])], ['s4-yazi', T4([VERI, AD, 'var renk = veri.getString("renk");', '', KURDU])], ['s4-renk', T4([VERI, AD, SIRA.replace('.index', ''), '', KURDU])], ['s4-tablo', T4([VERI, AD, SIRA, '', KURDU.replace('KOD[', 'RENK[')])], ['s4-sonda', T4([VERI, AD, SIRA, '', 'p.send("Klan kuruldu: " + ad + KOD[renk]);'])],
      ['s4-renksiz', T4([VERI, AD, '', 'p.send("Klan kuruldu: " + ad);'])], ['s4-elle', T4([VERI, AD, '', 'p.send("Klan kuruldu: §a" + ad);'])], ['s4-isim', T4([VERI, AD.replace('"ad"', '"isim"'), SIRA, '', KURDU])], ['s4-metin', T4([VERI, AD, SIRA, '', 'p.send("Klan kuruldu " + KOD[renk] + ad);'])], ['s4-ipucu', IPU], ['s4-ipucu2', IPU],
      ['s4-dogru', T4([VERI, 'var renk = RENK.indexOf(String(veri.getString("renk")));', '', 'p.send("Klan kuruldu: " + KOD[renk] + veri.getString("ad"));'])],
    ],
    5: [
      ['s5-bos', B5], ['s5-sira', K5('p.openUI(true, ui);')], ['s5-harf', K5('p.openUI(ui, True);')], ['s5-tus', IKAME(C5, '    ui.getCurrent().keybind(28, "kur", "Kur");', '')], ['s5-false', K5('p.openUI(ui, false);')], ['s5-disari', K5('p.openUI(ui), true;')], ['s5-yok', K5('')], ['s5-yer', IKAME(B5, 'keybind(28, "kur", "Kur")', 'keybind(28, "kur", "Kur", true)')], ['s5-ipucu', IPU], ['s5-ipucu2', IPU],
      ['s5-dogru', K5('var hazir = true;\n\n    p.openUI(ui, hazir);')],
    ],
    6: [
      ['s6-bos', B6], ['s6-mesaj', K6(NOT, 'var ad = String(c.getValue("message")).split(" ")[1];', ...G6.slice(1))], ['s6-yazi', K6(NOT, OKU, '', 'ad.giveItem(mappet.createItem("minecraft:diamond", 5));')], ['s6-nesne', K6(NOT.replace('.getName()', ''), ...G6)], ['s6-sunucu', IKAME(K6(NOT, ...G6), 'p.getStates()', 'c.getServer().getStates()')], ['s6-herkes', ['var HEDEF;', '', ...K6('HEDEF = hedef.getName();', 'var ad = HEDEF;', ...G6.slice(1))]], ['s6-kime', K6(NOT, OKU, '', VER.replace('hedef.', 'p.'), ALDI)],
      ['s6-kimin', K6(NOT.replace('p.getStates', 'hedef.getStates'), ...G6)], ['s6-gormez', K6('', VER)], ['s6-ver', K6(NOT, '')], ['s6-yazmadi', K6('', ...G6)], ['s6-anahtar', K6(NOT.replace('odul_hedef', 'hedef'), ...G6)], ['s6-sayi', K6(NOT, ...G6.slice(0, -2), VER.replace(', 5', ', 1'), ALDI)], ['s6-don', K6(NOT, OKU, BUL, '', ...BL('if (!hedef)', 'p.send("§c" + ad + " oyunda değil");'), '', VER, ALDI)], ['s6-yok', K6(NOT, OKU, BUL, '', VER, ALDI)], ['s6-metin', K6(NOT, OKU, BUL, '', ...BL('if (!hedef)', 'p.send("Oyuncu çıkmış");', 'return;'), '', VER, ALDI)], ['s6-genel', K6(NOT, OKU, BUL)], ['s6-ipucu', IPU], ['s6-ipucu2', IPU],
      ['s6-dogru', K6(NOT, OKU, BUL, '', ...BL('if (hedef)', VER), ...BL('else', 'p.send(ad + " oyunda değil");'))],
    ],
    7: [
      ['s7-bos', B7], ['s7-d', K7(TAM, SAD.replace('p.getStates()', 'd'), SRENK)], ['s7-donus', ALT([RENK], ANA({d: 1, ...TAM}), EL(VERI, '', ...BL('if (ctx.isClosed())', 'return;', SAD, SRENK)))], ['s7-index', K7(TAM, SAD, SRENK.replace('.index', ''))], ['s7-tur', K7(TAM, SAD, 'p.getStates().setString("taslak_renk", veri.getString("renk"));')], ['s7-acmadi', K7({ac: ACT}, SAD, SRENK)], ['s7-saklamadi', K7(TAM)], ['s7-yarim', K7({ad: TAD, ac: ACT}, SAD)], ['s7-liste', K7({ad: TAD, ac: ACT}, SAD, SRENK)], ['s7-renk', K7(TAM, SAD, SRENK.replace('taslak_renk', 'renk'))], ['s7-ad', K7({renk: TRENK, ac: ACT}, SAD, SRENK)], ['s7-anahtar', K7(TAM, SAD.replace('taslak_ad', 'ad'), SRENK.replace('taslak_renk', 'renk'))], ['s7-true', K7({...TAM, ac: AC}, SAD, SRENK)], ['s7-ipucu', IPU], ['s7-ipucu2', IPU],
      ['s7-dogru', ALT([RENK], ANA({d: 1, ...TAM, ac: AC}), EL(VERI, '', ...KAPAN(), '', SAD, SRENK))],
    ],
  },
}));
