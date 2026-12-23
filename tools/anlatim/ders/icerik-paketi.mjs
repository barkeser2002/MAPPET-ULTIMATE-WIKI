// 119. ders: içerik paketi. Tür seçerek paketleme, kolide olmayanlar, boş dünyaya kurma, bağımlılık listesi, ad çakışması, kurulum scripti. Sahne: taşınma günü ve ada. Biçim: ../OKU.md (panel adımları)
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const TEK = (h) => new RegExp(`(?<![\\p{L}\\p{N}_])${h}(?![\\p{L}\\p{N}_])`, 'gu');
const SOZ = [['mp', 'em pi'], ['NPC', 'en pi si'], ['overwrite', 'ovırrayt'], ['import', 'import'], ['export', 'eksport'], ['has', 'hez'], ['state', 'steyt'], ['crafting', 'kraftin'], ['quests', 'kuests'], ['dialogues', 'dayılogs'], ['npcs', 'en pi siz'], ['scripts', 'skripts'], ['info', 'info'], ['ogg', 'o ge ge'], ['balikci', 'balıkçı'], ['hosgeldin', 'hoş geldin']].map(([a, b]) => [TEK(a), b]);
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kurulumlar (adımların başıyla birebir) ----
const F = (...ic) => ['function main(c)', '{', ...ic.map((x) => (x ? '    ' + x : x)), '}'], M = (l) => l.join('\n') + '\n', IC = (l) => Object.fromEntries(Object.entries(l).map(([yol, ic]) => [yol, {ic, gun: 'dün'}]));
const MOD = Object.fromEntries(['mappet', 'mclib', 'metamorph'].map((x) => [`mods/${x}-1.12.2.jar`, {boy: 1, gun: '1 Aralık'}])), DONE = '[Server thread/INFO]: Done (4.812s)! For help, type "help" or "?"', SNC = (dosya, konsol = []) => ({dosya: {...MOD, ...dosya}, konsol: [DONE, ...konsol], yedeksiz: true}), LEVEL = {'world/level.dat': {boy: 1, gun: 'bugün'}};
const GRV = (baslik, oyku, n, id, m) => ({baslik, oyku, iptal: true, aninda: false, gorunur: true, hedefler: [{tur: 'oldur', varlik: 'minecraft:zombie', n}], oduller: [{id, n: m}], kabul: [], red: [], bitti: []}), DIY = (metin, ses) => ({kapanir: true, kapanis: [], ana: 1, dugum: [{no: 1, tur: 'tepki', x: 0, y: 0, metin, ...(ses ? {ses} : {})}], bag: []});
const NPC = (ad, morph, ek) => ({durumlar: {default: {morph, yenilmez: true, ...ek, etkilesim: [{tur: 'script', siklik: 1, ad, fonksiyon: '', satirici: false, kod: ''}]}}}), USTA = (state, kapali, acik, ozne = 'c.getSubject()') => F(`var p = ${ozne},`, '    dunya = c.getServer().getStates();', '', `if (dunya.getNumber("${state}") !== 1)`, '{', `    p.send("${kapali}");`, '    return;', '}', '', `p.send(${acik});`);
const DEM = (acik) => USTA('demirci_acik', '§7Demirci: Ocak daha yanmıyor, sonra gel.', acik), D1 = DEM('"§eDemirci: Bana 5 demir getir."'), D2 = DEM('"§eDemirci: Bana " + dunya.getNumber("demirci_istek") + " demir getir."');
const DEMIR = GRV('Demir getir', 'Demirciye demir topla.', 3, 'iron_sword', 1), ORS = {baslik: 'Örs', eylem: '', tarif: [{baslik: 'Kova', girdi: [{id: 'iron_ingot', n: 3}], cikti: [{id: 'bucket', n: 1}]}]}, TURLER = ['npcs', 'dialogues', 'quests', 'crafting', 'scripts'];
const SET = (js) => ({'npcs/demirci.json': NPC('demirci', '{Name:"minecraft:villager"}'), 'dialogues/demirci.json': DIY('Ne istersin?', 'mp.sounds:ors'), 'quests/demir_getir.json': DEMIR, 'crafting/ors.json': ORS, 'scripts/demirci.js': M(js), 'scripts/demirci.json': {benzersiz: true}});
const MP = (l) => Object.fromEntries(Object.entries(l).map(([y, v]) => ['world/mappet/' + y, v])), YOLU = (l, ...y) => Object.fromEntries(y.map((x) => [x, l[x]])), PAKET = (ad, types, l, gun) => ({[`world/mappet-packs/${ad}.zip`]: {zip: {'pack.json': {format: 1, types}, ...l}, gun}});
const DS = SET(D1), KAYNAK = MP({...IC(YOLU(DS, 'quests/demir_getir.json', 'dialogues/demirci.json', 'npcs/demirci.json', 'crafting/ors.json', 'scripts/demirci.js', 'scripts/demirci.json')), ...IC({'factions/eski_deneme.json': {baslik: 'yarım kaldı'}, 'events/eski_deneme.json': {ana: null, dugum: [], bag: []}, 'states.json': {demirci_acik: 1, demirci_puan: 84}, 'settings.json': {player_login: 'demirci_selam'}, 'script_data/demirci.json': {son_siparis: 'kova'}}), 'audio/ors.ogg': {boy: 1, gun: 'dün'}});
const BOSKLASOR = {'world/mappet-packs': {klasor: true}}, GV = (ben, o) => ({ben, opler: [ben], acik: false, ...o});
const K1 = {scripts: {}, sunucu: {kaynak: SNC(KAYNAK)}}, K3 = {scripts: {}, quests: {}, guvenlik: GV('Kaptan', {onay: {}}), sunucu: {yeni: SNC({...BOSKLASOR, ...LEVEL}), kaynak: SNC({...KAYNAK, ...PAKET('demirci', TURLER, DS, 'bugün')})}};
const ICERI = (yeni, eski) => `${yeni} dosya içe aktarıldı; zaten olan ${eski} dosya korundu, 0 reddedildi; 0 script onay bekliyor ve yeniden yüklendi.`;
const K5 = {
  quests: {hosgeldin: GRV('Kasabaya hoş geldin', 'Belediyeye uğra, anahtarını al.', 1, 'bread', 6), demir_getir: DEMIR}, scripts: {demirci: M(D1)}, guvenlik: GV('Kaptan'),
  sunucu: {yeni: SNC({...LEVEL, ...PAKET('demirci', TURLER, {...SET(D2), 'quests/hosgeldin.json': GRV('Demirciye hoş geldin', 'Ocağın başına git.', 1, 'coal', 4)}, 'bugün'), ...MP(IC(YOLU(DS, 'npcs/demirci.json', 'dialogues/demirci.json', 'crafting/ors.json', 'scripts/demirci.json')))}, ['> mp pack import demirci', ICERI(3, 4)])},
};
export const KURULUM = {1: K1, 3: K3, 5: K5};
const O1 = {kontrol: ['sunucu']};
// ---- Gösteriler: limandaki balıkçı seti, boş ada ----
const BAL = (selam) => USTA('tekne_geldi', '§7Balıkçı: Teknem gelmedi, sonra uğra.', `"${selam}"`, 'c.getObject()'), B1 = BAL('§bBalıkçı: Hoş geldin! Bana 3 balık tut.'), B2 = BAL('§bBalıkçı: Ağım yırtıldı, ip getir.');
const BNPC = NPC('balikci', '{Name:"blockbuster.fred",Skin:"b.a:fred/skins/koylu.png"}', {bak: true}), BGRV = GRV('Balık tut', 'Balıkçıya üç balık götür.', 3, 'fishing_rod', 1), BDIY = DIY('Oltan var mı?'), BTUR = ['npcs', 'dialogues', 'quests', 'scripts'];
const BSET = (js) => ({'npcs/balikci.json': BNPC, 'dialogues/balikci.json': BDIY, 'quests/balik_tut.json': BGRV, 'scripts/balikci.js': M(js), 'scripts/balikci.json': {benzersiz: true}}), BS = BSET(B1), LIMAN = {...MP(IC({...BS, 'factions/korsan_taslak.json': {baslik: 'yarım kaldı'}, 'states.json': {tekne_geldi: 1}}))}, BZIP = PAKET('balikci', BTUR, BS, 'bugün');
const ADA = (dosya, o) => ({scripts: {}, quests: {}, guvenlik: GV('Efe', {onay: {}}), sunucu: {ada: SNC({...BOSKLASOR, ...LEVEL, ...dosya}), liman: SNC({...LIMAN, ...BZIP})}, ...o});
const KSON = {scripts: {}, quests: {}, sunucu: {ada: SNC({...LEVEL, ...BZIP, ...MP(IC({'states.json': {tekne_geldi: 1}}))})}}, KLIMAN = {scripts: {}, sunucu: {liman: SNC(LIMAN)}}, KBOS = ADA({}), KEKSIK = {scripts: {balikci: M(B1)}, quests: {balik_tut: BGRV}, npcs: {balikci: BNPC}, canlilar: [{npc: 'balikci', x: 0.5, z: 4.6}], sunucu: {ada: SNC({...LEVEL, ...BZIP})}};
const KCAK = {quests: {karsilama: GRV('Adaya hoş geldin', 'Feneri bul, haritanı al.', 1, 'map', 1), balik_tut: BGRV}, scripts: {balikci: M(B1)}, guvenlik: GV('Efe'), sunucu: {ada: SNC({...LEVEL, ...PAKET('balikci', BTUR, {...BSET(B2), 'quests/karsilama.json': GRV('Balıkçıya hoş geldin', 'İskeleye gel.', 1, 'fish', 2)}, 'bugün'), ...MP(IC(YOLU(BS, 'npcs/balikci.json', 'dialogues/balikci.json', 'scripts/balikci.json')))})}};
// Ada: kum, deniz, iskele. x artı sol, x eksi sağ taraftır
const KUP = (ad, x1, y1, z1, x2, y2, z2) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([ad, x, y, z]); return l; };
const ISKELE = [...KUP('sand', -9, 63, 2, 10, 63, 7), ...KUP('water', -9, 63, 8, 10, 63, 18), ...KUP('planks', 0, 63, 7, 1, 63, 14), ...[[-1, 9], [2, 9], [-1, 13], [2, 13]].flatMap(([x, z]) => [['log', x, 63, z], ['log', x, 64, z]])], TEKNE = [...KUP('planks', 4, 64, 11, 7, 64, 12), ['fence', 5, 65, 12], ['fence', 5, 66, 12], ['fence', 5, 67, 12], ...KUP('wool', 6, 66, 12, 7, 67, 12)];
const OA = (o = {}, bloklar = ISKELE) => ({kontrol: ['sunucu', 'npc', 'sohbet'], varliklar: [], bloklar, ...o}), OSON = OA({}, [...ISKELE, ...TEKNE]), OEK = OA({defterGoster: true});
// ---- Tahta ----
const OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 4, bak: [[0, 0.5, 0.6, 0, 1]], ...o}), B = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), ALT = (l, y = 890, punto = 110) => l.map(([yazi, r, an, son]) => B(0, 1920, y, yazi, punto, r, an, son));
const KUTU = (x, y, boy, ad, r, an, deger, son) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger: deger.map(([z, v]) => [z, v.padStart(3 + v.length / 2).padEnd(6)]), ...(son ? {gizle: son} : {})}), KAGIT = (x, y, w, baslik, isler, an, son) => ({t: 'kagit', x, y, w, baslik, gir: an, goster: an, ...(son ? {gizle: son} : {}), isler});
const KIM = (ad, x, z, o) => ({tur: 'villager', ad, x, z, yon: 180, ...o}), TABELA = (...l) => l.map(([ad, x, y, z, o]) => ({tur: 'chicken', ad, x: x + 0.5, y, z: z + 0.5, yon: 180, ...o}));
const ODA = [...KUP('air', -10, 64, 1, 10, 70, 12), ...KUP('planks', -5, 63, 5, 6, 63, 10), ...KUP('planks', -5, 64, 10, 6, 67, 10), ...KUP('log', -5, 64, 6, -5, 67, 9), ...KUP('log', 6, 64, 6, 6, 67, 9)], LAMBA = [['glowstone', 3, 66, 10], ['glowstone', -2, 66, 10]];
const YAKIN = {bak: [[0, 0.5, 2.3, 0, 4]]}, ESYA = {kitap: KUP('bookshelf', 4, 64, 9, 5, 65, 9), tabak: KUP('crafting_table', 1, 64, 9, 2, 64, 9), giysi: KUP('wool', -2, 64, 9, -2, 65, 9).map((b) => [...b, 14])}, SOK = (l) => l.map(([, ...y]) => ['air', ...y.slice(0, 3)]), KOLI = (...l) => l.map((x) => ['chest', x, 64, 6]);
// ---- Kurulumun JSON yazısındaki yerler ----
const TIR = '(?:[^"\\\\]|\\\\.)*', SON_ = (y) => `${y}${TIR}"\\]`, KAPALI = '"Sunucu kapa(?:ndı\\.|lı: konsol[^"]*)"\\]', KOMUTSUZ = '(?:' + SON_('Bu kopyadaki konsol şunları bilir') + '|' + SON_('Kullanım: /?mp ') + ')', YOKPAKET = SON_('diye bir paket yok'), ADSIZ = SON_('adlı script dosyası yok');
/** Konsola yazılan son komut y ile başlıyor */
const SONK = (y, ek = TIR) => `"> (?:/)?${y}${ek}"(?:,"(?!> )${TIR}")*\\]`;
const YENIZIP = (yol) => `"yeni":\\{"dosya":\\{(?:(?!"kaynak":\\{).)*"${yol}demirci\\.zip":\\{"zip"`, ALINDI = '"scripts":\\{"demirci":', ONAYLI = '"onay":\\{"demirci":', SURUM2 = `"scripts":\\{"demirci":"${TIR}demirci_istek`, ONAY2 = `"onay":\\{"demirci":"${TIR}demirci_istek`, YENIAD = '"kasaba_hosgeldin":\\{';
const BASILI = (yol) => ({panel: `${yol}"][aria-pressed="true"][data-p="${yol}`});
// ---- Kısa yollar ----
const IS = (z, yol) => [[z, 'fare', 'panel:' + yol], [z, 'isaret', 'panel:' + yol]], KUT = ['@0', 'kutla', 'oyun'], ACIK = {acik: true}, SON = {kod: '^$'}, BAS = (z, ...l) => l.map((x) => [z, 'panelbas', x]);
const GEC = (z) => [[z, 'panelkapat'], [z + '+14', 'panelbas', 'panelAc']], KOMUT = (z, yazi) => [[z, 'fare', 'panel:snc/komut'], [z, 'etiket', 'panel:snc/komut', yazi, 'sari', '@0+900']], KN = (z, yazi) => [[z, 'panelyaz', 'snc/komut', yazi], [z, 'panelbas', 'snc/gonder']];
const GENEL = [{kod: KAPALI, ad: 'k-kapali', iyi: true}, {kod: KOMUTSUZ, ad: 's-komut'}];
const EX = 'mp pack export ', IM = 'mp pack import ', AP = 'mp security approve ', TUM = TURLER.join(' '), PK = 'dosya/world/mappet-packs', DEMZIP = PK + '/demirci.zip', WM = ['dosya/world', 'dosya/world/mappet'];
const b = (...l) => l.map((x) => ['bas', x]), yaz = (p, m) => ['yaz', p, m], KNS = (...l) => l.flatMap((x) => [yaz('snc/komut', x), ['bas', 'snc/gonder']]), IPU = ['ipucu'], BSN = ['bas', 'bastan'], AC = ['bas', 'panelAc'];
// ---- 7: kurulum scripti ----
const DEFTER = 'var defter = c.getServer().getStates();', B7 = F(DEFTER, '', '// başlangıç değerleri'), GEZ7 = ['for (var ad in ILK)', '{', '    if (!defter.has(ad)) defter.setNumber(ad, ILK[ad]);', '}'], TAB7 = ['var ILK = { demirci_acik: 1, demirci_istek: 5 },', '    SURUM = 2;'], SUR7 = 'defter.setNumber("demirci_surum", SURUM);', LOG7 = 'mappet.getLogger().info("Demirci kuruldu, sürüm " + SURUM);';
const C7 = [...TAB7, '', ...F(DEFTER, '', ...GEZ7, '', SUR7, LOG7)], KON = {tetik: 'konsol', taze: 'kod', defterGoster: true, sunucuDefter: {tekne_geldi: 0}}, O7 = {scriptAd: 'demirci_kur', defterGoster: true, sunucuDefter: {demirci_istek: 8, demirci_surum: 1}};
const TEK7 = (...son) => F(DEFTER, '', 'if (!defter.getNumber("tekne_geldi"))', '{', '    defter.setNumber("tekne_geldi", 1);', '}', ...son), TEK8 = TEK7('', 'c.getSubject().send("Balıkçı kuruldu");').map((x) => x.replace('!defter.getNumber', '!defter.has'));
export const KONTROL = {7: [B7, C7]};
const S7 = 'defter.setNumber("demirci_surum", 2);', L7 = 'mappet.getLogger().info("Demirci kuruldu, sürüm 2");', YOK7 = (ad, n, s = `!defter.has("${ad}")`) => `if (${s}) defter.setNumber("${ad}", ${n});`, A7 = YOK7('demirci_acik', 1), I7 = YOK7('demirci_istek', 5), KUR7 = (...l) => F(DEFTER, '', ...l);

