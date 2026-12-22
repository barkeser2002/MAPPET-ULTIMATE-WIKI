// 88. ders: oyuncu başına durum. Herkesin hali kendi defterinde, hepsine tek döngü, yarıda çıkanın temizliği, süreye göre sıralama. Gösterilerin örneği: spor salonu. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/\bmain\b/g, 'meyn'], [/\breturn\b/g, 'ritörn'], [/\bcontinue\b/g, 'kontinyu'], [/\bJSON\b/g, 'ceyson'], [/\btick/g, 'tik']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic.join('\n').split('\n')), '}'];
const HZ = ['', '// ---- Hazır parçalar ----', ''];
const NOK = ['var NOKTA = [', '    { ad: "başlangıç", x: 0.5, z: 3.5 },', '    { ad: "1. nokta", x: -5.5, z: 8.5 },', '    { ad: "2. nokta", x: 5.5, z: 12.5 },', '    { ad: "bitiş", x: 0.5, z: 17.5 }', '];', ''];
const HERKES = 'var l = c.getServer().getAllPlayers();', GEZ = (is) => `for (var i = 0; i < l.size(); i++) ${is}(c, l.get(i));`;
const UZAK = F('uzak(p, n)', 'var k = p.getPosition();', '', 'return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));');
// 1: ortak kutu, sonra herkesin defteri
const YAZ1 = 'p.getStates().setNumber("parkur", 1);', OKU1 = 'var asama = p.getStates().getNumber("parkur"),\n    hedef = NOKTA[asama];', ART1 = 'p.getStates().setNumber("parkur", asama + 1);';
const SON1 = [...F('main(c)', HERKES, '', GEZ('basla'), '', 'don(c);'), '', ...F('don(c)', HERKES, '', GEZ('adim'), '', 'c.scheduleScript(1, don);'), ...HZ, ...UZAK];
const ORTA1 = (yaz, oku_, art) => [...F('basla(c, p)', yaz, 'p.send("§6Parkur başladı");'), '', ...F('adim(c, p)', oku_, '', 'if (!hedef || uzak(p, hedef) > 1.5) return;', '', art, 'p.send("§a" + hedef.ad + " §7tamam");'), '', ...SON1];
const K1 = (yaz = YAZ1, oku_ = OKU1, art = ART1, ust = []) => [...NOK, ...ust, ...ORTA1(yaz, oku_, art)], KUTU1 = ['var asama = 0;', ''];
const B1 = K1('asama = 1;', 'var hedef = NOKTA[asama];', 'asama++;', KUTU1), C1 = K1();
// 2: son geçilen nokta
const BASI = 'var p = c.getSubject();', BASI2 = 'var p = c.getSubject(),\n    asama = p.getStates().getNumber("parkur");', DEGIL = 'if (!asama) return p.send("§cParkurda değilsin");', NERE = 'var n = NOKTA[asama - 1];', ISIN = 'p.setPosition(n.x, 64, n.z);', DONDU = 'p.send("§7Döndüğün yer: §f" + n.ad);';
const K2 = (...geri) => [...NOK, ...F('geri(c)', ...geri), '', ...ORTA1(YAZ1, OKU1, ART1)], G2 = (degil = DEGIL, nere = NERE, isin = ISIN) => [BASI2, '', ...(degil ? [degil, ''] : []), nere, '', ...(isin ? [isin] : []), DONDU];
const B2 = K2(BASI, ''), C2 = K2(...G2());
// 3: tek döngü, jeton
const JETON = 'if (c.getServer().getStates().getNumber("parkur_dongu") !== no) return;', NOVER = 'don(c, c.getServer().getStates().add("parkur_dongu", 1));', KUR = 'c.scheduleScript(1, function (c2) { don(c2, no); });';
const HER3 = (kos = 'continue') => `var l = c.getServer().getAllPlayers(),\n    kaldi = 0;\n\nfor (var i = 0; i < l.size(); i++)\n{\n    if (!l.get(i).getStates().has("parkur")) ${kos};\n\n    kaldi++;\n    adim(c, l.get(i));\n}\n`;
const ADIM3 = F('adim(c, p)', 'var d = p.getStates(),', '    asama = d.getNumber("parkur"),', '    hedef = NOKTA[asama];', '', 'if (uzak(p, hedef) > 1.5) return;', 'if (asama === NOKTA.length - 1) return bitir(c, p);', '', 'd.setNumber("parkur", asama + 1);', 'p.send("§a" + hedef.ad + " §7tamam");');
const YENIDEN = F('yeniden(c)', 'gir(c, c.getSubject());'), ANA = F('main(c)', HERKES, '', GEZ('gir'));
const BASLA = F('basla(c, p)', 'var d = p.getStates();', '', 'd.setNumber("parkur", 1);', 'd.setNumber("parkur_bas", Date.now());', 'p.send("§6Parkur başladı");');
const BITIR = F('bitir(c, p)', 'c.send("§e" + p.getName() + " §fbitirdi: §a" + gecen(p).toFixed(1) + " sn");', 'temizle(p);'), SIL = 'p.getStates().reset("parkur");\np.getStates().reset("parkur_bas");', TEMIZLE = F('temizle(p)', SIL), GECEN = F('gecen(p)', 'return (Date.now() - p.getStates().getNumber("parkur_bas")) / 1000;');
const OLC = ['/** Döngünün saniyede kaç tur döndüğünü ekrana yazar. */', ...F('olc(c)', 'var d = c.getServer().getStates(),', '    simdi = Math.floor(Date.now() / 1000);', '', 'if (d.getNumber("olc_saniye") !== simdi)', '{', '    if (d.getNumber("olc_tur") > 5) c.getSubject().sendActionBar("§7Saniyede §f" + d.getNumber("olc_tur") + " §7tur");', '    d.setNumber("olc_saniye", simdi);', '    d.setNumber("olc_tur", 0);', '}', '', 'd.add("olc_tur", 1);')];
const K3 = (gir, bas, don, kur) => [...NOK, ...F('gir(c, p)', ...[gir].flat()), '', ...F(bas, ...(don ? [don, ''] : []), HER3(), 'olc(c);', `if (kaldi) ${kur}`), '', ...ADIM3, '', ...YENIDEN, '', ...ANA, ...HZ, ...BASLA, '', ...BITIR, '', ...TEMIZLE, '', ...GECEN, '', ...UZAK, '', ...OLC];
const GIR3 = (ne) => ['basla(c, p);', ne], KURB = 'c.scheduleScript(1, don);', B3 = K3(GIR3('don(c);'), 'don(c)', '', KURB), C3 = K3(GIR3(NOVER), 'don(c, no)', JETON, KUR);
// 5: iki ana parça
const GIR5 = F('gir(c, p)', 'basla(c, p);', NOVER), DON5 = (o = {}) => [...(o.jeton === null ? [] : [JETON, '']), HER3(o.atla), ...(o.kur === null ? [] : [o.kur ?? `if (kaldi) ${KUR}`])];
const CUBUK = 'p.sendActionBar("§e" + hedef.ad + " §7için koş: §f" + gecen(p).toFixed(1) + " sn");', VARDI = 'if (uzak(p, hedef) > 1.5) return;', SONUNCU = 'if (asama === NOKTA.length - 1) return bitir(c, p);', ART5 = 'd.setNumber("parkur", asama + 1);', TAMAM = 'p.send("§a" + hedef.ad + " §7tamam");';
const ADIM5 = (o = {}) => ['var d = p.getStates(),\n    asama = d.getNumber("parkur"),\n    hedef = NOKTA[asama];', '', ...(o.cubuk === null ? [] : [o.cubuk ?? CUBUK, '']), o.vardi ?? VARDI, ...(o.son === null ? [''] : [o.son ?? SONUNCU, '']), ...(o.art === null ? [] : [ART5]), ...(o.tamam === null ? [] : [TAMAM])];
const K5 = (don, adim) => [...NOK, ...F('don(c, no)', ...don), '', ...F('adim(c, p)', ...adim), '', ...ANA, ...HZ, ...GIR5, '', ...BASLA, '', ...BITIR, '', ...TEMIZLE, '', ...GECEN, '', ...YENIDEN, '', ...UZAK];
const B5 = K5([''], ['']), C5 = K5(DON5(), ADIM5());
// 6: yarıda çıkan
const CAGIR = 'temizle(c.getSubject());', K6 = (sil, cik, gir) => [...NOK, ...F('temizle(p)', sil), '', ...F('cikti(c)', cik), '', ...F('girdi(c)', gir), '', ...F('don(c, no)', ...DON5()), '', ...F('adim(c, p)', ...ADIM5()), '', ...ANA, ...HZ, ...GIR5, '', ...BASLA, '', ...BITIR, '', ...GECEN, '', ...UZAK];
const B6 = K6('', '', ''), C6 = K6(SIL, CAGIR, CAGIR);
// 7: sıralama
const LISTE = 'var d = c.getServer().getStates(),\n    liste = JSON.parse(d.getString("parkur_sira") || "[]"),\n    eski = liste.filter(function (k) { return k.ad === ad; })[0];', KOY = 'if (!eski) liste.push({ ad: ad, sure: sure });\nelse eski.sure = Math.min(eski.sure, sure);', DIZ = 'liste.sort(function (a, b) { return a.sure - b.sure; });', SAKLA = 'd.setString("parkur_sira", JSON.stringify(liste));';
const DUYUR = 'c.send("§6Sıralama");\nliste.forEach(function (k, i)\n{\n    c.send("§e" + (i + 1) + ". §f" + k.ad + " §7" + k.sure.toFixed(1) + " sn");\n});';
const S7 = (o = {}) => [o.liste ?? LISTE, '', o.koy ?? KOY, '', o.diz ?? DIZ, ...(o.sakla === null ? [] : [o.sakla ?? SAKLA]), ...(o.duyur === null ? [] : ['', o.duyur ?? DUYUR])];
const K7 = (...sira) => [...NOK, ...F('siraya(c, ad, sure)', ...sira), '', ...ANA, ...HZ, ...F('bitir(c, p)', 'var sure = gecen(p);', '', 'temizle(p);', 'siraya(c, p.getName(), sure);'), '', ...F('don(c, no)', ...DON5()), '', ...F('adim(c, p)', ...ADIM5()), '', ...GIR5, '', ...BASLA, '', ...TEMIZLE, '', ...GECEN, '', ...YENIDEN, '', ...UZAK];
const B7 = K7(''), C7 = K7(...S7());
export const KONTROL = {1: [B1, C1], 2: [B2, C2], 3: [B3, C3], 5: [B5, C5], 6: [B6, C6], 7: [B7, C7]};
// ---- Gösterilerin örneği: spor salonu ----
const D1 = ['var mekik = 0;', '', ...F('main(c)', BASI, '', 'mekik++;', 'p.send("§e" + mekik + ". mekik");')];
const HAR = ['var HAREKET = ["şınav", "mekik", "koşu"];', ''], KART2 = 'var p = c.getSubject(),\n    sira = p.getStates().getNumber("salon");';
const D2 = [...HAR, ...F('main(c)', KART2, '', 'p.getStates().setNumber("salon", sira + 1);', 'p.send("§7Yaptın: §f" + HAREKET[sira]);'), '', ...F('sonuncu(c)', KART2, '')];
const D3K = [...F('main(c)', 'c.send("§a" + c.getSubject().getName() + " §7salona girdi");', 'tur(c);'), '', ...F('tur(c)', 'c.send("§eAntrenör turda");', 'c.scheduleScript(20, tur);')];
const D5K = [...F('main(c)', HERKES, '', 'for (var i = 0; i < l.size(); i++)', '{', '    var p = l.get(i);', '', '    if (!kartVar(p)) return;', '', '    bak(c, p);', '}'), ...HZ, ...F('kartVar(p)', 'return p.getStates().has("salon");'), '', ...F('bak(c, p)', 'c.getSubject().send("§7Baktım: §f" + p.getName());', 'p.swingArm();')];
const D6K = [...F('main(c)', 'c.getSubject().getStates().setNumber("salon", 2);'), '', ...F('cikti(c)', ''), '', ...F('girdi(c)', BASI, '', 'c.send("§7" + p.getName() + " geldi, kartı §f" + (p.getStates().has("salon") ? "duruyor" : "yok"));')];
const D7K = ['var PANO = [', '    { ad: "Mert", sinav: 9 },', '    { ad: "Ada", sinav: 100 },', '    { ad: "Ece", sinav: 20 }', '];', '', ...F('main(c)', 'PANO.sort();', '', 'PANO.forEach(function (k) { c.send("§f" + k.ad + " §e" + k.sinav); });')];
// ---- Dünyalar ----
const D3 = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; };
const ECE = {ad: 'Ece', x: 2.5, z: 1.5, yuruyen: [[1.7, 3.5], [-5, 9.6, 20], [6, 11.4, 20], [1.6, 17.1], [4.5, 19]]}, MERT = {ad: 'Mert', x: -1.5, z: 1.5, yuruyen: [[-0.7, 3.5, 30], [-6.6, 8, 60], [4.6, 13.4, 40], [-0.7, 17], [-3, 19]]}, ADA = {ad: 'Ada', x: 3.5, z: 1.5, yuruyen: [[1.5, 2.6, 60], [-4.6, 7.6, 20], [6.6, 12.8, 90], [1, 18.6], [1.5, 20]]};
const GIT = [['git', -5.5, 8.5, '1. noktaya yürü'], ['git', 5.5, 12.5, '2. nokta'], ['git', 0.5, 17.5, 'Bitiş']], BASLAT = ['fonk', 'main', 'Koşuyu başlat'], YEN = ['fonk', 'yeniden', 'Yeniden başla'];
const PARK = (o = {}) => ({dunya: 'parkur', gorus: 1, taze: true, oyuncular: [ECE], varliklar: [['pig', 4.6, 7.6], ['sheep', -4.4, 14.6], ['chicken', 7.6, 7.4]], ...o}), DORT = {oyuncular: [ECE, MERT, ADA]};
const O1 = PARK({defterGoster: true, kontrol: [BASLAT, ...GIT]}), O2 = PARK({defterGoster: true, kontrol: [BASLAT, GIT[0], ['git', 3.5, 5.5, 'Yoldan çık'], ['fonk', 'geri', 'Noktama dön'], ['kisi', 'Ece', 'geri', 'Ece dönsün']]}), O3 = PARK({...DORT, kontrol: [BASLAT, YEN, ['kisi', 'Ece', 'yeniden', 'Ece yeniden başlasın']]}), O5 = PARK({...DORT, kontrol: [BASLAT, ...GIT, YEN]});
const OLAY = {olaylar: {player_logout: 'cikti', player_login: 'girdi'}}, CIKIS = [['cik', 'Ece', 'Ece çıksın'], ['gir', 'Ece', 'Ece dönsün'], ['kapat', 60, 'Sunucu çöksün']], O6 = PARK({defterGoster: true, ...OLAY, kontrol: [BASLAT, ...CIKIS]});
const HIZLI = {oyuncular: [ECE, MERT, ADA].map((o, i) => ({...o, adimi: 0.62, yuruyen: o.yuruyen.map(([x, z]) => [x, z, [4, 14, 22][i]])}))};
const SALON = [...D3('planks', -7, 63, 2, 8, 63, 10), ...D3('quartz_block', -7, 64, 11, 8, 67, 11), ...D3('concrete', -1, 65, 11, 2, 66, 11, 13), ...[[3, 14], [0, 4], [-3, 11]].flatMap(([x, r]) => D3('carpet', x, 64, 5, x + 1, 64, 7, r)), ['anvil', -6, 64, 9], ['anvil', 7, 64, 9], ['anvil', 7, 64, 7], ['hay_block', -6, 64, 6]];
const UYE = (ad, x, z, o) => ({ad, x, z, yaw: 180, ...o}), GYM = (o = {}) => ({bloklar: SALON, varliklar: [], gorus: 1, ad: 'Sen', yaw: 1, taze: 'kod', oyuncular: [UYE('Ece', -2.5, 6)], ...o});
const S1 = GYM({kontrol: [['fonk', 'main', 'Sen bir mekik çek'], ['kisi', 'Ece', 'main', 'Ece bir mekik çeksin']]}), S2 = GYM({taze: undefined, kontrol: [['fonk', 'main', 'Hareketi yap'], ['fonk', 'sonuncu', 'Son ne yaptım?'], ['kisi', 'Ece', 'sonuncu', 'Ece sorsun']]});
const S3 = GYM({oyuncular: [UYE('Ece', 3.5, 6), UYE('Mert', -2.5, 6)], kontrol: [['fonk', 'main', 'Sen gir'], ['kisi', 'Ece', 'main', 'Ece girsin'], ['kisi', 'Mert', 'main', 'Mert girsin']]});
const S5 = GYM({defter: {salon: 2}, oyuncular: [UYE('Ece', 3.5, 6, {defterde: {salon: 1}}), UYE('Mert', 0.9, 7.4), UYE('Ada', -2.5, 6, {defterde: {salon: 2}})], kontrol: [['fonk', 'main', 'Antrenör gezsin']]});
const S6 = GYM({...OLAY, taze: undefined, kontrol: [['fonk', 'main', 'Kart al'], ['kisi', 'Ece', 'main', 'Ece kart alsın'], ...CIKIS]}), S7K = GYM({oyuncular: [UYE('Ece', 3.5, 6), UYE('Mert', 0.9, 7.4), UYE('Ada', -2.5, 6)], kontrol: [['fonk', 'main', 'Panoyu oku']]});
// ---- Tahta ----
const B = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), KUTU = (x, y, boy, ad, r, an, deger, son) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger, ...(son ? {gizle: son} : {})});
const KAGIT = (x, y, w, baslik, isler, an, okuma, son) => ({t: 'kagit', x, y, w, baslik, isler, gir: an, goster: an, ...(okuma ? {okuma} : {}), ...(son ? {gizle: son} : {})}), OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, ...o});
const KIM = (ad, x, z, o) => ({tur: 'villager', ad, x, z, yon: 180, ...o}), KART = (x, y, w, yazi, r, an, son, punto = 76) => ({t: 'kod', x, y, w, punto, r, an, satirlar: [yazi], ...(son ? {son} : {})});
const BOS = [...D3('air', -14, 64, 0, 14, 74, 24), ...D3('grass', -1, 63, -8, 1, 63, 30)], SALONT = [...BOS, ...SALON];
/** Parkurun dört plakası ve aradaki yol */
const PLAKA = [[0, 3, 0], [-6, 8, 3], [5, 12, 1], [0, 17, 4]], PARKT = [...BOS, ...PLAKA.slice(1).flatMap(([x2, z2], i) => { const [x1, z1] = PLAKA[i], l = []; for (let k = 0; k <= 40; k++) { const x = Math.round(x1 + (x2 - x1) * k / 40), z = Math.round(z1 + (z2 - z1) * k / 40); l.push(['gravel', x, 63, z], ['gravel', x + 1, 63, z]); } return l; }), ...PLAKA.flatMap(([x, z, r]) => [...D3('wool', x - 1, 63, z - 1, x + 1, 63, z + 1, r), ['fence', x + 2, 64, z + 1], ['fence', x + 2, 65, z + 1], ['wool', x + 2, 66, z + 1, r]])];
const KURSU = [...SALONT, ...D3('gold_block', 0, 64, 7, 1, 65, 7), ...D3('iron_block', 2, 64, 7, 3, 64, 7), ...D3('brick_block', -2, 64, 7, -1, 64, 7)], UST = [[0, 0.5, 0.2, 0, 36, 9]], DUZ = [[0, 0.5, 0.4, 0, 6, 2.4]];
// ---- Kısa yollar ----
const HERKES3 = HER3().split('\n').slice(0, 2), FOR3 = HER3().split('\n').slice(3, 10);
const KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], GOR = (z) => [z, 'fare', 'gorev'], SOH = (z) => [z, 'fare', 'sohbet'], DEFT = (z) => [z, 'fare', 'defter'], BAS = (z, ne = 'fonk/main') => [z, 'panelbas', ne], IPU = [['ipucu']], EKR = (z) => [z, 'fare', 'hotbar'];
/** Bir fonksiyonun içinde geçen parça */
const IN = (f, r) => `function ${f}\\([^)]*\\)\\s*\\{(?:(?!function \\w+\\()[\\s\\S])*?${r}`;

