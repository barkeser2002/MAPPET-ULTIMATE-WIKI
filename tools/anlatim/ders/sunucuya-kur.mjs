// 120. ders: gerçek sunucuya kur. İlk hatayı okumak, lisans, dört yer, server.properties, op ve sahip, aynı sürüm, yetkisiz oyuncuyla deneme. Sahne: evdeki mutfak ve lokanta. Biçim: ../OKU.md (panel adımları)
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const TEK = (h) => new RegExp(`(?<![\\p{L}\\p{N}_])${h}(?![\\p{L}\\p{N}_])`, 'gu');
const SOZ = [['mp', 'em pi'], ['security', 'sekyuriti'], ['owner', 'ovnır'], ['state', 'steyt'], ['OptiFine', 'Optifayn'], ['McLib', 'Mek Lib'], ['Metamorph', 'Metamorf'], ['Forge', 'Forc'], ['config', 'konfig'], ['world', 'vörld'], ['eula', 'yula'], ['license ok', 'laysıns okey'], ['license', 'laysıns'], ['Done', 'dan'], ['enable-command-block', 'ineybıl komand blok'], ['spawn-protection', 'spon protekşın'], ['server\\.properties', 'sörvır propertiyz'], ['true', 'tru'], ['false', 'fols'], ['giveItem', 'giv aytım'], ['mappet\\.createItem', 'mappet nokta kriyeyt aytım'], ['createItem', 'kriyeyt aytım'], ['executeCommand', 'egzekyut komand'], ['demirci_acik', 'demirci açık'], ['localhost', 'lokal host'], ['1\\.12\\.2', 'bir on iki iki'], ['audio', 'odiyo'], ['minecraft:bread', 'maynkraft bred']].map(([a, b]) => [TEK(a), b]);
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kurulumlar (adımların başıyla birebir) ----
const D = (l, gun = '1 Aralık') => Object.fromEntries(l.map((x) => [x, {boy: 1, gun}])), YZ = (ic, gun = 'dün') => ({ic, gun}), KENDI = {boy: 1, gun: 'bugün'};
const MAPPET = 'mappet-1.3.451-1.12.2.jar', ESKI = 'mappet-1.3.402-1.12.2.jar', MCLIB = 'mclib-1.12.2-2.4.2.jar', META = 'metamorph-1.12.2-1.3.1.jar', META10 = 'metamorph-1.10.2-1.1.jar', OPTI = 'OptiFine-1.12.2-HD.jar', FORGE = ['forge-1.12.2.jar', 'minecraft_server.1.12.2.jar'], UC = [MAPPET, MCLIB, META].map((x) => 'mods/' + x);
const EULA = (v) => ({'eula.txt': YZ('# Mojang sözleşmesi: önce oku, sonra kabul et\neula=' + v)}), PROP = (blok = false, koruma = 16) => `level-name=world\nonline-mode=true\nenable-command-block=${blok}\nop-permission-level=4\nspawn-protection=${koruma}`, AYAR = (...a) => ({'server.properties': YZ(PROP(...a))});
const LISANS = 'config/mappet_license.json', ANAHTAR = 'DERS-ICIN-UYDURMA-ANAHTAR', LIS = (license_key, gun = 'dün') => ({[LISANS]: YZ({license_key, server_address: '', grace_days: 7}, gun)}), DUNYA = {'world/level.dat': KENDI};
const ACILDI = ['[Mappet-License] license ok', '[Server thread/INFO]: Done (4.812s)! For help, type "help" or "?"'], ANAHTARSIZ = ['> java -jar forge-1.12.2.jar nogui', '[Mappet-License] reject: no_license_key - no license_key in config/mappet_license.json', '[Mappet] License check failed (no_license_key: no license_key in config/mappet_license.json) - refusing to start. Configure config/mappet_license.json.', 'Sunucu kapandı.'];
const INDIR = (anahtar = ANAHTAR) => ({tur: 'klasor', dosya: {...D([MCLIB, META, META10, OPTI], 'bugün'), 'anahtar.txt': YZ('Lisans anahtarın (kimseyle paylaşma):\n' + anahtar, 'bugün')}});
const TAM = (ayar = AYAR(), anahtar = ANAHTAR) => ({...D([...FORGE, ...UC]), ...EULA(true), ...ayar, ...LIS(anahtar), ...DUNYA});
const DEMIRCI = ['function main(c)', '{', '    var p = c.getSubject(),', '        dunya = c.getServer().getStates();', '', '    if (dunya.getNumber("demirci_acik") !== 1)', '    {', '        p.send("§7Demirci: Ocak daha yanmıyor, sonra gel.");', '        return;', '    }', '', '    var yer = p.getPosition();', '    p.playSound("mp.sounds:ors", yer.x, yer.y, yer.z);', '    p.send("§eDemirci: Bana 5 demir getir.");', '}', ''].join('\n');
const K1 = {scripts: {}, sunucu: {sunucu: {acik: false, lisansli: false, dosya: {...D([...FORGE, UC[0]]), ...EULA(false)}}, indirilenler: INDIR()}};
const K2 = {scripts: {}, sunucu: {sunucu: {acik: false, dosya: {...D([...FORGE, ...UC]), ...EULA(true), ...AYAR(), ...LIS('', 'bugün')}, konsol: ANAHTARSIZ}, indirilenler: INDIR()}};
const K4 = {scripts: {}, guvenlik: {ben: 'Kaptan', acik: false, opler: [], sahip: ''}, sunucu: {sunucu: {dosya: TAM(), konsol: ACILDI}}};
const K5 = {scripts: {}, sunucu: {sunucu: {dosya: TAM(), konsol: ACILDI, yedeksiz: true}, naz: {tur: 'istemci', oyuncu: 'Naz', dosya: {...D([ESKI, MCLIB, OPTI].map((x) => 'mods/' + x), 'Ekim'), 'options.txt': YZ('fov=70\nrenderDistance=10')}}}};
const K8 = {scripts: {demirci: DEMIRCI}, guvenlik: {ben: 'Kaptan', acik: true, opler: ['Kaptan'], sahip: 'Kaptan'}, sunucu: {
  sunucu: {dosya: {...TAM(), 'world/mappet/audio': {klasor: true}, 'world/mappet/states.json': YZ({acilis_sayisi: 3}, 'bugün')}, konsol: [...ACILDI, '[Server thread/INFO]: Naz joined the game'], yedeksiz: true},
  'tek-oyunculu': {tur: 'klasor', dosya: {...D(['world/mappet/audio/ors.ogg'], 'dün'), 'world/mappet/scripts/demirci.js': YZ(DEMIRCI), 'world/mappet/states.json': YZ({demirci_acik: 1, demirci_puan: 84})}},
}};
export const KURULUM = {1: K1, 2: K2, 4: K4, 5: K5, 8: K8};
const O = {kontrol: ['sunucu']};
// ---- Gösteriler: Efe'nin sunucusu ----
const EFEK = 'EFE-ICIN-UYDURMA-ANAHTAR', EGV = (opler, sahip = '') => ({ben: 'Efe', acik: false, opler, sahip}), BIZIM = (ad, ek = {}) => ({tur: 'istemci', oyuncu: ad, dosya: {...D(UC, 'bugün'), ...ek}});
const KSON = {
  scripts: {}, sunucu: {sunucu: {acik: false, yedeksiz: true, dosya: TAM(AYAR(true, 0))}, naz: BIZIM('Naz')},
  npcs: {demirci: {durumlar: {default: {morph: '{Name:"blockbuster.fred",Skin:"b.a:fred/skins/demirci.png"}', yenilmez: true, bak: true, baslatma: [{tur: 'script', satirici: true, kod: 'c.getSubject().setName("§6Demirci");'}], etkilesim: [{tur: 'script', satirici: true, kod: 'c.getObject().send("§eDemirci: Bana 5 demir getir.");'}]}}}}, canlilar: [{npc: 'demirci', x: 0.5, z: 5.5}],
};
const KE1 = {scripts: {}, sunucu: {sunucu: {acik: false, lisansli: false, dosya: {...D([...FORGE, UC[0], UC[2], 'mods/' + OPTI]), ...EULA(false)}}, indirilenler: {tur: 'klasor', dosya: D([MCLIB], 'bugün')}}};
const KE2 = {scripts: {}, sunucu: {sunucu: {acik: false, dosya: {...D([...FORGE, ...UC]), ...EULA(true), ...AYAR(), ...LIS('', 'bugün')}, konsol: ANAHTARSIZ}, indirilenler: {tur: 'klasor', dosya: {'anahtar.txt': YZ('Lisans anahtarın (kimseyle paylaşma):\n' + EFEK, 'bugün')}}}};
const KE4 = {scripts: {}, guvenlik: EGV(['Efe', 'Naz', 'Mert']), sunucu: {sunucu: {dosya: TAM(AYAR(true), EFEK), konsol: [...ACILDI, ...['Efe', 'Naz', 'Mert'].flatMap((x) => ['> op ' + x, 'Opped ' + x])], yedeksiz: true}}};
const KE5 = {scripts: {}, sunucu: {sunucu: {dosya: TAM(AYAR(true), EFEK), konsol: ACILDI, yedeksiz: true}, defne: BIZIM('Defne', D(['mods/' + ESKI], 'Ekim'))}};
const KE8 = {scripts: {}, guvenlik: EGV(['Efe'], 'Efe'), sunucu: {sunucu: {dosya: {...TAM(AYAR(true), EFEK), 'world/mappet/states.json': YZ({})}, konsol: ACILDI, yedeksiz: true}, 'eski-dunya': {tur: 'klasor', dosya: {'world/mappet/states.json': YZ({degirmen_acik: 1, degirmen_puan: 120, deneme: 'elma'})}}}};
const F = (...ic) => ['function main(c)', '{', ...ic.map((x) => (x ? '    ' + x : x)), '}'], P = 'var p = c.getSubject();';
const GUNKOMUT = 'p.executeCommand("/time set day");', GUNEMIR = 'c.getWorld().setTime(1000);', GUN = F(P, '', GUNKOMUT, 'p.send("§eGünaydın!");'), GECE = {zaman: 14000, varliklar: [['villager', 2.4, 7.5]]};
const VER = 'p.giveItem(mappet.createItem("minecraft:bread", 3));', GIVE = 'p.executeCommand("/give @p minecraft:bread 3");', YOL = 'p.send("§aYolluğun hazır.");', K7 = (...l) => F(P, '', ...l), B7 = K7(GIVE, YOL);
// ---- Tahta: evdeki mutfak ve lokanta. x artı sol, x eksi sağ taraftır ----
const KUP = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; };
const BOS = KUP('air', -11, 64, 1, 11, 71, 13), KISI = (ad, x, z, o) => ({tur: 'player', ad, x, z, yon: 180, ...o}), KOYLU = (ad, x, z, o) => ({tur: 'villager', ad, x, z, yon: 180, ...o}), TABELA = (...l) => l.map(([ad, x, o]) => ({tur: 'chicken', ad, x: x + 0.5, y: 66.1, z: 8.5, yon: 180, ...o}));
const OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 4, bak: [[0, 0.5, 0.6, 0, 1]], ...o}), B = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), ALT = (l) => l.map(([yazi, r, an, son]) => B(0, 1920, 890, yazi, 110, r, an, son));
const KOD = (x, y, w, punto, r, an, son, ...satirlar) => ({t: 'kod', x, y, w, punto, r, an, ...(son ? {son} : {}), satirlar}), KUTU = (x, y, boy, ad, r, an, deger, son) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger: deger.map(([z, v]) => [z, v.padStart(3 + v.length / 2).padEnd(6)]), ...(son ? {gizle: son} : {})}), KAGIT = (x, y, w, baslik, isler, an, son, o) => ({t: 'kagit', x, y, w, baslik, gir: an, goster: an, ...(son ? {gizle: son} : {}), isler, ...o});
const MUTFAK = [...BOS, ...KUP('planks', -7, 63, 6, 7, 63, 10), ...KUP('quartz_block', 0, 64, 11, 7, 67, 11), ...KUP('quartz_block', 7, 64, 6, 7, 67, 10), ['lit_furnace', 5, 64, 10], ['furnace', 4, 64, 10], ['furnace', 5, 65, 10], ['furnace', 4, 65, 10], ['crafting_table', 3, 64, 10], ['chest', 2, 64, 10], ['chest', 1, 64, 10], ['glowstone', 3, 67, 10]];
const SALON = [...KUP('planks', -7, 64, 11, -1, 67, 11), ...KUP('planks', -7, 64, 6, -7, 67, 10), ...KUP('bookshelf', 0, 64, 8, 0, 66, 10), ['glowstone', -4, 67, 10], ['planks', -3, 64, 8, 1], ['planks', -4, 64, 8, 1]], TABAK = [['cake', -3, 65, 8]];
const CEPHE = (acik) => [...BOS, ...KUP('brick_block', -6, 64, 8, 6, 68, 8), ...KUP('wool', -5, 68, 7, 5, 68, 7, 14), ...KUP('glass', 3, 65, 8, 5, 66, 8), ...KUP('glass', -5, 65, 8, -3, 66, 8), ['glowstone', 1, 67, 7], ['glowstone', -1, 67, 7], ...KAPI(0, 8, acik)], KAPI = (x, z, acik) => [64, 65].map((y) => ['iron_door', x, y, z, acik ? 4 : 0]);
const DORT = [...BOS, ...KUP('planks', -7, 63, 7, 7, 63, 9), ...KUP('stonebrick', -7, 64, 10, 7, 67, 10), ['furnace', 5, 64, 8], ['lit_furnace', 4, 64, 8], ['crafting_table', 1, 64, 8], ['lever', 1, 65, 8], ['chest', -2, 64, 8], ['bookshelf', -3, 64, 8], ...KUP('brick_block', -7, 64, 8, -5, 66, 8), ...KAPI(-6, 8), ...[4, 1, -2, -6].map((x) => ['glowstone', x, 67, 9])];
const KOLLU = (acik) => [...BOS, ...KUP('stonebrick', -6, 64, 9, 6, 67, 9), ...KAPI(-2, 9, acik), ['command_block', 2, 64, 8], ['lever', 2, 65, 8], ['redstone_block', 1, 63, 8], ...KUP('redstone_block', -1, 63, 8, 0, 63, 8), ['glowstone', -2, 67, 8]];
const MEYDAN = (korumali, yanik) => [...BOS, ...KUP(korumali ? 'wool' : 'grass', -6, 63, 4, 6, 63, 10, korumali ? 14 : 0), ...KUP('fence', 0, 64, 8, 0, 64, 8), ['planks', 0, 65, 8], ['lever', 0, 66, 8], [yanik ? 'glowstone' : 'redstone_lamp', -2, 64, 9], [yanik ? 'glowstone' : 'redstone_lamp', 2, 64, 9]];
// ---- Kurulumun JSON yazısındaki yerler. ILK: yalnız ilk klasör, yani sunucunun kendisi ----
const SON_ = (y) => `${y}[^"]*"\\]`, KAPANDI = '"Sunucu kapandı\\."\\]', ILK = (ikinci) => `^(?:(?!"${ikinci}":).)*`, DISARIDA = (l, uz = 'jar') => `"(?!mods/)(?:[^"/]+/)*(?:${l})-[^"]*\\.${uz}":`;
const GENEL = [{kod: SON_('Sunucu kapalı: konsol'), ad: 's-kapali'}, {kod: '(?:' + SON_('Bu kopyadaki konsol şunları bilir') + '|' + SON_('Kullanım: /mp') + ')', ad: 's-komut'}];
const EULAEVET = {kod: '"eula\\.txt":\\{"ic":"[^"]*eula\\s*=\\s*true'}, IKISI = {kod: '^(?=.*"mods/mclib-).*"mods/metamorph-1\\.12\\.2'}, ANAHTARLI = {kod: 'license_key\\\\?":\\s*\\\\?"' + ANAHTAR + '\\\\?"'};
const DOSYADA = (...l) => '"server\\.properties":\\{"ic":"' + l.map((x) => `(?=[^"]*${x})`).join(''), CALISAN = (...l) => '"acik":true,"opler":\\[[^\\]]*\\],"eulali":true,"ozellik":"' + l.map((x) => `(?=[^"]*${x})`).join(''), BLOKLU = 'enable-command-block=true', KORUMASIZ = 'spawn-protection=0(?!\\d)';
const NAZDA = (x) => `"naz":.*"mods/${x}`, DEFTERDE = [{kod: '"bellek":\\{[^}]*"demirci_acik":1[,}]'}, {kod: ILK('tek-oyunculu') + '"world/mappet/states\\.json":\\{"ic":[^}]*demirci_acik\\\\?":\\s*1'}], ORSVAR = {kod: ILK('tek-oyunculu') + '"world/mappet/audio/ors\\.ogg":'};
// ---- Kısa yollar ----
const BASILI = (yol) => ({panel: `${yol}"][aria-pressed="true"][data-p="${yol}`}), IS = (z, yol) => [[z, 'fare', 'panel:' + yol], [z, 'isaret', 'panel:' + yol]], KUT = ['@0', 'kutla', 'panel:snc/komut'], SON = {kod: '^$'}, YAP = (r) => ({yapti: r}), BAS = (z, ...l) => l.map((x) => [z, 'panelbas', x]);
const KOMUT = (z, yazi) => [[z, 'fare', 'panel:snc/komut'], [z, 'etiket', 'panel:snc/komut', yazi, 'sari', '@0+900']], KN = (z, yazi) => [[z, 'panelyaz', 'snc/komut', yazi], [z, 'panelbas', 'snc/gonder']], NOT = (z, yazi, r, son) => [z, 'etiket', 'panel:snc/komut', yazi, r, son], GOR = (x) => ({ad: 'k-ekran', bitti: [{panel: 'yol/'}, x].flat()});
const b = (...l) => l.map((x) => ['bas', x]), yaz = (p, m) => ['yaz', p, m], KNS = (...l) => l.flatMap((x) => [yaz('snc/komut', x), ['bas', 'snc/gonder']]), IPU = ['ipucu'], BSN = [['bas', 'bastan'], ['bas', 'sunucu']], KAYDET = (m) => [...b('snc/duzenle'), yaz('snc/yazi', m), ...b('snc/kaydet')];
const TASI = (sekme, yol, hedef, ...klasor) => ['snc/' + sekme, ...yol, 'snc/kopyala', 'snc/' + hedef, ...klasor, 'snc/yapistir'], INDIRT = (x) => TASI('indirilenler', ['dosya/' + x], 'sunucu', 'dosya/mods'), NAZA = (x, ...klasor) => TASI('sunucu', ['dosya/mods', 'dosya/mods/' + x], 'naz', ...klasor);
const LYAZ = (anahtar, adres = '""') => `{\n    "license_key": ${anahtar},\n    "server_address": ${adres},\n    "grace_days": 7\n}`, OPKAPTAN = 'op Kaptan', OWNER = 'mp security owner ', STATE = 'mp state set ~ demirci_acik 1', ORS = ['dosya/world', 'dosya/world/mappet', 'dosya/world/mappet/audio'], ORSU = [...ORS, 'dosya/world/mappet/audio/ors.ogg'];

