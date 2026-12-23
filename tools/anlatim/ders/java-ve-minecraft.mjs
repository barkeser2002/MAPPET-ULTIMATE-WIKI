// 116. ders: Java'ya ne zaman inilir. Düğme varken kabloya dokunma, tohumlu şans, sunucuda olmayan ekran, sessiz hata, kabloya tek fonksiyondan ve yedekli dokunmak. Benzetmeler: düğme ile kablo, tohum ekmek, televizyon stüdyosu, görünmez kalkan, yanlış numara ile yanlış adres, duman alarmı. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const HARF = '\\p{L}\\p{N}_', TEK = (a) => new RegExp(`(?<![${HARF}])${a}(?![${HARF}])`, 'gu');
const SOZ = [['Java', 'Cava'], ['Random', 'Rendım'], ['typeof', 'tayp of'], ['try', 'tıray'], ['catch', 'keç'], ['throw', 'trov'], ['true', 'tru'], ['false', 'fols'], ['False', 'Fols'], ['undefined', 'andifaynd'], ['main', 'meyn'], ['mc', 'me ce'], ['client', 'klayınt'], ['tick', 'tik']].map(([a, b]) => [TEK(a), b]);
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], BLOK = (bas, ...ic) => [bas, '{', ...IC(ic), '}'], DEG = (l, a, b) => l.map((x) => x.replace(a, () => b)), CIK = (l, a) => l.filter((x) => !x.includes(a));
// 1: düğme varken kablo
const B1 = ['// Yalnız 1.12.2 adlarıyla çalışır.', ...F('main(c)', 'var p = c.getSubject(),', '    mc = p.getMinecraftPlayer(),', '    enCok = mc.func_110138_aP();', '', 'mc.func_70606_e(enCok);', 'mc.field_70159_w = 0;', 'mc.field_70181_x = 0.6;', 'mc.field_70179_y = 0;', 'mc.field_70133_I = true;')];
const K1 = (...s) => F('main(c)', 'var p = c.getSubject();', '', ...s), HAM1 = (...s) => F('main(c)', 'var p = c.getSubject(),', '    mc = p.getMinecraftPlayer();', '', ...s), DOLDUR = 'p.setHp(p.getMaxHp());', ZIPLA = 'p.setMotion(0, 0.6, 0);', C1 = K1(DOLDUR, ZIPLA);
// 2: günün indirimi
const URUN = '["elma", "ekmek", "kılıç", "kalkan", "iksir"]', GUN = 'Math.floor(Date.now() / 86400000)', TYPE = 'Java.type("java.util.Random")', YAZ2 = (n = 'URUNLER[i]') => `c.getSubject().send("§6Günün indirimi: §f" + ${n});`;
const B2 = [`var URUNLER = ${URUN};`, '', ...F('main(c)', `var gun = ${GUN},`, '    i = Math.floor(Math.random() * URUNLER.length);', '', YAZ2())];
const K2 = (var_, son = YAZ2(), type = TYPE) => [`var Random = ${type},`, `    URUNLER = ${URUN};`, '', ...F('main(c)', ...var_, '', son)], V2 = (r = 'new Random(gun)', i = 'r.nextInt(URUNLER.length)') => [`var gun = ${GUN},`, `    r = ${r},`, `    i = ${i};`], C2 = K2(V2());
// 3: sunucuda ekran yok
const SINIF = 'var Minecraft = Java.type("net.minecraft.client.Minecraft");', HOS = 'sendTitle("§6Hoş geldin");', BEN = ['var ben = Minecraft.func_71410_x().field_71439_g,', '    p = c.getServer().getPlayer(ben.func_70005_c_());', '', 'p.' + HOS];
const B3 = [SINIF, '', ...F('main(c)', ...BEN)], K3 = (...s) => F('main(c)', ...s), C3 = K3('c.getSubject().' + HOS);
// 4: üç vuruş, bir hasar
const VAR4 = ['var p = c.getSubject(),', '    v = p.rayTrace(8).getEntity();', '', 'if (!v) return;', ''], MC4 = 'var mc = v.getMinecraftEntity();', CAN4 = 'p.send("§7Zombinin canı: §f" + v.getHp());', UC = (...s) => BLOK('for (var i = 0; i < 3; i++)', ...s), VUR = 'v.damage(4);';
const K4 = (...s) => F('main(c)', ...VAR4, ...s, '', CAN4), KAT4 = (sifir) => K4(MC4, '', ...UC(sifir, VUR)), OKUNUR = 'mc.hurtResistantTime = 0;', SIFIR = 'mc.field_70172_ad = 0;', B4 = KAT4(OKUNUR), C4 = KAT4(SIFIR);
// 7: ad tutmazsa da çalışsın
const M7 = F('main(c)', 'var v = c.getSubject().rayTrace(8).getEntity();', '', 'if (!v) return;', '', ...BLOK('if (!dokunulmazligiKaldir(v))', 'v.damage(12);', 'return;'), '', ...UC('dokunulmazligiKaldir(v);', VUR));
const K7 = (...s) => [...F('dokunulmazligiKaldir(v)', ...s), '', ...M7], HAM7 = 'v.getMinecraftEntity().field_70172_ad = 0;', SOR = 'if (typeof mc.field_70172_ad !== "number") throw "alan yok";', TRUE = 'return true;', FALSE = 'return false;', LOG = 'mappet.getLogger().warning("dokunulmazligiKaldir çalışmadı: " + e);';
const DENER = (dene, yakala = [LOG, '', FALSE]) => K7(...BLOK('try', ...dene), ...BLOK('catch (e)', ...yakala)), ISI = [MC4, '', SOR, '', SIFIR, '', TRUE];
const B7 = K7(HAM7, '', TRUE), C7 = DENER(ISI);
export const KONTROL = {1: [B1, C1], 2: [B2, C2], 3: [B3, C3], 4: [B4, C4], 7: [B7, C7]};
// ---- Gösterilerin kodları ve dünyaları ----
const FONK = (...l) => l.map(([f, ad]) => ['fonk', f, ad]);
const HAMINEK = 'mc = inek.getMinecraftEntity();', D1 = ['// İnternetten buldum, çalışıyor.', ...F('main(c)', 'var inek = c.getSubject().rayTrace(8).getEntity(),', '    ' + HAMINEK, '', 'mc.field_70181_x = 0.8;', 'mc.field_70133_I = true;')], D1T = F('main(c)', 'var inek = c.getSubject().rayTrace(8).getEntity();', ''), OI = {konum: [0.5, 0.5], yaw: 0, pitch: 11, varliklar: [['cow', 0.5, 4.5]], kontrol: FONK(['main', 'İneği uçur'])};
const NOBET = (n = 'KISILER[i]') => `c.send("§eBugünün nöbetçisi: §f" + ${n});`, SANS = 'var i = Math.floor(Math.random() * KISILER.length);', URET = [`var gun = ${GUN},`, '    r = new Random(gun),', '    i = r.nextInt(KISILER.length);'];
const D2 = ['var KISILER = ["Ada", "Ece", "Mert", "Efe", "Su"];', '', ...F('main(c)', SANS, '', NOBET())], D2T = [`var Random = ${TYPE},`, '    KISILER = ["Ada", "Ece", "Mert", "Efe"];', '', ...F('main(c)', `var gun = ${GUN},`, '    r = new Random(gun);', '', NOBET('KISILER[r.nextInt(KISILER.length)]'))];
const O2 = {oyuncular: ['Ece'], bas: 1790000000000}, OD2 = {...O2, kontrol: [...FONK(['main', 'Nöbetçi kim?']), 'gun']};
const CADI = {gercekHasar: true, hasarSayisi: true, konum: [0.5, 0.5], yaw: 0, varliklar: [['witch', 0.5, 3.5, {can: 26}]]}, ZOMBI = {...CADI, varliklar: [['zombie', 0.5, 3.5, {can: 20}]]}, UCLUK = FONK(['main', 'Üçlü kesik']);
const D4 = F('main(c)', 'var v = c.getSubject().rayTrace(8).getEntity();', '', ...UC(VUR)), D4B = F('main(c)', 'var v = c.getSubject().rayTrace(8).getEntity(),', '    mc = v.getMinecraftEntity();', '', 'v.damage(2);', '', 'c.send("Okunur ad: " + mc.hurtResistantTime);', 'c.send("Oyundaki ad: " + mc.field_70172_ad);');
const D7 = (...s) => [...F('kalkaniIndir(v)', ...s), '', ...F('main(c)', 'var v = c.getSubject().rayTrace(8).getEntity();', '', ...UC('kalkaniIndir(v);', VUR))], D7T = D7(...BLOK('try', HAM7), ...BLOK('catch (e)', 'mappet.getLogger().warning("Kalkan inmedi: " + e);'));
// ---- Tahta. x artı sol, x eksi sağ taraftır ----
const KUP = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([ad, x, y, z, ...(m === undefined ? [] : [m])]); return l; };
const TEMIZ = KUP('air', -14, 64, 1, 14, 73, 24), DUZ = [...TEMIZ, ...KUP('grass', -12, 63, 1, 12, 63, 14)];
const KIM = (ad, x, z, o) => ({tur: 'villager', ad, x, z, yon: 180, ...o});
const OYUN = (ad, o, y = 40, h = 800) => ({t: 'oyun', x: 210, y, w: 1500, h, ad, gir: 4, bak: [[0, 0.5, -0.6, 0, -2]], ...o}), B = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son: son + '-5'} : {}), ...o}), ALTI = (l) => l.map(([yazi, r, an, son, punto = 110]) => B(0, 1920, 890, yazi, punto, r, an, son));
const KOD = (x, y, w, punto, r, an, son, ...satirlar) => ({t: 'kod', x, y, w, punto, r, an, ...(son ? {son: son + '-5'} : {}), satirlar});
// Lambalı ev: duvarın içinde kablo ya da su borusu
const EV = (duvar) => [...KUP('planks', -7, 63, 3, 7, 63, 12), ...KUP(duvar, -7, 64, 10, 7, 69, 10), ...KUP('log', 7, 64, 4, 7, 69, 10), ...KUP('log', -7, 64, 4, -7, 69, 10), ...KUP('stonebrick', -7, 64, 12, 7, 69, 12)], LAMBA = (acik) => KUP(acik ? 'lit_redstone_lamp' : 'redstone_lamp', -1, 68, 9, 2, 68, 9);
const DUGME = [['quartz_block', 4, 64, 7], ['stone_button', 4, 65, 7]], ICTE = (blok) => [...KUP('stonebrick', -7, 64, 11, 7, 69, 11), ...KUP(blok, -5, 65, 11, 4, 65, 11), ...KUP(blok, -2, 65, 11, -2, 69, 11)], DELIK = KUP('air', -4, 64, 10, -1, 66, 10);
// İki bahçe
const CIT = (x) => [...KUP('fence', x - 2, 64, 10, x + 2, 64, 10), ...KUP('fence', x - 2, 64, 7, x - 2, 64, 10), ...KUP('fence', x + 2, 64, 7, x + 2, 64, 10), ...KUP('farmland', x - 1, 63, 7, x + 1, 63, 9)], EKIN = (blok, m) => [4, -4].flatMap((x) => [[x - 1, 8], [x + 1, 8], [x, 9]].map(([a, z]) => [blok, a, 64, z, ...(m === undefined ? [] : [m])])), BOSBAHCE = [4, -4].flatMap((x) => KUP('air', x - 1, 64, 7, x + 1, 66, 9));
// Televizyon stüdyosu ve evler
const STUDYO = [...KUP('quartz_block', 1, 63, 5, 8, 63, 11), ...KUP('wool', 1, 64, 11, 8, 68, 11, 11), ...KUP('wool', 2, 67, 10, 7, 67, 10, 4), ['glowstone', 1, 68, 10], ['glowstone', 8, 68, 10], ...KUP('planks', 3, 64, 8, 6, 64, 8)];
const EKRAN = (x, acik) => KUP('concrete', x - 1, 65, 9, x + 1, 66, 9, acik ? 4 : 15), EVCIK = (x, cati) => [...KUP('planks', x - 2, 63, 5, x + 2, 63, 10), ...KUP('planks', x - 2, 64, 10, x + 2, 67, 10), ...KUP('wool', x - 2, 68, 9, x + 2, 68, 10, cati), ...KUP('stonebrick', x - 1, 64, 9, x + 1, 64, 9), ...EKRAN(x, false)];
// Görünmez kalkan: vuran solda, vurulan sağda
const KALKAN = KUP('stained_glass', -1, 64, 6, -1, 66, 9, 3), KALKANSIZ = KUP('air', -1, 64, 6, -1, 66, 9);
// Yanlış numara, yanlış adres
const TELEFON = [['quartz_block', 3, 64, 7], ['noteblock', 3, 65, 7]], KUTU = [['fence', -3, 64, 7], ['redstone_block', -3, 65, 7]], ZARF = [['carpet', -3, 66, 7, 0]];
// Kapıdaki ad ve alarm
const KAPI = [...KUP('brick_block', -6, 64, 9, 6, 69, 9), ...KUP('iron_door', 0, 64, 8, 0, 65, 8, 0), ...KUP('stonebrick', 4, 66, 8, 4, 67, 8)], ZIL = (acik) => [[acik ? 'lit_redstone_lamp' : 'redstone_lamp', 4, 68, 8]];
// ---- Kısa yollar ----
const CAL = (z) => [z, 'tikla', 'calistir'], BAS = (z, f = 'main') => [z, 'panelbas', `fonk/${f}`], GUNU = (z) => [z, 'panelbas', 'gun'], OY = (z) => [z, 'fare', 'oyun'], SOH = (z) => [z, 'fare', 'sohbet'], KUT = ['@0', 'kutla', 'oyun'], Y = (z) => [z, 'isaret', '$yer'], GRV = (z) => [z, 'fare', 'gorev'];
// ---- Gerçek sayfada denenen durumlar ----
const IPU = [['ipucu']];
const DENE = {
  1: [
    ['s1-ayni', B1], ['s1-okunur', HAM1('mc.setHealth(mc.getMaxHealth());', ZIPLA)], ['s1-mcyok', CIK(B1, 'getMinecraftPlayer')], ['s1-ham', HAM1(DOLDUR, 'mc.field_70181_x = 0.6;')], ['s1-ipucu', IPU], ['s1-kalan', HAM1(DOLDUR, ZIPLA)], ['s1-cansiz', K1(ZIPLA)], ['s1-ziplamasiz', K1(DOLDUR)], ['s1-ipucu2', IPU],
    ['s1-yan', K1(DOLDUR, 'p.setMotion(0.6, 0, 0);')], ['s1-az', K1(DOLDUR, 'p.setMotion(0, 0.1, 0);')], ['s1-parantez', K1('p.setHp(p.getMaxHp);', ZIPLA)], ['s1-dogru', F('main(c)', 'var p = c.getSubject();', '', 'p.setHp(p.getMaxHp());', 'p.addMotion(0, 0.6, 0);')],
  ],
  2: [
    ['s2-ayni', B2], ['s2-import', ['import java.util.Random;', '', ...B2]], ['s2-ad', K2(V2(), undefined, 'Java.type("java.util.random")')], ['s2-newsuz', K2(V2('Random(gun)'))], ['s2-ipucu', IPU], ['s2-sinif', K2([`var gun = ${GUN};`], YAZ2('URUNLER[Random.nextInt(gun)]'))], ['s2-tirnak', K2(V2('new Random("gun")'))], ['s2-yarim', K2([`var gun = ${GUN},`, '    r = new Random(gun),', '    i = Math.floor(Math.random() * URUNLER.length);'])], ['s2-ipucu2', IPU],
    ['s2-bos', K2(V2('new Random()'))], ['s2-saat', K2(V2('new Random(Date.now())'))], ['s2-ustte', [`var Random = ${TYPE},`, `    URUNLER = ${URUN},`, `    r = new Random(${GUN});`, '', ...F('main(c)', 'var i = r.nextInt(URUNLER.length);', '', YAZ2())]], ['s2-mappet', DEG(B2, 'Math.floor(Math.random() * URUNLER.length)', 'mappet.random(0, 4)')], ['s2-kalan', DEG(B2, 'Math.floor(Math.random() * URUNLER.length)', 'gun % URUNLER.length')], ['s2-sinirsiz', K2(V2(undefined, 'r.nextInt()'))], ['s2-sabit', K2(V2('new Random(7)'))],
    ['s2-dogru', [`var URUNLER = ${URUN};`, '', ...F('main(c)', `var Random = ${TYPE},`, `    r = new Random(${GUN});`, '', 'r.nextInt();', YAZ2('URUNLER[r.nextInt(URUNLER.length)]'))]],
  ],
  3: [
    ['s3-ayni', B3], ['s3-kalan', B3.slice(2)], ['s3-kutusuz', K3('p.' + HOS)], ['s3-sunucu', ['var Sunucu = Java.type("net.minecraft.server.MinecraftServer");', '', ...C3]], ['s3-ipucu', IPU], ['s3-sessiz', ['var Minecraft = null;', '', 'try', '{', '    Minecraft = Java.type("net.minecraft.client.Minecraft");', '}', 'catch (e)', '{', '}', '', ...F('main(c)', 'if (!Minecraft) return;', '', 'var ben = Minecraft.func_71410_x().field_71439_g;', '', 'c.getServer().getPlayer(ben.func_70005_c_()).' + HOS)]],
    ['s3-ilk', K3('c.getServer().getAllPlayers().get(0).' + HOS)], ['s3-ad', K3('c.getServer().getPlayer("Ece").' + HOS)], ['s3-ipucu2', IPU], ['s3-herkes', K3('var l = c.getServer().getAllPlayers();', '', 'for (var i = 0; i < l.size(); i++) l.get(i).' + HOS)], ['s3-sohbet', K3('c.getSubject().send("§6Hoş geldin");')], ['s3-dogru', K3('var p = c.getSubject();', '', 'p.' + HOS)],
  ],
  4: [
    ['s4-ayni', B4], ['s4-yontem', KAT4('mc.setHurtResistantTime(0);')], ['s4-disarida', K4('v.getMinecraftEntity().field_70172_ad = 0;', '', ...UC(VUR))], ['s4-ipucu', IPU], ['s4-tek', K4('v.damage(12);')], ['s4-yazim', KAT4('mc.field_70127_ad = 0;')], ['s4-komsu', KAT4('mc.field_70737_aN = 0;')], ['s4-ipucu2', IPU], ['s4-deger', KAT4('mc.field_70172_ad = 20;')], ['s4-esittir', KAT4('mc.field_70172_ad == 0;')], ['s4-mappet', K4('', ...UC('v.field_70172_ad = 0;', VUR))],
    ['s4-ara', K4(...UC('c.scheduleScript(i * 11, function (c2) { v.damage(4); });'))], ['s4-elle', K4(VUR, 'v.setHp(8);')], ['s4-dogru', K4(...UC(VUR, 'v.getMinecraftEntity().field_70172_ad = 0;'))],
  ],
  5: [['s5-hizli', 0], ['s5-ipucu', IPU], ['s5-modul', 2], ['s5-dogru', 1]],
  7: [
    ['s7-ayni', B7], ['s7-tryyetmez', DENER([HAM7, '', TRUE])], ['s7-catchyok', K7(...ISI)], ['s7-ipucu', IPU], ['s7-sessiz', K7(...BLOK('try', ...ISI), ...BLOK('catch (e)'), '', FALSE)], ['s7-yalnizif', K7(MC4, '', 'if (typeof mc.field_70172_ad !== "number") return false;', '', SIFIR, '', TRUE)], ['s7-truesonda', K7(...BLOK('try', MC4, '', SOR, '', SIFIR), ...BLOK('catch (e)', LOG), '', TRUE)], ['s7-ipucu2', IPU],
    ['s7-ters', DENER(DEG(ISI, '!==', '==='))], ['s7-tirnaksiz', DENER(DEG(ISI, '"number"', 'number'))], ['s7-trueyok', DENER([MC4, '', SOR, '', SIFIR])], ['s7-sifiryok', DENER([MC4, '', SOR, '', TRUE])], ['s7-duzey', DENER(ISI, [LOG.replace('warning', 'info'), '', FALSE])], ['s7-falseyok', DENER(ISI, [LOG])], ['s7-ipucu3', IPU], ['s7-hep', K7(...BLOK('try', ...ISI), ...BLOK('catch (e)', FALSE), ...BLOK('finally', 'mappet.getLogger().warning("dokunulmazligiKaldir çalıştı");'))],
    ['s7-dogru', K7(MC4, '', ...BLOK('if (typeof mc.field_70172_ad !== "number")', 'mappet.getLogger().warning("dokunulmazligiKaldir: field_70172_ad bulunamadı");', '', FALSE), '', SIFIR, '', TRUE)],
  ],
};