export default ders(oku({
  slug: 'oyuncu-basina-durum', no: 88, seviye: 'zor', baslik: 'Herkese ayrı makine',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 5, kod: C5, ortam: O5, duzen: 'oyun', on: 0.6, art: 0.8, c: [
      'Aynı parkurda dört kişi koşuyor. Hepsine tek bir kod bakıyor.',
      ['Herkesin sırası da süresi de kendine. Benimki aşağıda işliyor.', null, 0.3],
    ], i: [BAS('@0:aynı'), BAS('@0:hepsine', 'git/-5.5/8.5'), EKR('@1:benimki')]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 7, kod: C7, ortam: PARK({...HIZLI, kontrol: O5.kontrol}), duzen: 'oyun', on: 0.4, art: 1.4, c: [
      'Bitirenler hızlıdan yavaşa diziliyor.',
      ['Tek kod, tek döngü. Bu makineyi bugün sen kuracaksın.', null, 0.3],
    ], i: [BAS('@0:bitirenler'), SOH('@0:diziliyor'), ['@1:makineyi', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste bekleyen işlere süre koydun, eskisini jetonla tanıdın. Bugün makineyi kalabalığa açıyoruz.',
      'Herkesin hali kendi defterinde duracak, hepsine tek döngü bakacak. Yarıda çıkanı temizleyecek, bitirenleri sıralayacaksın.',
    ], perde: {gorsel: GIRIS(88, 'Zor', 'Herkese ayrı makine', [['Herkesin hali kendi defterinde', '@1:herkesin'], ['Kaç kişi olursa olsun tek döngü', '@1:tek'], ['Yarıda çıkanı temizlemek', '@1:yarıda'], ['Süreye göre sıralama', '@1:bitirenleri']])}},
    // ---- 1: herkesin kutusu kendine ----
    {ad: 'salon', kisim: 'anlat', bolum: 'Spor salonu', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Spor salonunun duvarında tek bir program asılı. Şınav, mekik, koşu.',
      'Yüz kişi aynı programa bakar. Ama kaçıncı harekette olduğunu herkes kendi kartına yazar.',
      'Kodda program, fonksiyonlar ve tablolardır. Kart ise oyuncunun defteri.',
    ], perde: {gorsel: [
      OYUN(90, 40, 1090, 690, 'Spor salonu', {bak: DUZ, ek: [[0, SALONT]], canlilar: [KIM('Ece', 4, 6, {yol: [[0, 4, 6], ['@1:kaçıncı', 4, 6], ['@1:kaçıncı+24', 1, 6]], salla: ['@0:şınav', '@1:kartına'], el: 'paper'}), KIM('Mert', 1, 8, {yol: [[0, 1, 8], ['@1:kaçıncı', 1, 8], ['@1:kaçıncı+24', -2, 7.4]], salla: ['@0:mekik', '@1:kartına+10'], el: 'paper'}), KIM('Ada', -2, 5.6, {yol: [[0, -2, 5.6], ['@1:kaçıncı', -2, 5.6], ['@1:kaçıncı+24', -4.6, 6]], salla: ['@0:koşu', '@1:kartına+20'], el: 'paper'})]}),
      KAGIT(1240, 60, 590, 'Program', [['şınav', '@0:şınav'], ['mekik', '@0:mekik'], ['koşu', '@0:koşu']], 6, [[1, '@0:şınav'], [2, '@0:mekik'], [3, '@0:koşu']]),
      B(0, 1920, 800, 'Program bir tane', 150, 'mavi', 6, '@1:kaçıncı'),
      ...[['Ece', 'pembe', 300, 'şınav', 'mekik'], ['Mert', 'yesil', 850, 'mekik', 'koşu'], ['Ada', 'sari', 1400, 'koşu', 'bitti']].map(([ad, r, x, a, b], i) => KUTU(x, 765, 220, ad, r, `@1:kaçıncı+${i * 5}`, [[`@1:kaçıncı+${8 + i * 5}`, a], [`@1:kartına+${i * 10}`, b]], '@2-4')),
      KART(90, 810, 840, 'var NOKTA = [ ... ];', 'mavi', '@2:program', undefined, 66), KART(990, 810, 840, 'p.getStates()', 'yesil', '@2:kart', undefined, 66),
    ]}},
    {ad: 'mekik', kisim: 'anlat', bolum: 'Ortak kutu', gosteri: true, adim: 1, kod: D1, ortam: S1, duzen: 'esit', on: 0.4, art: 0.8, c: [
      'Bu kod mekik sayıyor. Sayan kutu en üstte, yani bütün sunucuda bir tane.',
      ['Ben bir mekik çektim, Ece iki. Benim ikincim, ama bana dört diyor!', null, 0.2],
      ['Üstteki kutuyu siliyorum. Sayıyı artık mekik çekenin kendi defteri tutsun.', null, 0.3],
      ['Ben bir, Ece iki. Benim ikincim, gerçekten iki. Kimse kimsenin kartına yazmıyor.', null, 0.2],
    ], i: [['@0:sayan', 'fare', '1:mekik'], ['@0:sayan', 'isaret', '1:var mekik', '@0!'], BAS('@1:ben'), BAS('@1:ece', 'kisi/Ece/main'), BAS('@1:iki', 'kisi/Ece/main'), BAS('@1:ikincim'), SOH('@1:dört'), ['@2:üstteki', 'degistir', 1, 'var mekik = 0;', ''], ['@2:siliyorum', 'kod', D1.slice(2)], ['@2:sayıyı', 'degistir', 5, 'mekik++;', 'var mekik = p.getStates().add("mekik", 1);'], BAS('@3:ben'), BAS('@3:ece', 'kisi/Ece/main'), BAS('@3:iki', 'kisi/Ece/main'), BAS('@3:ikincim'), SOH('@3:gerçekten'), ['@3:kartına', 'kutla', 'oyun']]},
    {ad: 'bozuk', kisim: 'anlat', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'oyun', on: 0.4, art: 0.7, c: [
      'Parkurda da aynı hata var. Ece önden koşuyor, birinci noktayı geçti bile.',
      ['Ben de aynı yerden geçiyorum. Ama bana tamam diyen yok!', null, 0.4],
      'Aşama kutusu tek. Ece onu ileri alınca benim sıram da ileri gitti.',
    ], i: [BAS('@0:parkurda'), ['@0:birinci', 'fare', 'oyun'], BAS('@1:ben', 'git/-5.5/8.5'), SOH('@1:tamam')]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Tepedeki aşama kutusunu kaldır. Aşamayı her oyuncunun kendi defterinde, parkur adıyla tut.',
      'Başlarken bir yaz. Adım atarken defterden oku, nokta geçilince bir fazlasını yaz.',
    ], i: [['@0:tepedeki', 'fare', '8:asama'], ['@0:tepedeki', 'isaret', '8:var asama = 0;'], ['@0:defterinde', 'fare', 'defter'], ['@1:başlarken', 'fare', '10:basla'], ['@1:adım', 'fare', '16:adim'], ['@1:fazlasını', 'fare', '22:asama']]},
    // ---- 2: elindekinden hesapla ----
    {ad: 'hesap', bolum: 'Bir eksiği', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Yoldan düşen, son geçtiği noktaya dönsün. Bunun için yeni bir kayıt açalım mı?',
      'Gerek yok. Defterde sıradaki nokta iki yazıyorsa, son geçtiğin birdir. Bir eksiğine bak.',
      'Aynı bilgiyi iki yere yazarsan, bir gün biri eskir. Elindekinden hesapla.',
    ], perde: {gorsel: [
      OYUN(90, 40, 1100, 700, 'Parkur', {bak: UST, ek: [[0, PARKT]], canlilar: [KIM('Ece', 0.5, 3.5, {yon: undefined, yol: [[0, 0.5, 3.5], [20, -5.5, 8.5], ['@0:düşen', -5.5, 8.5], ['@0:son', 0.5, 7.4], ['@1:son', 0.5, 7.4], ['@1:birdir', -5.5, 8.5]], unlem: '@0:kayıt'})]}),
      KUTU(1230, 150, 340, 'parkur', 'sari', 6, [[10, '1'], ['@0:düşen-10', '2']]), KUTU(1625, 312, 220, 'son', 'pembe', '@2:iki', [['@2:iki+6', '0']], '@2:elindekinden'),
      B(0, 1920, 800, 'Son geçtiği neresi?', 140, 'pembe', 6, '@1:defterde'), B(0, 1920, 800, 'Sıradaki: 2', 150, 'sari', '@1:defterde', '@1:son'), B(0, 1920, 800, 'Son geçtiğin: 2 − 1 = 1', 140, 'yesil', '@1:son', '@2'), B(0, 1920, 800, 'İki kayıt, biri eski', 140, 'pembe', '@2', '@2:elindekinden'), B(0, 1920, 800, 'Tek kayıt hep doğru', 140, 'yesil', '@2:elindekinden'),
    ]}},
    {ad: 'kart', gosteri: true, adim: 2, kod: D2, ortam: S2, duzen: 'esit', on: 0.4, art: 0.8, c: [
      ['Salonda iki hareket yaptım. Sonuncuyu ayrıca saklamadım, sıradakinin bir eksiğine bakıyorum.', null, 0.2],
      ['Soruyorum, mekik. Doğru! Bir de Ece sorsun, o daha hiç başlamadı.', null, 0.2],
      ['Tanımsız çıktı. Sıfırın bir eksiğinde hareket yok, onu en başta geri çeviriyorum.', null, 0.3],
      ['Bana yine mekik diyor. Ece de bu kez düzgün bir cevap aldı.', null, 0.2],
    ], i: [BAS('@0:iki'), BAS('@0:hareket'), ['@0:sonuncuyu', 'fare', '12:sonuncu'], ['@0:sıradakinin', 'ekle', 16, '    p.send("§7Son yaptığın: §f" + HAREKET[sira - 1]);'], BAS('@1:soruyorum', 'fonk/sonuncu'), BAS('@1:ece', 'kisi/Ece/sonuncu'), ['@2:tanımsız', 'fare', 'oyun'], ['@2:onu', 'ekle', 15, '\n    if (!sira) return p.send("§cDaha başlamadın");'], BAS('@3', 'fonk/sonuncu'), BAS('@3:ece', 'kisi/Ece/sonuncu'), ['@3:düzgün', 'fare', 'oyun']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Geri fonksiyonunu yaz, oyuncuyu son geçtiği noktaya ışınlasın.',
      'Parkurda olmayanın aşaması sıfırdır. O yerinden kımıldamasın, parkurda değilsin yazısını görsün.',
    ], i: [['@0:geri', 'fare', '8:geri'], ['@0:geri', 'isaret', '8:function geri(c)'], ['@0:noktaya', 'fare', '1:NOKTA'], GOR('@1:parkurda#2')]},
    // ---- 3: tek döngü ----
    {ad: 'dongu', bolum: 'Dört kişi, dört döngü', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Salona her giren, yanında bir antrenör getirse ne olurdu?',
      'Dört kişi, dört antrenör. Üstelik her biri herkesi gezer. Aynı iş dört kez yapılır.',
      'Çözüm, geçen dersin jetonu. Yeni gelen antrenör yeni numara alır. Numarası eskiyen sessizce çıkar.',
    ], perde: {gorsel: [
      OYUN(90, 40, 1140, 700, 'Spor salonu', {bak: DUZ, ek: [[0, SALONT]], canlilar: [{tur: 'villager', x: 4, z: 8.4, yon: 180}, {tur: 'villager', x: 1, z: 9, yon: 180}, {tur: 'villager', x: -2, z: 8.4, yon: 180}, {tur: 'villager', x: 6, z: 9.2, yon: 180},
        ...[[3.2, 10], [1.4, '@0:antrenör'], [-0.6, '@1'], [-2.6, '@1:dört#2']].map(([x, an], i) => KIM(`${i + 1}`, x, 5.4, {el: 'clock', yon: undefined, bas: an, yol: [[an, -6, 4.6], [typeof an === 'number' ? 34 : `${an}+24`, x, 5.4], ['@1:gezer', x, 5.4], ['@1:aynı', x + 1.2, 6.4], ['@1:yapılır', x, 5.4], ...(i < 3 ? [['@2:numarası', x, 5.4], [`@2:eskiyen+${i * 6}`, x, 5], [`@2:çıkar+${i * 6}`, -7.6, 4.4]] : [])], salla: ['@1:gezer', '@1:aynı'], ...(i < 3 ? {bit: `@2:çıkar+${i * 6}`} : {})}))]}),
      KUTU(1370, 170, 420, 'döngü', 'pembe', 6, [[10, '1'], ['@0:antrenör', '2'], ['@1', '3'], ['@1:dört#2', '4']], '@2-4'), KUTU(1370, 170, 420, 'jeton', 'sari', '@2', [['@2:jetonu', '3'], ['@2:yeni#2', '4']]),
      B(0, 1920, 800, 'Her girene bir antrenör', 136, 'mavi', 6, '@1:üstelik'), B(0, 1920, 800, 'Aynı iş 4 kez', 150, 'pembe', '@1:üstelik', '@2'), B(0, 1920, 800, 'Yalnız son numara döner', 136, 'yesil', '@2'),
    ]}},
    {ad: 'canli3', gosteri: true, adim: 3, kod: D3K, ortam: S3, duzen: 'esit', on: 0.4, art: 0.6, c: [
      'Salona girdim, antrenör saniyede bir tur atıyor.',
      ['Ece girdi, Mert girdi. Şimdi aynı saniyede üç tur var!', null, 0.3],
    ], i: [BAS('@0:salona'), SOH('@0:saniyede'), BAS('@1:ece', 'kisi/Ece/main'), BAS('@1:mert', 'kisi/Mert/main'), SOH('@1:aynı')]},
    {ad: 'canli3b', gosteri: true, adim: 3, kod: D3K, ortam: {...S3, sira: 2}, duzen: 'esit', on: 0.3, art: 1.4, c: [
      ['Her giren numarayı bir artırıyor, turu da o numarayla başlatıyor.', null, 0.2],
      ['Tur, işe başlamadan soruyor. Son numara hâlâ benim mi? Değilse çıkıyor.', null, 0.2],
      ['Sonraki tura da numarasını yanında götürüyor.', null, 0.2],
      ['Üçümüz de girdik. Dönen tek tur, üç numaranın turu.', null, 0.2],
    ], i: [['@0:her', 'degistir', 4, 'tur(c)', 'tur(c, c.getServer().getStates().add("salon_tur", 1))'], ['@0:turu', 'degistir', 7, 'c)', 'c, no)'], ['@1:soruyor', 'ekle', 8, '    if (c.getServer().getStates().getNumber("salon_tur") !== no) return;\n'], ['@2:sonraki', 'degistir', 12, 'tur)', 'function (c2) { tur(c2, no); })'], ['@2:numarasını', 'degistir', 11, '"§eAntrenör turda"', '"§e" + no + " numara turda"'], BAS('@3'), BAS('@3:girdik', 'kisi/Ece/main'), BAS('@3:dönen', 'kisi/Mert/main'), SOH('@3:üç'), ['@3!+20', 'kutla', 'sohbet']]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Dört oyuncu girince dört döngü başlıyor, saniyede kırk tur dönüyor.',
      'Her giriş, sunucu defterindeki parkur döngü sayısını artırsın, çıkan numarayı döngüye versin. Numarası eskiyen döngü hemen çıksın.',
    ], i: [['@0:dört#2', 'fare', '8:gir'], ['@0:dört#2', 'isaret', '11:don(c);'], EKR('@0:saniyede'), GOR('@1:sunucu'), ['@1:numarası', 'fare', '14:don'], ['@1:numarası', 'isaret', '14:function don(c)']]},
    // ---- 4: neden tek döngü ----
    {ad: 'soru', soru: 4, duzen: 'soru', c: ['Bir arkadaşın, her oyuncuya kendi döngüsünü verelim, daha düzenli olur dedi. Parkurda yüz oyuncu var. Bunun bedeli nedir?']},
    // ---- 5: iki ana parça ----
    {ad: 'iki', bolum: 'Gezen ve bakan', gosteri: true, adim: 5, kod: B5, ortam: O5, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Makinenin iki ana parçası var. Biri herkesi gezer, öteki tek kişiye bakar.',
      'Gezen, antrenördür. Kartı olmayanı atlar, kimse kalmadıysa ışığı söndürüp çıkar.',
      'Bakan ise tek karta eğilir. Noktaya vardıysan seni sıradakine geçirir, sonuncuya vardıysan bitirir.',
    ], perde: {gorsel: [
      OYUN(90, 40, 1060, 700, 'Spor salonu', {bak: DUZ, ek: [[0, SALONT]], canlilar: [KIM('Ece', 4, 8, {el: 'paper', salla: ['@1:gezen+20', '@2:vardıysan']}), KIM('Mert', 1, 8.6), KIM('Ada', -2, 8, {el: 'paper', salla: ['@1:atlar+10']}),
        {tur: 'villager', x: 5.4, z: 5.4, el: 'clock', yol: [[0, 5.4, 5.4], ['@0:herkesi', 5.4, 5.4], ['@0:öteki', -3.4, 5.4], ['@1', -3.4, 5.4], ['@1:antrenördür', 4, 5.8], ['@1:kartı', 4, 5.8], ['@1:atlar', 1, 5.4], ['@1:atlar+20', -2, 5.8], ['@1:ışığı', -2, 5.8], ['@1:çıkar', -5.4, 5], ['@2', -5.4, 5], ['@2:tek', 4, 6]]}]}),
      KART(1210, 90, 620, 'don(c, no)', 'mavi', 6, '@1-4', 84), B(1210, 620, 315, 'herkesi gezer', 74, 'mavi', '@0:biri', '@1-4'), KART(1210, 415, 620, 'adim(c, p)', 'yesil', 6, '@1-4', 84), B(1210, 620, 640, 'tek kişiye bakar', 74, 'yesil', '@0:öteki', '@1-4'),
      KAGIT(1210, 80, 630, 'don', [['Numaram eski mi?', '@1'], ['Kartı olmayanı atla', '@1:kartı'], ['Kalanlara tek tek bak', '@1:kimse'], ['Kimse yoksa dur', '@1:ışığı']], '@1', [[1, '@1:antrenördür'], [2, '@1:kartı'], [3, '@1:kimse'], [4, '@1:ışığı']], '@2-4'),
      KAGIT(1210, 80, 630, 'adim', [['Sırayı, süreyi göster', '@2'], ['Noktaya vardı mı?', '@2:noktaya'], ['Sıradakine geçir', '@2:sıradakine'], ['Sonuncuysa bitir', '@2:sonuncuya']], '@2', [[1, '@2:tek'], [2, '@2:noktaya'], [3, '@2:sıradakine'], [4, '@2:sonuncuya']]),
      B(0, 1920, 820, 'İki parça, iki iş', 130, 'sari', 6, '@1'), B(0, 1920, 820, 'Gezen: turu yönetir', 130, 'mavi', '@1', '@2'), B(0, 1920, 820, 'Bakan: tek kişiyi yürütür', 130, 'yesil', '@2'),
    ]}},
    {ad: 'canli5', gosteri: true, adim: 5, kod: D5K, ortam: S5, duzen: 'esit', on: 0.4, art: 0.6, c: [
      'Antrenör herkese bakıp adını yazıyor. Mert\'in kartı yok, onu geçecek.',
      ['Bana baktı, Ece\'ye baktı. Ama Ada orada bekliyor, sıra ona hiç gelmedi!', null, 0.3],
    ], i: [['@0:mert', 'fare', '9:kartVar'], BAS('@1'), SOH('@1:ece'), ['@1:ada', 'fare', 'oyun']]},
    {ad: 'dokun5', gosteri: true, adim: 5, kod: D5K, ortam: S5, duzen: 'kod', c: ['Mert\'i geçmek yerine bütün turu bitiren sözcük hangisi? Üstüne dokun.'],
      dokun: {dogru: ['9:return'], yakin: ['9:if (!kartVar(p))', '5:for'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende, ikisini de sen yazıyorsun. Gezen, parkurda olan herkese baksın. Kimse kalmadıysa kendini yeniden kurmasın.',
      'Bakan, sıradaki noktayı ve süreyi ekrana yazsın. Varana tamam desin, sırasını artırsın. Sonuncuya varanı bitirsin.',
    ], i: [['@0:gezen', 'fare', '8:don'], ['@0:gezen', 'isaret', '8:function don(c, no)'], ['@1:bakan', 'fare', '13:adim'], ['@1:bakan', 'isaret', '13:function adim(c, p)'], EKR('@1:süreyi'), ['@1:varana', 'fare', '1:NOKTA']]},
    // ---- 6: yarıda çıkan ----
    {ad: 'cikis', bolum: 'Yarıda çıkan', gosteri: true, adim: 6, kod: B6, ortam: O6, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Ece yarışın ortasında oyundan çıktı. Defterindeki satırlar kaldı, saati de işliyor.',
      'Yarın dönüp koşarsa, parkuru bir günde bitirmiş görünür!',
      'Çıkarken temizle. Ama sunucu çökerse çıkış olayı hiç gelmez. O yüzden girişte de temizle.',
    ], perde: {gorsel: [
      OYUN(90, 40, 1060, 700, 'Parkur', {bak: UST, ek: [[0, PARKT]], canlilar: [KIM('Ece', 0.5, 3.5, {yon: undefined, yol: [[0, 0.5, 3.5], [24, -5.5, 8.5], ['@0:çıktı', 0, 10]], bit: '@0:çıktı'}), KIM('Ece', 0, 10, {yon: undefined, bas: '@1:dönüp', yol: [['@1:dönüp', 0, 10], ['@1:koşarsa', 5.5, 12.5], ['@1:bitirmiş', 0.5, 17]], unlem: '@1:günde', bit: '@2'}), KIM('Mert', -5.5, 8.5, {yon: undefined, yol: [[0, 0.5, 3.5], ['@0:çıktı', -5.5, 8.5], ['@1', 5.5, 12.5], ['@2', 0.5, 17.5], ['@2:çökerse', -2, 19]]})], parcacik: [['@0:çıktı', 'cloud', 0, 65, 10, 30, 0.4, 0.05], ['@1:dönüp', 'happyVillager', 0, 65, 10, 20, 0.5, 0.1]]}),
      KUTU(1310, 150, 440, 'süre', 'pembe', 6, [[10, '4 sn'], ['@0:çıktı', '9 sn'], ['@0:saati', '60 sn'], ['@1', '900 sn'], ['@1:günde', '86400 sn']], '@2-4'),
      KAGIT(1210, 110, 630, 'Temizlik', [['Çıktı: temizle', '@2'], ['Çöktü: olay gelmez', '@2:çökerse'], ['Girdi: temizle', '@2:girişte']], '@2', [[1, '@2:temizle'], [2, '@2:çökerse'], [3, '@2:girişte']]),
      B(0, 1920, 820, 'Ece çıktı, satırları kaldı', 130, 'pembe', 6, '@1'), B(0, 1920, 820, '86400 saniyelik yarış', 130, 'turuncu', '@1', '@2'), B(0, 1920, 820, 'Çıkışta da, girişte de', 140, 'yesil', '@2'),
    ]}},
    {ad: 'canli6', gosteri: true, adim: 6, kod: D6K, ortam: S6, duzen: 'esit', on: 0.4, art: 0.9, c: [
      'Salonda çıkış olayına, kartı silen tek bir satır yazıyorum.',
      ['Ben kart aldım, Ece kart aldı. Ece çıkıyor, dönüyor. Kartı yok, tertemiz.', null, 0.3],
      ['Yeni kart aldı, bu kez sunucu çöksün. Kart duruyor, çünkü çıkış olayı hiç gelmedi!', null, 0.3],
    ], i: [['@0:çıkış', 'fare', '6:cikti'], ['@0:kartı', 'yaz', 8, '    c.getSubject().getStates().reset("salon");'], BAS('@1:ben'), BAS('@1:ece', 'kisi/Ece/main'), BAS('@1:çıkıyor', 'cik/Ece'), BAS('@1:dönüyor+14', 'gir/Ece'), SOH('@1:tertemiz'), BAS('@2:yeni', 'kisi/Ece/main'), BAS('@2:sunucu', 'kapat/60'), SOH('@2:duruyor')]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Temizleyen fonksiyon parkura ait iki satırı silsin, çıkış da giriş de onu çağırsın.',
      'Defterin kalanına dokunma, orada oyuncunun parası da duruyor olabilir.',
    ], i: [['@0:temizleyen', 'fare', '8:temizle'], ['@0:temizleyen', 'isaret', '8:function temizle(p)'], ['@0:çıkış', 'fare', '13:cikti'], ['@0:giriş', 'fare', '18:girdi'], DEFT('@1:defterin')]},
    // ---- 7: sıralama ----
    {ad: 'kursu', bolum: 'Zor hali: sıralama', gosteri: true, adim: 7, kod: B7, ortam: O5, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Aşama kişinindi, sıralama ise herkesin. Onun yeri sunucunun defteri.',
      'Bir tuzak var. Dizen emir sayıya değil, yazıya bakar. Yazıda yüz dokuzdan önce gelir, çünkü bir ile başlar.',
      'Kayıtların içini ise hiç görmez. Neye göre dizeceğini sen söylersin.',
    ], perde: {gorsel: [
      OYUN(90, 40, 1060, 700, 'Kürsü', {bak: [[0, 1, 1.4, 0, 0, 2.4]], ek: [[0, KURSU]], canlilar: [...[['Ada', 1, 66], ['Ece', 3, 65], ['Mert', -1, 65]].map(([ad, x, y]) => KIM(ad, x, 7.5, {y, bas: '@1:yazıda', bit: '@2:neye'})), ...[['Mert', 1, 66], ['Ece', 3, 65], ['Ada', -1, 65]].map(([ad, x, y], i) => KIM(ad, x, 7.5, {y, bas: '@2:neye', salla: [`@2:sen+${i * 6}`]})), ...[['Ada', 4.4], ['Ece', 1], ['Mert', -2.4]].map(([ad, x], i) => KIM(ad, x, 5, {bit: '@1:yazıda', salla: [`@0:herkesin+${i * 6}`]}))], parcacik: [['@2:sen', 'happyVillager', 1, 68, 7, 30, 1, 0.1]]}),
      KUTU(1310, 150, 440, 'sunucu', 'sari', 6, [['@0:onun', 'sıralama']], '@1-4'),
      KAGIT(1210, 110, 630, 'Yazı gibi', [['100.5 sn, Ada', '@1:dizen'], ['20.1 sn, Ece', '@1:sayıya'], ['9.8 sn, Mert', '@1:yazıya']], '@1', [[1, '@1:yüz'], [3, '@1:dokuzdan'], [1, '@1:çünkü']], '@2:neye-4'),
      KAGIT(1210, 110, 630, 'Süreye göre', [['9.8 sn, Mert', '@2:neye'], ['20.1 sn, Ece', '@2:dizeceğini'], ['100.5 sn, Ada', '@2:sen']], '@2:neye', [[1, '@2:sen']]),
      B(0, 1920, 820, 'Liste herkesin', 150, 'sari', 6, '@1'), B(0, 1920, 820, 'Dizen emir yazıya bakar', 130, 'turuncu', '@1', '@1:yazıda'), B(0, 1920, 820, '100.5 birinci oldu!', 140, 'pembe', '@1:yazıda', '@2:neye'), B(0, 1920, 820, 'Kuralı sen verirsin', 140, 'yesil', '@2:neye'),
    ]}},
    {ad: 'canli7', gosteri: true, adim: 7, kod: D7K, ortam: S7K, duzen: 'esit', on: 0.4, art: 0.9, c: [
      ['Bu, salonun şınav panosu. Olduğu gibi dizdiriyorum. Dokuz çeken Mert hâlâ birinci!', null, 0.2],
      ['İki kaydın şınavını birbirinden çıkarıyorum. Çok çeken öne geçsin.', null, 0.2],
      ['Ada yüz, Ece yirmi, Mert dokuz. Şimdi oldu.', null, 0.2],
      ['Ece rekor kırdı. Onu ikinci kez eklemiyorum, kaydını bulup sayısını değiştiriyorum.', null, 0.3],
      ['Yine üç satır var, Ece en üstte.', null, 0.2],
    ], i: [['@0:şınav', 'fare', '1:PANO'], BAS('@0:olduğu'), SOH('@0:dokuz'), ['@1:iki', 'arasina', 9, ');', 'function (a, b) { return b.sinav - a.sinav; }'], BAS('@2'), SOH('@2:ece'), ['@3:onu', 'ekle', 8, '    var ece = PANO.filter(function (k) { return k.ad === "Ece"; })[0];\n\n    ece.sinav = 120;'], BAS('@4'), ['@4:ece', 'kutla', 'sohbet']]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende. Bitiren oyuncuyu listeye ekle, zaten varsa en iyi süresi kalsın. Kısa süren önde dursun.',
      'Listeyi sunucu defterine geri yaz, sonra sıralamayı herkese satır satır duyur.',
    ], i: [['@0:bitiren', 'fare', '8:siraya'], ['@0:bitiren', 'isaret', '8:function siraya(c, ad, sure)'], GOR('@1:satır')]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 7, kod: C7, ortam: O5, duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Toparlayalım. Makine bir tane, hal kişi başına.',
      'Kişiye ait olan oyuncunun, herkese ait olan sunucunun defterinde.',
      'Tek döngü herkesi gezer, en yeni numara sürer.',
      'Bir oyuncuyu geçmek için continue, turu bitirmek için return.',
      'Çıkışta temizle, girişte de temizle.',
    ], perde: {gorsel: OZET([['Makine bir tane, hal kişi başına', '@0:makine'], ['Kişinin defteri, sunucunun defteri', '@1'], ['Tek döngü, en yeni numara', '@2'], ['continue atlar, return bitirir', '@3'], ['Çıkışta da girişte de temizle', '@4']], 66)}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık makinen kalabalığa hazır, eline sağlık! Durum makinesi konusu bitti. Sıradaki derste asandan ilk ateş topunu fırlatacaksın.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-bos', hicsohbet: 's1-basla', eksik: 's1-artmaz'},
      durum: [
        {kod: '\\nvar asama[\\s\\S]*\\{\\s*asama = 1;[\\s\\S]*asama\\+\\+;', yok: 'getStates', ad: 's1-bos'}, {hata: null, kod: 'getStates\\.', ad: 's1-parantez', yer: '~getStates.', yazi: 'Defteri istemek için parantez gerekir: p.getStates()'}, {hata: null, kod: '(?:set|get)Number\\(\\s*parkur', ad: 's1-tirnak', yer: '~Number(parkur', yazi: 'Satırın adı bir yazı, tırnak ister: "parkur"'},
        {hata: null, kod: 'getServer\\(\\)\\.getStates', ad: 's1-sunucu', yer: '~getServer().getStates'}, {hata: null, kod: 'getSubject\\(\\)\\.getStates', ad: 's1-ozne', yer: '~getSubject().getStates'}, {kod: '\\nvar asama', ad: 's1-kutu', yer: '~var asama = 0;'}, {hata: true, yok: 'getNumber', ad: 's1-oku', yer: '~NOKTA[asama]', yazi: 'asama artık tepede yok. adim başında defterden oku.'},
        {yok: 'getNumber', ad: 's1-gizli', yer: '~asama = 1;'}, {yok: IN('basla', '(?:setNumber|add)\\('), ad: 's1-basla', yer: '~function basla', iyi: true}, {kod: '(?:set|get)Number\\("(?!parkur")', ad: 's1-ad', yer: '~Number("'}, {kod: 'setNumber\\("parkur", *asama(?:\\+\\+)? *\\)', ad: 's1-ayni', yer: '~"parkur", asama'}, {neden: '^Ece', yok: IN('adim', '(?:setNumber|add)\\('), ad: 's1-artmaz', yer: '~asama++', iyi: true},
        {neden: '^1\\. noktayı geçtin', ad: 's1-fazla', yer: '~asama + 1'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-bos', eksik: 's2-isinla', hicsohbet: 's2-mesaj'},
      durum: [
        {kod: 'geri\\(c\\)\\s*\\{\\s*var p = c\\.getSubject\\(\\);\\s*\\}', ad: 's2-bos'}, {hata: null, kod: 'setPosition\\((?:[^,()]*,)?[^,()]*\\)', ad: 's2-uc', yer: '~setPosition(', yazi: 'Işınlama üç sayı ister: p.setPosition(n.x, 64, n.z)'}, {kod: IN('geri', 'NOKTA\\[\\s*asama\\s*\\] *- *1'), ad: 's2-disari', yer: '~] - 1'}, {kod: IN('geri', 'if *\\(\\s*asama\\s*\\)'), ad: 's2-ters', yer: '~if (asama)'}, {kod: IN('geri', 'NOKTA\\[\\s*(?:asama|[^\\]\\n]*getNumber\\("parkur"\\))\\s*\\]'), ad: 's2-ileri', yer: '~NOKTA[asama]'},
        {kod: IN('geri', 'NOKTA\\['), yok: IN('geri', 'getNumber'), ad: 's2-oku', yer: '~var p = c.getSubject()'}, {neden: 'satır', kod: IN('geri', 'if *\\([^\\n]*\\)\\s*\\{?\\s*p\\.send'), yok: IN('geri', 'return|else'), ad: 's2-cik', yer: '~değilsin'}, {neden: 'satır', kod: IN('geri', 'NOKTA\\['), yok: IN('geri', 'if'), ad: 's2-sifir', yer: '~NOKTA[asama - 1]', iyi: true},
        {neden: '^1\\. noktayı', yok: IN('geri', 'setPosition'), ad: 's2-isinla', yer: '~function geri', iyi: true}, {neden: '^Ece hiçbir', ad: 's2-sabit', yer: '~setPosition('}, {neden: '^Parkura girmemiş', ad: 's2-mesaj', yer: '~if (', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-bos', eksik: 's3-sormaz'},
      durum: [
        {hata: null, kod: 'scheduleScript\\(1, *don\\(', ad: 's3-hemen', yer: '~scheduleScript', yazi: 'Sonraya bırakmak için sar: function (c2) { don(c2, no); }'}, {hata: null, kod: IN('don', 'add\\("parkur_dongu"'), ad: 's3-iceride', yer: '~add("parkur_dongu"'}, {hata: null, kod: '(?:\\bp|getSubject\\(\\))\\.getStates\\(\\)\\.(?:add|[sg]etNumber)\\("parkur_dongu"', ad: 's3-oyuncu', yer: '~"parkur_dongu"'}, {hata: true, kod: '!==? *no\\b', yok: 'function don\\(c, *no', ad: 's3-parametre', yer: '~function don', yazi: 'Numara parantezden girer: function don(c, no)'},
        {kod: 'has\\("parkur_dongu"', ad: 's3-isaret', yer: '~has("parkur_dongu"'}, {kod: '"parkur_dongu"\\) *===? *no\\b[^\\n]*return', ad: 's3-ters', yer: '~=== no'}, {kod: '(?<!function )don\\(c\\);[\\s\\S]*!==? *no\\b', ad: 's3-vermez', yer: '~don(c);'}, {kod: '!==? *no\\b[\\s\\S]*scheduleScript\\(1, *don *\\)', ad: 's3-tasimaz', yer: '~scheduleScript'}, {kod: '"parkur_dongu"', yok: '!==? *no\\b|\\bno *!==?|=== *no\\b', ad: 's3-sormaz', yer: '~function don', iyi: true},
      ],
    },
    4: {soru: ['s4-aynianda', 's4-dogru', 's4-haller'], ipucu: ['s4-ipucu']},
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', tani: {degismedi: 's5-bos', eksik: 's5-artmaz'},
      durum: [
        {kod: 'don\\(c, no\\)\\s*\\{\\s*\\}\\s*function adim\\(c, p\\)\\s*\\{\\s*\\}', ad: 's5-bos'}, {hata: null, kod: 'scheduleScript\\(1, *don\\(', ad: 's3-hemen', yer: '~scheduleScript', yazi: 'Sonraya bırakmak için sar: function (c2) { don(c2, no); }'}, {hata: null, kod: 'gecen\\(\\s*\\)', ad: 's5-kimin', yer: '~gecen()', yazi: 'Kimin süresi? gecen(p)'}, {hata: null, kod: 'asama *(?:===?|>=) *NOKTA\\.length *\\)', ad: 's5-son', yer: '~NOKTA.length', yazi: 'Dört noktanın sonuncusu 3 numara: NOKTA.length - 1'},
        {kod: IN('don', 'has\\("parkur"\\)\\) *\\{?\\s*return'), ad: 's5-return', yer: '~has("parkur")'}, {hata: null, kod: 'uzak\\([^\\n]*\\) *<=? *1\\.5\\) *return', ad: 's5-ters', yer: '~uzak(p, hedef)'}, {kod: 'function don\\(c, no\\)\\s*\\{\\s*\\}[\\s\\S]*NOKTA\\[', ad: 's5-donbos', yer: '~function don', iyi: true}, {kod: 'function adim\\(c, p\\)\\s*\\{\\s*\\}', ad: 's5-adimbos', yer: '~function adim', iyi: true},
        {yok: IN('don', 'scheduleScript'), ad: 's5-birkez', yer: '~function don', iyi: true}, {yok: IN('adim', '(?:setNumber|add)\\('), ad: 's5-artmaz', yer: '~function adim', iyi: true}, {yok: IN('adim', 'bitir\\('), ad: 's5-bitir', yer: '~1.5) return', iyi: true}, {neden: 'mesajı gitmedi', ad: 's5-mesaj', yer: '~asama + 1', iyi: true}, {neden: '^(?:Bir saniye|Ece 4)', ad: 's5-ekran', yer: '~function adim', iyi: true}, {neden: '^Parkurda kimse', ad: 's5-durmaz', yer: '~scheduleScript'},
        {neden: '^Üç kez yeniden', ad: 's5-cogalir', yer: '~function don', iyi: true},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', tani: {degismedi: 's6-bos', eksik: 's6-temizbos'},
      durum: [
        {kod: 'temizle\\(p\\)\\s*\\{\\s*\\}\\s*function cikti\\(c\\)\\s*\\{\\s*\\}', ad: 's6-bos'}, {hata: null, kod: 'reset\\(\\s*parkur', ad: 's6-tirnak', yer: '~reset(parkur', yazi: 'Satırın adı bir yazı, tırnak ister: reset("parkur")'}, {hata: null, kod: '(?<!function )temizle\\(\\s*c\\s*\\)', ad: 's6-olay', yer: '~temizle(c)', yazi: 'Temizlenecek olan oyuncu: temizle(c.getSubject())'}, {hata: null, kod: '(?:cikti|girdi)\\(c\\)\\s*\\{\\s*temizle\\(\\s*p\\s*\\)', ad: 's6-pyok', yer: '~temizle(p);', yazi: 'Bu fonksiyonda p yok, c var: temizle(c.getSubject())'},
        {kod: '\\.clear\\(', ad: 's6-hepsi', yer: '~.clear('}, {kod: IN('temizle', 'setNumber\\("parkur(?:_bas)?", *0'), ad: 's6-sifir', yer: '~, 0)'}, {yok: IN('temizle', 'reset\\('), ad: 's6-temizbos', yer: '~function temizle', iyi: true}, {yok: '(?:cikti|girdi)\\(c\\)\\s*\\{[^}]*(?:temizle|reset)\\(', ad: 's6-cagir', yer: '~function cikti', iyi: true},
        {neden: '^Ece çıkıp', ad: 's6-yarim', yer: '~reset(', iyi: true}, {neden: '^Sunucu çökünce', ad: 's6-giris', yer: '~function girdi', iyi: true}, {neden: '^Ece çıktı ama', ad: 's6-cikis', yer: '~function cikti', iyi: true},
      ],
    },
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu', 's7-ipucu2', 's7-ipucu3'], goster: 's7-goster', tani: {degismedi: 's7-bos', eksik: 's7-duyur'},
      durum: [
        {kod: 'siraya\\([^)]*\\)\\s*\\{\\s*\\}', ad: 's7-bos'}, {kod: IN('siraya', '\\bp\\.send'), ad: 's7-p', yer: '~p.send("§e" + (', yazi: 'Bu fonksiyonda p yok, c var: c.send(...)'}, {kod: 'JSON\\.parse\\(', yok: '\\[\\]["\']', ad: 's7-bosliste', yer: '~JSON.parse('}, {kod: 'setString\\("parkur_sira", *liste', ad: 's7-yazi', yer: '~"parkur_sira", liste'}, {kod: '\\.sort\\(\\s*\\)', ad: 's7-sort', yer: '~.sort('}, {kod: 'b\\.sure *- *a\\.sure', ad: 's7-ters', yer: '~b.sure'}, {kod: IN('siraya', 'Math\\.max'), ad: 's7-max', yer: '~Math.max'},
        {yok: IN('siraya', 'sort\\('), ad: 's7-dizmedi', yer: '~setString("parkur_sira"', iyi: true}, {neden: 'hiçbir şey', yok: IN('siraya', '\\.send\\('), ad: 's7-duyur', yer: '~setString("parkur_sira"', iyi: true}, {neden: 'hiçbir şey', ad: 's7-bicim', yer: '~c.send(', iyi: true}, {yok: IN('siraya', 'setString'), ad: 's7-yazmadi', yer: '~.sort(', iyi: true}, {neden: '^Aynı oyuncu', ad: 's7-ikikez', yer: '~.push(', iyi: true}, {neden: '^İlk koşu', ad: 's7-enson', yer: '~.sure = '}, {neden: '^Eski süren', ad: 's7-iyilesmez', yer: '~.push(', iyi: true},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! return bütün turu bitirir. Yerine continue yazıyorum, yalnız o kişi atlanır.', ['Şimdi Ada\'ya da bakıldı.', null, 0.2]], i: [['@0:yerine', 'degistir', 9, 'return', 'continue'], BAS('@1'), SOH('@1:ada')]},
    'dokun-yakin': {c: ['Çok yaklaştın. Soru doğru, kartı var mı diye bakıyor. Asıl sorun, cevap hayır olunca yapılan işte.'], i: [['@0:cevap', 'odak', [9]]]},
    'dokun-uzak': {c: ['Orası değil. Kartı olmayana gelince ne yapılıyor? O satırın sonuna bak.'], i: [['@0:kartı', 'odak', [9]]]},
    // ---- 1. Herkesin tek kutusu ----
    's1-dogru': {c: ['Artık Ece kendi yolunda, sen kendi yolunda.', ['Birinci noktaya sen de yürü. İşte, bu kez sana da tamam dedi!', null, 0.2]], i: [KUT, BAS('@1', 'git/-5.5/8.5'), SOH('@1:tamam')]},
    's1-bos': {c: ['Kutu hâlâ tepede, Ece onu senin yerine de ilerletiyor. O satırı sil, aşamayı oyuncunun defterine yaz.'], i: [['@0:tepede', 'isaret', '8:var asama = 0;'], DEFT('@0:defterine')]},
    's1-parantez': {c: ['Defteri istemek de bir iş, sonuna parantez ister.'], i: YER('@0')},
    's1-tirnak': {c: ['Defterdeki satırın adı bir yazıdır, tırnak ister.'], i: YER('@0')},
    's1-sunucu': {c: ['Kutuyu sunucunun defterine taşıdın. Orası da herkese ortak, hata aynı kaldı. Oyuncunun kendi defterini kullan.'], i: [...YER('@0'), DEFT('@0:orası')]},
    's1-ozne': {c: ['Sırayla herkese bakıyorsun, ama hep düğmeye basanın defterini açıyorsun. Sırası gelen oyuncu fonksiyona zaten geliyor, onu kullan.'], i: YER('@0:sırası')},
    's1-kutu': {c: ['Defter işin içinde, güzel. Ama tepedeki kutu hâlâ duruyor ve araya giriyor. Onu sil, aşamayı yalnız defterden oku.'], i: YER('@0:tepedeki')},
    's1-oku': {c: ['Tepedeki kutu gitti, ama adım fonksiyonu hâlâ onu arıyor. Başında, aşamayı oyuncunun defterinden oku.'], i: YER('@0:başında')},
    's1-gizli': {c: ['Tepedeki satırı sildin, ama başlatan fonksiyon aynı kutuyu gizlice yeniden açıyor. Orada da deftere yaz.'], i: YER('@0:başlatan')},
    's1-basla': {c: ['Adım artık deftere bakıyor. Ama başlarken deftere kimse bir şey yazmıyor. Koşu başlayınca aşamayı bir yap.'], i: YER('@0:başlarken')},
    's1-ad': {c: ['Defterdeki satırın adı görevde yazıyor. Yazarken de okurken de aynı adı kullan, parkur.'], i: [GOR('@0'), ...YER('@0:aynı')]},
    's1-ayni': {c: ['Deftere eski sayıyı geri yazıyorsun, sıra hiç ilerlemiyor. Bir fazlasını yaz.'], i: YER('@0:bir')},
    's1-artmaz': {c: ['Nokta sayıldı, ama defterdeki aşama yerinde kaldı. Kutuyu artırmak yetmez, bir fazlasını deftere geri yaz.'], i: [DEFT('@0:defterdeki'), ...YER('@0:kutuyu')]},
    's1-fazla': {c: ['Aşama bir değil, iki birden arttı. Ekleme emri, defterdeki sayının üstüne koyar. Ona yalnız bir ver.'], i: YER('@0:ona')},
    's1-ipucu': {c: ['Üç yer değişecek. Başlarken deftere bir yaz, adımda defterden oku, nokta geçilince bir fazlasını yaz.'], i: [['@0:başlarken', 'fare', '10:basla'], ['@0:adımda', 'fare', '16:adim']]},
    's1-ipucu2': {c: ['Program tepede kalabilir, çünkü herkes için aynı ve hiç değişmez. Değişen ve kişiye ait olan, oyuncunun defterine gider.'], i: [['@0:program', 'fare', '1:NOKTA']]},
    's1-goster': {gosteri: true, kod: B1, ortam: O1, duzen: 'esit', c: [
      ['Tepedeki kutuyu siliyorum. Başlarken deftere bir yazıyorum.', null, 0.2], ['Adımda defterden okuyorum, nokta geçilince bir fazlasını yazıyorum.', null, 0.2], ['Ece önden gitti, ben arkasından. İşte, bana da tamam geldi!', null, 1],
    ], i: [['@0:tepedeki', 'degistir', 8, 'var asama = 0;', ''], ['@0:siliyorum', 'kod', K1('asama = 1;', 'var hedef = NOKTA[asama];', 'asama++;')], ['@0:başlarken', 'degistir', 10, 'asama = 1;', YAZ1], ['@1:adımda', 'degistir', 16, 'var hedef = NOKTA[asama];', 'var asama = p.getStates().getNumber("parkur"),\n        hedef = NOKTA[asama];'], ['@1:nokta', 'degistir', 21, 'asama++;', ART1], BAS('@2:ece'), BAS('@2:ben', 'git/-5.5/8.5'), SOH('@2:tamam')]},
    // ---- 2. Kendi kontrol noktan ----
    's2-dogru': {c: ['Çalıştı! Yoldan çıkıyorum, sonra düğmeye basıyorum.', ['Hop, son geçtiğin noktadasın. Ece basarsa o da kendi noktasına gider.', null, 0.6]], i: [KUT, BAS('@0:yoldan', 'git/3.5/5.5'), BAS('@1', 'fonk/geri'), ['@1:noktadasın', 'fare', 'oyun']]},
    's2-bos': {c: ['Geri fonksiyonu oyuncuyu buluyor, sonra duruyor. Altında, oyuncunun aşamasını defterden oku.'], i: [['@0:geri', 'isaret', '8:function geri(c)'], ['@0:altında', 'fare', '10:p']]},
    's2-uc': {c: ['Işınlama üç sayı ister. Ortadaki, yükseklik. Yer burada altmış dört.'], i: YER('@0')},
    's2-disari': {c: ['Bir eksiği noktanın kendisinden çıkarıyorsun. Çıkarma, sıra numarasından olacak. Onu köşeli parantezin içine al.'], i: YER('@0:köşeli')},
    's2-ters': {c: ['Koşul ters dönmüş. Parkurda olanı geri çeviriyorsun. Başına bir ünlem koy.'], i: YER('@0:başına')},
    's2-ileri': {c: ['Oyuncu ileri ışınlandı! Defterde sıradaki nokta yazıyor, henüz varmadığı. Son geçtiği, onun bir eksiği.'], i: [['@0', 'fare', 'oyun'], ...YER('@0:son')]},
    's2-oku': {c: ['Bu fonksiyon aşamayı bilmiyor, adımdaki kutu yalnız orada yaşar. Burada da defterden oku.'], i: YER('@0:burada')},
    's2-cik': {c: ['Mesajı gönderdin, ama kod yoluna devam etti ve olmayan noktada takıldı. Mesajdan sonra fonksiyondan çık.'], i: YER('@0:mesajdan')},
    's2-sifir': {c: ['Koşan oyuncu dönüyor, güzel. Ama koşuya hiç girmeyen de basabilir. Sıfırın bir eksiğinde nokta yok, onu en başta geri çevir.'], i: YER('@0:sıfırın')},
    's2-isinla': {c: ['Düğmeye basınca oyuncu kıpırdamadı. Son geçtiği noktayı bul ve onu oraya ışınla.'], i: [['@0', 'fare', 'oyun'], ...YER('@0:son')]},
    's2-sabit': {c: ['Sen doğru yere döndün, ama Ece de senin noktana gitti. Yeri elle yazma, basan oyuncunun aşamasından bul.'], i: YER('@0:yeri')},
    's2-mesaj': {c: ['Parkurda olmayan yerinde kaldı, güzel. Ama nedenini bilmiyor. Ona parkurda değilsin yaz.'], i: [GOR('@0:nedenini'), ...YER('@0:ona')]},
    's2-ipucu': {c: ['Sıra şöyle. Aşamayı oku, sıfırsa mesaj gönderip çık, değilse bir eksiğindeki noktaya ışınla.'], i: [['@0:noktaya', 'fare', '1:NOKTA']]},
    's2-ipucu2': {c: ['Ece basarsa Ece, sen basarsan sen. Basan kişi zaten kutuda duruyor, ad yazmana gerek yok.'], i: [['@0:basan', 'fare', '10:p']]},
    's2-goster': {gosteri: true, kod: B2, ortam: O2, duzen: 'esit', c: [
      ['Aşamayı okuyorum. Sıfırsa, söyleyip çıkıyorum.', null, 0.2], ['Bir eksiğindeki noktayı bulup oraya ışınlıyorum.', null, 0.2], ['Koşu başladı. Yoldan çıkıyorum, basıyorum. Başlangıca döndüm!', null, 0.8],
    ], i: [['@0:aşamayı', 'degistir', 10, 'c.getSubject();', 'c.getSubject(),\n        asama = p.getStates().getNumber("parkur");'], ['@0:söyleyip', 'ekle', 12, '    ' + DEGIL + '\n'], ['@1:bir', 'ekle', 14, '    ' + NERE + '\n'], ['@1:oraya', 'ekle', 16, '    ' + ISIN + '\n    ' + DONDU], BAS('@2:koşu'), BAS('@2:yoldan', 'git/3.5/5.5'), BAS('@2:basıyorum+24', 'fonk/geri')]},
    // ---- 3. Dört oyuncu, dört döngü ----
    's3-dogru': {c: ['Kırk tur ona indi! Üst üste yeniden başlıyorum.', ['Sayı hiç oynamıyor. Yeni gelen döngü, eskisini kendiliğinden susturuyor.', null, 0.3]], i: [KUT, BAS('@0:üst', 'fonk/yeniden'), BAS('@0:yeniden', 'fonk/yeniden'), BAS('@0:başlıyorum', 'fonk/yeniden'), EKR('@1:sayı')]},
    's3-bos': {c: ['Alttaki sayıya bak, saniyede kırk tur. Her giren yeni bir döngü başlatıyor. Girişte numarayı artırıp döngüye ver.'], i: [EKR('@0'), ['@0:girişte', 'isaret', '11:don(c);']]},
    's3-hemen': {c: ['Döngü, sırasını beklemeden hemen çalıştı. Onu küçük bir fonksiyonun içine sar, öyle ver.'], i: YER('@0:onu')},
    's3-iceride': {c: ['Numarayı döngünün içinde artırıyorsun, her tur kendini eskitiyor. Artırma işi yalnız girişte yapılsın.'], i: [...YER('@0'), ['@0:girişte', 'fare', '8:gir']]},
    's3-oyuncu': {c: ['Numarayı oyuncunun defterine yazdın, herkesin numarası bir oldu. Döngü sunucunun, numarası da sunucunun defterinde dursun.'], i: YER('@0')},
    's3-parametre': {c: ['Numara gönderiliyor, ama döngünün parantezinde onu karşılayan yok. İkinci adı da ekle.'], i: YER('@0:ikinci')},
    's3-isaret': {c: ['Zaten dönüyor diye bir işaret koydun, ama onu silen yok. Herkes bitince parkur bir daha başlamaz. Jeton kullan, silmen gerekmez.'], i: YER('@0')},
    's3-ters': {c: ['Koşul ters dönmüş, en yeni döngü çıkıyor, eskiler kalıyor. Numara farklıysa çıkmalı.'], i: YER('@0:numara')},
    's3-vermez': {c: ['Döngü numarasını soruyor, ama ona numara veren yok, hemen çıkıyor. Girişte artırdığın sayıyı parantezin içine koy.'], i: YER('@0:girişte')},
    's3-tasimaz': {c: ['İlk tur döndü, sonra döngü durdu. Kendini yeniden kurarken numarasını unutmuş. Bir fonksiyonun içinde, numarayla birlikte çağır.'], i: YER('@0:kendini')},
    's3-sormaz': {c: ['Numara dağıtılıyor, ama kimse ona bakmıyor. Döngünün ilk satırında sor. Son numara benimki değilse çık.'], i: YER('@0:döngünün')},
    's3-ipucu': {c: ['Geçen derste isteklere verdiğin jetonun aynısı. Girişte sayıyı bir artır, çıkan sayıyı döngüye ver.'], i: [['@0:girişte', 'fare', '11:don']]},
    's3-ipucu2': {c: ['Artıran emir yeni sayıyı geri verir. Döngü iki şey alır, olay ve numara. Yeniden kurarken ikisini de götürür.'], i: [['@0:döngü', 'fare', '14:don']]},
    's3-goster': {gosteri: true, kod: B3, ortam: O3, duzen: 'esit', c: [
      ['Girişte numarayı artırıp döngüye veriyorum.', null, 0.2], ['Döngü soruyor. Son numara benimki değilse çık.', null, 0.2], ['Yeniden kurarken numarasını da götürüyor.', null, 0.2], ['Başlatıyorum. Saniyede on tur, kırk değil!', null, 2],
    ], i: [['@0:numarayı', 'degistir', 11, 'don(c);', NOVER], ['@1:döngü', 'degistir', 14, 'c)', 'c, no)'], ['@1:değilse', 'ekle', 15, '    ' + JETON + '\n'], ['@2:yeniden', 'degistir', 30, 'don)', 'function (c2) { don(c2, no); })'], BAS('@3'), EKR('@3:saniyede')]},
    // ---- 4. Neden tek döngü ----
    's4-dogru': {c: ['Evet. Tek döngü hepsini bir turda gezer ve tek yerden durur. Yüz döngüde, çıkan her oyuncununkini de ayrıca düşünürdün.']},
    's4-aynianda': {c: ['Aynı anda gibi görünür, ama sunucu hepsini sırayla yapar. Yüz döngü, yüz kez kurulan iş demek. Bir daha düşün.']},
    's4-haller': {c: ['Haller zaten ayrı defterlerde, birbirine karışmaz. Sorun başka yerde. Yüz antrenörün salonda dolaştığını düşün.']},
    's4-ipucu': {c: ['Oyuncu sayısı artınca ne artıyor, onu düşün. Bir de o döngüleri kim durduracak?']},
    // ---- 5. Çok oyunculu parkur ----
    's5-dogru': {c: ['Dört oyuncu, tek makine, tek döngü! Hadi sen de koş.', ['Senin süren aşağıda, ötekilerinki kendi ekranlarında işliyor.', null, 0.2]], i: [KUT, BAS('@0:hadi', 'git/-5.5/8.5'), EKR('@1:aşağıda')]},
    's5-bos': {c: ['İki fonksiyonun da içi boş, kimse kimseye bakmıyor. Gezenden başla. Numarasını sorsun, sonra herkesi gezsin.'], i: [['@0:gezenden', 'isaret', '8:function don(c, no)']]},
    's5-kimin': {c: ['Süreyi hesaplayan fonksiyon, kimin süresi olduğunu bilmek ister. Parantezin içine oyuncuyu koy.'], i: YER('@0:parantezin')},
    's5-son': {c: ['Dört nokta var, ama numaraları sıfırdan başlıyor. Sonuncusu dört değil, üç. Uzunluktan bir çıkar.'], i: YER('@0:sonuncusu')},
    's5-return': {c: ['Parkurda olmayan ilk oyuncuda bütün tur bitiyor. Yalnız onu geçmek için continue yaz.'], i: YER('@0:yalnız')},
    's5-ters': {c: ['Yakın olunca çıkıyorsun, uzaktaki oyuncu ise sayılıyor. İşareti ters çevir, uzaktaysa çıksın.'], i: YER('@0:işareti')},
    's5-donbos': {c: ['Bakan fonksiyon hazır, ama onu çağıran yok. Gezen fonksiyonda, parkurdaki her oyuncu için onu çağır.'], i: YER('@0:gezen')},
    's5-adimbos': {c: ['Tur dönüyor, herkese bakılıyor. Ama bakan fonksiyonun içi boş. Aşamayı oku, sıradaki noktayı bul.'], i: YER('@0:bakan')},
    's5-birkez': {c: ['Antrenör bir tur attı, sonra durdu. Parkurda hâlâ biri varsa bir tick sonrasına yeni bir tur kur.'], i: YER('@0:parkurda')},
    's5-artmaz': {c: ['Oyuncular noktalardan geçiyor, ama sıraları ilerlemiyor. Nokta geçilince defterdeki aşamayı bir artır.'], i: YER('@0:nokta')},
    's5-bitir': {c: ['Bitişe varan oyuncu bitirmiş sayılmıyor, sıradaki noktayı arıyor. Sonuncuya vardıysa onu bitiren hazır fonksiyonu çağır.'], i: YER('@0:sonuncuya')},
    's5-mesaj': {c: ['Sıralar ilerliyor. Ama oyuncu noktayı geçtiğini bilmiyor. Ona noktanın adıyla tamam yaz.'], i: YER('@0:ona')},
    's5-ekran': {c: ['Koşu çalışıyor! Geriye süre kaldı. Her turda, eşya çubuğunun üstüne sıradaki noktayı ve geçen süreyi yaz.'], i: [EKR('@0:eşya'), ...YER('@0:sıradaki')]},
    's5-durmaz': {c: ['Herkes bitirdi, ama döngü boşuna dönüyor. İçeride kalanları say, kimse yoksa yeni tur kurma.'], i: YER('@0:kimse')},
    's5-cogalir': {c: ['Yeniden başlayınca eski döngü de dönmeye devam ediyor. En başta numarayı sor, aynı değilse çık.'], i: YER('@0:en')},
    's5-ipucu': {c: ['Gezen fonksiyon üçüncü adımdakiyle aynı. Numarayı sor, listeyi gez, parkurda olmayanı atla, kalanları say, biri varsa yeniden kur.'], i: [['@0:gezen', 'fare', '8:don']]},
    's5-ipucu2': {c: ['Bakan fonksiyonun sırası şöyle. Aşama, hedef, ekrana süre. Uzaksa çık, sonuncuysa bitir, değilse artır ve söyle.'], i: [['@0:bakan', 'fare', '13:adim']]},
    's5-goster': {gosteri: true, kod: B5, ortam: O5, duzen: 'kod', c: [
      ['Gezenle başlıyorum. Numaram eskiyse çık. Kalanları saymak için bir de sayaç.', null, 0.2], ['Parkurda olmayanı atla, olanı say ve ona bak. Biri varsa yeni tur kur.', null, 0.2], ['Şimdi bakan. Aşaması, hedefi, ekranda süresi.', null, 0.2], ['Uzaksa çık, sonuncuysa bitir. Değilse sırasını artır ve söyle.', null, 0.2], ['Dördü de koşuyor, herkes kendi süresiyle!', null, 1],
    ], i: [['@0:gezenle', 'yaz', 10, '    ' + JETON + '\n\n' + IC(HERKES3).join('\n')], ['@1:parkurda', 'ekle', 13, '\n' + IC(FOR3).join('\n')], ['@1:biri', 'ekle', 21, '\n    if (kaldi) ' + KUR], ['@2:şimdi', 'yaz', 28, IC(ADIM5().slice(0, 3).join('\n').split('\n')).join('\n')], ['@3:uzaksa', 'ekle', 32, '\n' + IC([VARDI, SONUNCU, '', ART5, TAMAM]).join('\n')], ['@4', 'duzen', 'oyun'], BAS('@4'), EKR('@4:kendi')]},
    // ---- 6. Yarıda çıkan ----
    's6-dogru': {c: ['Tertemiz! Ece çıkıyor, sonra dönüyor.', ['Dünden kalan yarış yok. Sunucu çökse bile, girişte temizleniyor.', null, 0.3]], i: [KUT, BAS('@0:ece', 'cik/Ece'), BAS('@0:dönüyor', 'gir/Ece'), BAS('@1:sunucu', 'kapat/60'), DEFT('@1:temizleniyor')]},
    's6-bos': {c: ['Ece çıkıp döndü, ama hâlâ yarışta görünüyor. Temizleyen fonksiyondan başla, parkurun iki satırını silsin.'], i: [['@0:temizleyen', 'isaret', '8:function temizle(p)'], GOR('@0:iki')]},
    's6-tirnak': {c: ['Silinecek satırın adı bir yazıdır, tırnak ister.'], i: YER('@0')},
    's6-olay': {c: ['Temizleyen fonksiyon bir oyuncu bekliyor, sen ona olayı verdin. Olayın oyuncusunu ver.'], i: YER('@0:olayın')},
    's6-pyok': {c: ['Bu fonksiyona oyuncu gelmiyor, yalnız olay geliyor. Oyuncuyu olaydan iste.'], i: YER('@0:oyuncuyu')},
    's6-hepsi': {c: ['Bu emir defterin tamamını siliyor, Ece\'nin iki yüz elli parası da gitti! Yalnız parkurun iki satırını sil.'], i: YER('@0')},
    's6-sifir': {c: ['Sıfır yazmak silmek değildir, satır hâlâ defterde. Satırı silen emri kullan.'], i: [...YER('@0'), DEFT('@0:satır')]},
    's6-temizbos': {c: ['Temizlik çağrılıyor, ama temizleyen fonksiyonun içi boş. Oyuncunun defterinden parkurun iki satırını sil.'], i: YER('@0:temizleyen')},
    's6-cagir': {c: ['Temizlik hazır, ama çıkışta onu çağıran yok. Çıkan ve giren fonksiyonların içine birer satır ekle.'], i: YER('@0:çıkan')},
    's6-yarim': {c: ['Bir satır silindi, öteki kaldı. Parkurun iki satırı var, aşama ve başlama saati. İkisini de sil.'], i: [GOR('@0:iki'), ...YER('@0:ikisini')]},
    's6-giris': {c: ['Normal çıkış tertemiz! Şimdi sunucu çöksün. Çıkış olayı gelmedi, satırlar kaldı. Girişte de temizle.'], i: YER('@0:girişte')},
    's6-cikis': {c: ['Girişte temizleniyor, güzel. Ama Ece dışarıdayken satırları defterde bekliyor. Çıkarken de temizle.'], i: YER('@0:çıkarken')},
    's6-ipucu': {c: ['Bir satırı silen emir reset. İki satır için iki kez yaz.'].map((x) => [x, x.replace('reset', 'risét')]), i: [['@0:iki', 'fare', '8:temizle']]},
    's6-ipucu2': {c: ['Çıkışın ve girişin işi aynı, tek satır. Olayın oyuncusunu temizleyen fonksiyona ver.'], i: [['@0:çıkışın', 'fare', '13:cikti'], ['@0:girişin', 'fare', '18:girdi']]},
    's6-goster': {gosteri: true, kod: B6, ortam: O6, duzen: 'esit', c: [
      ['Temizlik tek yerde, parkurun iki satırını siliyor.', null, 0.2], ['Çıkışta da girişte de onu çağırıyorum.', null, 0.2], ['Koşu başladı, sunucu çöktü. Defterimde parkurdan iz kalmadı!', null, 0.6],
    ], i: [['@0:parkurun', 'yaz', 10, IC(SIL.split('\n')).join('\n')], ['@1:çıkışta', 'yaz', 16, '    ' + CAGIR], ['@1:girişte', 'yaz', 21, '    ' + CAGIR], BAS('@2:koşu'), BAS('@2:sunucu', 'kapat/60'), DEFT('@2:defterimde')]},
    // ---- 7. Sıralama ----
    's7-dogru': {c: ['Herkesin en iyi süresi tek listede! Koşucular bitirdikçe sıraya giriyor.', 'Aynı parkuru yirmi kez koşan da listede bir kez duruyor.'], i: [KUT, SOH('@0:koşucular')]},
    's7-bos': {c: ['Koşu bitiyor, ama sıralama yok. Sıraya koyan fonksiyonda, listeyi sunucu defterinden okuyarak başla.'], i: [['@0:sıraya', 'isaret', '8:function siraya(c, ad, sure)']]},
    's7-p': {c: ['Bu fonksiyona oyuncu gelmiyor. Zaten herkes duymalı, mesajı olaydan gönder.'], i: YER('@0:mesajı')},
    's7-bosliste': {c: ['İlk bitirende defter boş, okunacak liste yok. Okuduğun yazı boşsa yerine boş liste koy.'], i: YER('@0:okuduğun')},
    's7-yazi': {c: ['Defter listeyi olduğu gibi tutamaz, yazıya çevrilmesi gerekir. JSON ile yazıya çevir, öyle koy.'], i: YER('@0:yazıya')},
    's7-sort': {c: ['Dizen emre neye bakacağını söylemedin, kayıtların içindeki süreyi görmüyor. Parantezin içine, iki süreyi çıkaran bir fonksiyon ver.'], i: YER('@0:parantezin')},
    's7-ters': {c: ['Yavaş olan öne geçti. Parkurda kısa süre iyidir. Çıkarmanın yönünü değiştir.'], i: [SOH('@0'), ...YER('@0:çıkarmanın')]},
    's7-max': {c: ['Burada en uzun süre kalıyor. Bizim panoda büyük iyiydi, parkurda küçük iyi. Küçüğü seçen emri kullan.'], i: YER('@0:küçüğü')},
    's7-dizmedi': {c: ['Liste duyuruluyor, ama bitiş sırasıyla. Geri yazmadan önce süreye göre diz.'], i: YER('@0:geri')},
    's7-duyur': {c: ['Liste hazır, ama kimse görmüyor. Sonunda her kaydı bir satır olarak herkese duyur.'], i: YER('@0:sonunda')},
    's7-bicim': {c: ['Duyuru geldi, ama görevdeki biçimde değil. Sıra numarası, nokta, ad, süre, sonunda saniye kısaltması.'], i: [SOH('@0'), GOR('@0:görevdeki')]},
    's7-yazmadi': {c: ['Her bitiren listede tek başına. Çünkü liste deftere geri yazılmıyor, sonraki koşucu onu boş buluyor.'], i: YER('@0:deftere')},
    's7-ikikez': {c: ['Aynı oyuncu iki kez bitirince listede iki satır oldu. Eklemeden önce, adı listede var mı diye bak.'], i: YER('@0:eklemeden')},
    's7-enson': {c: ['İkinci koşu yavaştı, yine de iyi sürenin yerine geçti. Yeni süre yalnız daha küçükse yazılsın.'], i: YER('@0:yeni')},
    's7-iyilesmez': {c: ['Listede olan oyuncu bir daha hiç güncellenmiyor. Varsa, eski süreyle yeninin küçüğünü yaz.'], i: YER('@0:varsa')},
    's7-ipucu': {c: ['Beş iş var. Oku, ekle ya da güncelle, diz, geri yaz, duyur. Salonun panosunda yaptığımızın benzeri.'], i: [['@0:oku', 'fare', '8:siraya']]},
    's7-ipucu2': {c: ['Listede adı arayan süzgeç, kaydın kendisini verir. Süresini değiştirirsen liste de değişir.']},
    's7-ipucu3': {c: ['Okurken yazıyı listeye, yazarken listeyi yazıya çevirirsin. Defter boşsa boş bir liste koy.']},
    's7-goster': {gosteri: true, kod: B7, ortam: PARK({...HIZLI, kontrol: O5.kontrol}), duzen: 'kod', c: [
      ['Listeyi okuyorum, boşsa boş liste. Bu ad listede var mı diye de bakıyorum.', null, 0.2], ['Yoksa ekle. Varsa küçük olan süre kalsın.', null, 0.2], ['Süreye göre diz, yazıya çevirip geri koy.', null, 0.2], ['Sonra herkese satır satır duyur.', null, 0.2], ['Koşu başladı. Bitiren sıraya giriyor!', null, 2.5],
    ], i: [['@0:listeyi', 'yaz', 10, IC(LISTE.split('\n')).join('\n')], ['@1:yoksa', 'ekle', 12, '\n' + IC(KOY.split('\n')).join('\n')], ['@2:süreye', 'ekle', 15, '\n    ' + DIZ], ['@2:yazıya', 'ekle', 17, '    ' + SAKLA], ['@3:sonra', 'ekle', 18, '\n' + IC(DUYUR.split('\n')).join('\n')], ['@4', 'duzen', 'oyun'], BAS('@4'), SOH('@4:bitiren')]},
  },
  dene: {
    1: [
      ['s1-bos', B1], ['s1-parantez', K1(YAZ1.replace('()', ''))], ['s1-tirnak', K1(YAZ1.replace('"parkur"', 'parkur'))], ['s1-sunucu', K1(...[YAZ1, OKU1, ART1].map((x) => x.replace('p.getStates', 'c.getServer().getStates')))], ['s1-ozne', K1(YAZ1, ...[OKU1, ART1].map((x) => x.replace('p.getStates', 'c.getSubject().getStates')))], ['s1-kutu', K1(YAZ1, 'asama = asama || p.getStates().getNumber("parkur");\n\nvar hedef = NOKTA[asama];', 'asama++;', KUTU1)],
      ['s1-oku', K1(YAZ1, 'var hedef = NOKTA[asama];')], ['s1-gizli', K1('asama = 1;', 'var hedef = NOKTA[asama];', 'asama++;')], ['s1-basla', K1('asama = 1;')], ['s1-ad', K1(...[YAZ1, OKU1, ART1].map((x) => x.replace('"parkur"', '"asama"')))], ['s1-ayni', K1(YAZ1, OKU1, ART1.replace('asama + 1', 'asama++'))], ['s1-artmaz', K1(YAZ1, OKU1, 'asama++;')],
      ['s1-fazla', K1(YAZ1, OKU1, ART1.replace('setNumber', 'add'))], ['s1-ipucu', IPU], ['s1-ipucu2', IPU], ['s1-dogru', K1(YAZ1, 'var defter = p.getStates(),\n    hedef = NOKTA[defter.getNumber("parkur")];', 'defter.add("parkur", 1);')],
    ],
    2: [
      ['s2-bos', B2], ['s2-uc', K2(...G2(DEGIL, NERE, 'p.setPosition(n.x, n.z);'))], ['s2-disari', K2(...G2(DEGIL, 'var n = NOKTA[asama] - 1;'))], ['s2-ters', K2(...G2(DEGIL.replace('!', '')))], ['s2-ileri', K2(...G2(DEGIL, 'var n = NOKTA[asama];'))], ['s2-oku', K2(BASI, '', 'if (!asama) return p.send("Parkurda değilsin");', '', NERE, ISIN)], ['s2-cik', K2(...G2(DEGIL.replace('return ', '')))], ['s2-sifir', K2(...G2(null))], ['s2-isinla', K2(...G2(DEGIL, NERE, null))],
      ['s2-sabit', K2(...G2(DEGIL, NERE, 'p.setPosition(-5.5, 64, 8.5);'))], ['s2-mesaj', K2(...G2('if (!asama) return;'))], ['s2-ipucu', IPU], ['s2-ipucu2', IPU], ['s2-dogru', K2(BASI2, '', 'if (asama > 0)', '{', '    p.setPosition(NOKTA[asama - 1].x, 64, NOKTA[asama - 1].z);', '}', 'else p.send("Parkurda değilsin");')],
    ],
    3: [
      ['s3-bos', B3], ['s3-hemen', K3(GIR3(NOVER), 'don(c, no)', JETON, 'c.scheduleScript(1, don(c, no));')], ['s3-iceride', K3(GIR3('don(c, 1);'), 'don(c, no)', 'no = c.getServer().getStates().add("parkur_dongu", 1);\n' + JETON, KUR)], ['s3-oyuncu', K3(GIR3(NOVER.replace('c.getServer()', 'p')), 'don(c, no)', JETON.replace('getServer', 'getSubject'), KUR)], ['s3-parametre', K3(GIR3(NOVER), 'don(c)', JETON, KUR)],
      ['s3-isaret', K3(['basla(c, p);', 'if (!c.getServer().getStates().has("parkur_dongu")) don(c);', 'c.getServer().getStates().setNumber("parkur_dongu", 1);'], 'don(c)', '', KURB)], ['s3-ters', K3(GIR3(NOVER), 'don(c, no)', JETON.replace('!==', '==='), KUR)], ['s3-vermez', K3(['basla(c, p);', 'c.getServer().getStates().add("parkur_dongu", 1);', 'don(c);'], 'don(c, no)', JETON, KUR)], ['s3-tasimaz', K3(GIR3(NOVER), 'don(c, no)', JETON, KURB)], ['s3-sormaz', K3(GIR3(NOVER), 'don(c, no)', '', KUR)],
      ['s3-ipucu', IPU], ['s3-ipucu2', IPU], ['s3-dogru', K3(['var d = c.getServer().getStates(),', '    no = d.getNumber("parkur_dongu") + 1;', '', 'd.setNumber("parkur_dongu", no);', 'basla(c, p);', 'don(c, no);'], 'don(c, no)', JETON, KUR)],
    ],
    4: [['s4-aynianda', 0], ['s4-haller', 2], ['s4-ipucu', IPU], ['s4-dogru', 1]],
    5: [
      ['s5-bos', B5], ['s3-hemen', K5(DON5({kur: 'if (kaldi) c.scheduleScript(1, don(c, no));'}), ADIM5())], ['s5-kimin', K5(DON5(), ADIM5({cubuk: CUBUK.replace('gecen(p)', 'gecen()')}))], ['s5-son', K5(DON5(), ADIM5({son: SONUNCU.replace(' - 1', '')}))], ['s5-return', K5(DON5({atla: 'return'}), ADIM5())], ['s5-ters', K5(DON5(), ADIM5({vardi: VARDI.replace('>', '<')}))], ['s5-donbos', K5([''], ADIM5())], ['s5-adimbos', K5(DON5(), [''])],
      ['s5-birkez', K5(DON5({kur: null}), ADIM5())], ['s5-artmaz', K5(DON5(), ADIM5({art: null}))], ['s5-bitir', K5(DON5(), ADIM5({son: null}))], ['s5-mesaj', K5(DON5(), ADIM5({tamam: null}))], ['s5-ekran', K5(DON5(), ADIM5({cubuk: null}))], ['s5-durmaz', K5(DON5({kur: KUR}), ADIM5())],
      ['s5-cogalir', K5(DON5({jeton: null}), ADIM5())], ['s5-ipucu', IPU], ['s5-ipucu2', IPU], ['s5-dogru', K5([JETON, '', 'var l = c.getServer().getAllPlayers(), kaldi = 0;', '', 'for (var i = 0; i < l.size(); i++)', '{', '    var p = l.get(i);', '', '    if (p.getStates().has("parkur")) { kaldi++; adim(c, p); }', '}', '', 'if (kaldi > 0) ' + KUR], ADIM5())],
    ],
    6: [
      ['s6-bos', B6], ['s6-tirnak', K6(SIL.replaceAll('"', ''), CAGIR, CAGIR)], ['s6-olay', K6(SIL, 'temizle(c);', 'temizle(c);')], ['s6-pyok', K6(SIL, 'temizle(p);', 'temizle(p);')], ['s6-hepsi', K6('p.getStates().clear();', CAGIR, CAGIR)], ['s6-sifir', K6('p.getStates().setNumber("parkur", 0);\np.getStates().setNumber("parkur_bas", 0);', CAGIR, CAGIR)], ['s6-temizbos', K6('', CAGIR, CAGIR)], ['s6-cagir', K6(SIL, '', '')], ['s6-yarim', K6(SIL.split('\n')[0], CAGIR, CAGIR)], ['s6-giris', K6(SIL, CAGIR, '')], ['s6-cikis', K6(SIL, '', CAGIR)],
      ['s6-ipucu', IPU], ['s6-ipucu2', IPU], ['s6-dogru', K6('var d = p.getStates();\n\nd.reset("parkur");\nd.reset("parkur_bas");', 'var p = c.getSubject();\n\ntemizle(p);', CAGIR)],
    ],
    7: [
      ['s7-bos', B7], ['s7-p', K7(...S7({duyur: DUYUR.replaceAll('c.send', 'p.send')}))], ['s7-bosliste', K7(...S7({liste: LISTE.replace(' || "[]"', '')}))], ['s7-yazi', K7(...S7({sakla: 'd.setString("parkur_sira", liste);'}))], ['s7-sort', K7(...S7({diz: 'liste.sort();'}))], ['s7-ters', K7(...S7({diz: DIZ.replace('a.sure - b.sure', 'b.sure - a.sure')}))], ['s7-max', K7(...S7({koy: KOY.replace('min', 'max')}))], ['s7-dizmedi', K7(...S7({diz: ''}))],
      ['s7-duyur', K7(...S7({duyur: null}))], ['s7-bicim', K7(...S7({duyur: DUYUR.replace('(i + 1) + ". §f" + ', '')}))], ['s7-yazmadi', K7(...S7({sakla: null}))], ['s7-ikikez', K7(...S7({koy: 'liste.push({ ad: ad, sure: sure });'}))], ['s7-enson', K7(...S7({koy: KOY.replace('Math.min(eski.sure, sure)', 'sure')}))], ['s7-iyilesmez', K7(...S7({koy: KOY.split('\n')[0]}))],
      ['s7-ipucu', IPU], ['s7-ipucu2', IPU], ['s7-ipucu3', IPU], ['s7-dogru', K7('var d = c.getServer().getStates(),\n    liste = JSON.parse(d.getString("parkur_sira") || "[]"),\n    var_ = false;', '', 'for (var i = 0; i < liste.length; i++) if (liste[i].ad === ad) { var_ = true; if (sure < liste[i].sure) liste[i].sure = sure; }', 'if (!var_) liste.push({ ad: ad, sure: sure });', '', DIZ, SAKLA, 'for (var j = 0; j < liste.length; j++) c.send((j + 1) + ". " + liste[j].ad + " " + liste[j].sure.toFixed(1) + " sn");')],
    ],
  },
}));