export default ders(oku({
  slug: 'sunucuya-kur', no: 120, seviye: 'zor', baslik: 'Gerçek sunucuya kur',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 5, kurulum: KSON, ortam: {kontrol: ['sunucu', 'npc'], dunya: 'demirci', ad: 'Naz', op: false}, panel: 'sunucu', duzen: 'oyun', on: 0.9, art: 1.2, c: [
      'Bu sunucuyu boş bir klasörden kurdum. Başlatıyorum. Açıldı!',
      ['Naz sıradan bir oyuncu, yetkisi yok. Kendi bilgisayarından bağlanıyor. İçeride!', null, 0.2],
      ['Demirciye tıklıyor, demirci ona iş veriyor. Yetkisiz oyuncuda da çalışıyor!', null, 0.3],
    ], i: [...BAS('@0:başlatıyorum', 'snc/baslat'), ['@0:açıldı', 'fare', 'panel:snc/durdur'], ...BAS('@1:yetkisi', 'snc/naz'), ...BAS('@1:bağlanıyor', 'snc/baslat'), ['@2', 'panelkapat'], ...BAS('@2:tıklıyor', 'npc/demirci'), ['@2:iş', 'fare', 'sohbet'], ['@2:çalışıyor', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: KE1, ortam: O, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Şimdiye kadar hep kendi dünyandaydın. Bugün kapıyı başkalarına açıyorsun.',
      'Günlükteki hatayı okuyacak, dosyaları yerine koyacak, yetkileri kuracaksın. Son sözü de yetkisiz bir oyuncu söyleyecek.',
    ], perde: {gorsel: GIRIS(120, 'Zor', 'Gerçek sunucuya kur', [['Günlükteki ilk hatayı okumak', '@1'], ['Dosyaları yerine koymak', '@1:dosyaları'], ['Ayarı ve yetkiyi kurmak', '@1:yetkileri'], ['Yetkisiz oyuncuyla denemek', '@1:son']])}},
    // ---- 1: ilk açılış ----
    {ad: 'lokanta', kisim: 'anlat', bolum: 'İlk açılış', gosteri: true, adim: 1, kurulum: KE1, ortam: O, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Tek oyunculu dünya, evdeki mutfağındır. Dolapların yerini bilirsin, eksik varsa kendin tamamlarsın.',
      'Sunucu ise lokantadır. Kapıdan giren müşteri mutfağı bilmez, yalnız önüne geleni görür.',
      'O yüzden açarken ilk hatayı oku. Açınca müşteri gibi dene.',
    ], perde: {gorsel: [
      OYUN(210, 40, 1500, 800, 'Mutfak', {bak: [[0, 3.6, 2.6, 0, 3], ['@0:tamamlarsın', 3.6, 2.6, 0, 3], ['@1:lokantadır', 0.5, 0.8, 0, 1]], ek: [[0, MUTFAK], ['@1', SALON], ['@1:önüne', TABAK]],
        canlilar: [KISI('Sen', 4.5, 7.2, {yol: [['@0:dolapların', 4.5, 7.2], ['@0:yerini', 2, 7.6], ['@0:eksik', 2, 7.6], ['@0:kendin', 4.6, 7.6]], salla: ['@0:bilirsin', '@0:tamamlarsın']}), KOYLU('Müşteri', -9.5, 6.2, {bas: '@1:kapıdan', yol: [['@1:kapıdan', -9.5, 6.2], ['@1:müşteri', -3, 6.6]], unlem: '@1:mutfağı'})], parcacik: [['@2:müşteri', 'happyVillager', -3, 66, 6.6, 14, 0.5, 0.1]]}),
      ...ALT([['Kendi dünyan: evdeki mutfak', 'mavi', '@0:evdeki', '@1-4'], ['Sunucu: lokanta', 'turuncu', '@1', '@2-4'], ['Açarken: ilk hatayı oku', 'pembe', '@2:açarken', '@2:açınca-4'], ['Açınca: müşteri gibi dene', 'yesil', '@2:açınca']]),
    ]}},
    {ad: 'etiket', kisim: 'anlat', gosteri: true, adim: 1, kurulum: KE1, ortam: O, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Lokantanın makineleri, modlardır. Mappet tek başına çalışmaz, McLib ve Metamorph da ister.',
      'Dosya adını oku. 1.12.2 Minecraft sürümüdür, yeri değişebilir. Öteki sayı, modun kendi sürümü.',
      'Üçü de, Forge da 1.12.2 olacak. Daha yeni bir Minecraft’ta Mappet çalışmaz.',
    ], perde: {gorsel: [
      ...[['mappet', 'mavi', '@0:mappet'], ['mclib', 'yesil', '@0:mclib'], ['metamorph', 'turuncu', '@0:metamorph']].map(([ad, r, an], i) => KUTU(270 + i * 530, 70, 320, ad, r, i ? an : 4, [[i ? an + '+8' : 10, '.jar']])),
      B(0, 1920, 640, 'Üç mod, birlikte çalışır', 120, 'sari', '@0:metamorph', '@1-4'),
      {t: 'parcali', x: 110, y: 640, w: 1700, punto: 88, gir: '@1', goster: '@1', gizle: '@2-4', parcalar: [['metamorph', 'modun adı', '@1:dosya', 'turuncu'], ['-'], ['1.12.2', 'Minecraft sürümü', '@1:minecraft', 'pembe', 'ust'], ['-'], ['1.3.1', 'modun sürümü', '@1:öteki', 'mavi'], ['.jar']]},
      B(0, 1920, 620, 'Forge 1.12.2', 150, 'yesil', '@2:forge'), B(0, 1920, 830, '1.16 ya da 1.20 değil', 100, 'pembe', '@2:daha'),
    ]}},
    {ad: 'efe1', kisim: 'anlat', gosteri: true, adim: 1, kurulum: KE1, ortam: O, panel: 'sunucu', duzen: 'oyun', on: 0.5, art: 1.2, c: [
      'Efe’nin sunucusu açılmıyor. Başlatıyorum. Sunucu kapandı yazısının üstündeki satırı oku.',
      ['OptiFine yüklenemedi. O bir görüntü modu, sunucuda ise ekran yok. Onu siliyorum.', null, 0.3],
      ['Yeniden başlatıyorum. Hata değişti, bir duvarı geçtik! Bu kez McLib eksik.', null, 0.3],
      ['İndirilenlerden dosyayı kopyalıyorum. Sunucu sekmesinde, mods klasörüne yapıştırıyorum.', null, 0.3],
      ['Yeni bir satır daha. Yöntem bu. Tek hata gider, yeniden başlat.', null, 0.3],
    ], i: [...BAS('@0:başlatıyorum', 'snc/baslat'), ['@0:üstündeki', 'etiket', 'panel:snc/baslat', 'Konsolda ilk hatayı oku', 'sari', '@1:görüntü'], ...BAS('@1:görüntü', 'dosya/mods'), ...BAS('@1:ekran', 'dosya/mods/' + OPTI), ...BAS('@1:siliyorum', 'snc/sil'), ...BAS('@2', 'snc/baslat'), ['@2:değişti', 'etiket', 'panel:snc/baslat', 'Yeni hata: ilerledik', 'yesil', '@3'],
      ...BAS('@3', 'snc/indirilenler'), ...BAS('@3:dosyayı', 'dosya/' + MCLIB), ...BAS('@3:kopyalıyorum', 'snc/kopyala'), ...BAS('@3:sunucu', 'snc/sunucu'), ...BAS('@3:mods', 'dosya/mods'), ...BAS('@3:yapıştırıyorum', 'snc/yapistir'), ...BAS('@4', 'snc/baslat'), ['@4:yöntem', 'fare', 'panel:snc/baslat']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu sunucuya yalnız Mappet konmuş. Eksikler indirilenlerde. Hataları birer birer gider.',
      'Sözleşme satırı gelirse, eula dosyasını açıp kabul et. Günlük lisans anahtarını sorunca bitti.',
    ], i: [['@0:indirilenler', 'fare', 'panel:snc/indirilenler'], ['@0:hataları', 'fare', 'panel:snc/baslat'], ['@1:eula', 'fare', 'panel:dosya/eula.txt']]},
    // ---- 2: lisans ----
    {ad: 'ruhsat', bolum: 'Lisans anahtarı', gosteri: true, adim: 2, kurulum: KE2, ortam: O, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Makineler tamam, ama lokantanın ruhsatı yok. Mappet, herkese açık sunucudan lisans anahtarı ister. Bulamazsa kapatır, arıza değildir.',
      'Anahtar bir paroladır. Ekran görüntüsüne, sohbete, paylaştığın yedeğe girmesin.',
      'Müşteriden ruhsat sorulmaz. Giren oyuncuda da, tek oyunculu dünyada da gerekmez.',
    ], perde: {gorsel: [
      OYUN(210, 40, 1500, 800, 'Lokantanın kapısı', {gizle: '@1-4', ek: [[0, CEPHE(1)], ['@0:kapatır', KAPI(0, 8, 0)]], canlilar: [KISI('Sen', 2.6, 6, {}), KOYLU('Görevli', -7.5, 5.6, {el: 'book', yol: [['@0:ama', -7.5, 5.6], ['@0:ruhsatı', -1.6, 5.8]], unlem: '@0:yok', salla: ['@0:lisans']})]}),
      B(0, 1920, 890, 'Ruhsat = lisans anahtarı', 110, 'sari', '@0:lisans', '@0:bulamazsa-4'), B(0, 1920, 890, 'Anahtar yoksa sunucu açılmaz', 110, 'pembe', '@0:bulamazsa', '@1-4'),
      KAGIT(510, 130, 900, 'Anahtar buraya girmez', [['Ekran görüntüsü', '@1:ekran'], ['Sohbet', '@1:sohbete'], ['Paylaştığın yedek', '@1:paylaştığın']], '@1', '@2-4'), B(0, 1920, 760, 'Anahtar = parola', 130, 'pembe', '@1:paroladır', '@2-4'),
      ...[['Açık sunucu', 'gerekir', 'pembe', '@2'], ['Giren oyuncu', 'gerekmez', 'yesil', '@2:giren'], ['Tek oyunculu', 'gerekmez', 'yesil', '@2:tek']].map(([yazi, alt, r, an], i) => B(i * 640, 640, 380, yazi, 92, r, an, undefined, {alt, altAn: an + '+8'})),
    ]}},
    {ad: 'efe2', gosteri: true, adim: 2, kurulum: KE2, ortam: O, panel: 'sunucu', duzen: 'oyun', on: 0.5, art: 1.2, c: [
      'Efe lisans dosyasını açtı. Anahtarı yazarken tırnakları sildi. Kaydedip başlatıyor.',
      ['Yine aynı satır, anahtar yok. Mappet, okuyamadığı dosyayı anahtarsız sayar.', null, 0.3],
      ['Tırnakları geri koyuyor. Anahtar iki tırnağın arasında, virgül de yerinde.', null, 0.3],
      ['Kaydedip başlatıyor. license ok, ardından Done. Sunucu açıldı!', null, 0.3],
    ], i: [...BAS('@0', 'dosya/config'), ...BAS('@0:dosyasını', 'dosya/' + LISANS), ...BAS('@0:açtı', 'snc/duzenle'), ['@0:tırnakları', 'panelsec', 'snc/yazi', LYAZ(EFEK)], ...BAS('@0:kaydedip', 'snc/kaydet'), ...BAS('@0:başlatıyor', 'snc/baslat'), ['@1:aynı', 'etiket', 'panel:snc/baslat', 'Konsol: no_license_key', 'pembe', '@2-4'],
      ...BAS('@2', 'snc/duzenle'), ['@2:koyuyor', 'panelsec', 'snc/yazi', LYAZ(`"${EFEK}"`)], ['@2:iki', 'etiket', 'panel:snc/yazi', '"anahtar",', 'yesil', '@3-4'], ...BAS('@3', 'snc/kaydet'), ...BAS('@3:başlatıyor', 'snc/baslat'), ['@3:açıldı', 'kutla', 'panel:snc/durdur']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Anahtarın, indirilenler sekmesinde. Onu config klasöründeki lisans dosyasına yaz, sunucuyu aç.',
      'Anahtarı daha başta kopyala. Sekme değiştirince, kaydetmediğin yazı silinir.',
    ], i: [['@0:indirilenler', 'fare', 'panel:snc/indirilenler'], ['@0:config', 'fare', 'panel:dosya/config'], ['@1:sekme', 'isaret', 'panel:snc/sunucu']]},
    // ---- 3: dört yer ----
    {ad: 'dortyer', bolum: 'Hangi dosya nereye?', gosteri: true, adim: 2, kurulum: KE2, ortam: O, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Sunucu açıldı, ama içi boş. İçerik taşırken dört yeri ayrı ayrı say.',
      'mods, makineler. config, onların ayarı. world içindeki mappet, senin görevlerin, scriptlerin, seslerin. Klasörün kendisi de, Minecraft’ın ayarları.',
      'Ses yalnız senin bilgisayarındaysa, yalnız sende çalar. Sunucuya koyarsan, oyuncu oradan kendiliğinden indirir.',
    ], perde: {gorsel: [
      OYUN(210, 40, 1500, 800, 'Dört yer', {gizle: '@2-4', ek: [[0, DORT]], canlilar: [...TABELA(['mods', 4.5], ['config', 1], ['world/mappet', -2.5], ['klasörün kendisi', -6]), KISI('Sen', 7, 5.6, {yol: [['@1', 5, 5.8], ['@1:config', 5, 5.8], ['@1:onların', 1.5, 5.8], ['@1:world', 1.5, 5.8], ['@1:mappet', -2, 5.8], ['@1:klasörün', -2, 5.8], ['@1:kendisi', -5.4, 5.8]]})]}),
      ...ALT([['Dört yer, dört ayrı iş', 'sari', '@0:dört', '@1-4'], ['mods: mod dosyaları', 'turuncu', '@1', '@1:config-4'], ['config: modların ayarı', 'mavi', '@1:config', '@1:world-4'], ['world/mappet: senin içeriğin', 'yesil', '@1:world', '@1:klasörün-4'], ['Kendisi: Minecraft’ın ayarları', 'pembe', '@1:klasörün', '@2-4']]),
      ...[['Ses sende', '@2', 0], ['Ses sunucuda', '@2:sunucuya', 1]].map(([ad, an, iki]) => OYUN(80 + iki * 900, 60, 860, 740, ad, {gir: an, goster: an, ek: [[0, [...BOS, ...KUP('planks', -4, 63, 5, 4, 63, 9), ['anvil', 0, 64, 8]]]], canlilar: [KISI('Sen', 2.2, 6, {}), KISI('Naz', -1.4, 6, iki ? {} : {unlem: '@2:yalnız#2'})], parcacik: [[iki ? '@2:oyuncu' : '@2:yalnız', 'note', 2.2, 66.4, 6, 8, 0.4, 0.1], ...(iki ? [['@2:kendiliğinden', 'note', -1.4, 66.4, 6, 8, 0.4, 0.1], ['@2:indirir', 'note', -1.4, 66.4, 6, 8, 0.4, 0.1]] : [['@2:sende', 'note', 2.2, 66.4, 6, 8, 0.4, 0.1]])]})),
      B(80, 860, 860, 'Yalnız sen duyarsın', 76, 'pembe', '@2:yalnız#2'), B(980, 860, 860, 'Herkes duyar', 76, 'yesil', '@2:oyuncu'),
    ]}},
    {ad: 'sira3', gorev: 3, duzen: 'soru', c: ['Sıra sende. Sekiz parça, dört yer. Mod mu, modun ayarı mı, senin içeriğin mi, Minecraft’ın kendi işi mi?'], i: [['@0:sekiz', 'fare', 'parca-0'], ['@0:mod', 'fare', 'kutu-0']]},
    // ---- 4: komut bloğu ve yetkiler ----
    {ad: 'ayar', bolum: 'Komut bloğu ve yetkiler', gosteri: true, adim: 4, kurulum: KE4, ortam: O, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Yeni sunucuda komut blokları kapalıdır. Kolu çekersin, kapı açılmaz, hata da çıkmaz.',
      'server.properties dosyasında enable-command-block satırı var. Karşısında false yazar, onu true yaparsın.',
      'Kapı yine açılmaz! Çünkü sunucu bu dosyayı yalnız açılırken okur. Durdurup başlatınca, şimdi oldu.',
    ], perde: {gorsel: [
      OYUN(310, 30, 1300, 660, 'Yeni sunucu', {bak: [[0, 0.8, 2.4, 0, 3]], ek: [[0, KOLLU(0)], ['@2:şimdi', KAPI(-2, 9, 1)]], canlilar: [KISI('Kaptan', 3.6, 6.4, {yon: 200, salla: ['@0:kolu', '@2'], unlem: '@0:açılmaz', bit: '@2:durdurup'}), KISI('Kaptan', 3.6, 6.4, {yon: 200, bas: '@2:durdurup', salla: ['@2:şimdi']})], parcacik: [['@0:açılmaz', 'smoke', 2.5, 65.6, 8.4, 14, 0.4, 0.05], ['@2', 'smoke', 2.5, 65.6, 8.4, 14, 0.4, 0.05], ['@2:oldu', 'happyVillager', -1.5, 65.5, 8, 18, 0.7, 0.1]]}),
      B(0, 1920, 780, 'Komut blokları: kapalı', 120, 'pembe', '@0:komut', '@1-4'),
      KOD(310, 760, 1300, 76, 'pembe', '@1:enable', '@1:onu-2', 'enable-command-block=false'), KOD(310, 760, 1300, 76, 'yesil', '@1:onu', '@2:çünkü-4', 'enable-command-block=true'),
      B(0, 1920, 780, 'Yalnız açılışta okunur', 120, 'turuncu', '@2:çünkü', '@2:durdurup-4'), B(0, 1920, 780, 'Durdur, sonra başlat', 120, 'yesil', '@2:durdurup'),
    ]}},
    {ad: 'op', gosteri: true, adim: 4, kurulum: KE4, ortam: O, panel: 'sunucu', duzen: 'oyun', on: 0.5, art: 1, c: [
      'Efe herkese op vermiş. Op olan her komutu yazar, Mappet paneline de girer.',
      ['Naz’ın op yetkisini konsoldan geri alıyorum. Mert’inkini de.', null, 0.6],
      ['Op yalnız Efe kaldı. Güvenlik sahibini de yazıyorum, paneli o dağıtacak.', null, 0.8],
    ], i: [['@0:herkese', 'etiket', 'panel:snc/komut', 'Üç kişi op', 'pembe', '@1'], ...KN('@1:konsoldan', 'deop Naz'), ...KN('@1:mert', 'deop Mert'), ...KN('@2:güvenlik', OWNER + 'Efe'), ['@2:dağıtacak', 'kutla', 'panel:snc/komut']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. server.properties içinde enable-command-block satırını true yap, sunucuyu durdurup başlat.',
      'Sonra konsoldan yalnız Kaptan’ı op yap. Bir de mp security owner komutuyla onu güvenlik sahibi yap.',
    ], i: [['@0:satırını', 'fare', 'panel:dosya/server.properties'], ['@0:durdurup', 'fare', 'panel:snc/durdur'], ...KOMUT('@1:konsoldan', OPKAPTAN)]},
    // ---- 5: bağlantı ----
    {ad: 'ikitaraf', bolum: 'Bağlantı denemesi', gosteri: true, adim: 5, kurulum: KE5, ortam: O, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Modlar iki tarafta da olur. Sunucuda ve her oyuncunun bilgisayarında.',
      'Mappet daha katıdır, sürümü de aynı ister. Mutfak yeni menüyü pişirirken, garson eskisini dağıtamaz.',
      'OptiFine gibi görüntü modları ise oyuncuda serbest.',
    ], perde: {gorsel: [
      KAGIT(120, 80, 800, 'Sunucu', [['mappet 1.3.451', '@0:sunucuda'], ['mclib 2.4.2', '@0:sunucuda+8'], ['metamorph 1.3.1', '@0:sunucuda+16']], 4, undefined, {okuma: [[1, '@1:sürümü']]}), KAGIT(1000, 80, 800, 'Naz', [['mappet 1.3.402', '@0:oyuncunun'], ['mclib 2.4.2', '@0:oyuncunun+8'], ['metamorph 1.3.1', '@0:oyuncunun+16'], ['OptiFine', '@2:optifine']], '@0:iki', undefined, {okuma: [[1, '@1:sürümü'], [4, '@2:optifine+8']]}),
      B(0, 1920, 800, 'Modlar iki tarafta', 120, 'sari', '@0:iki', '@1-4'), B(0, 1920, 800, 'Mappet sürümü aynı olmalı', 120, 'pembe', '@1:sürümü', '@1:mutfak-4'), B(0, 960, 800, 'Mutfak: yeni menü', 92, 'yesil', '@1:mutfak', '@2-4'), B(960, 960, 800, 'Garson: eski menü', 92, 'pembe', '@1:garson', '@2-4'), B(0, 1920, 800, 'OptiFine oyuncuda serbest', 120, 'mavi', '@2'),
    ]}},
    {ad: 'defne', gosteri: true, adim: 5, kurulum: KE5, ortam: O, panel: 'sunucu', duzen: 'oyun', on: 0.5, art: 1.1, c: [
      'Defne Mappet’i güncelledi, ama oyunu açılmıyor. Günlük, aynı moddan iki dosya var diyor.',
      ['mods klasörüne bakıyorum. Yeni dosyayı, eskisinin yanına koymuş.', null, 0.2],
      ['Eskisini siliyorum. Bir daha bağlanıyorum. İçeride!', null, 0.4],
    ], i: [...BAS('@0', 'snc/defne'), ...BAS('@0:açılmıyor', 'snc/baslat'), ...BAS('@1', 'dosya/mods'), ['@1:yeni', 'fare', 'panel:dosya/' + UC[0]], ...BAS('@1:eskisinin', 'dosya/mods/' + ESKI), ...BAS('@2:siliyorum', 'snc/sil'), ...BAS('@2:bağlanıyorum', 'snc/baslat'), ['@2:içeride', 'kutla', 'panel:snc/durdur']]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Naz giremiyor. Onun sekmesinden bağlan, son satırı oku, yalnız onu gider.',
      'Ona yalnız mod ver. Lisans, güvenlik ve dünya dosyaları mutfakta kalır.',
    ], i: [['@0:sekmesinden', 'fare', 'panel:snc/naz'], ['@1:mod', 'fare', 'panel:dosya/mods'], ['@1:lisans', 'fare', 'panel:dosya/config']]},
    // ---- 6: soru ----
    {ad: 'soru', soru: 6, bolum: 'Bende çalışıyordu', duzen: 'soru', on: 0.4, c: ['Kısa bir soru. Script kendi dünyanda kusursuzdu, sunucuda çalışmıyor. Kod aynı, dosya aynı. Neden?']},
    // ---- 7: yetkisiz oyuncu ----
    {ad: 'gece', bolum: 'Yetkisiz oyuncu da alsın', gosteri: true, adim: 7, kod: GUN, ortam: {...GECE, op: true, ad: 'Efe'}, duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Efe’nin sabah scripti saati gündüze çeviriyor, sonra günaydın diyor. Efe op, kendisi deniyor. Güneş doğdu!',
    ], i: [['@0:saati', 'fare', '5:/time set day'], ['@0:günaydın', 'fare', '6:Günaydın'], ['@0:deniyor', 'tikla', 'calistir'], ['@0:güneş', 'fare', 'oyun']]},
    {ad: 'gece2', gosteri: true, adim: 7, kod: GUN, ortam: {...GECE, op: false, ad: 'Naz'}, duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Şimdi aynı scripti Naz çalıştırıyor. Günaydın yazdı, ama hava hâlâ karanlık. Kod hata da vermedi.',
      'executeCommand, komutu Naz yazmış gibi çalıştırır. Naz op değil, o komuta izni yok.',
      ['İşi komutsuz yapıyorum. Saati, dünyaya script söylüyor.', null, 0.4],
      ['Naz bir daha çalıştırsın. Güneş ona da doğdu!', null, 0.4],
    ], i: [['@0:çalıştırıyor', 'tikla', 'calistir'], ['@0:karanlık', 'fare', 'oyun'], ['@1', 'fare', '5:executeCommand'], ['@1:naz', 'isaret', '5:p.executeCommand', '@2-4'], ['@2:komutsuz', 'degistir', 5, GUNKOMUT, GUNEMIR], ['@3:çalıştırsın', 'tikla', 'calistir'], ['@3:doğdu', 'kutla', 'oyun']]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende. Yolluk scripti Naz’a mesajı veriyor, ekmeği vermiyor.',
      'Eşyayı komutsuz ver. mappet.createItem hazırlar, giveItem verir. Naz’ı op yapmak yok!',
    ], i: [['@0:mesajı', 'fare', 'calistir'], ['@1:komutsuz', 'fare', '5:executeCommand']]},
    // ---- 8: on madde ----
    {ad: 'liste', bolum: 'Zor hali: on madde', gosteri: true, adim: 8, kurulum: KE8, ortam: O, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Sıra müşteride. Naz op değil. Eline on maddelik bir liste verdin. Altısı geçti, dördü kaldı.',
      'Demirci, ocak yanmıyor diyor. Örs sessiz. Kolu Kaptan çekiyor, Naz çekemiyor. Komut bloğu ise kimsede çalışmıyor.',
      'Belirtiyi oku. Kimsede çalışmıyorsa, ayar ya da dosya eksiktir. Yalnız op olmayandaysa, yetki ya da korumadır.',
    ], perde: {gorsel: [
      B(0, 960, 300, '10 madde', 170, 'sari', 4, '@1-4'), B(0, 960, 520, '6 geçti', 130, 'yesil', '@0:altısı', '@1-4'), B(0, 960, 700, '4 kaldı', 130, 'pembe', '@0:dördü', '@1-4'),
      OYUN(1000, 100, 820, 760, 'Naz deniyor', {gizle: '@1-4', bak: [[0, 0.5, 2.2, 0, 2]], ek: [[0, [...MEYDAN(0, 0), ['anvil', -3, 64, 7]]]], canlilar: [KISI('Naz', 1.4, 6.6, {el: 'paper', yon: 170, salla: ['@0:eline', '@0:altısı', '@0:dördü'], unlem: '@0:kaldı'})]}),
      KAGIT(90, 110, 860, 'Kalan dört madde', [['Demirci: ocak yanmıyor', '@1'], ['Örs: ses yok', '@1:örs'], ['Kol: Naz çekemiyor', '@1:kolu'], ['Blok: kimsede yok', '@1:komut']], '@1', undefined, {okuma: [[4, '@2:kimsede'], [3, '@2:yalnız']]}),
      B(990, 860, 220, 'Kimsede çalışmıyor', 76, 'turuncu', '@2:kimsede', undefined, {alt: 'ayar ya da eksik dosya', altAn: '@2:ayar'}), B(990, 860, 540, 'Yalnız op olmayanda', 76, 'pembe', '@2:yalnız', undefined, {alt: 'yetki ya da koruma', altAn: '@2:yetki'}), B(90, 860, 760, 'Naz’ın takıldıkları', 80, 'pembe', '@1', '@2-4'), B(90, 860, 760, 'Belirtiyi oku', 100, 'sari', '@2'),
    ]}},
    {ad: 'koruma', gosteri: true, adim: 8, kurulum: KE8, ortam: O, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Kola bakalım. Sunucu, doğma noktasının on altı blok çevresini korur. Orada yalnız oplar bloğa dokunur.',
      'Naz’a op verirsen kol çalışır. Ama ötekiler yine çekemez, sorun yalnız gizlenir.',
      'spawn-protection satırı sıfır olursa, herkes çeker. Meydanı bölgelerle kendin korursun.',
    ], perde: {gorsel: [
      OYUN(210, 30, 1500, 760, 'Meydan', {bak: [[0, 0.5, 1.4, 0, 3]], ek: [[0, MEYDAN(0, 0)], ['@0:korur', MEYDAN(1, 0)], ['@1:çalışır', MEYDAN(1, 1)], ['@1:ama', MEYDAN(1, 0)], ['@2:sıfır', MEYDAN(0, 0)], ['@2:çeker', MEYDAN(0, 1)]],
        canlilar: [KISI('Kaptan [op]', 4.6, 6, {bit: '@1-2'}), KISI('Naz', 1.6, 6.4, {bit: '@1-2', salla: ['@0:orada'], unlem: '@0:oplar'}), KISI('Naz [op]', 1.6, 6.4, {bas: '@1-2', bit: '@2-2', salla: ['@1:kol']}), KISI('Ece', -3.6, 6, {bas: '@1-2', yol: [['@1:ama', -3.6, 6], ['@1:yine', -0.8, 6.4]], salla: ['@1:çekemez'], unlem: '@1:çekemez', bit: '@2-2'}), KISI('Ece', -0.8, 6.4, {bas: '@2-2', salla: ['@2:çeker']}), KISI('Naz', 2.4, 6.4, {bas: '@2-2', salla: ['@2:herkes']})],
        parcacik: [['@0:orada', 'smoke', 0.5, 66.8, 8, 12, 0.3, 0.05], ['@1:çekemez', 'smoke', 0.5, 66.8, 8, 12, 0.3, 0.05], ['@2:çeker', 'happyVillager', 0.5, 66.8, 8, 18, 0.6, 0.1]]}),
      B(0, 1920, 850, 'Doğma noktası: 16 blok koruma', 104, 'pembe', '@0:korur', '@1-4'), B(0, 1920, 850, 'Op vermek sorunu gizler', 110, 'turuncu', '@1:ama', '@2-4'), KOD(410, 850, 1100, 90, 'yesil', '@2', undefined, 'spawn-protection=0'),
    ]}},
    {ad: 'defter', gosteri: true, adim: 8, kurulum: KE8, ortam: O, panel: 'sunucu', duzen: 'oyun', on: 0.5, art: 1, c: [
      ['Yeni sunucunun defteri boştur, Efe’nin değirmeni dönmüyor. Konsola soruyorum, tek satır yok.', null, 0.2],
      ['Değirmenin beklediği değeri yazıyorum. Dalga işareti, sunucunun kendi defteri demek.', null, 0.3],
      'Eski dünyanın bütün defterini taşıma. İçinde deneme puanların da var.',
    ], i: [...KN('@0:konsola', 'mp state print ~'), ...KN('@1:yazıyorum', 'mp state set ~ degirmen_acik 1'), ['@1:dalga', 'etiket', 'panel:snc/komut', '~ = sunucunun defteri', 'sari', '@2-4'], ...BAS('@2', 'snc/eski-dunya'), ...BAS('@2:dünyanın', 'dosya/world'), ...BAS('@2:bütün', 'dosya/world/mappet'), ...BAS('@2:taşıma', 'dosya/world/mappet/states.json')]},
    {ad: 'sira8', gorev: 8, duzen: 'esit', c: [
      'Sıra sende, dört sorun. Örs sesini, eski dünyandaki audio klasöründen aynı yere taşı. Demirci için deftere demirci_acik bir yaz.',
      'Kol için spawn-protection sıfır, kapı için enable-command-block true. Sonra yeniden başlat. Naz op olmasın.',
    ], i: [['@0:eski', 'fare', 'panel:snc/tek-oyunculu'], ...KOMUT('@0:deftere', STATE), ['@1:kol', 'fare', 'panel:dosya/server.properties'], ['@1:yeniden', 'fare', 'panel:snc/durdur']]},
    // ---- 9: kendi oyunun ----
    {ad: 'sira9', bolum: 'Kendi oyununda yap', gorev: 9, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi bilgisayarında bir deneme sunucusu aç, bitirdikçe işaretle. Oyunda sunucu adresi olarak localhost yaz.',
    ], i: [['@0:kendi', 'fare', 'madde-0'], ['@0:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 8, kurulum: KE8, ortam: O, duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Toparlayalım. Mappet üç modla çalışır. Oyuncudaki Mappet sürümü, sunucudakiyle aynı olur.',
      'Açılmıyorsa ilk hatayı gider, yeniden başlat. Ayarlar ve lisans, yalnız açılışta okunur.',
      'Op hesabın sorunu gizler. Son denemeyi hep yetkisiz oyuncu yapar.',
    ], perde: {gorsel: OZET([['Forge 1.12.2 ve üç mod', '@0:mappet'], ['İki tarafta aynı Mappet sürümü', '@0:oyuncudaki'], ['İlk hatayı gider, yeniden başlat', '@1'], ['Ayar ve lisans açılışta okunur', '@1:ayarlar'], ['Son deneme: yetkisiz oyuncu', '@2:son']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Lokantan açıldı, eline sağlık! Bugün op yetkini kaldır, haritanda bir tur at. Müşteri neyi göremiyor?'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false,
      kilavuz: [
        GOR([]), {ad: 'k1-sil', bitti: {yok: '"mods/(?:OptiFine|metamorph-1\\.10)'}}, {ad: 'k1-basla', bitti: [YAP('^sunucu:sunucu:baslat'), IKISI]}, {ad: 'k1-sekme', bitti: [IKISI, {panel: 'dosya/' + MCLIB}, {panel: 'snc/yapistir'}]}, {ad: 'k1-kopyala', bitti: [IKISI, {panel: 'snc/yapistir'}]}, {ad: 'k1-mods', bitti: [IKISI, {panel: 'yol/mods'}]}, {ad: 'k-yapistir', bitti: IKISI},
        {ad: 'k1-yeniden', bitti: [EULAEVET, {kod: 'agree to the EULA'}]}, {ad: 'k1-eula', bitti: [EULAEVET, BASILI('dosya/eula.txt')]}, {ad: 'k1-duzenle', bitti: [EULAEVET, {panel: 'snc/yazi'}]}, {ad: 'k1-true', bitti: EULAEVET}, {ad: 'k1-son', bitti: SON},
      ],
      durum: [
        ...GENEL, {yok: '"mods/mappet-', ad: 's1-mappetyok'}, {kod: '"mods/OptiFine', ad: 's1-optifine'}, {kod: '"mods/metamorph-1\\.10', ad: 's1-surum'}, {neden: 'McLib yok|Metamorph yok', kod: ILK('indirilenler') + DISARIDA('mclib|metamorph'), ad: 's1-yer'},
        {neden: 'McLib yok[\\s\\S]*yalnız Mappet', ad: 's1-iki', iyi: true}, {neden: 'McLib yok', ad: 's1-mclib', iyi: true}, {neden: 'Metamorph yok', ad: 's1-metamorph', iyi: true}, {neden: 'eula=true yazm', yok: '"eula\\.txt"', ad: 's1-eulayok'}, {neden: 'eula=true yazm', yok: '"eula\\.txt":\\{"ic":"[^"]*eula\\s*=\\s*false', ad: 's1-evet'},
        {neden: 'eula=true yazm', kod: 'agree to the EULA', ad: 's1-eula', iyi: true}, {neden: 'eula=true yazm', ad: 's1-yeniden', iyi: true}, {neden: 'lisans satırı', ad: 's1-baslat', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], goster: 's2-goster', baska: false,
      kilavuz: [GOR([]), {ad: 'k2-oku', bitti: [ANAHTARLI, {panel: 'yol/config'}, BASILI('dosya/anahtar.txt')]}, {ad: 'k2-sekme', bitti: [ANAHTARLI, BASILI('dosya/' + LISANS)]}, {ad: 'k2-duzenle', bitti: [ANAHTARLI, {panel: 'snc/yazi'}]}, {ad: 'k2-yaz', bitti: ANAHTARLI}, {ad: 'k2-baslat', bitti: SON}],
      durum: [
        ...GENEL, {neden: '^mappet_license\\.json bozuldu', yok: '"config/mappet_license\\.json"', ad: 's2-silindi'}, {neden: '^mappet_license\\.json bozuldu', kod: 'license_key\\\\?":\\s*[\\p{L}\\d]', ad: 's2-tirnaksiz'}, {neden: '^mappet_license\\.json bozuldu', ad: 's2-bozuk'},
        {neden: 'license_key hâlâ boş', kod: 'server_address\\\\?":\\s*\\\\?"[\\p{L}\\d]', ad: 's2-adres'}, {neden: 'license_key hâlâ boş', ad: 's2-bos'}, {neden: 'license_key şu oldu', ad: 's2-yanlis'}, {neden: 'Sunucu kapalı', ad: 's2-baslat', iyi: true},
      ],
    },
    3: {dogru: ['s3-dogru'], ipucu: ['s3-ipucu'], tasi: {0: 's3-metamorph', 1: 's3-guvenlik', 2: 's3-script', 3: 's3-blok', 4: 's3-bayrak', 5: 's3-lisans', 6: 's3-eula', 7: 's3-ors'}},
    4: {
      dogru: ['s4-dogru'], goster: 's4-goster', baska: false,
      kilavuz: [GOR([]), ...[['k4-dosya', [BASILI('dosya/server.properties')]], ['k4-duzenle', [{panel: 'snc/yazi'}]], ['k4-yaz', []]].map(([ad, x]) => ({ad, bitti: [{kod: DOSYADA(BLOKLU)}, ...x]})), {ad: 'k-durdur', bitti: [{kod: CALISAN(BLOKLU)}, {panel: 'snc/baslat'}]}, {ad: 'k-baslat', bitti: {kod: CALISAN(BLOKLU)}}, {ad: 'k4-op', bitti: {kod: '"opler":\\["Kaptan"\\],"eulali"'}}, {ad: 'k4-sahip', bitti: SON}],
      durum: [
        {kod: SON_('Usage: /(?:de)?op'), ad: 's4-opad'}, ...GENEL, {neden: 'Güvenlik sahibi .+ oldu', ad: 's4-sahipyanlis'}, {neden: 'Şu oyuncular da op', ad: 's4-fazla'}, {neden: 'Kaptan op değil', kod: '"opler":\\["kaptan"\\],"eulali"', ad: 's4-harf'}, {neden: 'Kaptan op değil', kod: '"opler":\\["[^\\]]*\\],"eulali"', ad: 's4-baska'},
        {neden: 'eski ayarla açılmıştı', ad: 's4-eski', iyi: true}, {neden: 'Sunucu kapalı kaldı', ad: 's4-kapali', iyi: true}, {neden: 'block=true yazm', yok: '"server\\.properties":\\{"ic":"[^"]*enable-command-block=false', ad: 's4-ayaryanlis'}, {neden: 'block=true yazm', ad: 's4-ayar', iyi: true}, {neden: 'Kaptan op değil', ad: 's4-op', iyi: true}, {neden: 'Güvenlik sahibi boş', ad: 's4-sahip', iyi: true},
      ],
    },
    5: {
      dogru: ['s5-dogru'], goster: 's5-goster', baska: false,
      kilavuz: [
        GOR([]), {ad: 'k5-sekme', bitti: [YAP('^sunucu:naz:baslat'), BASILI('snc/naz')]}, {ad: 'k5-bagla', bitti: YAP('^sunucu:naz:baslat')}, {ad: 'k5-kopya', bitti: [{kod: NAZDA('metamorph-')}, {panel: 'snc/yapistir'}]}, {ad: 'k5-yapistir', bitti: {kod: NAZDA('metamorph-')}},
        {ad: 'k5-sil', bitti: {yok: NAZDA('mappet-1\\.3\\.402')}}, {ad: 'k5-yeni', bitti: [{kod: NAZDA('mappet-1\\.3\\.451')}, {panel: 'snc/yapistir'}]}, {ad: 'k5-yapistir', bitti: {kod: NAZDA('mappet-1\\.3\\.451')}}, {ad: 'k5-son', bitti: SON},
      ],
      durum: [
        ...GENEL, {neden: 'sunucuya ait dosya', ad: 's5-lisans'}, {yok: '^' + ['mappet', 'mclib', 'metamorph'].map((x) => `(?=(?:(?!"naz":).)*"mods/${x}-)`).join(''), ad: 's5-silindi'}, {kod: KAPANDI, ad: 'k-kapali'}, {kod: `^(?=.*${NAZDA('mappet-1\\.3\\.402')}).*${NAZDA('mappet-1\\.3\\.451')}`, ad: 's5-cift'},
        {kod: '"naz":.*' + DISARIDA('mappet|mclib|metamorph'), ad: 's5-yer'}, {yok: NAZDA('mclib-'), ad: 's5-mclib'}, {yok: NAZDA('mappet-'), ad: 's5-mappetyok', iyi: true}, {yok: NAZDA('metamorph-'), ad: 's5-metamorph', iyi: true}, {neden: 'sürümleri farklı', kod: NAZDA('mappet-1\\.3\\.402'), ad: 's5-surum', iyi: true}, {kod: NAZDA('mappet-1\\.3\\.402'), ad: 's5-yeniden', iyi: true}, {neden: '^Naz|^Bağlanmayı', ad: 's5-hazir', iyi: true},
      ],
    },
    6: {soru: ['s6-dogru', 's6-yavas', 's6-java'], ipucu: ['s6-ipucu']},
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu', 's7-ipucu2'], goster: 's7-goster', tani: {degismedi: 's7-ayni', eksik: 's7-genel', hicsohbet: 's7-genel'},
      durum: [
        {hata: null, neden: 'op vermeye çalışıyor', ad: 's7-op', yer: '~/op'}, {hata: true, kod: 'giveItem\\(\\s*["\']', ad: 's7-esya', yer: '~giveItem', yazi: 'Yazı değil eşya ister: mappet.createItem(...)'}, {hata: true, kod: 'createItem\\(\\s*"[^"]*"\\s*\\)\\s*,', ad: 's7-disari', yer: '~createItem', yazi: 'createItem("minecraft:bread", 3)'}, {hata: true, kod: '(?:\\b[cp]\\.|(?<![.\\w]))createItem', ad: 's7-nereden', yer: '~createItem', yazi: 'Başına mappet. yaz'},
        {hata: null, neden: 'Sana 6 ekmek', ad: 's7-alti', yer: '~executeCommand', iyi: true}, {hata: null, neden: 'Sana 1 ekmek', ad: 's7-bir', yer: '~createItem', yazi: 'createItem("minecraft:bread", 3)', iyi: true}, {hata: null, neden: '^Naz.a 0 ekmek', kod: 'p\\.executeCommand\\(\\s*"/?give @p', ad: 's7-ayni', yer: '~executeCommand'}, {hata: null, neden: '^Naz.a 0 ekmek', kod: 'p\\.executeCommand', ad: 's7-ad', yer: '~executeCommand'},
        {hata: null, neden: 'Sana 0 ekmek', kod: 'createItem', yok: 'giveItem', ad: 's7-vermedi', yer: '~createItem'}, {hata: null, neden: 'Sana 0 ekmek', kod: 'giveItem', ad: 's7-id', yer: '~createItem', yazi: 'minecraft:bread'}, {hata: null, neden: 'Sana 0 ekmek', ad: 's7-sildi'}, {hata: null, neden: 'Yolluğun hazır', ad: 's7-mesaj'},
      ],
    },
    8: {
      dogru: ['s8-dogru'], goster: 's8-goster', baska: false,
      kilavuz: [GOR([]), {ad: 'k8-ses', bitti: [ORSVAR, {panel: 'snc/yapistir'}]}, {ad: 'k8-sesyap', bitti: ORSVAR}, {ad: 'k8-state', bitti: DEFTERDE}, ...[['k8-dosya', [BASILI('dosya/server.properties')]], ['k4-duzenle', [{panel: 'snc/yazi'}]], ['k8-yaz', []]].map(([ad, x]) => ({ad, bitti: [{kod: DOSYADA(BLOKLU, KORUMASIZ)}, ...x]})), {ad: 'k-durdur', bitti: [{kod: CALISAN(BLOKLU, KORUMASIZ)}, {panel: 'snc/baslat'}]}, {ad: 'k-baslat', bitti: SON}],
      durum: [
        {kod: SON_("Player '[^']*' cannot be found"), ad: 's8-dalga'}, ...GENEL, {neden: 'Naz artık op', ad: 's8-op'}, {neden: 'bütün defteri gelmiş', ad: 's8-defter'}, {kod: ILK('tek-oyunculu') + '"(?!world/mappet/audio/)(?:[^"/]+/)*ors\\.ogg":', ad: 's8-sesyer'},
        {neden: 'demirci_acik = 1 yok', kod: '"world/mappet/states\\.json":\\{"ic":(?:(?!"gun").)*demirci_acik(?:(?!"tek-oyunculu":).)*"bellek":\\{(?:(?!demirci_acik)[^}])*\\}', ad: 's8-ezilir'}, {neden: 'demirci_acik = 1 yok', kod: '"> mp state (?:set|add) ~', ad: 's8-deger'},
        {neden: 'Sunucu kapalı kaldı', ad: 's8-kapali', iyi: true}, {neden: '^(?![\\s\\S]*hâlâ 0 değil)[\\s\\S]*block=true yazm', ad: 's8-blok', iyi: true}, {neden: '^(?![\\s\\S]*block=true yazm)[\\s\\S]*hâlâ 0 değil', ad: 's8-kol', iyi: true}, {neden: 'eski ayarla', ad: 's8-eski', iyi: true},
        {neden: 'demirci_acik = 1 yok', ad: 's8-state', iyi: true}, {neden: 'ors\\.ogg yok', ad: 's8-ses', iyi: true}, {neden: 'hâlâ 0 değil', ad: 's8-ayar', iyi: true},
      ],
    },
    9: {dogru: ['s9-dogru']},
  },
  tepki: {
    'k-ekran': {c: ['Oyunun altındaki sunucu bilgisayarı düğmesine bas. Klasörler ve konsol orada.'], i: IS('@0:düğmesine', 'sunucu')},
    'k-kapali': {c: ['Sunucuyu kapattın, artık kimse bağlanamaz. Sunucu sekmesinden yeniden başlat.'], i: IS('@0:sekmesinden', 'snc/sunucu')},
    's-kapali': {c: ['Sunucu kapalı, yazdığını almadı. Yukarıdan başlat. Açılınca komutunu bir daha yaz.'], i: IS('@0:yukarıdan', 'snc/baslat')},
    's-komut': {c: ['Konsol bu komutu tanımadı. Mappet’in komutları mp ile başlar, kelimelerin arasına birer boşluk konur.'], i: [['@0:kelimelerin', 'fare', 'panel:snc/komut']]},
    'k-yapistir': {c: ['Buraya yapıştır düğmesine bas.'], i: IS('@0:düğmesine', 'snc/yapistir')},
    'k-durdur': {c: ['Dosya hazır, ama çalışan sunucu eskisini okumuştu. Sunucuyu durdur.'], i: IS('@0:durdur', 'snc/durdur')},
    'k-baslat': {c: ['Şimdi sunucuyu başlat, yeni ayarı okusun.'], i: IS('@0:başlat', 'snc/baslat')},
    // ---- 1. İlk açılış ----
    's1-dogru': {c: ['Günlük lisans anahtarını sordu! Hata her değiştiğinde bir duvarı geçtin.'], i: [KUT]},
    's1-iki': {c: ['Günlük iki ad söylüyor. mclib ve metamorph eksik. İkisi de indirilenler sekmesinde, kopyalayıp mods klasörüne yapıştır.'], i: IS('@0:indirilenler', 'snc/indirilenler')},
    's1-mclib': {c: ['Metamorph yerinde. Şimdi McLib’i de indirilenlerden kopyala, mods klasörüne yapıştır.'], i: IS('@0:indirilenlerden', 'snc/indirilenler')},
    's1-metamorph': {c: ['McLib yerinde. Metamorph kaldı. İki dosyası var, adında 1.12.2 yazanı al.'], i: IS('@0:iki', 'snc/indirilenler')},
    's1-surum': {c: ['Bu Metamorph başka bir Minecraft için, adında 1.10.2 yazıyor. Onu sil, 1.12.2 olanı koy.'].map((x) => [x, x.replace('1.10.2', 'bir on iki').replace('için,', 'için yapılmış,')]), i: IS('@0:sil', 'snc/sil')},
    's1-optifine': {c: ['OptiFine bir görüntü modu. Sunucuda ekran yok, onunla açılamaz. mods klasöründen sil.'], i: IS('@0:sil', 'snc/sil')},
    's1-yer': {c: ['Dosya geldi, ama mods klasörünün dışında duruyor. Sunucu modları yalnız orada arar. Onu sil, mods içine yapıştır.'], i: IS('@0:sil', 'snc/sil')},
    's1-mappetyok': {c: ['Mappet’in kendi dosyası silinmiş, o burada kalmalıydı. Baştan kur düğmesine bas.'], i: IS('@0:baştan', 'bastan')},
    's1-yeniden': {c: ['İki mod da yerinde! Sunucuyu yeniden başlat, bakalım günlük şimdi ne diyor.'], i: IS('@0:yeniden', 'snc/baslat')},
    's1-eula': {c: ['Hata değişti, modlar tamam! Şimdi sözleşmeyi istiyor. eula dosyasını aç, false yerine true yaz ve kaydet.'], i: IS('@0:dosyasını', 'dosya/eula.txt')},
    's1-evet': {c: ['Sunucu bu sözcüğü tanımaz. Eşittir işaretinin arkasına yalnız true yazılır, küçük harfle.'], i: IS('@0:arkasına', 'snc/duzenle')},
    's1-eulayok': {c: ['Silmek, kabul etmek değildir. Sunucuyu başlat, dosyayı yeniden kendisi yazar. Sonra içine true yaz.'], i: IS('@0:başlat', 'snc/baslat')},
    's1-baslat': {c: ['Sözleşme de tamam! Yeniden başlat, son satırı oku.'], i: IS('@0:yeniden', 'snc/baslat')},
    'k1-basla': {c: ['Tahmin etme, günlüğe sor. Sunucuyu başlat ve kırmızı satırı oku.'], i: IS('@0:başlat', 'snc/baslat')},
    'k1-sil': {c: ['mods klasöründe sunucuya ait olmayan bir dosya var. Onu seç, sil düğmesine bas.'], i: [['@0:mods', 'isaret', 'panel:dosya/mods'], ...IS('@0:sil', 'snc/sil')]},
    'k1-sekme': {c: ['Yukarıdan indirilenler sekmesine geç, eksik modlar orada.'], i: IS('@0:indirilenler', 'snc/indirilenler')},
    'k1-kopyala': {c: ['Eksik modu seç, sonra kopyala düğmesine bas. İki Metamorph var, adında 1.12.2 yazanı seç.'], i: [['@0:seç', 'isaret', 'panel:dosya/' + MCLIB], ['@0:metamorph', 'isaret', 'panel:dosya/' + META], ['@0:kopyala', 'fare', 'panel:snc/kopyala']]},
    'k1-mods': {c: ['Kopyaladın. Sunucu sekmesine dön, mods klasörüne gir.'], i: [['@0:sunucu', 'isaret', 'panel:snc/sunucu'], ...IS('@0:mods', 'dosya/mods')]},
    'k1-yeniden': {c: ['Modlar tamam. Sunucuyu yeniden başlat.'], i: IS('@0:yeniden', 'snc/baslat')},
    'k1-eula': {c: ['Sunucu klasörünün en dışına çık, eula dosyasını seç.'], i: [['@0:dışına', 'isaret', 'panel:yol/'], ...IS('@0:eula', 'dosya/eula.txt')]},
    'k1-duzenle': {c: ['Düzenle düğmesine bas.'], i: IS('@0:düğmesine', 'snc/duzenle')},
    'k1-true': {c: ['En sondaki false sözcüğünü sil, yerine true yaz. Sonra dosyayı kaydet.'], i: [['@0:sondaki', 'fare', 'panel:snc/yazi'], ...IS('@0:kaydet', 'snc/kaydet')]},
    'k1-son': {c: ['Bir kez daha başlat. Günlük bu kez lisansı soracak.'], i: IS('@0:başlat', 'snc/baslat')},
    's1-goster': {gosteri: true, kurulum: K1, ortam: O, panel: 'sunucu', duzen: 'oyun', c: [
      ['Başlatıyorum. İki mod eksik.', null, 0.2], ['McLib’i kopyalayıp mods klasörüne yapıştırıyorum.', null, 1.2], ['Metamorph’un 1.12.2 olanını da aynı yere.', null, 1.2], ['Yeniden başlattım, sözleşme geldi. true yazıp kaydediyorum.', null, 0.6], ['Bir daha başlatıyorum. Lisans anahtarını sordu!', null, 0.3],
    ], i: [...BAS('@0', 'snc/baslat'), ...BAS('@1', ...INDIRT(MCLIB)), ...BAS('@2', ...INDIRT(META)), ...BAS('@3', 'snc/baslat', 'yol/', 'dosya/eula.txt', 'snc/duzenle'), ['@3:true', 'panelyaz', 'snc/yazi', 'true', 5], ...BAS('@3:kaydediyorum', 'snc/kaydet'), ...BAS('@4', 'snc/baslat')]},
    // ---- 2. Lisans ----
    's2-dogru': {c: ['Done satırını gördün, sunucu açık! config içinde nokta ile başlayan bir lisans klasörü de oluştu. O, sunucunun kimliği, sakın silme.'], i: [KUT]},
    's2-bos': {c: ['Günlük yine anahtarı soruyor, lisans dosyasında o satır boş. Anahtarını indirilenler sekmesindeki yazı dosyasından al.'], i: IS('@0:indirilenler', 'snc/indirilenler')},
    's2-tirnaksiz': {c: ['Anahtarın çevresinde tırnak kalmamış, Mappet dosyayı okuyamıyor. Anahtarı iki tırnağın arasına al, sonuna virgül koy.'], i: IS('@0:arasına', 'snc/duzenle')},
    's2-bozuk': {c: ['Dosya bozuldu, bir tırnak, virgül ya da süslü parantez eksik. Toparlayamazsan Baştan kur, yalnız iki tırnağın arasına yaz.'], i: [['@0:toparlayamazsan', 'fare', 'panel:bastan'], ...IS('@0:arasına', 'snc/duzenle')]},
    's2-silindi': {c: ['Lisans dosyası gitmiş, anahtarı yazacak yer kalmadı. Baştan kur düğmesine bas, bu kez dosyayı düzenle.'], i: IS('@0:baştan', 'bastan')},
    's2-adres': {c: ['Anahtarı adres satırına yazmışsın. O satır boş kalsın. Anahtar, bir üstteki license_key satırına gider.'].map((x) => [x, x.replace('license_key', 'laysıns ki')]), i: IS('@0:üstteki', 'snc/duzenle')},
    's2-yanlis': {c: ['Bir anahtar yazdın, ama seninki değil. Tek harfi bile farklı olamaz. Kopyalayıp yapıştırmak en güvenlisi.'], i: IS('@0:kopyalayıp', 'snc/indirilenler')},
    's2-baslat': {c: ['Anahtar yerinde! Lisans dosyası yalnız açılışta okunur. Şimdi sunucuyu başlat.'], i: IS('@0:başlat', 'snc/baslat')},
    'k2-oku': {c: ['İndirilenler sekmesindeki anahtar dosyasını seç, ikinci satırı kopyala.'], i: [['@0:sekmesindeki', 'isaret', 'panel:snc/indirilenler'], ...IS('@0:anahtar', 'dosya/anahtar.txt')]},
    'k2-sekme': {c: ['Sunucu sekmesine dön, config klasörüne gir, lisans dosyasını seç.'], i: [['@0', 'isaret', 'panel:snc/sunucu'], ['@0:config', 'isaret', 'panel:dosya/config'], ...IS('@0:lisans', 'dosya/' + LISANS)]},
    'k2-duzenle': {c: ['Düzenle düğmesine bas, yazı kutusu açılsın.'], i: IS('@0:düğmesine', 'snc/duzenle')},
    'k2-yaz': {c: ['İlk satırdaki iki tırnağın tam arasına anahtarı yapıştır, sonra dosyayı kaydet.'], i: [['@0:arasına', 'fare', 'panel:snc/yazi'], ['@0:arasına', 'etiket', 'panel:snc/yazi', '"license_key": "ANAHTARIN",', 'sari', '@0+900'], ['@0:kaydet', 'isaret', 'panel:snc/kaydet']]},
    'k2-baslat': {c: ['Yazdın ve kaydettin. Şimdi sunucuyu başlat.'], i: IS('@0:başlat', 'snc/baslat')},
    's2-goster': {gosteri: true, kurulum: K2, ortam: O, panel: 'sunucu', duzen: 'oyun', c: [
      ['config klasöründeki lisans dosyasını açıyorum.', null, 0.4], ['Anahtarı iki tırnağın arasına yazıp kaydediyorum.', null, 0.3], ['Başlatıyorum. license ok ve Done, sunucu açıldı!', null, 0.3],
    ], i: [...BAS('@0', 'dosya/config', 'dosya/' + LISANS, 'snc/duzenle'), ['@1:iki', 'panelsec', 'snc/yazi', LYAZ(`"${ANAHTAR}"`)], ...BAS('@1:kaydediyorum', 'snc/kaydet'), ...BAS('@2', 'snc/baslat')]},
    // ---- 3. Dört yer ----
    's3-dogru': {c: ['Sekizi de yerinde! Taşınırken bu dört yeri sayarsan, hiçbir şey evde unutulmaz.'], i: [['@0', 'kutla', 'metin']]},
    's3-ipucu': {c: ['Lokantayı düşün. Makine mi, makinenin ayarı mı, senin tarifin mi? Üçü de değilse, Minecraft’ın kendi işi.']},
    's3-metamorph': {c: ['Bu bir mod dosyası, lokantanın makinesi. İlk adımda onu nereye yapıştırmıştın?']},
    's3-guvenlik': {c: ['Bu, bir modun ayarı. Dünya silinse bile kalması gerekir. Modların ayarı neredeydi?']},
    's3-script': {c: ['Bu senin yazdığın script. Senin tariflerin hangi klasörde duruyordu?']},
    's3-blok': {c: ['Bu Mappet’in değil, Minecraft’ın ayarı. Minecraft’ın ayar dosyası hiçbir alt klasörde durmaz.']},
    's3-bayrak': {c: ['Bu bir doku, onu sen yaptın. Scriptlerin ve seslerin yanına gider.']},
    's3-lisans': {c: ['Bir önceki adımda bu dosyayı açtın. Hangi klasöre girmiştin?']},
    's3-eula': {c: ['Sözleşme dosyasını ilk adımda açtın. Onu görmek için bir klasöre girdin mi?']},
    's3-ors': {c: ['Bu bir ses, senin içeriğin. Oyuncu onu sunucudaki dünyanın içinden indirir.']},
    // ---- 4. Komut bloğu ve yetkiler ----
    's4-dogru': {c: ['Komut blokları çalışıyor, op yalnız Kaptan, güvenliğin de bir sahibi var. Yeni sunucu böyle başlar!'], i: [KUT]},
    's4-ayar': {c: ['Ayar dosyasında komut blokları hâlâ kapalı. server.properties dosyasını seç, düzenle, false yerine true yaz.'], i: IS('@0:dosyasını', 'dosya/server.properties')},
    's4-ayaryanlis': {c: ['Bu satırın karşısına yalnız true yazılır, boşluksuz ve küçük harfle. enable-command-block, eşittir, true.'], i: IS('@0:karşısına', 'snc/duzenle')},
    's4-eski': {c: ['Dosyada true yazıyor, ama çalışan sunucu onu açılırken okumuştu. Durdur ve yeniden başlat.'], i: IS('@0:durdur', 'snc/durdur')},
    's4-kapali': {c: ['Sunucu kapandı, ayar dosyası da hazır. Şimdi başlat, yeni ayarı okusun.'], i: IS('@0:başlat', 'snc/baslat')},
    's4-op': {c: ['Komut blokları açıldı! Şimdi yetki. Konsola op yaz, bir boşluk, sonra Kaptan.'], i: KOMUT('@0:konsola', OPKAPTAN)},
    's4-opad': {c: ['Komut doğru, ama kime olduğunu söylemedin. Sonuna bir boşluk bırakıp adı yaz.'], i: KOMUT('@0:sonuna', OPKAPTAN)},
    's4-harf': {c: ['Op yetkisi küçük harfle yazılmış bir ada gitti. deop ile onu geri al, Kaptan’ı büyük harfle yaz.'].map((x) => [x, x.replace('deop', 'di op')]), i: KOMUT('@0:geri', 'deop kaptan')},
    's4-baska': {c: ['Op yetkisi başkasına gitti, Kaptan hâlâ yetkisiz. deop yazıp geri al, sonra Kaptan’ı op yap.'].map((x) => [x, x.replace('deop', 'di op')]), i: KOMUT('@0:sonra', OPKAPTAN)},
    's4-fazla': {c: ['Kaptan op, ama yanında bir op daha var. O kişi de her komutu yazabilir. Başına deop yazıp geri al.'].map((x) => [x, x.replace('deop', 'di op')]), i: KOMUT('@0:geri', 'deop <ad>')},
    's4-sahip': {c: ['Kaptan op oldu. Bir satır kaldı, güvenlik sahibi. mp security owner, sonra Kaptan.'], i: KOMUT('@0:sahibi', OWNER + 'Kaptan')},
    's4-sahipyanlis': {c: ['Sahip olarak başka bir ad yazıldı. Komutu Kaptan adıyla bir daha yaz, eskisinin yerine geçer.'], i: KOMUT('@0:komutu', OWNER + 'Kaptan')},
    'k4-dosya': {c: ['server.properties dosyasını seç. Sunucu klasörünün en dışında durur.'], i: [['@0:dışında', 'isaret', 'panel:yol/'], ...IS('@0:dosyasını', 'dosya/server.properties')]},
    'k4-duzenle': {c: ['Düzenle düğmesine bas.'], i: IS('@0:düğmesine', 'snc/duzenle')},
    'k4-yaz': {c: ['enable-command-block satırını bul. false yerine true yaz, sonra kaydet.'], i: [['@0:satırını', 'fare', 'panel:snc/yazi'], ['@0:satırını', 'etiket', 'panel:snc/yazi', 'enable-command-block=true', 'sari', '@0+900'], ['@0:kaydet', 'isaret', 'panel:snc/kaydet']]},
    'k4-op': {c: ['Konsola op Kaptan yaz. Başka kimse op olmasın.'], i: KOMUT('@0:konsola', OPKAPTAN)},
    'k4-sahip': {c: ['Son satır. Konsola mp security owner Kaptan yaz.'], i: KOMUT('@0:konsola', OWNER + 'Kaptan')},
    's4-goster': {gosteri: true, kurulum: K4, ortam: O, panel: 'sunucu', duzen: 'oyun', c: [
      ['Ayar dosyasında komut bloklarını true yapıp kaydediyorum.', null, 0.4], ['Durduruyorum, başlatıyorum. Yeni ayar okundu.', null, 0.3], ['Konsoldan Kaptan’ı op yapıyorum.', null, 0.3], ['Sonra da güvenlik sahibi. Hepsi bu!', null, 0.8],
    ], i: [...BAS('@0', 'dosya/server.properties', 'snc/duzenle'), ['@0:true', 'panelsec', 'snc/yazi', PROP(true)], ...BAS('@0:kaydediyorum', 'snc/kaydet'), ...BAS('@1', 'snc/durdur'), ...BAS('@1:başlatıyorum', 'snc/baslat'), ...KN('@2', OPKAPTAN), ...KN('@3', OWNER + 'Kaptan')]},
    // ---- 5. Bağlantı ----
    's5-dogru': {c: ['Naz içeride! Mappet’i güncellediğin gün, dosyayı oyunculara da vermeyi unutma.'], i: [['@0', 'kutla', 'panel:snc/durdur']]},
    's5-metamorph': {c: ['Naz’da Metamorph yok, oyunu bu yüzden açılmıyor. Sunucunun mods klasöründen kopyala, Naz’ın mods klasörüne yapıştır.'], i: [['@0:sunucunun', 'fare', 'panel:snc/sunucu']]},
    's5-mclib': {c: ['Naz’ın McLib dosyası silinmiş, Mappet onsuz çalışmaz. Sunucunun mods klasöründen yeniden kopyala.'], i: IS('@0:sunucunun', 'snc/sunucu')},
    's5-yeniden': {c: ['Metamorph yerinde! Naz’ın sekmesinden bağlan, günlük yeni bir şey söyleyecek.'], i: IS('@0:bağlan', 'snc/baslat')},
    's5-surum': {c: ['Satır değişti! Mappet sürümleri farklı, Naz’daki eski. Eskisini sil, sunucudakini kopyala.'], i: [['@0:eskisini', 'isaret', 'panel:dosya/mods'], ...IS('@0:sil', 'dosya/mods/' + ESKI)]},
    's5-cift': {c: ['Naz’da şimdi iki Mappet var, oyun böyle hiç açılmaz. Sayısı küçük olan eski. Onu seç ve sil.'], i: IS('@0:eski', 'dosya/mods/' + ESKI)},
    's5-mappetyok': {c: ['Eski Mappet gitti. Yerine yenisi gelecek. Sunucunun mods klasöründen Mappet’i kopyala.'], i: IS('@0:sunucunun', 'snc/sunucu')},
    's5-hazir': {c: ['Dosyalar tamam görünüyor. Naz’ın sekmesinden bir daha bağlan.'], i: IS('@0:bağlan', 'snc/baslat')},
    's5-yer': {c: ['Dosya Naz’a geldi, ama mods klasörünün dışına düştü. Oyun onu orada aramaz. Sil, mods içine yapıştır.'], i: IS('@0:sil', 'snc/sil')},
    's5-lisans': {c: ['Naz’ın klasöründe sunucunun bir sırrı var. Lisans, güvenlik ve defter dosyaları oyuncuya verilmez. Onu sil.'], i: IS('@0:sil', 'snc/sil')},
    's5-silindi': {c: ['Sunucunun kendi modu silinmiş, bir daha açılamaz. Baştan kur düğmesine bas.'], i: IS('@0:baştan', 'bastan')},
    'k5-sekme': {c: ['Yukarıdan Naz’ın sekmesine geç.'], i: IS('@0:sekmesine', 'snc/naz')},
    'k5-bagla': {c: ['Tahmin etme, dene. Sunucuya bağlan düğmesine bas, günlüğü oku.'], i: IS('@0:düğmesine', 'snc/baslat')},
    'k5-kopya': {c: ['Sunucu sekmesinde mods klasörüne gir. Metamorph’u seç, kopyala.'], i: [['@0', 'isaret', 'panel:snc/sunucu'], ['@0:mods', 'isaret', 'panel:dosya/mods'], ...IS('@0:metamorph', 'dosya/' + UC[2]), ['@0:kopyala', 'fare', 'panel:snc/kopyala']]},
    'k5-yapistir': {c: ['Kopyaladın. Naz’ın sekmesinde mods klasörüne gir, buraya yapıştır düğmesine bas.'], i: [['@0:sekmesinde', 'isaret', 'panel:snc/naz'], ['@0:mods', 'isaret', 'panel:dosya/mods'], ...IS('@0:yapıştır', 'snc/yapistir')]},
    'k5-sil': {c: ['Naz’ın mods klasöründe Mappet 402 duruyor, sunucuda 451 var. Eskisini seç ve sil.'].map((x) => [x, x.replace('402', 'dört yüz iki').replace('451', 'dört yüz elli bir')]), i: [['@0:naz', 'isaret', 'panel:snc/naz'], ['@0:mods', 'isaret', 'panel:dosya/mods'], ...IS('@0:eskisini', 'dosya/mods/' + ESKI)]},
    'k5-yeni': {c: ['Sunucu sekmesinde mods klasöründen Mappet’i kopyala.'], i: [['@0', 'isaret', 'panel:snc/sunucu'], ['@0:mods', 'isaret', 'panel:dosya/mods'], ...IS('@0:mappet', 'dosya/' + UC[0])]},
    'k5-son': {c: ['Üç mod da aynı. Naz’ın sekmesinden bağlan.'], i: IS('@0:bağlan', 'snc/baslat')},
    's5-goster': {gosteri: true, kurulum: K5, ortam: O, panel: 'sunucu', duzen: 'oyun', c: [
      ['Naz olarak bağlanıyorum. Metamorph eksikmiş.', null, 0.3], ['Sunucudan kopyalayıp Naz’ın mods klasörüne koyuyorum.', null, 1.6], ['Bir daha bağlanıyorum. Bu kez Mappet sürümü farklı.', null, 0.3], ['Eskisini siliyorum, sunucudakini kopyalıyorum.', null, 2.4], ['Bağlanıyorum. Naz içeride!', null, 0.3],
    ], i: [...BAS('@0', 'snc/naz'), ...BAS('@0:bağlanıyorum', 'snc/baslat'), ...BAS('@1', ...NAZA(META, 'dosya/mods')), ...BAS('@2', 'snc/baslat'), ...BAS('@3', 'dosya/mods/' + ESKI, 'snc/sil', ...NAZA(MAPPET, 'dosya/mods')), ...BAS('@4', 'snc/baslat')]},
    // ---- 6. Soru ----
    's6-dogru': {c: ['Evet! Kendi dünyanda hem oyun hem sunucu sensin, üstelik yetkilisin. Sunucuda ekran yok, oyuncu da op değil.']},
    's6-yavas': {c: ['Yavaş sunucu geç çalışır, ama satır atlamaz. OptiFine sunucuda neden yüklenmemişti, bir hatırla.']},
    's6-java': {c: ['Aynı script dosyası iki tarafta da çalışır. Kod değişmediyse, çevresinde ne değişti?']},
    's6-ipucu': {c: ['Mutfakla lokantayı düşün. Sunucuda olmayan nedir, yetkisi olmayan kimdir?']},
    // ---- 7. Yolluk ----
    's7-dogru': {c: ['Naz’a da üç ekmek geldi! Bunu sen gördün, oyuncun değil. Yetkisiz denemenin işi bu.'], i: [['@0', 'kutla', 'oyun']]},
    's7-ayni': {c: ['Sana üç ekmek geldi, Naz’a gelmedi. Komut onun adına yazılıyor, onun izni yok. Bu satırı giveItem ile değiştir.'], i: [['@0:satırı', 'fare', '5:p']]},
    's7-ad': {c: ['Ad değişti, ama komutu yazan hâlâ Naz. Onun izni yok. Ekmeği komutsuz ver, giveItem ile.'], i: [['@0:komutu', 'fare', '$yer']]},
    's7-op': {c: ['Naz’a op vermek çok tehlikeli. Arada bir hata çıkarsa op kalır. Komutları sil, ekmeği giveItem ile ver.'], i: [['@0:komutları', 'fare', '$yer']]},
    's7-esya': {c: ['giveItem yazı değil, hazır bir eşya ister. Eşyayı mappet.createItem hazırlar, onu içine koy.'], i: [['@0:içine', 'fare', '$yer']]},
    's7-disari': {c: ['Üç sayısı dışarıda kalmış. Onu createItem parantezinin içine al, ekmeğin adından sonra.'], i: [['@0:içine', 'fare', '$yer']]},
    's7-nereden': {c: ['createItem emri mappet kutusunun içinde. Başına mappet yaz, bir nokta koy.'], i: [['@0:başına', 'fare', '$yer']]},
    's7-bir': {c: ['Naz’a ekmek geldi, ama bir tane! Adın arkasına virgül koy, üç yaz.'], i: [['@0:arkasına', 'fare', '$yer']]},
    's7-alti': {c: ['Sana altı ekmek geldi, eski satır da çalışıyor. executeCommand satırını sil.'], i: [['@0:satırını', 'fare', '$yer']]},
    's7-vermedi': {c: ['Eşyayı hazırladın, ama kimseye vermedin. Onu giveItem parantezinin içine al.'], i: [['@0:içine', 'fare', '$yer']]},
    's7-id': {c: ['Kimseye ekmek gelmedi. Eşyanın adına bak, minecraft:bread olmalı.'], i: [['@0:adına', 'fare', '$yer']]},
    's7-sildi': {c: ['Ekmeği veren satır gitmiş. giveItem ile yeni bir satır yaz.'], i: [['@0:satır', 'fare', 'editor']]},
    's7-mesaj': {c: ['Ekmek tamam! Ama yolluğun hazır mesajı gitmiş. O satırı geri koy.'], i: [['@0:satırı', 'fare', 'editor']]},
    's7-genel': {c: ['Daha olmadı. Naz’a üç ekmek ve mesaj, ikisi birden gitmeli. Ekmeği komutsuz ver.'], i: [['@0:ekmeği', 'fare', 'editor']]},
    's7-ipucu': {c: ['Değişecek tek satır var, beşincisi. Komut yazdırmak yerine, eşyayı script kendisi versin.'], i: [['@0:beşincisi', 'isaret', '5:p']]},
    's7-ipucu2': {c: ['İç içe iki emir. Dışta giveItem, içinde mappet.createItem. Onun içinde de ekmeğin adı ve üç.'], i: [['@0:dışta', 'etiket', '5:p', 'p.giveItem( eşya );', 'sari', '@0+900']]},
    's7-goster': {gosteri: true, kod: B7, ortam: {op: false, ad: 'Naz'}, duzen: 'esit', c: [
      ['Komut satırını değiştiriyorum. Eşyayı mappet.createItem hazırlıyor, giveItem veriyor.', null, 0.6], ['Naz olarak çalıştırıyorum. Üç ekmek de geldi, mesaj da!', null, 0.3],
    ], i: [['@0:değiştiriyorum', 'degistir', 5, GIVE, VER], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:mesaj', 'fare', 'sohbet']]},
    // ---- 8. On madde ----
    's8-dogru': {c: ['On maddenin onu da geçti, üstelik Naz hâlâ op değil! Kolu yalnız yetkisiz hesap yakalayabilirdi.'], i: [KUT]},
    's8-state': {c: ['Demirci, sunucunun defterinde demirci_acik değerini arıyor, bulamıyor. Konsoldan o satırı yaz.'], i: KOMUT('@0:konsoldan', STATE)},
    's8-dalga': {c: ['Konsol bu adda bir oyuncu bulamadı. Demircinin değeri oyuncuda değil, sunucuda durur. Ad yerine dalga işareti koy.'], i: KOMUT('@0:dalga', STATE)},
    's8-deger': {c: ['Deftere yazdın, ama demirci_acik bir değil. Adı ve değeri aynen yaz. Aralarında bir boşluk olsun.'], i: KOMUT('@0:aynen', STATE)},
    's8-defter': {c: ['Bütün defter gelmiş, deneme puanların da içinde. Baştan kur, yalnız gereken satırı konsoldan yaz.'], i: IS('@0:baştan', 'bastan')},
    's8-ezilir': {c: ['Sunucu açıkken defter dosyasına dokunma, kapanırken üstüne yazar. Değeri konsoldan yaz.'], i: KOMUT('@0:konsoldan', STATE)},
    's8-ses': {c: ['Örs hâlâ sessiz, ses dosyası sunucuya gelmemiş. Eski dünyandan kopyala, world, mappet, audio içine yapıştır.'], i: IS('@0:eski', 'snc/tek-oyunculu')},
    's8-sesyer': {c: ['Ses sunucuya geldi, ama yanlış klasörde. Mappet onu yalnız world, mappet, audio içinde arar. Sil, oraya yapıştır.'], i: IS('@0:sil', 'snc/sil')},
    's8-ayar': {c: ['Demirci konuşuyor, örs çalıyor! Kol ve kapı kaldı. İkisi de server.properties dosyasında.'], i: IS('@0:dosyasında', 'dosya/server.properties')},
    's8-kol': {c: ['Komut bloğunun satırı tamam. Naz’ın kolu için, aynı dosyada spawn-protection sıfır olmalı.'], i: IS('@0:dosyada', 'dosya/server.properties')},
    's8-blok': {c: ['Koruma kapalı, kol tamam. Aynı dosyada enable-command-block da true olmalı.'], i: IS('@0:dosyada', 'dosya/server.properties')},
    's8-eski': {c: ['Dosyadaki iki satır da doğru. Ama sunucu onları açılırken okur. Durdur ve yeniden başlat.'], i: IS('@0:durdur', 'snc/durdur')},
    's8-op': {c: ['Naz’a op verince kol çalışır, ama öteki oyuncularda yine çalışmaz. deop Naz yaz, sorunu ayar dosyasında çöz.'].map((x) => [x, x.replace('deop', 'di op')]), i: KOMUT('@0:naz#2', 'deop Naz')},
    's8-kapali': {c: ['Sunucu şimdi kapalı. Dosyaları düzeltebilirsin, ama konsol komut almaz. İşin bitince yeniden başlat.'], i: IS('@0:başlat', 'snc/baslat')},
    'k8-ses': {c: ['Örs sesinden başla. Tek oyunculu sekmesinde world, mappet, audio içine gir, dosyayı kopyala.'], i: [['@0:tek', 'isaret', 'panel:snc/tek-oyunculu'], ...ORSU.map((x) => ['@0:world', 'isaret', 'panel:' + x]), ['@0:kopyala', 'fare', 'panel:snc/kopyala']]},
    'k8-sesyap': {c: ['Kopyaladın. Sunucu sekmesinde de world, mappet, audio içine gir ve yapıştır.'], i: [['@0:sunucu', 'isaret', 'panel:snc/sunucu'], ...ORS.map((x) => ['@0:world', 'isaret', 'panel:' + x]), ['@0:yapıştır', 'fare', 'panel:snc/yapistir']]},
    'k8-state': {c: ['Sıra demircide. Sunucu açıkken konsola yaz. mp state set, dalga, demirci_acik, bir.'], i: KOMUT('@0:konsola', STATE)},
    'k8-dosya': {c: ['Kol ve kapı için server.properties dosyasını seç. Sunucu klasörünün en dışında.'], i: [['@0:dışında', 'isaret', 'panel:yol/'], ...IS('@0:dosyasını', 'dosya/server.properties')]},
    'k8-yaz': {c: ['İki satır değişecek. enable-command-block true, spawn-protection sıfır. Sonra kaydet.'], i: [['@0:satır', 'fare', 'panel:snc/yazi'], ['@0:satır', 'etiket', 'panel:snc/yazi', '=true ve =0', 'sari', '@0+900'], ['@0:kaydet', 'isaret', 'panel:snc/kaydet']]},
    's8-goster': {gosteri: true, kurulum: K8, ortam: O, panel: 'sunucu', duzen: 'oyun', c: [
      ['Örs sesini eski dünyadan kopyalıyorum.', null, 1.6], ['Sunucuda aynı klasöre yapıştırıyorum.', null, 1.6], ['Ayar dosyasında iki satırı düzeltip kaydediyorum.', null, 0.6], ['Demirci için deftere tek satır yazıyorum.', null, 1.6], ['Durdurup başlatıyorum. Dört sorun da bitti!', null, 0.3],
    ], i: [...BAS('@0', 'snc/tek-oyunculu', ...ORSU, 'snc/kopyala'), ...BAS('@1', 'snc/sunucu', ...ORS, 'snc/yapistir'), ...BAS('@2', 'yol/', 'dosya/server.properties', 'snc/duzenle'), ['@2:düzeltip', 'panelsec', 'snc/yazi', PROP(true, 0)], ...BAS('@2:kaydediyorum', 'snc/kaydet'), ...KN('@3', STATE), ...BAS('@4', 'snc/durdur'), ...BAS('@4:başlatıyorum', 'snc/baslat')]},
    's9-dogru': {c: ['Kendi sunucun da ayakta! O on maddelik listeyi sakla, her yayından önce işine yarar.'], i: [['@0', 'kutla', 'metin']]},
  },
  dene: {
    1: [
      ['k-ekran', [...b('kapat'), IPU]], ['s-kapali', [...b('sunucu'), ...KNS('list')]], ['k1-basla', [IPU]], ['s1-iki', b('snc/baslat')], ['k1-sekme', [IPU]], ['k1-kopyala', [...b('snc/indirilenler'), IPU]], ['k1-mods', [...b('dosya/' + MCLIB, 'snc/kopyala'), IPU]], ['s1-yer', b('snc/sunucu', 'snc/yapistir')],
      ['k-yapistir', [...b('snc/sil', ...INDIRT(MCLIB).slice(0, -1)), IPU]], ['s1-metamorph', b('snc/yapistir')], ['s1-surum', b(...INDIRT(META10))], ['k1-sil', [IPU]], ['s1-optifine', b('snc/sil', ...INDIRT(OPTI))], ['s1-mclib', [...BSN, ...b(...INDIRT(META))]], ['s1-mappetyok', b('dosya/mods/' + MAPPET, 'snc/sil')],
      ['s1-yeniden', [...BSN, ...b(...INDIRT(MCLIB), ...INDIRT(META))]], ['k1-yeniden', [IPU]], ['s1-eula', b('snc/baslat')], ['k1-eula', [IPU]], ['k1-duzenle', [...b('yol/', 'dosya/eula.txt'), IPU]], ['k1-true', [...b('snc/duzenle'), IPU]], ['s1-evet', [yaz('snc/yazi', 'eula=evet'), ...b('snc/kaydet')]], ['s1-eulayok', b('snc/sil')],
      ['s1-baslat', [...b('snc/baslat', 'dosya/eula.txt'), ...KAYDET('eula=true')]], ['k1-son', [IPU]], ['s1-dogru', b('snc/baslat')],
    ],
    2: [
      ['k-ekran', [...b('kapat'), IPU]], ['k2-oku', [...b('sunucu'), IPU]], ['s2-bos', b('snc/baslat')], ['k2-sekme', [...b('snc/indirilenler', 'dosya/anahtar.txt'), IPU]], ['k2-duzenle', [...b('snc/sunucu', 'dosya/config', 'dosya/' + LISANS), IPU]], ['k2-yaz', [...b('snc/duzenle'), IPU]], ['s2-adres', [yaz('snc/yazi', LYAZ('""', `"${ANAHTAR}"`)), ...b('snc/kaydet')]], ['s2-tirnaksiz', KAYDET(LYAZ(ANAHTAR))],
      ['s2-bozuk', KAYDET(LYAZ(`"${ANAHTAR}"`).slice(0, -2))], ['s2-yanlis', KAYDET(LYAZ('"DERS-ICIN"'))], ['s2-silindi', b('snc/sil')], ['s2-baslat', [...BSN, ...b('dosya/config', 'dosya/' + LISANS), ...KAYDET(LYAZ(`"${ANAHTAR}"`))]], ['k2-baslat', [IPU]], ['s2-dogru', b('snc/baslat')],
    ],
    3: [['s3-ipucu', [IPU]], ...[['metamorph', 2], ['guvenlik', 3], ['script', 1], ['blok', 2], ['bayrak', 1], ['lisans', 4], ['eula', 2], ['ors', 1]].map(([a, k], i) => ['s3-' + a, [['tasi', i + 1, k]]]), ['s3-dogru', [1, 2, 3, 4, 3, 2, 4, 3].map((k, i) => ['tasi', i + 1, k])]],
    4: [
      ['k-ekran', [...b('kapat'), IPU]], ['k4-dosya', [...b('sunucu'), IPU]], ['s-komut', KNS('owner Kaptan')], ['s4-opad', KNS('op')], ['s4-harf', KNS('op kaptan')], ['s4-baska', KNS('deop kaptan', 'op Naz')], ['s4-fazla', KNS('op Kaptan')], ['s4-sahipyanlis', KNS('deop Naz', OWNER + 'Naz')], ['s4-ayar', KNS(OWNER + 'Kaptan')],
      ['k4-duzenle', [...b('dosya/server.properties'), IPU]], ['k4-yaz', [...b('snc/duzenle'), IPU]], ['s4-ayaryanlis', [yaz('snc/yazi', PROP('evet')), ...b('snc/kaydet')]], ['s4-eski', KAYDET(PROP(true))], ['k-durdur', [IPU]], ['s4-kapali', b('snc/durdur')], ['k-baslat', [IPU]], ['s-kapali', KNS(OPKAPTAN)],
      ['s4-op', [...BSN, ...b('dosya/server.properties'), ...KAYDET(PROP(true)), ...b('snc/durdur', 'snc/baslat')]], ['k4-op', [IPU]], ['s4-sahip', KNS(OPKAPTAN)], ['k4-sahip', [IPU]], ['s4-dogru', KNS(OWNER + 'Kaptan')],
    ],
    5: [
      ['k-ekran', [...b('kapat'), IPU]], ['k5-sekme', [...b('sunucu'), IPU]], ['k5-bagla', [...b('snc/naz'), IPU]], ['s5-metamorph', b('snc/baslat')], ['k5-kopya', [IPU]], ['k5-yapistir', [...b(...NAZA(META).slice(0, -2)), IPU]], ['s5-yer', b('snc/naz', 'snc/yapistir')], ['s5-yeniden', b('snc/sil', ...NAZA(META, 'dosya/mods'))], ['s5-surum', b('snc/baslat')], ['k5-sil', [IPU]],
      ['s5-cift', b(...NAZA(MAPPET, 'dosya/mods'))], ['s5-hazir', b('dosya/mods/' + ESKI, 'snc/sil')], ['k5-son', [IPU]], ['s5-mappetyok', b('dosya/mods/' + MAPPET, 'snc/sil')], ['k5-yeni', [IPU]], ['s5-mclib', b('dosya/mods/' + MCLIB, 'snc/sil')], ['s5-lisans', b(...TASI('sunucu', ['dosya/config', 'dosya/' + LISANS], 'naz'))], ['s5-silindi', [...BSN, ...b('dosya/mods', 'dosya/' + UC[0], 'snc/sil')]], ['k-kapali', [...BSN, ...b('snc/durdur')]],
      ['s5-dogru', [...BSN, ...b(...NAZA(META, 'dosya/mods'), 'dosya/mods/' + ESKI, 'snc/sil', ...NAZA(MAPPET, 'dosya/mods'), 'snc/baslat')]],
    ],
    6: [['s6-ipucu', [IPU]], ['s6-yavas', 1], ['s6-java', 2], ['s6-dogru', 0]],
    7: [
      ['s7-ayni', [['calistir']]], ['s7-ipucu', [IPU]], ['s7-ipucu2', [IPU]], ['s7-ad', K7('p.executeCommand("/give " + p.getName() + " minecraft:bread 3");', YOL)], ['s7-op', K7('c.executeCommand("/op " + p.getName());', GIVE, 'c.executeCommand("/deop " + p.getName());', YOL)], ['s7-esya', K7('p.giveItem("minecraft:bread", 3);', YOL)], ['s7-disari', K7('p.giveItem(mappet.createItem("minecraft:bread"), 3);', YOL)], ['s7-nereden', K7('p.giveItem(c.createItem("minecraft:bread", 3));', YOL)],
      ['s7-bir', K7('p.giveItem(mappet.createItem("minecraft:bread"));', YOL)], ['s7-alti', K7(VER, GIVE, YOL)], ['s7-vermedi', K7('mappet.createItem("minecraft:bread", 3);', YOL)], ['s7-id', K7('p.giveItem(mappet.createItem("minecraft:ekmek", 3));', YOL)], ['s7-sildi', K7(YOL)], ['s7-mesaj', K7(VER)], ['s7-dogru', K7(VER, YOL)],
    ],
    8: [
      ['k-ekran', [...b('kapat'), IPU]], ['k8-ses', [...b('sunucu'), IPU]], ['s-komut', KNS('state set demirci_acik 1')], ['s8-state', KNS('list')], ['k8-sesyap', [...b('snc/tek-oyunculu', ...ORSU, 'snc/kopyala'), IPU]], ['s8-sesyer', b('snc/sunucu', 'snc/yapistir')], ['k8-state', [...b('snc/sil', 'snc/tek-oyunculu', ...ORSU, 'snc/kopyala', 'snc/sunucu', ...ORS, 'snc/yapistir'), IPU]],
      ['s8-dalga', KNS('mp state set Naz demirci_acik 1')], ['s8-deger', KNS('mp state set ~ demirci_acik 0')], ['s8-ayar', KNS(STATE)], ['k8-dosya', [IPU]], ['k4-duzenle', [...b('yol/', 'dosya/server.properties'), IPU]], ['k8-yaz', [...b('snc/duzenle'), IPU]], ['s8-kol', [yaz('snc/yazi', PROP(true)), ...b('snc/kaydet')]], ['s8-blok', KAYDET(PROP(false, 0))], ['s8-eski', KAYDET(PROP(true, 0))],
      ['k-durdur', [IPU]], ['s8-op', KNS('op Naz')], ['s8-kapali', [...KNS('deop Naz'), ...b('snc/durdur')]], ['k-baslat', [IPU]], ['s-kapali', KNS('list')],
      ['s8-ses', [...BSN, ...KNS(STATE)]], ['s8-ezilir', [...BSN, ...b('snc/tek-oyunculu', 'dosya/world', 'dosya/world/mappet', 'dosya/world/mappet/states.json', 'snc/kopyala', 'snc/sunucu', 'dosya/world', 'dosya/world/mappet', 'snc/yapistir', 'snc/uzerine')]],
      ['s8-defter', [...BSN, ...b('snc/durdur', 'snc/tek-oyunculu', 'dosya/world', 'dosya/world/mappet', 'dosya/world/mappet/states.json', 'snc/kopyala', 'snc/sunucu', 'dosya/world', 'dosya/world/mappet', 'snc/yapistir', 'snc/uzerine', 'snc/baslat')]],
      ['s8-dogru', [...BSN, ...b('snc/tek-oyunculu', ...ORSU, 'snc/kopyala', 'snc/sunucu', ...ORS, 'snc/yapistir', 'yol/', 'dosya/server.properties'), ...KAYDET(PROP(true, 0)), ...KNS(STATE), ...b('snc/durdur', 'snc/baslat')]],
    ],
  },
}));