export default ders(oku({
  slug: 'icerik-paketi', no: 119, seviye: 'zor', baslik: 'İçerik paketi',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kurulum: KSON, ortam: OSON, duzen: 'oyun', on: 0.8, art: 1.2, c: [
      'Bu ada bomboş. Balıkçısı yok, görevi yok, konuşması yok.',
      ['Sunucunun konsoluna tek satır yazıyorum.', null, 0.2],
      ['Beş dosya birden geldi! Balıkçıyı çağırıp tıklıyorum.', null, 0.4],
      ['İşte, konuşuyor. Bütün bir set, tek kutuyla başka dünyaya taşındı.', null, 0.6],
    ], i: [...BAS('@1:konsoluna', 'sunucu'), ...KN('@1:yazıyorum', IM + 'balikci'), ['@2:balıkçıyı', 'panelkapat'], ['@2:balıkçıyı+10', 'sohbetyaz', '/mp npc summon balikci default 0.5 64 4.6'], ...BAS('@3-6', 'npc/balikci'), ['@3:bütün', 'fare', 'sohbet'], ['@3:başka', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: KLIMAN, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Setin senin dünyanda çalışıyor. Arkadaşın da kendi dünyasında istiyor. Dosya dosya mı taşıyacaksın?',
      'Bugün hepsini tek kutuya koyacak, boş bir dünyaya kuracaksın. Eksik kalanı bulacak, kurulumu da bir scripte yaptıracaksın.',
    ], perde: {gorsel: GIRIS(119, 'Zor', 'İçerik paketi', [['Seti tek kutuya koymak', '@1:tek'], ['Boş dünyaya kurmak', '@1:boş'], ['Eksik kalanı bulmak', '@1:eksik'], ['Kurulumu scripte yaptırmak', '@1:kurulumu']])}},
    // ---- 1: koli ----
    {ad: 'koli', kisim: 'anlat', bolum: 'Taşınma günü', gosteri: true, adim: 1, kurulum: KLIMAN, ortam: O1, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Taşınıyorsun. Kitapları, tabakları, giysileri kolilere koyarsın.',
      'Musluğun ayarı, komşunun adı, kapının hangi tarafa açıldığı ise hiçbir koliye girmez.',
      'Bunu önceden bilmezsen, yeni evde ilk gece karanlıkta kalırsın.',
      'Mappet’in kolisi içerik paketi. Görevler, diyaloglar, NPC’ler ve scriptler, tek komutla tek bir zip dosyası olur.',
    ], perde: {gorsel: [
      OYUN(210, 40, 1500, 800, 'Eski ev', {...YAKIN, gizle: '@2-6', ek: [[0, [...ODA, ...LAMBA, ...ESYA.kitap, ...ESYA.tabak, ...ESYA.giysi, ['cauldron', -4, 64, 9]]], ['@0:kitapları', [...SOK(ESYA.kitap), ...KOLI(4)]], ['@0:tabakları', [...SOK(ESYA.tabak), ...KOLI(2)]], ['@0:giysileri', [...SOK(ESYA.giysi), ...KOLI(-2)]]],
        canlilar: [KIM('Sen', 0.5, 6.4, {yol: [[4, 0.5, 6.4], ['@0:kitapları', 4.4, 7.8], ['@0:tabakları', 2, 7.8], ['@0:giysileri', -1.4, 7.8], ['@0!', -1.4, 7.8], ['@1:ayarı', -3.4, 7.4], ['@1:komşunun', -3.4, 7.4], ['@1:kapının', 0.5, 7]]}), KIM('Komşu', -7, 5, {bas: '@1:komşunun', yol: [['@1:komşunun', -7, 5], ['@1:kapının', -3.6, 5.6]]})]}),
      OYUN(210, 40, 1500, 800, 'Yeni ev', {...YAKIN, goster: '@2-6', gizle: '@3-6', saat: 18000, ek: [[0, [...ODA, ...KOLI(4, 2, -2)]]], canlilar: [KIM('Sen', 0.5, 7.4, {unlem: '@2:karanlıkta', yol: [['@2', 0.5, 7.4], ['@2:yeni', 3, 7.8], ['@2:gece', -1, 7.6], ['@2:karanlıkta', 0.5, 6.4]]})]}),
      ...ALT([['Bunların hepsi koliye girer', 'yesil', '@0:kolilere', '@1-4'], ['Musluğun ayarı: evde kalır', 'pembe', '@1', '@1:komşunun-4'], ['Komşunun adı: evde kalır', 'pembe', '@1:komşunun', '@1:kapının-4'], ['Kapının yönü: evde kalır', 'pembe', '@1:kapının', '@1:hiçbir-4'], ['Bunlar hiçbir koliye girmez', 'pembe', '@1:hiçbir', '@2-6'], ['Lambanın düğmesi neredeydi?', 'turuncu', '@2:yeni', '@3-6']]),
      ...[['Görevler', '@3:görevler', 'mavi'], ['Diyaloglar', '@3:diyaloglar', 'yesil'], ['NPC’ler', '@3:npc', 'turuncu'], ['Scriptler', '@3:scriptler', 'mor']].map(([y, an, r], i) => B(160 + (i % 2) * 800, 800, 110 + (i >> 1) * 210, y, 120, r, an)), B(0, 1920, 330, 'İçerik paketi', 210, 'sari', '@3-2', '@3:görevler-6', {alt: 'Mappet’in kolisi', altAn: '@3+6'}), B(0, 1920, 610, 'balikci.zip', 190, 'sari', '@3:tek', undefined, {alt: 'içerik paketi', altAn: '@3:zip'}),
    ]}},
    {ad: 'paketle-yap', kisim: 'anlat', gosteri: true, adim: 1, kurulum: KLIMAN, ortam: O1, panel: 'sunucu', duzen: 'oyun', on: 0.5, art: 1, c: [
      'Bu, limandaki sunucum. Her türün kendi klasörü var. Görev, diyalog, NPC, script.',
      ['Konsola yazıyorum, balıkçıyı paketle. Şimdi zip dosyasını açıp içine bakalım.', null, 0.2],
      ['Korsan taslağım da girmiş! Tür yazmazsam, yarım kalan işlerim de kutuya giriyor.', null, 0.4],
      ['Bir daha, bu kez gereken türleri de yazıyorum. Taslak yok, temiz!', null, 0.3],
    ], i: [...BAS('@0:limandaki', WM[0]), ...BAS('@0:türün', WM[1]), ['@0:görev', 'fare', 'panel:dosya/world/mappet/quests'], ['@0:script', 'fare', 'panel:dosya/world/mappet/scripts'], ...KN('@1', EX + 'balikci'), ...BAS('@1:şimdi', 'snc/geri', PK, PK + '/balikci.zip', 'snc/ac'),
      ['@2', 'fare', 'panel:dosya/zip!factions'], ['@2', 'isaret', 'panel:dosya/zip!factions', '@2!'], ...KN('@3', EX + 'balikci ' + BTUR.join(' ')), ['@3:taslak', 'fare', 'panel:dosya/zip!scripts'], ['@3:temiz', 'kutla', 'panel:dosya/zip!scripts']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu sunucuda bir demirci seti var. Beş türü de demirci adıyla paketle.',
      'İki klasörde yarım kalmış denemeler duruyor. Klasörleri gez, onlar kutuya girmesin.',
    ], i: [['@0:demirci', 'fare', 'gorev'], ['@1:klasörleri', 'fare', 'panel:dosya/world'], ...KOMUT('@1:onlar', EX + 'demirci ...')]},
    // ---- 2: kolide olmayanlar ----
    {ad: 'nevar', bolum: 'Kolide ne yok?', gosteri: true, adim: 1, kurulum: KLIMAN, ortam: {...O1, sira: 2}, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Kutu, hazırladığın içeriği taşır. Dünyanda olup biteni ve ayarlarını taşımaz.',
      'Bu bilerek böyle. Arkadaşının kapıları, senin defterin yüzünden açılsın istemezsin.',
      'Ama en çok sorulan soru da buradan çıkar. Bende çalışıyor, onda neden çalışmıyor?',
      'Cevap çoğu zaman bir state satırıdır. Onu geçen ay elle yazdın, yeni dünyada öyle bir satır yok.',
    ], perde: {gorsel: [
      B(0, 1920, 220, 'Hazırladığın içerik', 140, 'yesil', '@0-6', '@1-4', {alt: 'taşınır', altAn: '@0:taşır'}), B(0, 1920, 590, 'Olup bitenler ve ayarlar', 140, 'pembe', '@0:dünyanda', '@1-4', {alt: 'taşınmaz', altAn: '@0:taşımaz'}),
      OYUN(310, 40, 1300, 780, 'Arkadaşının evi', {goster: '@1-4', gizle: '@2-4', ek: [[0, [...ODA, ...LAMBA, ...KUP('planks', -5, 64, 6, 6, 67, 6), ['iron_door', 0, 64, 6, 0], ['iron_door', 0, 65, 6, 0]]], ['@1:açılsın', [['iron_door', 0, 64, 6, 4], ['iron_door', 0, 65, 6, 4]]]], canlilar: [KIM('Arkadaşın', 3, 4.6, {unlem: '@1:açılsın'})]}),
      ...ALT([['Kapı kendi kendine açıldı!', 'turuncu', '@1:açılsın', '@2-4']], 870), B(0, 1920, 230, 'Bende çalışıyor', 160, 'yesil', '@2:bende', '@3-4'), B(0, 1920, 560, 'Onda neden çalışmıyor?', 160, 'pembe', '@2:onda', '@3-4'), B(0, 1920, 330, 'En çok sorulan soru', 160, 'sari', '@2+4', '@2:bende-6'),
      KUTU(300, 250, 520, 'tekne_geldi', 'yesil', '@3-2', [['@3:state', '1']]), KUTU(1100, 250, 520, 'tekne_geldi', 'pembe', '@3:yeni', [['@3:öyle', '?']]), B(200, 720, 100, 'Senin dünyan', 96, 'yesil', '@3-2'), B(1000, 720, 100, 'Yeni dünya', 96, 'pembe', '@3:yeni'),
    ]}},
    {ad: 'sira2', gorev: 2, duzen: 'soru', c: ['Sıra sende, sekiz parça var. Her birine sor. Bunu panelde ben mi hazırladım, yoksa o dünyanın kendi hâli mi?'], i: [['@0:sekiz', 'fare', 'parca-0'], ['@0:panelde', 'fare', 'kutu-0'], ['@0:yoksa', 'fare', 'kutu-1']]},
    // ---- 3: boş dünyaya kur ----
    {ad: 'kur-yap', bolum: 'Boş dünyaya kur', gosteri: true, adim: 3, kurulum: KBOS, ortam: O1, panel: 'sunucu', duzen: 'oyun', on: 0.5, art: 1, c: [
      'İki sunucum var. Limanda paket hazır, ada ise boş. Zip dosyasını limandan kopyalıyorum.',
      ['Adaya geçip paket klasörüne yapıştırıyorum.', null, 0.2],
      ['Sonra adanın konsoluna, içeri al diyorum. Beş dosya geldi, bir script de onay bekliyor.', null, 0.2],
      ['Dışarıdan gelen scripti açıp okuyorum. Zararsız, onaylıyorum.', null, 0.3],
      'Kurmak, bitti demek değildir. Şimdi bir de oyunda denemek gerekir.',
    ], i: [...BAS('@0:limanda', 'snc/liman'), ...BAS('@0:zip', WM[0], PK, PK + '/balikci.zip', 'snc/kopyala'), ...BAS('@1', 'snc/ada', WM[0], PK, 'snc/yapistir'), ...KN('@2:konsoluna', IM + 'balikci'), ['@2:onay', 'fare', 'panel:snc/komut'],
      ...BAS('@3', 'snc/geri', WM[1], WM[1] + '/scripts', WM[1] + '/scripts/balikci.js'), ...KN('@3:onaylıyorum', AP + 'balikci'), ['@4:oyunda', 'fare', 'panel:kapat']]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Şimdi sen. Demirci paketini yeni sunucusuna kur ve scripti onayla. Sonra panelden çalıştır, ne dediğini oku.',
      'İçeri alma komutu, paketi kuracağın sunucuda yazılır. Konsolun başlığında hangisinde olduğun yazar.',
    ], i: [['@0:yeni', 'fare', 'panel:snc/yeni'], ['@0:panelden', 'fare', 'gorev'], ...KOMUT('@1:komutu', IM + 'demirci')]},
    // ---- 4: bağımlılık ----
    {ad: 'dokun', bolum: 'Eksik olan ne?', gosteri: true, adim: 7, kod: D1, ortam: {scriptAd: 'demirci', defterGoster: true, sira: 2}, duzen: 'kod', c: ['Paket sağlam, script onaylı, ama demirci küs. Bir satır, pakette olmayan bir şeyi soruyor. Hangisi? Üstüne dokun.'],
      dokun: {dogru: ['6:if (dunya.getNumber("demirci_acik")'], yakin: ['4:dunya = c.getServer()', '8:p.send'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'eksik-yap', gosteri: true, adim: 3, kurulum: KEKSIK, ortam: OEK, duzen: 'oyun', on: 0.5, art: 1.1, c: [
      'Adada benim balıkçı da küs. Teknem gelmedi diyor, çünkü defterde o satır yok.',
      ['Konsoldan yazıyorum. Tekne geldi, bir.', null, 0.3],
      ['Bir daha tıklıyorum. Barıştık! Paketin dışarıdan beklediği böyle şeylere bağımlılık denir.', null, 0.3],
    ], i: [...BAS('@0:benim', 'npc/balikci'), ['@0:teknem', 'fare', 'sohbet'], ['@0:defterde', 'fare', 'defter'], ...BAS('@1', 'sunucu'), ...KN('@1:yazıyorum', 'mp state set ~ tekne_geldi 1'), ['@1!', 'panelkapat'], ...BAS('@2:tıklıyorum', 'npc/balikci'), ['@2:barıştık', 'fare', 'sohbet'], ['@2:barıştık', 'kutla', 'oyun'], ['@2:dışarıdan', 'fare', 'defter']]},
    {ad: 'liste', gosteri: true, adim: 3, kurulum: KEKSIK, ortam: {...OEK, sira: 2}, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Dolap alırsın. Vidalar kutudan çıkar, tornavida çıkmaz. Ama kâğıdında yazar, tornavida gerekir diye.',
      'Paketin yanına da böyle bir kâğıt koy. Hangi modlar kurulu olmalı, hangi dosya elle kopyalanacak, panelde ne bağlanacak.',
      'Altına da sürüm notu. Ne değişti, kuran kişi ne yapmalı.',
      'Kâğıdı yazmazsan, her kuran aynı soruyu gelip sana sorar.',
    ], perde: {gorsel: [
      KUTU(260, 170, 520, 'vida', 'yesil', '@0-6', [['@0:vidalar', 'var']], '@1-10'), KUTU(1140, 170, 520, 'tornavida', 'pembe', '@0:tornavida-4', [['@0:çıkmaz', 'yok']], '@1-10'), ...ALT([['Kâğıtta: “Tornavida gerekir”', 'sari', '@0:kâğıdında', '@1-10']], 860),
      KAGIT(410, 70, 1100, 'OKU.txt', [['Kurulu olmalı: modlar', '@1:modlar'], ['Elle kopyala: dosyalar', '@1:dosya'], ['Panelde bağla: ayarlar', '@1:panelde'], ['Sürüm 2: ne değişti?', '@2:sürüm'], ['Kuran ne yapmalı?', '@2:kuran']], '@1-6'), ...ALT([['Bir kez yaz, herkes okusun', 'mavi', '@3']], 780, 90),
    ]}},
    {ad: 'sira4', gorev: 4, duzen: 'soru', c: ['Sıra sende. Demirci paketinin kâğıdını doldur. Altı ihtiyaç, beş başlık.'], i: [['@0:altı', 'fare', 'parca-0'], ['@0:beş', 'fare', 'kutu-0']]},
    // ---- 5: ad çakışması ----
    {ad: 'cakisma', bolum: 'Aynı adlı iki koli', gosteri: true, adim: 5, kurulum: KCAK, ortam: O1, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Evde üstünde mutfak yazan bir kolin var. Kamyondan da mutfak yazan bir koli iniyor.',
      'Düz içeri alma, eskisine dokunmaz, geleni geri çevirir. Hiçbir şey kaybolmaz, ama o koli yenilenmez de.',
      'overwrite yazarsan, eskisini atar, yerine yenisini koyar. İçindekileri birleştirmez, sana sormaz da.',
    ], perde: {gorsel: [
      OYUN(210, 40, 1500, 800, 'Yeni ev', {bak: [[0, 0.5, 3, 0, 10]], ek: [[0, [...ODA, ...LAMBA, ['chest', 2, 64, 6]]], ['@2:atar', [['air', 2, 64, 6]]], ['@2:koyar', [['ender_chest', 2, 64, 6]]]], parcacik: [['@2:atar', 'explode', 2.5, 64.6, 6.4, 20, 0.4, 0.06], ['@2:koyar', 'happyVillager', 2.5, 65.2, 6.4, 14, 0.5, 0.1]],
        canlilar: [...TABELA(['Mutfak (senin)', 2, 64.05, 6, {bit: '@2:atar'}], ['Mutfak (paketin)', 2, 64.05, 6, {bas: '@2:koyar'}]), KIM('Taşıyıcı', -8, 5.4, {el: 'ender_chest', bit: '@2-2', yol: [['@0:kamyondan-20', -6, 6], ['@0:iniyor', -0.4, 6.4], ['@1:geleni', -0.4, 6.4], ['@1:hiçbir', -7, 6]]}), KIM('Taşıyıcı', -8, 5.4, {el: 'ender_chest', bas: '@2-2', bit: '@2:koyar', yol: [['@2-2', -6, 6], ['@2:eskisini', 0, 6.4], ['@2:koyar', 1, 6.4]]}), KIM('Taşıyıcı', 1, 6.4, {bas: '@2:koyar', yol: [['@2:birleştirmez', 1, 6.4], ['@2!', -2.4, 6.2]]})]}),
      ...ALT([['Kolinin üstünde: Mutfak', 'sari', '@0:mutfak', '@0:kamyondan-4'], ['İki kolinin de adı: Mutfak', 'sari', '@0:kamyondan', '@1-4'], ['Eskisi kalır, gelen döner', 'mavi', '@1', '@2-4'], ['overwrite eskisini atar', 'pembe', '@2', '@2:içindekileri-4'], ['Birleştirme yok, uyarı yok', 'turuncu', '@2:içindekileri']]),
    ]}},
    {ad: 'cakisma-yap', gosteri: true, adim: 5, kurulum: KCAK, ortam: O1, panel: 'quests/karsilama', duzen: 'oyun', on: 0.6, art: 1.1, c: [
      'Adada bir görevim var, adı karşılama. Oyuncuya feneri bulduruyor. Paketin içinde de aynı adda bir görev var, ama balıkçının.',
      ['Üzerine yazarak kuruyorum. Konsol kaç dosya geldiğini yazdı, ezilen görevden hiç söz etmedi.', null, 0.3],
      ['Karşılamayı yeniden açıyorum. Benim görevim gitmiş, yerinde balıkçınınki var!', null, 1.1],
      'Kurmadan önce adını değiştirseydim, ikisi de yaşardı.',
    ], i: [['@0:karşılama', 'fare', 'panel:kayit/karsilama'], ['@0:feneri', 'fare', 'panel:alan/oyku'], ['@1', 'panelkapat'], ...BAS('@1+14', 'sunucu'), ...KN('@1:yazarak', IM + 'balikci overwrite'), ['@1:kaç', 'fare', 'panel:snc/komut'], ...GEC('@2'), ...BAS('@2:yeniden', 'bolum/quests', 'kayit/karsilama'), ['@2:yerinde', 'fare', 'panel:alan/baslik'], ['@2:yerinde', 'isaret', 'panel:alan/baslik', '@3'], ['@3:adını', 'fare', 'panel:adlandir']]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      ['Sıra sende. Hoşgeldin adında bir görevin var, pakette de var. Seninkini kasaba_hosgeldin adıyla sakla.', 'Sıra sende. Hoş geldin adında bir görevin var, pakette de var. Seninkini kasaba hoş geldin adıyla sakla.'],
      'Sonra paketi overwrite ile üzerine yazarak kur. Script de değişecek, onu yeniden onayla.',
    ], i: [['@0:seninkini', 'fare', 'panel:panelAc'], ['@1', 'fare', 'panel:sunucu']]},
    // ---- 6: soru ----
    {ad: 'soru', soru: 6, bolum: 'Kim kurabilir?', duzen: 'soru', on: 0.4, c: ['Kısa bir soru. Arkadaşın sana paketini yolladı. Op yetkin var, ama sunucunun konsoluna erişimin yok. Paketi kurabilir misin?']},
    // ---- 7: kurulum scripti ----
    {ad: 'kurulumcu', bolum: 'Zor hali: kurulum scripti', gosteri: true, adim: 7, kod: TEK7(), ortam: KON, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Kâğıttaki state satırlarını kuran kişi elle yazmasın, bir script yazsın. Yalnız, bu ustanın bir huyu olmalı.',
      'Ev sahibi sobayı bilerek kapatmış. Usta her yeni sürümde gelip yeniden yakarsa, bu ev kimin evi?',
      'İyi usta etrafa bakar. Yoksa koyar, varsa dokunmaz.',
    ], perde: {gorsel: [
      OYUN(210, 40, 1500, 800, 'Ada sahibinin evi', {...YAKIN, ek: [[0, [...ODA, ['glowstone', 3, 66, 10], ['lit_furnace', 2, 64, 9, 2], ...KUP('bookshelf', 5, 64, 9, 5, 65, 9)]], ['@1:kapatmış', [['furnace', 2, 64, 9, 2]]], ['@1:yakarsa', [['lit_furnace', 2, 64, 9, 2]]], ['@2-2', [['furnace', 2, 64, 9, 2]]], ['@2:koyar', [['glowstone', -3, 66, 10]]]], parcacik: [['@1:yakarsa', 'flame', 2.5, 65, 8.8, 16, 0.3, 0.03], ['@2:koyar', 'happyVillager', -2.5, 66.5, 9.6, 14, 0.5, 0.1]],
        canlilar: [KIM('Ev sahibi', 4.4, 7, {bas: '@2-2'}), KIM('Ev sahibi', 0.5, 7, {unlem: '@1:bu', bit: '@2-2', yol: [['@0', 0.5, 7], ['@1', 0.5, 7], ['@1:sobayı', 2.2, 7.8], ['@1:usta', 2.2, 7.8], ['@1:her', 4.4, 7]]}), KIM('Usta', -8, 5.6, {bas: '@0:script', bit: '@2-2', el: 'iron_pickaxe', yol: [['@0:script', -8, 5.6], ['@0:huyu', -5.8, 5.2], ['@1:usta', -5.8, 5.2], ['@1:yeniden', 1.6, 7.4]]}), KIM('Usta', -6, 5.2, {bas: '@2-2', el: 'glowstone', yol: [['@2-2', -6, 5.2], ['@2:bakar', 1.4, 6.8], ['@2:yoksa', 1.4, 6.8], ['@2:koyar', -2.4, 7]]})]}),
      ...ALT([['Bu satırları kim yazacak?', 'mavi', '@0:satırlarını', '@0:script-4'], ['Soba kapalı, hem de bilerek', 'sari', '@1:kapatmış', '@1:yakarsa-4'], ['Kurulum scripti yazacak', 'sari', '@0:script', '@1-4'], ['Usta, sahibinin ayarını bozdu', 'pembe', '@1:yakarsa', '@2-4'], ['Lamba yok mu? Hemen koyar', 'yesil', '@2:yoksa', '@2:varsa-4'], ['Yoksa koy, varsa dokunma', 'yesil', '@2:varsa']]),
    ]}},
    {ad: 'kur-kod', gosteri: true, adim: 7, kod: TEK7(), ortam: KON, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Ada sahibi tekneyi bilerek yollamış, defterde sıfır yazıyor. Benim script ise, sayı yoksa bir yaz diyor.',
      ['Konsoldan çalıştırıyorum. Sıfırı da yok saydı, tekne geri geldi!', null, 0.3],
      ['Sıfır da bir cevaptır. Sayıyı değil, satırın kendisini sor. Bunun emri has.', null, 0.2],
      ['Bir daha çalıştırıyorum. Sıfır, sıfır kaldı.', null, 0.3],
    ], i: [['@0:defterde', 'fare', 'defter'], ['@0:sayı', 'fare', '5:defter.getNumber'], ['@1', 'tikla', 'calistir'], ['@1:geri', 'fare', 'defter'], ['@2:satırın', 'degistir', 5, 'getNumber', 'has'], ['@2:emri', 'etiket', '5:has', 'Satır var mı? 0 olsa da evet', 'yesil', '@3-4'], ['@3', 'tikla', 'calistir'], ['@3:kaldı', 'kutla', 'defter']]},
    {ad: 'kur-log', gosteri: true, adim: 7, kod: TEK8, ortam: {...KON, sira: 2}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Kurulan haberini de verelim. Oyuncuya yazan satırı deniyorum.',
      ['Takıldı! Konsoldan çalışınca ortada oyuncu yoktur, özne boş gelir.', null, 0.3],
      ['Haberi sunucunun günlüğüne yazıyorum. Konsolun başındaki onu görür.', null, 0.2],
    ], i: [['@0:oyuncuya', 'fare', '10:c.getSubject'], ['@0:deniyorum', 'tikla', 'calistir'], ['@1', 'fare', '10:c.getSubject'], ['@1:özne', 'etiket', '10:c.getSubject()', 'Konsolda: boş', 'pembe', '@2-4'], ['@2:günlüğüne', 'degistir', 10, 'c.getSubject().send', 'mappet.getLogger().info'], ['@2:konsolun', 'tikla', 'calistir'], ['@2:görür', 'etiket', '10:mappet', 'mp script exec ~ balikci_kur', 'sari', '@son'], ['@2:görür', 'fare', 'sohbet']]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende, asıl iş. Demirciye kurulum scripti yaz. Ocak ve istek satırları yoksa yazılsın, varsa dokunulmasın.',
      'Sürüm satırı ise her seferinde iki olsun. En son günlüğe haber ver, oyuncuya değil.',
    ], i: [['@0:ocak', 'fare', '5:başlangıç'], ['@0:varsa', 'fare', 'defter'], ['@1', 'fare', 'gorev']]},
    // ---- 8: kendi oyunun ----
    {ad: 'sira8', bolum: 'Kendi oyununda yap', gorev: 8, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi setinle yap, bitirdikçe işaretle. En iyi deneme, setini yeni bir oyuncu gibi baştan oynamaktır. Unuttuğun ne varsa orada çıkar.',
    ], i: [['@0:kendi', 'fare', 'madde-0'], ['@0:işaretle', 'isaret', 'madde-0'], ['@0:yeni', 'fare', 'madde-3']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 5, kurulum: KCAK, ortam: {...O1, sira: 3}, duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Toparlayalım. Paket içeriği taşır. Defter, ayar, ses ve dünyadaki NPC dışarıda kalır.',
      'overwrite, aynı adlı her şeyi değiştirir. Bu yüzden adlarının başına önek koy.',
      'Gelen scripti oku, sonra onayla.',
      'Başlangıç değerlerini kurulum scripti yazsın. Yoksa yaz, varsa dokunma.',
    ], perde: {gorsel: OZET([['Paket içeriği taşır', '@0:paket'], ['Defter, ayar, ses dışarıda kalır', '@0:defter'], ['Aynı ad ezilir: önek koy', '@1'], ['Gelen scripti oku, onayla', '@2'], ['Yoksa yaz, varsa dokunma', '@3:yoksa']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Koca bir set artık tek kutuya sığıyor, eline sağlık! Bugün onu bir arkadaşına yolla. Sana soracağı ilk soru, kâğıda yazmayı unuttuğun satırdır.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false,
      kilavuz: [{ad: 'k1-ac', bitti: {panel: 'snc/komut'}}, {ad: 'k1-klasor', bitti: [{panel: 'dosya/world/mappet/crafting'}, {kod: 'mappet-packs/demirci\\.zip'}, {panel: 'dosya/zip!pack.json'}]}, {ad: 'k1-yaz', bitti: {kod: 'mappet-packs/demirci\\.zip'}}, {ad: 'k1-tur', bitti: SON}],
      durum: [
        {kod: KAPALI, ad: 'k-kapali', iyi: true}, {kod: SONK(EX + '\\S+ [^"]*,') , neden: 'zip yok|eksik tür|Pakete girmiş', ad: 's1-virgul'}, {kod: SON_('bir içerik türü değil'), ad: 's1-tur'}, {kod: SONK(EX + `(?:${TURLER.join('|')})(?: |")`), neden: 'zip yok', ad: 's1-adsiz'}, {kod: KOMUTSUZ, ad: 's-komut'},
        {neden: 'zip yok', kod: '"world/mappet-packs/[^"]+\\.zip"', ad: 's1-ad'}, {neden: 'zip yok', ad: 's1-basla', iyi: true}, {neden: 'Pakete girmiş', kod: SONK(EX + 'demirci', ''), ad: 's1-hepsi'}, {neden: 'Pakete girmiş', ad: 's1-fazla'},
        {neden: 'eksik tür var: crafting\\.', ad: 's1-masa', iyi: true}, {neden: 'eksik tür', ad: 's1-eksik', iyi: true},
      ],
    },
    2: {dogru: ['s2-dogru'], tasi: {0: 's2-diyalog', 1: 's2-state', 2: 's2-script', 3: 's2-ses', 4: 's2-masa', 5: 's2-depo', 6: 's2-giris', 7: 's2-meydan'}},
    3: {
      dogru: ['s3-dogru'], goster: 's3-goster', baska: false,
      kilavuz: [
        {ad: 'k3-ac', bitti: [{panel: 'snc/komut'}, {kod: ONAYLI}]}, ...[['k3-kaynak', [BASILI('snc/kaynak'), {panel: 'snc/panosil'}]], ['k3-klasor', [{panel: DEMZIP}, {panel: 'snc/panosil'}]], ['k3-kopya', {panel: 'snc/panosil'}], ['k3-yeni', BASILI('snc/yeni')], ['k3-paket', {panel: 'snc/geri'}], ['k3-yapistir', SON]].map(([ad, x]) => ({ad, bitti: [{kod: YENIZIP('world/mappet-packs/')}, x].flat()})),
        {ad: 'k3-import', bitti: {kod: ALINDI}}, {ad: 'k3-onay', bitti: {kod: ONAYLI}}, {ad: 'k3-panel', bitti: {panel: 'bolum/scripts'}}, {ad: 'k3-script', bitti: {panel: 'calistir'}}, {ad: 'k3-calistir', bitti: SON},
      ],
      durum: [
        {neden: '^Zip daha', kod: `"kaynak":\\{.*"> (?:/)?${IM}`, ad: 's3-kaynakta'}, ...GENEL, {neden: '^Zip', kod: SONK(IM + '[^"]*\\.zip'), ad: 's3-uzanti'}, {neden: '^Zip daha', kod: YOKPAKET, ad: 's3-bos'}, {neden: '^Zip yerinde', kod: YOKPAKET, ad: 's3-ad'}, {neden: '^Zip daha', kod: YENIZIP(TIR), ad: 's3-klasor'}, {neden: '^Zip daha', ad: 's3-basla', iyi: true},
        {neden: '^Zip yerinde', kod: ADSIZ, ad: 's3-erken'}, {neden: '^Zip yerinde', ad: 's3-al', iyi: true}, {neden: 'scripti onaysız[\\s\\S]*denemedin', kod: ADSIZ, ad: 's3-onayad'}, {neden: 'scripti onaysız[\\s\\S]*denemedin', ad: 's3-onay', iyi: true}, {neden: 'scripti onaysız', ad: 's3-atla', iyi: true}, {neden: 'denemedin', ad: 's3-dene', iyi: true},
      ],
    },
    4: {dogru: ['s4-dogru'], tasi: {0: 's4-mod', 1: 's4-ses', 2: 's4-state', 3: 's4-meydan', 4: 's4-surum', 5: 's4-giris'}},
    5: {
      dogru: ['s5-dogru'], goster: 's5-goster', baska: false,
      kilavuz: [
        ...[['k5-panel', ACIK], ['k5-sec', BASILI('kayit/hosgeldin')], ['k5-ad', SON]].map(([ad, x]) => ({ad, bitti: [{kod: YENIAD}, x]})), {ad: 'k5-sunucu', bitti: [{panel: 'snc/komut'}, {kod: ONAY2}]}, {ad: 'k5-kur', bitti: {kod: SURUM2}}, {ad: 'k5-onay', bitti: SON},
      ],
      durum: [
        ...GENEL, {kod: YOKPAKET, ad: 's5-paket'}, {neden: '^Kasabaya', kod: '"baslik":"kasaba_hosgeldin"', ad: 's5-baslik'}, {neden: '^Kasabaya', kod: '"> (?:/)?mp pack import demirci overwrite"', ad: 's5-gitti'}, {neden: '^Kasabaya', ad: 's5-silindi'}, {neden: '^Görevin adı', yok: '"hosgeldin":\\{', ad: 's5-ad'}, {neden: '^Görevin adı', ad: 's5-basla', iyi: true},
        {neden: 'hâlâ 1\\. sürüm', kod: SONK(IM + 'demirci \\S'), ad: 's5-yazim'}, {neden: 'hosgeldin adında paketin', ad: 's5-kur', iyi: true}, {neden: 'hâlâ 1\\. sürüm', ad: 's5-uzerine'}, {neden: 'ama onaylanmadı', kod: ADSIZ, ad: 's5-onayad'}, {neden: 'ama onaylanmadı', ad: 's5-onay', iyi: true},
      ],
    },
    6: {soru: ['s6-dogru', 's6-op', 's6-izin'], ipucu: ['s6-ipucu']},
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu', 's7-ipucu2', 's7-ipucu3'], goster: 's7-goster', tani: {degismedi: 's7-ayni', hicsohbet: 's7-haber', eksik: 's7-basla'},
      durum: [
        {hata: null, neden: 'satırda hata', kod: 'getSubject\\(\\)', ad: 's7-ozne', yer: '~c.getSubject()'}, {neden: '^Boş dünyada', kod: 'if *\\( *\\w+\\.has\\(', yok: '!', ad: 's7-ters', yer: '~.has('}, {neden: 'demirci_acik = 5, demirci_istek = 1;', ad: 's7-takas'}, {neden: 'demirci_acik = 1, demirci_istek = |demirci_istek = 5;', ad: 's7-yarim', iyi: true}, {neden: '^Boş dünyada', yok: 'set\\w*\\(', ad: 's7-ayni', iyi: true}, {neden: '^Boş dünyada', ad: 's7-basla', iyi: true},
        {neden: 'değerini 8 yapmıştı', ad: 's7-hep', yer: '~demirci_istek'}, {neden: 'bilerek kapatmıştı', kod: 'getNumber', ad: 's7-sifir', yer: '~getNumber'}, {neden: 'bilerek kapatmıştı', ad: 's7-acik', yer: '~demirci_acik'}, {neden: 'demirci_surum', kod: 'has\\(\\s*"demirci_surum"|demirci_surum"?: *2', ad: 's7-kosullu', yer: '~demirci_surum'}, {neden: 'demirci_surum', ad: 's7-surum', iyi: true},
        {neden: '^Günlükte', yok: 'getLogger', ad: 's7-haber', iyi: true}, {neden: '^Günlükte', kod: '\\.(?:warning|error|debug)\\(', ad: 's7-duzey', yer: '~getLogger'}, {neden: '^Günlükte', ad: 's7-metin', yer: '~getLogger'},
      ],
    },
    8: {dogru: ['s8-dogru']},
  },
  tepki: {
    'k-kapali': {c: ['Sunucuyu durdurdun, konsol artık komut almaz. Yukarıdan yeniden başlat, kaldığın yerden sürdürelim.'], i: IS('@0:başlat', 'snc/baslat')},
    's-komut': {c: ['Konsol bu komutu tanımadı. Paket komutları mp pack diye başlar, onay mp security diye. Harflerine bak.'], i: [['@0:harflerine', 'fare', 'panel:snc/komut']]},
    // ---- 1. Paketle ----
    's1-dogru': {c: ['Set eksiksiz, yarım denemeler dışarıda. Koca set artık tek bir dosya!'], i: [KUT]},
    's1-hepsi': {c: ['Paket oldu, ama iki yarım deneme de girmiş. Tür yazmazsan hepsi girer. Komutu bir daha yaz, sonuna yalnız gereken türleri ekle.'], i: KOMUT('@0:komutu', EX + 'demirci ...')},
    's1-fazla': {c: ['Eski deneme dosyası da kutuda. factions ve events klasörleri demircinin değil. O türleri çıkarıp yeniden paketle.'].map((x) => [x, x.replace('factions ve events', 'fekşıns ve ivents')]), i: KOMUT('@0:yeniden', EX + 'demirci ...')},
    's1-eksik': {c: ['Kutu yarım kaldı, setin bazı türleri yok. Klasörlere bir daha bak, demirciye ait beş tür var. Hepsini aynı komuta yaz.'], i: [['@0:klasörlere', 'fare', 'panel:dosya/world'], ...IS('@0:hepsini', 'snc/komut')]},
    's1-masa': {c: ['Neredeyse tamam, örsün üretim masası kalmış. Onun klasörü crafting. Beş türü bir komutta yaz.'], i: KOMUT('@0:beş', '... crafting')},
    's1-ad': {c: ['Bir paket yaptın, ama adı istenen ad değil. Kuran kişi onu demirci diye arayacak. export sözünden sonra yalnız demirci yaz.'], i: KOMUT('@0:yalnız', EX + 'demirci ...')},
    's1-adsiz': {c: ['Paketin adını yazmadın, Mappet de ilk türü ad sandı. export sözünden sonra demirci yaz, türler onun arkasından gelsin.'], i: KOMUT('@0:export', EX + 'demirci ...')},
    's1-virgul': {c: ['Türlerin arasına virgül koymuşsun, konsol onu adın parçası sanıyor. Yalnız birer boşluk bırak.'], i: [['@0:yalnız', 'fare', 'panel:snc/komut']]},
    's1-tur': {c: ['Konsol türlerden birini tanımadı. Türün adı, klasörünün adıdır. Oradaki gibi yaz, sonundaki s harfiyle.'].map((x) => [x, x.replace('s harfiyle', 'se harfiyle')]), i: [['@0:klasörünün', 'fare', 'panel:dosya/world']]},
    's1-basla': {c: ['Daha demirci adında bir paket yok. Konsola paketleme komutunu yaz, arkasına beş türü ekle.'], i: KOMUT('@0:konsola', EX + 'demirci ...')},
    'k1-ac': {c: ['Oyunun altındaki sunucu bilgisayarı düğmesine bas.'], i: IS('@0:düğmesine', 'sunucu')},
    'k1-klasor': {c: ['World klasörüne, oradan mappet klasörüne gir. Hangi klasörler demirciye ait, bak.'], i: IS('@0:klasörüne', WM[0])},
    'k1-yaz': {c: ['Klasörlerin adı, türlerin adı. Şimdi konsola paketleme komutunu yaz. Paketin adı demirci, arkasında gereken türler.'], i: KOMUT('@0:konsola', EX + 'demirci ...')},
    'k1-tur': {c: ['Paketin adı doğru, içi değil. Komutu bir daha yaz. Türler npcs, dialogues, quests, crafting ve scripts.'], i: KOMUT('@0:komutu', EX + 'demirci ' + TUM)},
    's1-goster': {gosteri: true, kurulum: K1, ortam: O1, panel: 'sunucu', duzen: 'oyun', c: [
      ['Paketleme komutunu yazıyorum. Adı demirci, arkasında onun beş türü.', null, 0.2], ['Zip dosyasını açıyorum. Beş klasör var, yarım deneme yok!', null, 0.3],
    ], i: [...KN('@0', EX + 'demirci ' + TUM), ...BAS('@1', WM[0], PK, DEMZIP, 'snc/ac'), ['@1:beş', 'fare', 'panel:dosya/zip!npcs'], ['@1:deneme', 'fare', 'panel:dosya/zip!scripts']]},
    // ---- 2. Kolide ne yok? ----
    's2-dogru': {c: ['Sekizi de yerinde! Girmeyen her parça, kurulum kâğıdında bir satır olacak.']},
    's2-diyalog': {c: ['Diyaloğu panelde sen yazdın, kendi klasörü de var. Az evvel onu paketlerken türünü yazmıştın.']},
    's2-state': {c: ['Bu bir defter satırı. Panelde hazırladığın bir içerik mi, yoksa senin dünyanın hatırladığı bir şey mi?']},
    's2-script': {c: ['Script de, yanındaki ayar dosyası da aynı klasörde durur. O klasörün türünü paketlerken yazmıştın.']},
    's2-ses': {c: ['Türleri hatırla. Görev var, diyalog var, script var. Aralarında ses ya da doku gördün mü?']},
    's2-masa': {c: ['Örsün masası crafting klasöründeydi. Demirciyi paketlerken o türü de yazmıştın.']},
    's2-depo': {c: ['Bu, scriptin zamanla biriktirdiği notlar. Sen hazırlamadın, senin dünyanda oldu.']},
    's2-giris': {c: ['Bu bir sunucu ayarı. Tür listesinde ayar diye bir şey yoktu. Yeni dünyada kendiliğinden bağlanır mı?']},
    's2-meydan': {c: ['NPC’nin kaydı ayrı, meydanda duran demirci ayrı. Meydan senin dünyanın bir parçası. Zip’e meydan sığar mı?']},
    // ---- 3. Boş dünyaya kur ----
    's3-dogru': {c: ['Kurulum tamam, ama demirci suskun. Ocak daha yanmıyor! Kaynak dünyanda bunu hiç görmezdin, orada ocak çoktan yanıyor.'], i: [KUT, ['@0:ocak', 'fare', 'sohbet']]},
    's3-kaynakta': {c: ['Komutu kaynak sunucusuna yazdın. Orada her şey zaten vardı. Zip dosyasını yeni sunucusuna taşı, komutu da orada yaz.'], i: [['@0:kaynak', 'fare', 'panel:snc/kaynak'], ...IS('@0:orada#2', 'snc/yeni')]},
    's3-uzanti': {c: ['Komuta nokta zip diye yazma, Mappet onu kendisi ekler. Yalnız paketin adı yeter.'], i: KOMUT('@0:yalnız', IM + 'demirci')},
    's3-bos': {c: ['Konsol paketi bulamadı, çünkü kutu daha bu sunucuda değil. Kaynak sunucusundan kopyala, buraya yapıştır.'], i: IS('@0:kaynak', 'snc/kaynak')},
    's3-ad': {c: ['Zip burada, ama konsol yazdığın adda bir paket bulamadı. Dosyanın adı demirci. Harflerine bak.'], i: KOMUT('@0:dosyanın', IM + 'demirci')},
    's3-klasor': {c: ['Zip yeni sunucusuna geldi, ama yanlış yerde duruyor. Mappet yalnız mappet-packs klasörüne bakar. Oraya bir kopya daha yapıştır.'].map((x) => [x, x.replace('mappet-packs', 'mappet peks')]), i: [['@0:klasörüne', 'fare', 'panel:dosya/world']]},
    's3-basla': {c: ['Yeni sunucusunda paket yok daha. Kaynak sunucusuna geç, demirci zip dosyasını seç ve kopyala.'], i: IS('@0:kaynak', 'snc/kaynak')},
    's3-erken': {c: ['Onay için acele ettin, script daha bu sunucuda yok. Paketi içeri al, sonra onayla.'], i: KOMUT('@0:içeri', IM + 'demirci')},
    's3-al': {c: ['Zip yerinde, ama kutu kapalı duruyor. Yeni sunucusunun konsoluna içeri alma komutunu yaz.'], i: KOMUT('@0:konsoluna', IM + 'demirci')},
    's3-onayad': {c: ['Paket içeride. Yalnız konsol bu adda bir script bulamadı. Scriptin adı da demirci.'], i: KOMUT('@0:scriptin', AP + 'demirci')},
    's3-onay': {c: ['Paket açıldı, dosyalar içeride! Script dışarıdan geldi, Mappet onu tanımıyor. Oku ve konsoldan onayla.'], i: KOMUT('@0:konsoldan', AP + 'demirci')},
    's3-atla': {c: ['Çalıştı, ama daha onaysız. Enforce kipinde olsaydı Mappet onu durdururdu. Konsoldan onayla.'].map((x) => [x, x.replace('Enforce', 'Enfors')]), i: IS('@0:konsoldan', 'sunucu')},
    's3-dene': {c: ['Kuruldu ve onaylandı. Şimdi dene. Panelde Scriptler bölümünde demirciyi çalıştır, sohbette ne dediğini oku.'], i: IS('@0:panelde', 'panelAc')},
    'k3-ac': {c: ['Oyunun altındaki sunucu bilgisayarı düğmesine bas.'], i: IS('@0:düğmesine', 'sunucu')},
    'k3-kaynak': {c: ['Yukarıdan kaynak sunucusunu seç, paket orada.'], i: IS('@0:kaynak', 'snc/kaynak')},
    'k3-klasor': {c: ['World klasörüne, oradan mappet-packs klasörüne gir.'].map((x) => [x, x.replace('mappet-packs', 'mappet peks')]), i: IS('@0:klasörüne', WM[0])},
    'k3-kopya': {c: ['Demirci zip dosyasını seç, sonra kopyala düğmesine bas.'], i: IS('@0:zip', DEMZIP)},
    'k3-yeni': {c: ['Kopya elinde. Şimdi yukarıdan yeni sunucusuna geç.'], i: IS('@0:yeni', 'snc/yeni')},
    'k3-paket': {c: ['Burada da mappet-packs klasörüne gir. Zip yalnız orada bulunur.'].map((x) => [x, x.replace('mappet-packs', 'mappet peks')]), i: IS('@0:klasörüne', WM[0])},
    'k3-yapistir': {c: ['World içindeki mappet-packs klasöründeysen, buraya yapıştır düğmesine bas.'].map((x) => [x, x.replace('mappet-packs', 'mappet peks')]), i: IS('@0:yapıştır', 'snc/yapistir')},
    'k3-import': {c: ['Zip yerinde. Yeni sunucusunun konsoluna, demirciyi içeri al diye yaz.'], i: KOMUT('@0:konsoluna', IM + 'demirci')},
    'k3-onay': {c: ['İçerik geldi, script onay bekliyor. Aynı konsola onay komutunu yaz.'], i: KOMUT('@0:konsola', AP + 'demirci')},
    'k3-panel': {c: ['Kurulum bitti. Sunucu ekranını kapat, paneli aç düğmesine bas.'], i: IS('@0:paneli', 'panelAc')},
    'k3-script': {c: ['Scriptler bölümünde demirciyi seç.'], i: IS('@0:demirciyi', 'kayit/demirci')},
    'k3-calistir': {c: ['Çalıştır düğmesine bas. Sonra paneli kapat, sohbeti oku.'], i: IS('@0', 'calistir')},
    's3-goster': {gosteri: true, kurulum: K3, ortam: O1, panel: 'sunucu', duzen: 'oyun', c: [
      ['Kaynak sunucusundan zip dosyasını kopyalıyorum.', null, 0.2], ['Yeni sunucusunda aynı klasöre yapıştırıyorum.', null, 0.2], ['Konsola içeri al, sonra da onayla diyorum.', null, 0.2], ['Panelden çalıştırıyorum. Demirci konuştu, ama ocak yanmıyor!', null, 0.3],
    ], i: [...BAS('@0', 'snc/kaynak', WM[0], PK, DEMZIP, 'snc/kopyala'), ...BAS('@1', 'snc/yeni', WM[0], PK, 'snc/yapistir'), ...KN('@2', IM + 'demirci'), ...KN('@2:onayla', AP + 'demirci'), ...GEC('@3'), ...BAS('@3:çalıştırıyorum', 'bolum/scripts', 'kayit/demirci', 'calistir'), ['@3:demirci', 'panelkapat'], ['@3:konuştu', 'fare', 'sohbet']]},
    // ---- 4. Bağımlılık ----
    'dokun-dogru': {c: ['Evet! Ocağın açık olduğu bir deftere yazılıydı. O satır pakete girmedi, yeni dünyada sayı sıfır geliyor.'], i: [['@0:deftere', 'fare', '6:demirci_acik'], ['@0:yeni', 'fare', 'defter']]},
    'dokun-yakin': {c: ['O satır da işin içinde, ama eksik olanı adıyla soran başka bir satır. Koşula bak.'], i: [['@0:koşula', 'odak', [6]]]},
    'dokun-uzak': {c: ['Orası değil. Demirci, konuşmadan evvel defterden bir sayıya bakıyor. Hangi satırda?'], i: [['@0:sayıya', 'odak', [4, 6]]]},
    's4-dogru': {c: ['Kâğıt tamam! Bu listeyi bir kez yazdın, artık kimse aynı soruyu sormayacak.']},
    's4-mod': {c: ['Bunlar mod. Sunucu daha açılırken yerlerinde olmalılar, paketten bile evvel.']},
    's4-ses': {c: ['Bu bir ses dosyası. Paket onu taşımadı, bir komut da getirmez. Öyleyse klasöre nasıl girecek?']},
    's4-state': {c: ['Bunlar defter satırları. Kuran kişi tek tek yazmasın istiyoruz. Bu işi onun yerine kim yapabilir?']},
    's4-meydan': {c: ['Kaydı paketle gelir, ama meydana kendi yürüyemez. Onu yerine birinin koyması gerek.']},
    's4-surum': {c: ['Bu bir ihtiyaç değil, bir haber. Eskiden kurmuş olan kişi, değişeni nereden okur?']},
    's4-giris': {c: ['Bu bir sunucu ayarı. Hangi olaya hangi script bağlanacak, bunu dosyayla değil elle seçersin. Nerede?']},
    // ---- 5. Ad çakışması ----
    's5-dogru': {c: ['İki görev de yaşıyor! Paketi yapan adına demirci_hosgeldin deseydi, bu iş hiç çıkmazdı. Sen de adlarına önek koy.'].map((x) => [x, x.replace('demirci_hosgeldin', 'demirci hoş geldin')]), i: [KUT]},
    's5-gitti': {c: ['Paket kuruldu, ama kasaba görevin üzerine yazıldı ve gitti. Baştan kur düğmesine bas, bu kez adını değiştirerek başla.'], i: IS('@0:düğmesine', 'bastan')},
    's5-silindi': {c: ['Kasaba görevin artık hiçbir yerde yok. Silmek değil, adını değiştirmek gerekiyordu. Baştan kur düğmesine bas.'], i: IS('@0:düğmesine', 'bastan')},
    's5-baslik': {c: ['Başlığı değiştirmişsin, o oyuncunun gördüğü yazı. Paket ise kaydın adına bakar. Başlığı eski hâline getir, yeniden adlandır düğmesini kullan.'], i: IS('@0:adlandır', 'adlandir')},
    's5-ad': {c: [['Adını değiştirdin, görevin artık güvende. Yalnız istenen ad kasaba_hosgeldin. Bir daha adlandır, harflerine dikkat et.', 'Adını değiştirdin, görevin artık güvende. Yalnız istenen ad kasaba, alt çizgi, hoşgeldin. Bir daha adlandır, harflerine dikkat et.']], i: IS('@0:adlandır', 'panelAc')},
    's5-basla': {c: ['Görevin hâlâ paketteki görevle aynı adı taşıyor. Üzerine yazmadan evvel, panelde ona yeni bir ad ver.'], i: IS('@0:panelde', 'panelAc')},
    's5-kur': {c: ['Görevin güvende! Şimdi sunucu bilgisayarında paketi içeri al, sonuna overwrite ekle.'], i: IS('@0:bilgisayarında', 'sunucu')},
    's5-uzerine': {c: ['Paketin görevi geldi, ama demirci scripti hâlâ eski. Var olan dosya korundu. Komutun sonuna overwrite ekle.'], i: KOMUT('@0:komutun', IM + 'demirci overwrite')},
    's5-yazim': {c: ['Sonuna bir söz ekledin, ama Mappet onu tanımadı ve uyarmadan düz içeri aldı. overwrite, tam böyle ve küçük harfle yazılır.'], i: KOMUT('@0:overwrite', IM + 'demirci overwrite')},
    's5-paket': {c: ['Konsol bu adda bir paket bulamadı. Paketin adı demirci. overwrite ondan sonra, bir boşlukla gelir.'], i: KOMUT('@0:paketin', IM + 'demirci overwrite')},
    's5-onayad': {c: ['Konsol bu adda bir script bulamadı. Onaylayacağın scriptin adı demirci.'], i: KOMUT('@0:onaylayacağın', AP + 'demirci')},
    's5-onay': {c: ['Yeni sürüm geldi, eski onay artık geçmez, çünkü script değişti. Oku ve konsoldan yeniden onayla.'], i: KOMUT('@0:konsoldan', AP + 'demirci')},
    'k5-panel': {c: ['Kendi görevinle başla. Paneli aç düğmesine bas.'], i: IS('@0:düğmesine', 'panelAc')},
    'k5-sec': {c: ['Görevler bölümünde hosgeldin görevini seç.'], i: [['@0:görevler', 'fare', 'panel:bolum/quests'], ...IS('@0:hosgeldin', 'kayit/hosgeldin')]},
    'k5-ad': {c: [['Yeniden adlandır düğmesine bas, kasaba_hosgeldin yaz ve tamam de.', 'Yeniden adlandır düğmesine bas. Kasaba, alt çizgi, hoşgeldin yaz ve tamam de.']], i: IS('@0:düğmesine', 'adlandir')},
    'k5-sunucu': {c: ['Görevin güvende. Paneli kapat, sunucu bilgisayarını aç.'], i: IS('@0:bilgisayarını', 'sunucu')},
    'k5-kur': {c: ['Konsola içeri alma komutunu yaz, sonuna da overwrite ekle.'], i: KOMUT('@0:konsola', IM + 'demirci overwrite')},
    'k5-onay': {c: ['Script yeni sürüme geçti. Son iş, onu yeniden onaylamak.'], i: KOMUT('@0:onaylamak', AP + 'demirci')},
    's5-goster': {gosteri: true, kurulum: K5, ortam: O1, panel: 'quests/hosgeldin', duzen: 'oyun', c: [
      ['Kasaba görevine yeni bir ad veriyorum.', null, 0.2], ['Konsolda paketi üzerine yazarak kuruyorum, sonra scripti onaylıyorum.', null, 0.2], ['Panele bakıyorum. İki görev de burada!', null, 0.3],
    ], i: [...BAS('@0', 'adlandir'), ['@0:yeni', 'panelyaz', 'ad', 'kasaba_hosgeldin', 9], ...BAS('@0:veriyorum', 'tamam'), ['@1', 'panelkapat'], ...BAS('@1+14', 'sunucu'), ...KN('@1:üzerine', IM + 'demirci overwrite'), ...KN('@1:onaylıyorum', AP + 'demirci'), ...GEC('@2'), ...BAS('@2:bakıyorum', 'bolum/quests', 'kayit/hosgeldin'), ['@2:iki', 'fare', 'panel:kayit/kasaba_hosgeldin'], ['@2:burada', 'kutla', 'panel:kayit/kasaba_hosgeldin']]},
    // ---- 6. Kim kurabilir? ----
    's6-dogru': {c: ['Doğru! Paketin içinde kod var. Kod koyma kararı, sunucunun bilgisayarını yöneten kişinindir.']},
    's6-op': {c: ['Sohbete yazsan, bu komut yalnızca sunucu konsolunda çalışır cevabı gelir. Hem zip dosyasını o klasöre kim koyacak?']},
    's6-izin': {c: ['O izin, paneldeki Scriptler bölümünü açar. Paket komutu ise panelde hiç yok. Nereye yazıyorduk?']},
    's6-ipucu': {c: ['Zip dosyasını hangi bilgisayara koydun, komutu nereye yazdın? Oraya ulaşamayan biri ne yapabilir?']},
    // ---- 7. Kurulum scripti ----
    's7-dogru': {c: ['İlk kurulumda her şeyi yazıyor, ikinci kez çalışınca hiçbir şeyi bozmuyor. Tam bir iyi usta!'], i: [KUT, ['@0:bozmuyor', 'fare', 'defter']]},
    's7-ayni': {c: ['Kodda daha yeni bir satır yok. Defter kutusu hazır. Altına, ocak satırı yoksa bir yazan koşulu ekle.'], i: [['@0:altına', 'fare', '5:başlangıç']]},
    's7-basla': {c: ['Boş bir dünyada iki satır da yazılmıyor. Ocak için bir, istek için beş. İkisini de satır yoksa yaz.'], i: [['@0:ikisini', 'fare', 'editor']]},
    's7-yarim': {c: ['Biri tamam! Öteki satır boş dünyada hâlâ yok, ya da sayısı tutmuyor. Onu da aynı biçimde yaz.'], i: [['@0:onu', 'fare', 'editor']]},
    's7-takas': {c: ['İki sayı yer değiştirmiş. Ocak açık demek bir, istek sayısı ise beş.'], i: [['@0:ocak', 'fare', '$yer']]},
    's7-ters': {c: ['Koşul ters duruyor. Satır varken yazıyor, yokken geçiyor. Başına ünlem koy, yok mu diye sorsun.'], i: [['@0:başına', 'fare', '$yer']]},
    's7-hep': {c: ['Sahibi istek sayısını sekiz yapmıştı, script onu yine beşe çevirdi. Yazmadan evvel, satır var mı diye sor.'], i: [['@0:satır', 'fare', '$yer']]},
    's7-sifir': {c: ['Sahibi ocağı bilerek sıfır yapmıştı, script yeniden yaktı. Sayıyı sorunca sıfır da yok sayılıyor. Satırı has ile sor.'], i: [['@0:sayıyı', 'fare', '$yer'], ['@0:has', 'etiket', '$yer', 'defter.has("demirci_acik")', 'yesil', '@0+400']]},
    's7-acik': {c: ['İstek sayısına dokunmadın, güzel. Ocak satırı ise her seferinde yeniden yazılıyor. Onu da satır yoksa yaz.'], i: [['@0:ocak', 'fare', '$yer']]},
    's7-kosullu': {c: ['Sürüm satırı, varsa dokunma kuralına uymaz. O her kurulumda değişir. Koşulun dışına al, her seferinde iki yaz.'], i: [['@0:koşulun', 'fare', '$yer']]},
    's7-surum': {c: ['Başlangıç değerleri tamam! Sürüm satırı hâlâ eski. Onu koşulsuz yaz, her seferinde iki olsun.'], i: [['@0:sürüm', 'fare', 'defter']]},
    's7-ozne': {c: ['Burada sen varsın, o yüzden çalıştı. Konsoldan çalışınca özne boş gelir ve bu satır takılır. Haberi günlüğe yaz.'], i: [['@0:özne', 'fare', '$yer'], ['@0:günlüğe', 'etiket', '$yer', 'mappet.getLogger().info(...)', 'yesil', '@0+400']]},
    's7-haber': {c: ['Defter tamam! Son iş, haber vermek. Günlüğe, demirci kuruldu, sürüm iki yazan satırı ekle.'], i: [['@0:günlüğe', 'fare', 'gorev']]},
    's7-duzey': {c: ['Bu bir uyarı ya da hata değil, iyi haber. Günlüğe info ile yaz.'], i: [['@0:info', 'fare', '$yer']]},
    's7-metin': {c: ['Günlüğe bir satır düştü, ama görevde istenen yazı değil. Büyük harfine, virgülüne ve sürüm sayısına bak.'], i: [['@0:görevde', 'fare', 'gorev'], ['@0:virgülüne', 'fare', '$yer']]},
    's7-ipucu': {c: ['Deftere has diye sorarsan, satır varsa evet der, değeri sıfır olsa bile. Başına ünlem koyarsan, yok mu diye sormuş olursun.'], i: [['@0:deftere', 'fare', 'defter']]},
    's7-ipucu2': {c: ['İki koşul yeter. Ocak yoksa bir, istek yoksa beş. Altına koşulsuz sürüm satırı, en sona da günlük satırı.'], i: [['@0:iki', 'fare', 'editor']]},
    's7-ipucu3': {c: ['Satırlar çoğalırsa adları ve sayıları bir tabloda topla, döngüyle gez. Yeni bir satır, tabloda bir sözcük olur.'], i: [['@0:tabloda', 'fare', 'editor']]},
    's7-goster': {gosteri: true, kod: B7, ortam: O7, duzen: 'esit', c: [
      ['En üste küçük bir tablo koyuyorum, adlar ve ilk değerleri. Altına da sürüm.', null, 0.2], ['Tabloyu geziyorum. Satır yoksa yaz, varsa geç.', null, 0.2], ['Sürüm her seferinde yazılıyor, haber de günlüğe gidiyor.', null, 0.2], ['Çalıştırıyorum. İstek sekiz kaldı, sürüm iki oldu!', null, 0.3],
    ], i: [
      ['@0:küçük', 'kod', [...TAB7, '', ...F(DEFTER, '')]], ['@0:adlar', 'fare', '1:var ILK'], ['@0:sürüm', 'fare', '2:SURUM'], ['@1:geziyorum', 'ekle', 7, GEZ7.map((x) => '    ' + x).join('\n')], ['@2:sürüm', 'ekle', 11, '\n    ' + SUR7], ['@2:haber', 'ekle', 13, '    ' + LOG7], ['@3', 'tikla', 'calistir'], ['@3:istek', 'fare', 'defter'], ['@3:oldu', 'kutla', 'defter'],
    ]},
    's8-dogru': {c: ['Setin başka bir dünyada da ayakta! Artık onu gönül rahatlığıyla paylaşabilirsin.']},
  },
  dene: {
    1: [
      ['k1-ac', [...b('kapat'), IPU]], ['k1-klasor', [...b('sunucu'), IPU]], ['k1-yaz', [...b(...WM), IPU]], ['s1-basla', KNS('list')], ['s-komut', KNS('pack export demirci')], ['s1-adsiz', KNS(EX + TUM)], ['s1-virgul', KNS(EX + 'demirci ' + TURLER.join(', '))], ['s1-tur', KNS(EX + 'demirci npc dialogues quests crafting scripts')], ['s1-ad', KNS(EX + 'demirci-seti ' + TUM)],
      ['s1-hepsi', KNS(EX + 'demirci')], ['k1-tur', [IPU]], ['s1-eksik', KNS(EX + 'demirci npcs dialogues quests')], ['s1-masa', KNS(EX + 'demirci npcs dialogues quests scripts')], ['s1-fazla', KNS(EX + 'demirci ' + TUM + ' factions')], ['k-kapali', b('snc/durdur')], ['s1-dogru', [BSN, ...b('sunucu'), ...KNS(EX + 'demirci ' + TUM)]],
    ],
    2: [['tasi-ipucu', [IPU]], ...['diyalog', 'state', 'script', 'ses', 'masa', 'depo', 'giris', 'meydan'].map((a, i) => ['s2-' + a, [['tasi', i + 1, [2, 1, 2, 1, 2, 1, 1, 1][i]]]]), ['s2-dogru', [1, 2, 1, 2, 1, 2, 2, 2].map((k, i) => ['tasi', i + 1, k])]],
    3: [
      ['k3-ac', [...b('kapat'), IPU]], ['k3-kaynak', [...b('sunucu'), IPU]], ['s3-basla', KNS('list')], ['s3-bos', KNS(IM + 'demirci')], ['s3-kaynakta', [...b('snc/kaynak'), ...KNS(IM + 'demirci', AP + 'demirci')]], ['k3-klasor', [BSN, ...b('sunucu', 'snc/kaynak'), IPU]], ['k3-kopya', [...b(WM[0], PK), IPU]], ['k3-yeni', [...b(DEMZIP, 'snc/kopyala'), IPU]], ['k3-paket', [...b('snc/yeni'), IPU]],
      ['s3-klasor', b('snc/yapistir')], ['k3-yapistir', [...b('snc/kaynak', WM[0], PK, DEMZIP, 'snc/kopyala', 'snc/yeni', WM[0], PK), IPU]], ['s3-al', b('snc/yapistir')], ['k3-import', [IPU]], ['s3-uzanti', KNS(IM + 'demirci.zip')], ['s3-ad', KNS(IM + 'demirciler')], ['s3-erken', KNS(AP + 'demirci')], ['s3-onay', KNS(IM + 'demirci')], ['s3-onayad', KNS(AP + 'demirciler')], ['k3-onay', [IPU]],
      ['s3-atla', [...b('kapat'), AC, ...b('bolum/scripts', 'kayit/demirci', 'calistir')]], ['s3-dene', [BSN, ...b('sunucu', 'snc/kaynak', WM[0], PK, DEMZIP, 'snc/kopyala', 'snc/yeni', WM[0], PK, 'snc/yapistir'), ...KNS(IM + 'demirci', AP + 'demirci')]], ['k3-panel', [IPU]], ['k3-script', [...b('kapat'), AC, ...b('bolum/quests'), IPU]], ['k3-calistir', [...b('bolum/scripts', 'kayit/demirci'), IPU]], ['s3-dogru', b('calistir')],
    ],
    4: [['tasi-ipucu', [IPU]], ...['mod', 'ses', 'state', 'meydan', 'surum', 'giris'].map((a, i) => ['s4-' + a, [['tasi', i + 1, [2, 1, 4, 3, 1, 3][i]]]]), ['s4-dogru', [1, 2, 3, 4, 5, 4].map((k, i) => ['tasi', i + 1, k])]],
    5: [
      ['k5-panel', [IPU]], ['k5-sec', [AC, ...b('bolum/scripts'), IPU]], ['k5-ad', [...b('bolum/quests', 'kayit/hosgeldin'), IPU]], ['s5-basla', [...b('kapat', 'sunucu'), ...KNS('list')]], ['s5-gitti', KNS(IM + 'demirci overwrite')], ['s5-ad', [BSN, AC, ...b('bolum/quests', 'kayit/hosgeldin', 'adlandir'), yaz('ad', 'kasaba_hosgeldi'), ...b('tamam')]], ['s5-silindi', [BSN, AC, ...b('bolum/quests', 'kayit/hosgeldin', 'sil')]],
      ['s5-baslik', [BSN, AC, ...b('bolum/quests', 'kayit/hosgeldin'), yaz('alan/baslik', 'kasaba_hosgeldin'), ...b('kapat')]], ['s5-kur', [BSN, AC, ...b('bolum/quests', 'kayit/hosgeldin', 'adlandir'), yaz('ad', 'kasaba_hosgeldin'), ...b('tamam')]], ['k5-sunucu', [IPU]], ['k5-kur', [...b('kapat', 'sunucu'), IPU]], ['s5-paket', KNS(IM + 'demircioverwrite')], ['s5-uzerine', KNS(IM + 'demirci')], ['s5-yazim', KNS(IM + 'demirci overwirte')], ['s5-onay', KNS(IM + 'demirci overwrite')], ['s5-onayad', KNS(AP + 'demirciler')], ['k5-onay', [IPU]], ['s5-dogru', KNS(AP + 'demirci')],
    ],
    6: [['s6-ipucu', [IPU]], ['s6-op', 1], ['s6-izin', 2], ['s6-dogru', 0]],
    7: [
      ['s7-ayni', B7], ['s7-basla', KUR7(S7, L7)], ['s7-yarim', KUR7(A7, S7, L7)], ['s7-takas', KUR7(YOK7('demirci_acik', 5), YOK7('demirci_istek', 1), S7, L7)], ['s7-ters', KUR7(A7.replace('!', ''), I7.replace('!', ''), S7, L7)], ['s7-hep', KUR7('defter.setNumber("demirci_acik", 1);', 'defter.setNumber("demirci_istek", 5);', S7, L7)], ['s7-sifir', KUR7(...[['demirci_acik', 1], ['demirci_istek', 5]].map(([a, n]) => YOK7(a, n, `!defter.getNumber("${a}")`)), '', S7, L7)],
      ['s7-acik', KUR7('defter.setNumber("demirci_acik", 1);', I7, S7, L7)], ['s7-surum', KUR7(A7, I7, '', L7)], ['s7-kosullu', KUR7(A7, I7, YOK7('demirci_surum', 2), L7)], ['s7-ozne', KUR7(A7, I7, '', S7, 'c.getSubject().send("Demirci kuruldu, sürüm 2");')], ['s7-haber', KUR7(A7, I7, S7)], ['s7-duzey', KUR7(A7, I7, S7, L7.replace('info', 'warning'))], ['s7-metin', KUR7(A7, I7, S7, 'mappet.getLogger().info("Kuruldu");')],
      ['s7-ipucu', [IPU]], ['s7-ipucu2', [IPU]], ['s7-ipucu3', [IPU]], ['s7-dogru', C7],
    ],
  },
}));