export default ders(oku({
  slug: 'java-ve-minecraft', no: 116, seviye: 'zor', baslik: 'Java’ya ne zaman inilir',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 7, kod: C7, ortam: {...ZOMBI, kontrol: UCLUK}, duzen: 'oyun', on: 0.9, art: 1, c: [
      'Aynı anda üç kez vuruyorum. Üçü de sayıldı!',
      ['Normalde Minecraft ikisini yutar, Mappet’te de bunun emri yok. Kabloya biraz dokunduk.', null, 0.3],
    ], i: [BAS('@0:vuruyorum'), OY('@0!')]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 7, kod: C7, ortam: {...ZOMBI, java: {adlar: 'okunur'}, kontrol: UCLUK}, duzen: 'oyun', on: 0.3, art: 1.4, c: [
      'Aynı script, başka bir sürüm. Burada kablonun yeri değişmiş. Yine de on iki hasar!',
      ['Yedek yola geçti, sebebini de günlüğe yazdı. Bunu bugün sen yazacaksın.', null, 0.3],
    ], i: [BAS('@0:yine'), ['@1:günlüğe', 'isaret', 'sohbet', '@son']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: {}, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste dünyalar arasında gidip geldin. Bugün Mappet’in altına bakıyoruz, Java’ya.',
      'Ne zaman inilir, ne zaman hiç gerek yok. İnince de kırılmadan nasıl dönülür.',
    ], perde: {gorsel: GIRIS(116, 'Zor', 'Java’ya ne zaman inilir', [['Düğmesi varsa Java’ya inme', '@1:ne'], ['Güne bağlı şans: Random', '@1:ne#2'], ['Sunucuda olmayan ekran', '@1:inince'], ['Kırılmayan Java satırı', '@1:nasıl']])}},
    // ---- 1: düğme ve kablo ----
    {ad: 'lamba', kisim: 'anlat', bolum: 'Düğme ve kablo', gosteri: true, adim: 1, kod: B1, ortam: {}, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Lambayı yakmak için düğmeye basarsın. Duvarın içinde ne olduğu seni ilgilendirmez.',
      'Duvarı kırıp kabloya dokunsan da yanar. Ama aynı yeri komşunun evinde kırarsan su borusu çıkar!',
      'Mappet emirleri düğmedir. Java ise kablodur. Her Minecraft sürümü ayrı bir evdir, kablonun yeri değişir.',
    ], perde: {gorsel: [
      OYUN('Bizim ev', {bak: [[0, 0.5, 1.2, 0, -4]], ek: [[0, [...TEMIZ, ...EV('planks'), ...ICTE('redstone_block'), ...LAMBA(false), ...DUGME]], ['@0:düğmeye', LAMBA(true)], ['@0!', LAMBA(false)], ['@1:kırıp', DELIK], ['@1:yanar', LAMBA(true)], ['@1:komşunun', [...EV('brick_block'), ...ICTE('redstone_block'), ...LAMBA(false)]], ['@1:kırarsan', [...ICTE('water'), ...DELIK]], ['@2', [...EV('planks'), ...ICTE('redstone_block'), ...LAMBA(true)]], ['@2:java', DELIK], ['@2:her', [...EV('brick_block'), ...DELIK, ...ICTE('water')]], ['@2:kablonun', [...EV('stonebrick'), ...KUP('air', -4, 64, 10, -1, 66, 10), ...ICTE('sand')]]],
        canlilar: [KIM('Ece', 5.9, 7.5, {yon: 90, salla: ['@0:düğmeye', '@2']}), KIM('Efe', -5.3, 8, {bas: '@1', yon: 250, salla: ['@1:kırıp', '@1:kabloya', '@1:kırarsan', '@2:java'], unlem: '@1:su'})], parcacik: [['@1:dokunsan', 'crit', -2, 66, 9.6, 20, 0.6, 0.1], ['@1:su', 'splash', -2, 66, 9.4, 60, 1, 0.2], ['@1:su+12', 'splash', -2, 65.6, 9.2, 60, 1.2, 0.2]]}),
      ...ALTI([['Düğmeye bas, yanar', 'yesil', 6, '@1'], ['Kabloya dokun, o da yanar', 'sari', '@1', '@1:ama'], ['Komşuda: su borusu!', 'mavi', '@1:ama', '@2'], ['Mappet emri: düğme', 'yesil', '@2', '@2:java'], ['Java: kablo', 'pembe', '@2:java', '@2:her'], ['Her sürüm ayrı bir ev', 'turuncu', '@2:her']]),
    ]}},
    {ad: 'inek', kisim: 'anlat', bolum: 'Uçan inek', gosteri: true, adim: 1, kod: D1, ortam: OI, duzen: 'kod', on: 0.4, art: 1.4, c: [
      'İnternette bir script buldum. Ne yapıyor dersin, okuyabiliyor musun?',
      ['Basıyorum. İnek uçtu!', null, 0.3],
      ['Şu satır Minecraft’ın kendi nesnesini alıyor, ona ham nesne denir. Üstündeki adlar da birer numara.', null, 0.9],
    ], i: [['@0:yapıyor', 'oku', [7, 8], 0.9], ['@0:musun', 'duzen', 'oyun'], BAS('@1:basıyorum'), OY('@1:inek'), ['@2', 'duzen', 'kod'], ['@2:şu', 'isaret', '5:' + HAMINEK, '@2:üstündeki'], ['@2:üstündeki', 'fare', '7:field_70181_x'], ['@2:üstündeki', 'etiket', '7:field_70181_x', 'yukarı hız', 'sari', '@son']]},
    {ad: 'guncel', kisim: 'anlat', gosteri: true, adim: 1, kod: D1, ortam: {...OI, java: {adlar: 'okunur'}}, duzen: 'oyun', on: 0.3, art: 1.4, c: [
      'Aynı scripti başka bir sürüme koydum. Basıyorum. İnek bana bakıyor, hata bile yok.',
      ['Mappet’te bunun düğmesi var. Kablolu satırlar gidiyor, yerine tek satır geliyor. Ortadaki sayı yukarı hız.', null, 0.2],
      ['Basıyorum. Hop! Bu satır her sürümde çalışır.', null, 0.2],
    ], i: [BAS('@0:basıyorum'), OY('@0:inek'), ['@1', 'duzen', 'kod'], ['@1:kablolu', 'sec', 5, 8], ['@1:gidiyor', 'kod', D1T], ['@1:tek', 'ekle', 4, '    inek.setMotion(0, 0.8, 0);'], ['@1:ortadaki', 'fare', '5:0.8'], ['@1!', 'duzen', 'oyun'], BAS('@2:basıyorum'), OY('@2:hop')]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 1, kod: B1, ortam: {can: 6, konum: [0.5, 0.5], sira: 3}, duzen: 'kod', c: ['Küçük bir deneme. Bu scriptte tek bir satır ham nesneyi eline alıyor, o gidince altındakiler işe yaramaz. Hangi satır o? Üstüne dokun.'],
      dokun: {dogru: ['5:mc = p.getMinecraftPlayer()'], yakin: ['4:var p = c.getSubject()', '6:enCok = mc.func_110138_aP()', '8:mc.func_70606_e'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu script canı dolduruyor, sonra oyuncuyu zıplatıyor. İki işin de düğmesi var.',
      'Kablolu satırları sil. Canı en üste kadar doldur, sonra yukarı doğru hız ver.',
    ], i: [['@0:canı', 'etiket', '8:mc.func_70606_e', 'düğmesi: setHp', 'yesil', '@0+900'], ['@0:zıplatıyor', 'etiket', '10:mc.field_70181_x', 'düğmesi: setMotion', 'mavi', '@0+900'], GRV('@1:yukarı')]},
    // ---- 2: günün indirimi ----
    {ad: 'nobetci', kisim: 'anlat', bolum: 'Bugün nöbetçi kim?', gosteri: true, adim: 2, kod: D2, ortam: OD2, duzen: 'esit', on: 0.4, art: 0.8, c: [
      'Köyde her gün bir kişi nöbet tutuyor, onu şans seçiyor. Kim çıktı? Bir daha basıyorum. Bir daha.',
      ['Her basışta değişiyor. Böyle olursa herkes kurtulana kadar basar!', null, 0.3],
    ], i: [['@0:şans', 'fare', '5:Math.random'], BAS('@0:kim'), BAS('@0:basıyorum'), BAS('@0:daha#2'), ['@1', 'isaret', 'sohbet', '@son']]},
    {ad: 'tohum', kisim: 'anlat', bolum: 'Aynı tohum, aynı bitki', gosteri: true, adim: 2, kod: B2, ortam: {}, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Ece ile Efe aynı tohumu ekti. İkisinde de balkabağı çıktı. Ertesi gün başka tohum ektiler, ikisinde de karpuz.',
      'Java’nın Random sınıfı böyle bir bahçedir. Tohum olarak günün numarasını verirsin, o gün herkese aynı sayı çıkar.',
      ['Math.random ise rüzgârın getirdiği tohumdur. Ne çıkacağını kimse bilmez.', 'Met rendım ise rüzgârın getirdiği tohumdur. Ne çıkacağını kimse bilmez.'],
    ], perde: {gorsel: [
      OYUN('İki bahçe', {bak: [[0, 0.5, 1.8, 0, 12, 2.8]], ek: [[0, [...DUZ, ...CIT(4), ...CIT(-4)]], ['@0:tohumu', EKIN('sapling')], ['@0:balkabağı', EKIN('pumpkin')], ['@0:ertesi', BOSBAHCE], ['@0:tohum#2', EKIN('sapling')], ['@0:karpuz', EKIN('melon_block')], ['@1', BOSBAHCE], ['@1:tohum', EKIN('sapling')], ['@1:aynı', EKIN('pumpkin')], ['@2', BOSBAHCE], ['@2:rüzgârın', EKIN('sapling')], ['@2:çıkacağını', [['pumpkin', 3, 64, 8], ['cactus', 5, 64, 8], ['melon_block', 4, 64, 9], ['hay_block', -5, 64, 8], ['melon_block', -3, 64, 8], ['cactus', -4, 64, 9]]]],
        canlilar: [KIM('Ece', 1.35, 8.2, {yon: 170, salla: ['@0:tohumu', '@0:tohum#2', '@1:tohum']}), KIM('Efe', -0.35, 8.2, {yon: 190, salla: ['@0:tohumu', '@0:tohum#2', '@1:tohum'], unlem: '@2:kimse'})], parcacik: [['@0:balkabağı', 'happyVillager', 4.5, 65, 8.5, 16, 1.2, 0.05], ['@0:balkabağı', 'happyVillager', -3.5, 65, 8.5, 16, 1.2, 0.05], ['@0:karpuz', 'happyVillager', 4.5, 65, 8.5, 16, 1.2, 0.05], ['@0:karpuz', 'happyVillager', -3.5, 65, 8.5, 16, 1.2, 0.05], ['@2:rüzgârın', 'cloud', 0.5, 66, 7, 50, 5, 0.1]]}),
      ...ALTI([['Aynı tohum, aynı bitki', 'yesil', 6, '@0:ertesi'], ['Ertesi gün: başka tohum', 'sari', '@0:ertesi', '@1'], ['Rüzgâr: ne çıkarsa', 'pembe', '@2']]),
      {t: 'parcali', x: 460, y: 862, w: 1000, punto: 96, gir: '@1', goster: '@1', gizle: '@2-5', parcalar: [['new Random('], ['gun', 'tohum', '@1:tohum', 'sari', 'ust'], [')']]},
    ]}},
    {ad: 'uretec', kisim: 'anlat', bolum: 'Güne bağlı şans', gosteri: true, adim: 2, kod: D2, ortam: {...OD2, sira: 2}, duzen: 'kod', on: 0.4, art: 1, c: [
      'Nöbet listesine tohum ekliyorum. En üste, Java’dan Random sınıfını isteyen satır.',
      ['Tohum, günün numarası. Sonra listede kaç kişi varsa, o kadarlık bir sayı istiyorum.', null, 0.2],
      ['Basıyorum. Ada. Bir daha, yine Ada. Kaçış yok!', null, 0.2],
      ['Ertesi güne geçiyorum. Şimdi nöbet Efe’de.', null, 0.3],
    ], i: [['@0:en', 'degistir', 1, 'var KISILER', `var Random = ${TYPE},\n    KISILER`], ['@1:tohum', 'degistir', 6, SANS, URET.map((x, i) => (i ? '    ' + x : x)).join('\n')], ['@1!', 'fare', '8:nextInt'], ['@2', 'duzen', 'esit'], BAS('@2:basıyorum'), BAS('@2:yine'), GUNU('@3:ertesi'), BAS('@3:şimdi'), SOH('@3!')]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Pazarcının indirimi her basışta değişiyor. Bugün herkes aynı ürünü görsün, yarın başkasını.',
      'Günün numarası hazır. En üste Random sınıfını getir, günden bir üreteç yap, sayıyı ondan iste.',
    ], i: [['@0:indirimi', 'fare', '6:Math.random'], ['@1:numarası', 'isaret', '5:gun', '@1:en'], ['@1:en', 'fare', '1:var URUNLER'], ['@1:sayıyı', 'etiket', '6:Math.random()', 'yerine: nextInt', 'yesil', '@0+900']]},
    {ad: 'tuzak', kisim: 'anlat', bolum: 'Mert’in kara talihi', gosteri: true, adim: 2, kod: D2T, ortam: {...OD2, sira: 3}, duzen: 'esit', on: 0.4, art: 1, c: [
      'Küçük bir tuzak. Bu listede dört kişi var. Bugün Mert. Yarın, yine Mert. Öbür gün? Yine Mert!',
      ['Liste dört ya da sekiz kişiyse ilk sayı haftalarca aynı çıkar. İlkini çekip atıyorum, asıl sayı ikincisi.', null, 0.3],
      ['Basıyorum. Ada! Mert sonunda uyuyabilir.', null, 0.2],
    ], i: [['@0:dört', 'fare', '2:KISILER'], BAS('@0:bugün'), GUNU('@0:yarın'), BAS('@0:yine'), GUNU('@0:öbür'), BAS('@0:yine#2'), ['@1:ilkini', 'ekle', 8, '    r.nextInt();'], ['@1!', 'fare', '9:nextInt'], BAS('@2:basıyorum'), SOH('@2:ada')]},
    // ---- 3: sunucuda ekran yok ----
    {ad: 'engel', kisim: 'anlat', bolum: 'Kapalı kapı', gosteri: true, adim: 3, kod: B3, ortam: {oyuncular: ['Ece'], konum: [0.5, 0.5]}, duzen: 'esit', on: 0.4, art: 1, c: [
      'Bu script oyuncuya hoş geldin diyecekti. Çalıştırıyorum. Kırmızı! Daha birinci satırda durdu.',
      ['İstenen sınıfın adında client var, yani istemci. Oyuncunun kendi bilgisayarı. Mappet bu kapıyı açmıyor, günlüğe de yazıyor.', null, 0.3],
    ], i: [CAL('@0:çalıştırıyorum'), ['@0:kırmızı', 'fare', 'hata'], ['@1:client', 'isaret', '1:net.minecraft.client', '@son'], ['@1:istemci', 'etiket', '1:net.minecraft.client', 'oyuncunun bilgisayarı', 'pembe', '@son'], SOH('@1:günlüğe')]},
    {ad: 'studyo', kisim: 'anlat', bolum: 'Stüdyoda ekran yok', gosteri: true, adim: 3, kod: B3, ortam: {}, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Televizyon stüdyosunu düşün. Program stüdyoda yapılır, herkes evindeki ekrandan izler.',
      'Scriptin de stüdyoda çalışıyor, adı üstünde, sunucuda. Orada benim ekranım nerede diye sorarsan kimse anlamaz.',
      ['Ama yayına kimin bağlandığı bellidir. O oyuncuyu veren emri çok iyi tanıyorsun.', null, 0.2],
    ], perde: {gorsel: [
      OYUN('Stüdyo ve evler', {bak: [[0, -0.9, 0.7, 0, -2]], ek: [[0, [...DUZ, ...STUDYO, ...EVCIK(-3, 14), ...EVCIK(-9, 5)]], ['@0:herkes', [...EKRAN(-3, true), ...EKRAN(-9, true)]], ['@1', [...EKRAN(-3, false), ...EKRAN(-9, false)]], ['@2:bağlandığı', EKRAN(-3, true)]],
        canlilar: [KIM('Sunucu', 5, 9.2, {salla: ['@0:program', '@1:sunucuda', '@2:bağlandığı'], unlem: '@1:nerede'}), KIM('Ece', -2.5, 6.6, {yon: 0, salla: ['@2:bağlandığı', '@2:oyuncuyu']}), KIM('Efe', -7.6, 6.6, {yon: 0})], parcacik: [['@2:bağlandığı', 'happyVillager', -2.5, 67, 8, 24, 1, 0.05]]}),
      ...ALTI([['Stüdyo: sunucu', 'mavi', 6, '@0:herkes'], ['Evdeki ekran: istemci', 'sari', '@0:herkes', '@1'], ['Stüdyoda ekran yok', 'pembe', '@1', '@2']]),
      KOD(520, 872, 880, 92, 'yesil', '@2', null, 'c.getSubject()'),
    ]}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. İstemci sınıfını isteyen satırı sil, onu kullanan satırlar da gitsin.',
      'Scripti kim çalıştırdıysa başlığı o görsün. Tek satır yeter.',
    ], i: [['@0:istemci', 'isaret', '1:var Minecraft', '@0:onu'], ['@0:onu', 'fare', '5:Minecraft'], ['@1:başlığı', 'fare', '8:sendTitle']]},
    // ---- 4: üç vuruş, bir hasar ----
    {ad: 'uclu', kisim: 'anlat', bolum: 'Yutulan vuruşlar', gosteri: true, adim: 4, kod: D4, ortam: {...CADI, kontrol: UCLUK}, duzen: 'esit', on: 0.4, art: 1.2, c: [
      'Cadıya aynı anda üç kez vuruyorum, her biri dört. On iki etmeli.',
      ['Basıyorum. Yalnız biri geçti! Griler sayılmadı. Nereye gitti bu iki vuruş?', null, 0.2],
    ], i: [['@0:üç', 'isaret', '5:for (var i = 0; i < 3; i++)', '@0:her'], ['@0:her', 'fare', '7:damage'], ['@0:etmeli', 'duzen', 'oyun'], BAS('@1:basıyorum'), OY('@1:yalnız')]},
    {ad: 'kalkan', kisim: 'anlat', bolum: 'Görünmez kalkan', gosteri: true, adim: 4, kod: B4, ortam: {}, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'İlk vuruş geçince, yaratığın önünde yarım saniyelik görünmez bir kalkan açılır. İkinci çarpar, üçüncü de çarpar.',
      'Bu kalkanın Mappet’te düğmesi yok. İşte burada kabloya dokunmaya değer.',
      'Kalkan aslında bir sayaçtır. Vurmadan önce sıfır yazarsan iner. Her vuruş onu yeniden açar, her seferinde sıfırlaman gerekir.',
    ], perde: {gorsel: [
      OYUN('Kalkan', {bak: [[0, 0.2, 2.6, 0, 3]], ek: [[0, DUZ], ['@0:kalkan', KALKAN], ['@2:sıfır', KALKANSIZ], ['@2:açar', KALKAN], ['@2:sıfırlaman', KALKANSIZ]],
        canlilar: [KIM('Ece', 2.6, 7.5, {yon: 90, el: 'iron_sword', salla: ['@0:vuruş', '@0:ikinci', '@0:üçüncü', '@2:iner', '@2:vuruş', '@2:gerekir']}), {tur: 'witch', x: -3, z: 7.5, yon: 270}], parcacik: [['@0:vuruş+5', 'crit', -2.6, 65.4, 7.2, 26, 0.5, 0.2], ['@0:ikinci+5', 'crit', 0.4, 65.4, 7.2, 30, 0.3, 0.25], ['@0:üçüncü+5', 'crit', 0.4, 65.4, 7.2, 30, 0.3, 0.25], ['@2:iner+5', 'crit', -2.6, 65.4, 7.2, 26, 0.5, 0.2], ['@2:gerekir+5', 'crit', -2.6, 65.4, 7.2, 26, 0.5, 0.2]]}),
      ...ALTI([['İlk vuruş geçti', 'yesil', 6, '@0:kalkan'], ['Yarım saniyelik kalkan', 'mavi', '@0:kalkan', '@1'], ['Mappet’te düğmesi yok', 'pembe', '@1', '@2'], ['Kalkan bir sayaç', 'mavi', '@2', '@2:sıfır'], ['Sıfır yaz, insin', 'yesil', '@2:sıfır', '@2:her'], ['Her vuruştan önce bir kez', 'sari', '@2:her']]),
    ]}},
    {ad: 'adres', kisim: 'anlat', bolum: 'Sessiz hata', gosteri: true, adim: 4, kod: B4, ortam: {}, duzen: 'tahta', on: 0.4, art: 1.1, c: [
      'Kablonun iki adı var. Yapımcıların okuduğu güzel ad, bir de oyunun içinde duran numaralı ad.',
      'Olmayan bir işi çağırmak, yanlış numarayı aramaktır. Telefon hemen söyler, böyle bir numara yok.',
      'Olmayan bir alana yazmak ise yanlış adrese mektup atmaktır. Kimse ses etmez, mektup kaybolur.',
    ], perde: {gorsel: [
      OYUN('Sokak', {bak: [[0, 0.5, 3.2, 0, 4]], ek: [[0, [...DUZ, ...TELEFON, ...KUTU]], ['@2:mektup', ZARF], ['@2:kaybolur', [['air', -3, 66, 7]]]],
        canlilar: [KIM('Efe', 0.6, 7.4, {yol: [[0, 0.6, 7.4], ['@1', 0.6, 7.4], ['@1:çağırmak', 1.8, 7.4], ['@2', 1.8, 7.4], ['@2:alana', -1.4, 7.4]], yon: 180, salla: ['@1:yanlış', '@2:mektup'], unlem: '@1:telefon'})], parcacik: [['@1:yanlış', 'note', 3.5, 66.4, 7.3, 10, 0.5, 0.1], ['@1:telefon', 'angryVillager', 3.5, 66.6, 7.3, 8, 0.6, 0.1], ['@2:kaybolur', 'cloud', -2.5, 66.4, 7.3, 26, 0.5, 0.05]]}, 40, 620),
      B(0, 1920, 760, 'Kablonun iki adı var', 110, 'mavi', 6, '@0:yapımcıların'), KOD(310, 690, 1300, 72, 'mavi', '@0:yapımcıların', '@1', 'mc.hurtResistantTime'), KOD(310, 860, 1300, 72, 'sari', '@0:oyunun', '@1', 'mc.field_70172_ad'),
      KOD(310, 690, 1300, 72, 'pembe', '@1', '@2', 'mc.setHurtResistantTime(0);'), B(0, 1920, 880, 'Hemen kırmızı hata', 110, 'pembe', '@1:telefon', '@2'),
      KOD(310, 690, 1300, 72, 'turuncu', '@2', null, 'mc.hurtResistantTime = 0;'), B(0, 1920, 880, 'Hata yok, etki de yok', 110, 'turuncu', '@2:kimse'),
    ]}},
    {ad: 'ikiad', kisim: 'anlat', gosteri: true, adim: 4, kod: D4B, ortam: {...CADI, sira: 2}, duzen: 'esit', on: 0.4, art: 1, c: [
      'Cadıya bir kez vurup sayacı iki adla da okuyorum. Çalıştırıyorum.',
      ['Okunur ad undefined diyor, yani öyle bir alan yok. Numaralı ad yirmi. Kalkan işte bu!', null, 0.4],
    ], i: [['@0:iki', 'isaret', '8:mc.hurtResistantTime', '@0:okuyorum'], ['@0:okuyorum', 'isaret', '9:mc.field_70172_ad', '@0:çalıştırıyorum'], CAL('@0:çalıştırıyorum'), ['@1', 'isaret', 'sohbet', '@son'], ['@1:numaralı', 'fare', '9:field_70172_ad']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Zombi üç vuruşun üçünü de yesin, canı yirmiden sekize insin.',
      'Script kalkanı indirmeyi deniyor, ama okunur adı yazmış. Oyundaki numaralı adı ekrana bırakıyorum, harfi harfine yaz.',
    ], i: [['@0:üç', 'fare', '10:for'], ['@1:okunur', 'isaret', '12:hurtResistantTime', '@1:oyundaki'], ['@1:numaralı', 'etiket', '12:mc.hurtResistantTime', 'mc.field_70172_ad', 'yesil', '@0+1500']]},
    // ---- 5 ve 6 ----
    {ad: 'soru', soru: 5, bolum: 'Neden tek fonksiyon?', duzen: 'soru', on: 0.4, c: ['Kısa bir soru. Yedi script de bu kalkanı indiriyor, ama hiçbiri numarayı kendi içinde yazmıyor. Hepsi tek bir fonksiyondan istiyor. Neden?']},
    {ad: 'sira6', gorev: 6, bolum: 'Düğme mi, kablo mu?', duzen: 'soru', on: 0.3, c: ['Beş iş geldi. Dördünün düğmesi var, yalnız biri kablo istiyor. Her birini kutusuna taşı.'], i: [['@0:dördünün', 'fare', 'kutu-0'], ['@0:kablo', 'fare', 'kutu-1'], ['@0:taşı', 'fare', 'parca-0']]},
    // ---- 7: ad tutmazsa da ----
    {ad: 'sessiz', kisim: 'anlat', bolum: 'Ad tutmazsa', gosteri: true, adim: 7, kod: D7(HAM7), ortam: {...CADI, java: {adlar: 'okunur'}, kontrol: UCLUK}, duzen: 'oyun', on: 0.4, art: 1.2, c: [
      'Şimdi zor hali. Scripti yeni bir sürüme taşıdım, numara değişmiş. Basıyorum. Yine tek hasar!',
      ['Belki try yakalar. Satırı içine alıyorum, hata olursa günlüğe yazsın.', null, 0.2],
      ['Bir daha. Hâlâ tek hasar, günlük de bomboş. Mektup sessizce kayboldu, yakalanacak bir hata hiç çıkmadı.', null, 0.2],
    ], i: [BAS('@0:basıyorum'), OY('@0:yine'), ['@1', 'duzen', 'kod'], ['@1:satırı', 'sec', 3, 3], ['@1:içine', 'kod', D7T], ['@1!', 'duzen', 'oyun'], BAS('@2:bir'), OY('@2:hâlâ'), SOH('@2:günlük'), ['@2:mektup', 'duzen', 'kod'], ['@2:yakalanacak', 'fare', '7:catch']]},
    {ad: 'alarm', kisim: 'anlat', bolum: 'Alarma sen bas', gosteri: true, adim: 7, kod: B7, ortam: {}, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Duman yoksa alarm çalmaz, nöbetçi de uyur. O yüzden mektubu atmadan kapıdaki ada bakacağız.',
      ['Bakan sözcük typeof. Orada bir sayı duruyorsa doğru kapıdasın, mektubu at.', 'Bakan sözcük tayp of. Orada bir sayı duruyorsa doğru kapıdasın, mektubu at.', 0.2],
      ['Sayı değilse alarma kendin basarsın, onun sözcüğü throw. Nöbetçi, yani catch, uyanır, günlüğe yazar ve false der.', null, 0.2],
      ['False gelince ana fonksiyon yedek yola geçer, üç küçük vuruş yerine tek büyük vuruş.', null, 0.2],
    ], perde: {gorsel: [
      OYUN('Kapı ve nöbetçi', {bak: [[0, 0.7, 1.7, 0, -5]], ek: [[0, [...DUZ, ...KAPI, ...ZIL(false)]], ['@2:alarma', ZIL(true)], ['@2:alarma+10', ZIL(false)], ['@2:alarma+20', ZIL(true)], ['@2:alarma+30', ZIL(false)], ['@2:alarma+40', ZIL(true)], ['@3', ZIL(false)]],
        canlilar: [KIM('Script', -2.4, 6.4, {yol: [[0, -3.7, 6.3], ['@0:mektubu', -3.7, 6.3], ['@0:kapıdaki', -2.3, 6.9], ['@2', -2.3, 6.9], ['@2:kendin', 2.6, 7]], yon: 200, salla: ['@1:mektubu', '@2:alarma', '@2:basarsın']}), KIM('Nöbetçi', 5.9, 7, {yon: 140, unlem: '@2:uyanır', salla: ['@2:günlüğe', '@2:false']})], parcacik: [['@1:mektubu', 'happyVillager', 0.5, 65.4, 7.6, 20, 0.7, 0.05], ['@2:alarma', 'note', 4.5, 69.6, 7.8, 10, 0.8, 0.1], ['@2:alarma+20', 'note', 4.5, 69.6, 7.8, 10, 0.8, 0.1]]}),
      {t: 'etiket', x: 665, y: 232, yazi: 'alarm', an: '@0:alarm', son: '@1-5', r: 'pembe'}, {t: 'etiket', x: 975, y: 520, yazi: 'field_70172_ad', an: '@0:kapıdaki', son: '@2-5', r: 'yesil'}, {t: 'etiket', x: 975, y: 520, yazi: 'burada öyle bir ad yok', an: '@2', son: '@2:nöbetçi', r: 'pembe'},
      ...ALTI([['Duman yok, alarm da yok', 'pembe', 6, '@0:mektubu'], ['Kapıdaki ada bak', 'sari', '@0:mektubu', '@1']]),
      KOD(220, 872, 1480, 84, 'yesil', '@1', '@2', 'typeof mc.alan === "number"'), KOD(220, 872, 1480, 84, 'pembe', '@2', '@3', 'throw "alan yok";'),
      ...ALTI([['Yedek: tek büyük vuruş', 'yesil', '@3']]),
    ]}},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Son büyük iş senin. Fonksiyonun gövdesini try içine al. Alan sayı değilse alarma bas, sayıysa sıfırla ve true döndür.',
      'Yakalayınca günlüğe bir uyarı yaz, false döndür. Alttaki yedek vuruş hazır, ona dokunma.',
    ], i: [['@0:fonksiyonun', 'isaret', '3:v.getMinecraftEntity()', '@0:alarma'], GRV('@1:günlüğe'), ['@1:alttaki', 'fare', '16:v.damage(12)']]},
    // ---- 8: kendi oyunun ----
    {ad: 'sira8', bolum: 'Kendi oyununda yap', gorev: 8, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi sunucunda, dört kısa iş. Kapalı bir sınıf iste, hatasını tanı. Kalkan fonksiyonunu ortak bir modüle taşı.',
      'Üçüncüsü konsolda kimin kabloya dokunduğunu listeliyor, dördüncüsü kendi scriptlerini tarıyor. Yaptıkça işaretle.',
    ], i: [['@0:kapalı', 'fare', 'madde-0'], ['@0:kalkan', 'fare', 'madde-1'], ['@1', 'fare', 'madde-2'], ['@1:dördüncüsü', 'fare', 'madde-3'], ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 7, kod: C7, ortam: {}, duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Toparlayalım. İlk iş düğmeyi ara, varsa kabloya dokunma.',
      'Script sunucuda çalışır. Orada ekran yok, işi başlatan oyuncu var.',
      'Yanlış alan adı hata vermez, sessizce boşa gider.',
      'Kabloya tek bir fonksiyondan dokun. Adı kontrol et, yedeğin hazır olsun.',
    ], perde: {gorsel: OZET([['Düğmesi varsa Java’ya inme', '@0:ilk'], ['Sunucuda ekran yok, oyuncu var', '@1'], ['Yanlış alan adı sessizce boşa gider', '@2'], ['Tek fonksiyon, typeof ve yedek yol', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Kabloya dokundun ve kimseyi çarpmadı, eline sağlık! Sıradaki derste yönümüz dışarı. Scriptin bir web adresinden bilgi okuyacak, adres çökse bile oyun sürecek.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-genel', hicsohbet: 's1-genel'},
      durum: [
        {hata: null, neden: 'no such function "(get|set)\\w*Health"', ad: 's1-okunur', yer: '~Health'}, {hata: null, neden: '"(mc|enCok)" is not defined', ad: 's1-mcyok', yer: '~mc.'}, {hata: null, kod: 'getMaxHp(?!\\s*\\()', ad: 's1-parantez', yer: '~getMaxHp', yazi: 'Çağırmak için parantez ister: getMaxHp()'},
        {kod: '(?=[\\s\\S]*setHp\\()(?=[\\s\\S]*(set|add)Motion\\()[\\s\\S]*getMinecraft', ad: 's1-kalan', yer: '~getMinecraft', iyi: true}, {kod: '(?=[\\s\\S]*getMinecraft)[\\s\\S]*(setHp|setMotion|addMotion)\\(', ad: 's1-ham', yer: '~    mc.f', iyi: true}, {neden: 'Script hâlâ', ad: 's1-ayni', yer: '~getMinecraft'},
        {neden: 'Oyuncunun canı', kod: '(set|add)Motion\\(', ad: 's1-cansiz', yer: '~Motion(', iyi: true}, {neden: 'yerinden kalkmadı', kod: 'setHp\\(', yok: 'Motion\\(', ad: 's1-ziplamasiz', yer: '~setHp(', iyi: true}, {neden: 'yerinden kalkmadı', kod: 'Motion\\(\\s*[^,]+,\\s*0?\\.\\d', ad: 's1-az', yer: '~Motion('}, {neden: 'yerinden kalkmadı', kod: 'Motion\\(', ad: 's1-yan', yer: '~Motion('},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni', eksik: 's2-genel', hicsohbet: 's2-genel'},
      durum: [
        {hata: null, kod: '(^|\\n)\\s*import\\s|(?<!")\\bjava\\.util', ad: 's2-import', yer: '~java.util'}, {hata: null, neden: 'ClassNotFound', ad: 's2-ad', yer: '~Java.type'}, {hata: null, kod: '=\\s*Random\\s*\\(', ad: 's2-newsuz', yer: '~Random('}, {hata: null, neden: 'no such function "next', ad: 's2-sinif', yer: '~Random.next'}, {hata: null, kod: 'new Random\\(\\s*"', ad: 's2-tirnak', yer: '~new Random("'},
        {kod: 'mappet\\.random', ad: 's2-mappet', yer: '~mappet.random'}, {kod: 'Java\\.type[\\s\\S]*Math\\.random', ad: 's2-yarim', yer: '~Math.random', iyi: true}, {kod: 'new Random\\(\\s*\\)', ad: 's2-bos', yer: '~new Random('}, {kod: 'new Random\\(\\s*Date\\.now\\(\\)\\s*\\)', ad: 's2-saat', yer: '~new Random('}, {neden: '^Aynı gün', kod: 'new Random\\([\\s\\S]*function\\s+main', ad: 's2-ustte', yer: '~new Random('},
        {kod: 'gun\\s*%', ad: 's2-kalan', yer: '~%'}, {kod: 'nextInt\\(\\s*\\)', yok: 'nextInt\\(\\s*[^)\\s]', ad: 's2-sinirsiz', yer: '~nextInt('}, {neden: '^12 günde yalnız 1 ', kod: 'new Random', ad: 's2-sabit', yer: '~new Random'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni', eksik: 's3-genel', hicsohbet: 's3-genel'},
      durum: [
        {hata: null, kod: 'net\\.minecraft\\.server', ad: 's3-sunucu', yer: '~net.minecraft.server'}, {kod: '\\btry\\b', ad: 's3-sessiz', yer: '~try'}, {hata: null, kod: 'net\\.minecraft\\.client', ad: 's3-ayni', yer: '~net.minecraft.client'}, {hata: null, neden: '"Minecraft" is not defined', ad: 's3-kalan', yer: '~Minecraft.'}, {hata: null, neden: '"(p|ben)" is not defined', ad: 's3-kutusuz', yer: '~sendTitle'},
        {neden: 'başka bir oyuncuya da', ad: 's3-herkes', yer: '~sendTitle'}, {kod: 'getPlayer\\(\\s*"', ad: 's3-ad', yer: '~getPlayer('}, {kod: 'getAllPlayers', ad: 's3-ilk', yer: '~getAllPlayers'}, {yok: 'sendTitle', kod: '\\.send\\w*\\(', ad: 's3-sohbet', yer: '~.send'},
      ],
    },
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-ayni', eksik: 's4-genel', hicsohbet: 's4-genel'},
      durum: [
        {hata: null, neden: 'no such function "\\w*HurtResist', ad: 's4-yontem', yer: '~HurtResist'}, {kod: '\\.\\w+\\s*==+\\s*0', ad: 's4-esittir', yer: '~=='}, {kod: 'scheduleScript', ad: 's4-ara', yer: '~scheduleScript', iyi: true}, {kod: 'setHp\\(', ad: 's4-elle', yer: '~setHp('}, {kod: '\\bv\\.field_', ad: 's4-mappet', yer: '~v.field_'}, {kod: 'damage\\(\\s*12', ad: 's4-tek', yer: '~damage('},
        {kod: 'field_70737_aN', ad: 's4-komsu', yer: '~field_70737'}, {kod: 'field_70172_ad\\s*=\\s*(?!0\\b)\\S', ad: 's4-deger', yer: '~field_70172_ad'}, {yok: 'field_70172_ad', kod: 'field_|70172', ad: 's4-yazim', yer: '~mc.f'}, {neden: 'Zombi 1 kez', kod: 'field_70172_ad[\\s\\S]*for\\s*\\(', ad: 's4-disarida', yer: '~field_70172_ad'}, {kod: 'hurtResistantTime', ad: 's4-ayni', yer: '~hurtResistantTime'},
      ],
    },
    5: {soru: ['s5-hizli', 's5-dogru', 's5-modul'], ipucu: ['s5-ipucu']},
    6: {dogru: ['s6-dogru'], ipucu: ['s6-ipucu'], tasi: {0: 's6-iksir', 1: 's6-kilic', 2: 's6-kalkan', 3: 's6-firlat', 4: 's6-boyut'}},
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu', 's7-ipucu2', 's7-ipucu3'], goster: 's7-goster', tani: {degismedi: 's7-ayni', eksik: 's7-genel', hicsohbet: 's7-genel'},
      durum: [
        {hata: null, neden: 'satırda hata: alan yok', yok: '\\bcatch\\b', ad: 's7-catchyok', yer: '~throw'}, {hata: null, kod: 'typeof[^\\n]*=\\s*number', ad: 's7-tirnaksiz', yer: '~typeof', yazi: 'Tür adı tırnak içinde: "number"'}, {neden: 'Alan yerindeyken', kod: '(?<![!=])={2,3}\\s*"number"\\s*\\)\\s*\\{?\\s*(throw|return\\s+false)', ad: 's7-ters', yer: '~typeof'},
        {neden: '^Her şey yolundayken', ad: 's7-hep', yer: '~.warning('}, {neden: 'Alan yerindeyken[^\\n]*canı 16', ad: 's7-sifiryok', yer: '~typeof'}, {neden: 'Alan yerindeyken[^\\n]*canı 8', yok: 'return\\s+true', ad: 's7-trueyok', yer: '~field_70172_ad = 0'},
        {neden: 'hiçbir şey döndürmedi', ad: 's7-falseyok', yer: '~catch', iyi: true}, {neden: '^Alanın adı', kod: '\\btry\\b', yok: 'typeof|undefined', ad: 's7-tryyetmez', yer: '~field_70172_ad'}, {neden: '^Alanın adı', kod: 'typeof', ad: 's7-truesonda', yer: '~return true'}, {neden: '^Yedek yola', kod: 'getLogger\\(\\)\\s*\\.\\s*(info|error|debug)', ad: 's7-duzey', yer: '~getLogger', iyi: true}, {neden: '^Yedek yola', kod: '\\bcatch\\b', ad: 's7-sessiz', yer: '~catch', iyi: true}, {neden: '^Yedek yola', ad: 's7-yalnizif', yer: '~typeof', iyi: true},
      ],
    },
    8: {dogru: ['s8-dogru']},
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Ham nesne eline buradan geliyor. Kendi scriptlerinde kabloyu ararken gözün bu emri arasın.'], i: [['@0:ham', 'fare', '5:getMinecraftPlayer']]},
    'dokun-yakin': {c: ['Yaklaştın. O satır kutuyu kullanıyor ya da hazırlıyor. Biz Minecraft’ın kendi oyuncusunu isteyen satırı arıyoruz.'], i: [['@0:biz', 'odak', [4, 5, 6]]]},
    'dokun-uzak': {c: ['Orası kabloyu kullanan bir yer. Yukarı bak, kutuların kurulduğu üç satırdan biri.'], i: [['@0:yukarı', 'odak', [4, 5, 6]]]},
    // ---- 1. Düğme varken kablo ----
    's1-dogru': {c: ['On satır üçe indi, üstelik okunuyor! Sürüm notuna da gerek kalmadı.'], i: [KUT]},
    's1-ayni': {c: ['Çalışıyor, ama hâlâ kabloyla. Ham nesneyi alan satırdan başla. Onu ve altındaki numaralı satırları sil.'], i: [['@0:ham', 'isaret', '$yer']]},
    's1-okunur': {c: ['Bu güzel ad yalnız mod yapanların masasında var, oyunda yok. Kabloyu bırak, canı oyuncunun kendi emriyle doldur.'], i: [Y('@0')]},
    's1-mcyok': {c: ['Ham nesnenin kutusunu sildin, onu kullanan satırlar kalmış. Onlar da gidecek.'], i: [Y('@0:onu')]},
    's1-parantez': {c: ['En yüksek canı soran emrin parantezi eksik. Sormak için çağırman gerekir.'], i: [Y('@0')]},
    's1-ham': {c: ['Biri düğmeye geçti, güzel! Kalan numaralı satırın da düğmesi var. Onu da Mappet emrine çevir.'], i: [Y('@0:kalan')]},
    's1-kalan': {c: ['İki emir de çalışıyor! Geriye boşa duran ham nesne satırı kaldı. Onu da sil.'], i: [Y('@0:geriye')]},
    's1-cansiz': {c: ['Zıpladı! Ama canı hâlâ altı. Can doldurma satırını da yaz.'], i: [OY('@0'), Y('@0:can')]},
    's1-ziplamasiz': {c: ['Can doldu! Şimdi altına hız veren satırı yaz, oyuncu zıplasın.'], i: [Y('@0:altına')]},
    's1-yan': {c: ['Hız verdin, ama yana ya da öne. İneği uçuran ortadaki sayıydı.'], i: [OY('@0'), Y('@0:ortadaki')]},
    's1-az': {c: ['Yön doğru, itiş az geldi. Görevdeki sayıyı yaz, sıfır virgül altı.'], i: [Y('@0'), GRV('@0:görevdeki')]},
    's1-genel': {c: ['İki satır yeter. Biri canı en yüksek cana eşitler, öteki yukarı hız verir.'], i: [GRV('@0:iki')]},
    's1-ipucu': {c: ['Ana fonksiyonda üç satır kalacak. Oyuncuyu al, canını doldur, hızını ver.'], i: [['@0:ana', 'fare', '2:function main']]},
    's1-ipucu2': {c: ['Canı yazan emir setHp, en yükseğini soran getMaxHp. Birini ötekinin parantezine koy. Hız için setMotion, ortaya sıfır virgül altı.'].map((x) => [x, x.replace('setHp', 'set ha pe').replace('getMaxHp', 'get maks ha pe').replace('setMotion', 'set moşın')])},
    's1-goster': {gosteri: true, kod: B1, ortam: {can: 6, konum: [0.5, 0.5]}, duzen: 'esit', art: 0.8, c: [
      ['Kablolu satırların hepsini siliyorum.', null, 0.2], ['Canı en yüksek cana eşitle. Yukarı doğru hız ver.', null, 0.2], ['Çalıştırıyorum. Can doldu, hop!', null, 0.3],
    ], i: [['@0:kablolu', 'sec', 5, 12], ['@0:siliyorum', 'kod', K1().slice(0, 4).concat('}')], ['@1:canı', 'ekle', 4, '    ' + DOLDUR], ['@1:yukarı', 'ekle', 5, '    ' + ZIPLA], CAL('@2:çalıştırıyorum'), OY('@2:can')]},
    // ---- 2. Günün indirimi ----
    's2-dogru': {c: ['Bugün herkes aynı ürünü görüyor. Yarın ne çıkacak? Onu Random bile söylemez, gününü bekleriz!'], i: [KUT, SOH('@0:ürünü')]},
    's2-ayni': {c: ['Ürün hâlâ her basışta değişiyor. En üste sınıfı getiren satırı yaz, sonra sayıyı ondan iste.'], i: [SOH('@0:ürün'), ['@0:sayıyı', 'isaret', '6:Math.random()']]},
    's2-import': {c: ['Java’da öyle yazılır, burada değil. Sınıfın adını tırnak içinde Java.type emrine ver, geleni bir kutuya koy.', 'Cavada öyle yazılır, burada değil. Sınıfın adını tırnak içinde cava tayp emrine ver, geleni bir kutuya koy.'].slice(0, 1).map((x) => [x, x.replace('Java.type', 'cava tayp')]), i: [Y('@0')]},
    's2-ad': {c: ['Bu adda bir sınıf yok. Harfi harfine yazılır, Random büyük harfle başlar.'], i: [Y('@0'), GRV('@0:harfi')]},
    's2-newsuz': {c: ['Random bir kalıp, senin bir tane üretmen gerekiyor. Başına new yaz.'].map((x) => [x, x.replace('new', 'nüv')]), i: [Y('@0')]},
    's2-sinif': {c: ['Sayıyı kalıptan istedin. Günün numarasını tohum verip bir tane üret, sayıyı ürettiğinden iste.'], i: [Y('@0')]},
    's2-tirnak': {c: ['Tırnağın içinde gün bir numara değil, bir sözcük. Tırnakları kaldır, kutunun kendisini ver.'], i: [Y('@0')]},
    's2-yarim': {c: ['Üreteç hazır, ama sayıyı hâlâ rüzgârdan alıyorsun. Bu satırda ondan iste.'], i: [Y('@0:bu')]},
    's2-bos': {c: ['Parantez boş kalınca tohumu kendi seçiyor, her seferinde başka. İçine günün numarasını koy.'], i: [Y('@0')]},
    's2-saat': {c: ['Bu sayı her milisaniye değişir, tohum da öyle. Gün boyu aynı kalan numara yukarıda hazır.'], i: [Y('@0'), ['@0:yukarıda', 'fare', 'editor']]},
    's2-ustte': {c: ['Tek üreteçten art arda çekersen sıradaki sayı gelir. Onu ana fonksiyonun içinde, her basışta yeniden kur.'], i: [Y('@0:onu')]},
    's2-mappet': {c: ['Mappet’in şansı da tohum almaz. Güne bağlı olması için Java’nın Random sınıfı lazım.'], i: [Y('@0')]},
    's2-kalan': {c: ['Akıllıca, gün boyu aynı ürün. Ama ertesi gün hep listedeki sıradaki çıkıyor, iki gün bakan çözer. Random ile karıştır.'], i: [Y('@0')]},
    's2-sinirsiz': {c: ['Kaça kadar olacağını söylemedin, milyonluk bir sayı geldi. Listede o kadar ürün yok. Parantezin içine listenin uzunluğunu yaz.'], i: [SOH('@0:milyonluk'), Y('@0:parantezin')]},
    's2-sabit': {c: ['Tohum hiç değişmiyor, ürün de her gün aynı. Sabit sayı yerine günün numarasını ver.'], i: [Y('@0')]},
    's2-genel': {c: ['İndirim henüz güne bağlı değil. Üreteci günün numarasıyla kur, ürünün sırasını ondan iste.'], i: [GRV('@0:üreteci')]},
    's2-ipucu': {c: ['Üç parça var. En üstte sınıf, ana fonksiyonda günden üretilen üreteç, sonra ondan istenen sayı.'], i: [GRV('@0:üç')]},
    's2-ipucu2': {c: ['Üretecin adı r olsun. Sayı isteyen emir nextInt, parantezine listenin uzunluğu gelir.'].map((x) => [x, x.replace('adı r', 'adı re').replace('nextInt', 'nekst int')])},
    's2-goster': {gosteri: true, kod: B2, ortam: O2, duzen: 'esit', art: 0.9, c: [
      ['En üste Random sınıfı.', null, 0.2], ['Günden bir üreteç. Ürünün numarası artık ondan geliyor.', null, 0.2], ['Üç kez basıyorum. Hep aynı ürün!', null, 0.3],
    ], i: [['@0:en', 'degistir', 1, 'var URUNLER', `var Random = ${TYPE},\n    URUNLER`], ['@1:günden', 'degistir', 7, 'i = Math.floor(Math.random() * URUNLER.length);', 'r = new Random(gun),\n        i = r.nextInt(URUNLER.length);'], CAL('@2'), CAL('@2:kez'), CAL('@2:basıyorum'), SOH('@2:aynı')]},
    // ---- 3. Ekran yok ----
    's3-dogru': {c: ['Artık kim çalıştırırsa başlığı o görüyor. Sunucuda ben yok, işi başlatan var.'], i: [KUT, OY('@0:başlığı')]},
    's3-ayni': {c: ['Bu sınıf oyuncunun bilgisayarında yaşıyor, sunucuda kapısı kapalı. Satırı sil, onu kullananları da.'], i: [Y('@0')]},
    's3-kalan': {c: ['Sınıf gitti, onu kullanan satır kalmış. Burada bilgisayarı değil, işi başlatan oyuncuyu istiyoruz.'], i: [Y('@0')]},
    's3-kutusuz': {c: ['Oyuncunun kutusu da silinmiş, başlık kime gideceğini bilmiyor. Noktanın önünde oyuncuyu c’den al.'].map((x) => [x, x.replace('c’den', 'ceden')]), i: [Y('@0')]},
    's3-sunucu': {c: ['Süzgeç sunucunun iç sınıflarını da vermiyor. Zaten kullanmadın, bu satır olmadan da çalışır. Sil gitsin.'], i: [Y('@0')]},
    's3-sessiz': {c: ['Hatayı susturdun, ama başlık da yok. Kapalı kapı kapalı kaldı. O sınıfa hiç gerek yok, oyuncuyu başka yerden al.'], i: [Y('@0'), OY('@0:başlık')]},
    's3-ilk': {c: ['Listenin ilk oyuncusuna gitti. Peki scripti Ece çalıştırırsa? Listeye değil, işi başlatana bak.'], i: [Y('@0')]},
    's3-ad': {c: ['Bu hep aynı oyuncuyu buluyor. Başkası çalıştırınca başlık yine ona gider. Ad yazma, işi başlatanı iste.'], i: [Y('@0')]},
    's3-herkes': {c: ['Bütün sunucuya hoş geldin dedin! Yalnız işi başlatan oyuncu görsün, döngüye gerek yok.'], i: [Y('@0')]},
    's3-sohbet': {c: ['Yazı doğru kişiye gitti, ama sohbete. Ekranın ortasında büyük başlık olarak istiyoruz.'], i: [SOH('@0'), Y('@0:ekranın')]},
    's3-genel': {c: ['Başlık daha çıkmadı. Ana fonksiyonda tek satır yeter. İşi başlatan oyuncuyu al, başlığı ona göster.'], i: [GRV('@0:başlığı')]},
    's3-ipucu': {c: ['Stüdyoyu düşün. Orada ekran yok, ama yayına kimin bağlandığı belli. Kodda o oyuncu c’nin içinde.'].map((x) => [x, x.replace('c’nin', 'cenin')])},
    's3-ipucu2': {c: ['Bütün derslerde ilk satırda yazdığın emir, getSubject. Başlığı onun arkasına ekle.'].map((x) => [x, x.replace('getSubject', 'get sabcekt')])},
    's3-goster': {gosteri: true, kod: B3, ortam: {oyuncular: ['Ece'], konum: [0.5, 0.5]}, duzen: 'esit', art: 1, c: [
      ['İstemciyle ilgili ne varsa siliyorum.', null, 0.2], ['İşi başlatan oyuncu, başlık ona.', null, 0.2], ['Çalıştırıyorum. Hoş geldin!', null, 0.3],
    ], i: [['@0:ilgili', 'sec', 1, 8], ['@0:siliyorum', 'kod', K3()], ['@1:işi', 'ekle', 2, '    c.getSubject().' + HOS], CAL('@2:çalıştırıyorum'), OY('@2:hoş')]},
    // ---- 4. Üç vuruş ----
    's4-dogru': {c: ['Üçü de geçti, yirmiden sekize! Bir harfi yanlış olsa hiçbir hata çıkmazdı, bunu unutma.'], i: [KUT, SOH('@0:yirmiden')]},
    's4-ayni': {c: ['Yine tek hasar, hata da yok. Mektup yanlış adrese gidiyor. Alanın oyundaki numaralı adını yaz.'], i: [OY('@0'), ['@0:alanın', 'isaret', '$yer']]},
    's4-yontem': {c: ['Bu kez yanlış numarayı aradın, telefon söyledi. Öyle bir iş yok. Bu bir alan, eşittir ile yazılır, hem de numaralı adıyla.'], i: [Y('@0')]},
    's4-disarida': {c: ['Ad doğru! Ama kalkanı bir kez indirdin, ilk vuruş onu yeniden açtı. Satırı döngünün içine al, vuruşun üstüne.'], i: [Y('@0:satırı')]},
    's4-tek': {c: ['Can sekiz oldu, ama tek vuruşla. Biz üç ayrı kesik istiyoruz. Döngüyü geri getir, her tur dört hasar.'], i: [Y('@0')]},
    's4-yazim': {c: ['Numarada bir harf ya da rakam kaymış. Hata çıkmaz, sessizce boşa gider. Yedi sıfır bir yedi iki, alt çizgi, ad.'], i: [Y('@0')]},
    's4-komsu': {c: ['Bu komşu alan, yaratığın kaç tick kızaracağını tutar. Kalkanın numarası yedi sıfır bir yedi iki ile bitiyor.'], i: [Y('@0')]},
    's4-deger': {c: ['Doğru sayaç, ters yön. Bu sayı kalkanı kaldırıyor. İnmesi için sıfır yaz.'], i: [Y('@0')]},
    's4-esittir': {c: ['Çift eşittir sorar, yazmaz. Sayacı değiştirmek için tek eşittir kullan.'], i: [Y('@0')]},
    's4-mappet': {c: ['Numara doğru, kutu yanlış. O kutuda Mappet’in nesnesi var, alan orada yok. Ham nesnenin kutusuna yaz.'], i: [Y('@0')]},
    's4-ara': {c: ['Kalkanın inmesini beklemek de bir yol, Java’ya hiç gerek kalmaz! Bu görevde üçü aynı anda insin. Beklemeden dene.'], i: [Y('@0:bu')]},
    's4-elle': {c: ['Canı elle yazdın, ama bu bir vuruş değil. Zırh, ödül, kızarma, hepsi kaybolur. Üç gerçek vuruş yap.'], i: [Y('@0')]},
    's4-genel': {c: ['Zombi üç ayrı dört hasar yemeli. Her turda bir kez sayacı sıfırla, bir kez vur.'], i: [GRV('@0:zombi')]},
    's4-ipucu': {c: ['Değişecek tek yer alanın adı. Numaralı adı field ile başlıyor, sonra yedi sıfır bir yedi iki, en sonda ad.'].map((x) => [x, x.replace('field', 'fild')]), i: [['@0:değişecek', 'etiket', '12:mc.', 'mc.field_70172_ad', 'yesil', '@0+1500']]},
    's4-ipucu2': {c: ['Satır döngünün içinde, vuruşun hemen üstünde kalsın. Her vuruş kalkanı yeniden açıyor.'], i: [['@0:satır', 'fare', '12:mc.']]},
    's4-goster': {gosteri: true, kod: B4, ortam: ZOMBI, duzen: 'esit', art: 1.2, c: [
      ['Okunur adı siliyorum, yerine oyundaki adı.', null, 0.2], ['Çalıştırıyorum. Üçü de geçti, can sekiz!', null, 0.3],
    ], i: [['@0:okunur', 'degistir', 12, 'hurtResistantTime', 'field_70172_ad'], CAL('@1:çalıştırıyorum'), OY('@1:üçü')]},
    // ---- 5. Soru ----
    's5-dogru': {c: ['Evet. Numara değişirse tek satırı düzeltirsin, yedi scripti tek tek aramazsın.']},
    's5-hizli': {c: ['Hız aynı kalır. Bir gün numara değişirse kaç yeri düzelteceğini düşün.']},
    's5-modul': {c: ['Ham nesne her scriptte açılır, az önce modülsüz açtın. Asıl kazanç, numara değiştiği gün belli oluyor.']},
    's5-ipucu': {c: ['Yeni sürüm çıktı, numara değişti. Yedi yerde mi yazıyor olsun, bir yerde mi?']},
    // ---- 6. Taşıma ----
    's6-dogru': {c: ['Beş işten yalnız biri kablo istedi. Kendi oyununda da oran buna yakındır, çoğu zaman düğme vardır.']},
    's6-iksir': {c: ['İksiri kapı derslerinde sen de kullandın. Onun için duvarı kırmış mıydın?']},
    's6-kilic': {c: ['Kılıcın üstü kararıp açılır ya, o bekleme. Wikide adını ararsan bir emir çıkıyor. O zaman kabloya gerek var mı?']},
    's6-kalkan': {c: ['Az önceki kalkan bu. Onu indirecek bir Mappet emri bulabilmiş miydik?']},
    's6-firlat': {c: ['İneği hatırla. Numaralı satırlar gidince onu tek satırla ne uçurmuştu?']},
    's6-boyut': {c: ['Geçen derste zindana kaç kez gidip geldin. Orada hiç ham nesne gördün mü?']},
    's6-ipucu': {c: ['Her iş için aynı soruyu sor. Bunu daha önce bir Mappet emriyle yaptım mı?'], i: [['@0:her', 'fare', 'parca-0']]},
    // ---- 7. Ad tutmazsa ----
    's7-dogru': {c: ['Ad tutarsa üç vuruş, tutmazsa tek büyük vuruş ve günlükte bir not. Oyuncu farkı anlamaz bile, eline sağlık!'], i: [KUT, OY('@0:üç')]},
    's7-ayni': {c: ['Bu sürümde çalışıyor. Numara değişince alan yok, fonksiyon yine de oldu diyor. Sıfırlamadan önce alanı kontrol et.'], i: [['@0:sıfırlamadan', 'isaret', '3:v.getMinecraftEntity()']]},
    's7-tryyetmez': {c: ['Sardın, ama yanlış adrese mektup hata çıkarmaz, yakalanacak bir şey yok. Yazmadan önce typeof ile sor, sayı değilse fırlat.'], i: [Y('@0')]},
    's7-catchyok': {c: ['Alarma bastın, duyan yok. Hata bütün scripti durdurdu. İşi try içine al, altına catch ekle.'], i: [Y('@0')]},
    's7-sessiz': {c: ['Yedek vuruş çalıştı! Yalnız neden geçtiği hiçbir yerde yazmıyor. Yakalayınca günlüğe bir uyarı bırak.'], i: [Y('@0:yakalayınca')]},
    's7-yalnizif': {c: ['Bu da güzel bir yol, yedek vuruş çalıştı. Eksik olan tek şey günlük. Çıkmadan önce bir uyarı yaz.'], i: [Y('@0:çıkmadan')]},
    's7-truesonda': {c: ['Uyarıyı yazdın, sonra yine oldu dedin. Yakalayan bölüm false döndürmeli, yoksa yedek vuruş hiç başlamaz.'], i: [Y('@0:oldu')]},
    's7-ters': {c: ['Soru ters dönmüş. Sayıysa fırlatıyorsun, değilse devam ediyorsun. Eşit değilse diye sor.'], i: [Y('@0')]},
    's7-tirnaksiz': {c: ['typeof bir yazı verir. Karşılaştırdığın sözcük de tırnak içinde olmalı.'].map((x) => [x, x.replace('typeof', 'Tayp of')]), i: [Y('@0')]},
    's7-trueyok': {c: ['İş tamam, ama haber vermiyor. Ana fonksiyon olmadı sanıp yedeğe geçti. Sıfırladıktan sonra true döndür.'], i: [Y('@0:sıfırladıktan')]},
    's7-sifiryok': {c: ['Adı kontrol ettin, sonra sayacı sıfırlamadan döndün. Kontrolden sonra alana sıfır yaz.'], i: [Y('@0:kontrolden')]},
    's7-duzey': {c: ['Not düşüldü, güzel. Görev bunu uyarı olarak istiyor, düzeyi warning olsun.'].map((x) => [x, x.replace('warning', 'vorning')]), i: [Y('@0')]},
    's7-falseyok': {c: ['Yedek vuruş çalıştı, not da düştü. Fonksiyon ise olmadı demeden bitti. Yakalayan bölümün sonuna return false yaz.'], i: [Y('@0:yakalayan')]},
    's7-hep': {c: ['Her şey yolundayken de uyarı yazıyor, günlük dolup taşar. Uyarı yalnız alan yoksa yazılsın.'], i: [Y('@0')]},
    's7-genel': {c: ['Fonksiyon henüz iki durumu da karşılamıyor. Alan varsa sıfırla ve true, yoksa günlüğe uyarı ve false.'], i: [GRV('@0:alan')]},
    's7-ipucu': {c: ['Ham nesneyi bir kutuya al. Sonra sor, bu kutudaki alanın türü sayı mı?'], i: [['@0:ham', 'fare', '3:v.getMinecraftEntity()']]},
    's7-ipucu2': {c: ['Sayı değilse throw ile kendi hatanı fırlat, içine alan yok yaz. Onu hemen alttaki catch yakalar.']},
    's7-ipucu3': {c: ['Yakalayan bölümde iki satır var. Günlüğe uyarı, sonra false. Sıfırlayan satırın altında da true.']},
    's7-goster': {gosteri: true, kod: B7, ortam: ZOMBI, duzen: 'kod', art: 1.2, c: [
      ['Gövdeyi try içine alıyorum, altına da catch.', null, 0.2], ['Sıfırlamadan önce soruyorum. Alan sayı değilse fırlat.', null, 0.2], ['Yakalayınca günlüğe yaz, false döndür.', null, 0.2], ['Çalıştırıyorum. Ad tutuyor, üçü de sayıldı!', null, 0.3],
    ], i: [['@0:gövdeyi', 'degistir', 3, HAM7, 'try\n    {\n        ' + MC4 + '\n\n        ' + SIFIR], ['@0:altına', 'degistir', 9, '    ' + TRUE, '        ' + TRUE + '\n    }\n    catch (e)\n    {\n    }'], ['@1:alan', 'ekle', 6, '        ' + SOR + '\n'], ['@2:günlüğe', 'ekle', 14, '        ' + LOG + '\n\n        ' + FALSE], ['@3', 'duzen', 'esit'], CAL('@3:çalıştırıyorum'), OY('@3:üçü')]},
    's8-dogru': {c: ['Artık hangi scriptin kabloya dokunduğunu tek bakışta görürsün. Güncelleme günü ilk bakacağın yer belli.']},
  },
  dene: {
    ...DENE,
    6: [['s6-ipucu', IPU], ['s6-iksir', [['tasi', 1, 2]]], ['s6-kilic', [['tasi', 2, 2]]], ['s6-kalkan', [['tasi', 3, 1]]], ['s6-firlat', [['tasi', 4, 2]]], ['s6-boyut', [['tasi', 5, 2]]], ['s6-dogru', [1, 1, 2, 1, 1].map((k, i) => ['tasi', i + 1, k])]],
  },
}));
