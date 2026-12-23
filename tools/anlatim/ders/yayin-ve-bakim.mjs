// 121. ders: yayınla ve bak. Kapalı doğan özellik, üç konumlu anahtar, yayın sırası, tekrar eden hatada kapatmak, eski kayıt, duyuru ve betik günlüğü. Sahne: yeni takılan lamba, duman alarmı, eski fiş. Biçim: ../OKU.md (panel adımları)
import {GIRIS, OZET, S, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const TEK = (h) => new RegExp(`(?<![\\p{L}\\p{N}_])${h}(?![\\p{L}\\p{N}_])`, 'gu');
const SOZ = [['acik_carsi', 'açık çarşı'], ['acikMi', 'açık mı'], ['acik', 'açık'], ['Acik', 'Açık'], ['kapali', 'kapalı'], ['Kapali', 'Kapalı'], ['carsi', 'çarşı'], ['onceki', 'önceki'], ['ozellik', 'özellik'], ['sepetOku', 'sepet oku'], ['JSON\\.parse', 'ceyson pars'], ['JSON', 'ceyson'], ['Number', 'nambır'], ['getString', 'get string'], ['getServer', 'get sörvır'], ['getStates', 'get steyts'], ['has', 'hez'], ['return', 'ritörn'], ['true', 'tru'], ['false', 'fols'], ['ERROR', 'eror'], ['INFO', 'info'], ['mp', 'em pi'], ['pack', 'pek'], ['export', 'eksport'], ['security', 'sekyuriti'], ['approve', 'ıpruv'], ['all', 'ol'], ['state', 'steyt'], ['set', 'set'], ['world', 'vörld'], ['scripts', 'skripts'], ['profile', 'profayl'], ['split', 'split'], ['p', 'pe'], ['c', 'ce']].map(([a, b]) => [TEK(a), b]);
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Adımların kodu (ders dosyasıyla birebir) ----
const F = (bas, ...ic) => [`function ${bas}`, '{', ...ic.map((x) => (x ? '    ' + x : x)), '}'], M = (l) => l.join('\n') + '\n', EKMEK = 'p.giveItem(mappet.createItem("minecraft:bread", 1));', ALDIN = 'p.send("§aÇarşıdan bir ekmek aldın.");', DUR = (kosul, ad = 'Çarşı') => [`if (${kosul})`, '{', `    p.send("§7${ad} henüz kapalı.");`, '    return;', '}'];
const PP = 'var p = c.getSubject();', PD = ['var p = c.getSubject(),', '    defter = c.getServer().getStates();'], SART1 = 'defter.getString("acik_carsi") !== "acik"', B1 = F('main(c)', PP, '', EKMEK, ALDIN), G1 = (kosul, ...son) => F('main(c)', ...PD, '', ...DUR(kosul), '', ...(son.length ? son : [EKMEK, ALDIN])), C1 = G1(SART1);
const ANA2 = F('main(c)', PP, '', ...DUR('!acikMi(c, "carsi", p)'), '', EKMEK, ALDIN), S2 = (...ic) => [...F('acikMi(c, ozellik, p)', ...ic), '', ...ANA2], ACMA = 'var d = c.getServer().getStates().getString("acik_" + ozellik);', HERKES = 'if (d === "herkes") return true;', DENEYEN = 'p.getStates().has("deneyen")', B2 = S2('// herkes, deneme ya da kapalı', '', 'return true;'), C2 = S2(ACMA, '', HERKES, '', `return d === "deneme" && ${DENEYEN};`);
const ANA6 = F('main(c)', 'var p = c.getSubject(),', '    sepet = sepetOku(p);', '', 'sepet.ekmek = (sepet.ekmek || 0) + 1;', 'p.getStates().setString("sepet", JSON.stringify(sepet));', 'p.send("§aSepetinde " + sepet.ekmek + " ekmek var.");'), S6 = (...ic) => [...F('sepetOku(p)', ...ic), '', ...ANA6];
const YAZI = 'var yazi = p.getStates().getString("sepet");', YAZIS = ['var yazi = p.getStates().getString("sepet"),', '    sepet = {};'], JSOKU = 'return JSON.parse(yazi);', YENIMI = 'if (yazi.charAt(0) === "{") ' + JSOKU, DONGU = (deger = 'Number(ikili[1])', ayrac = ',') => [`var parca = yazi.split("${ayrac}");`, '', 'for (var i = 0; i < parca.length; i++)', '{', '    var ikili = parca[i].split(":");', `    sepet[ikili[0]] = ${deger};`, '}'];
const B6 = S6(YAZI, '', 'if (!yazi) return {};', '', JSOKU), C6 = S6(...YAZIS, '', 'if (!yazi) return sepet;', YENIMI, '', ...DONGU(), '', 'return sepet;');
// ---- Gösteriler: Efe'nin trambolini, balonlar ----
const TR = (kosul) => F('main(c)', PD[0], PD[1].replace(';', ','), '    ad = "acik_trambolin";', '', ...DUR(`defter.getString(ad) ${kosul}`, 'Trambolin'), '', 'p.setMotion(0, 0.7, 0);', 'p.send("§bHoppa!");');
const SATIR = [...F('satir(c, ozellik)', 'var defter = c.getServer().getStates();', '', 'return defter.getString("acik_" + ozellik);'), '', ...F('main(c)', 'var p = c.getSubject(),', '    ben = p.getStates();', '', 'p.send("trambolin: " + satir(c, "trambolin"));', 'p.send("kayık: " + satir(c, "kayik"));', 'p.send("denemeci: " + ben.has("deneyen"));')];
const BALON = F('main(c)', 'var p = c.getSubject(),', '    parca = "kirmizi=5;mavi=2".split(";"),', '    balon = {};', '', 'for (var i = 0; i < parca.length; i++)', '{', '    var ikili = parca[i].split("=");', '    balon[ikili[0]] = ikili[1];', '}', '', 'balon.kirmizi = balon.kirmizi + 1;', 'p.send("Kırmızı balon: " + balon.kirmizi);');
const KUP = (ad, x1, y1, z1, x2, y2, z2) => { const l = [], [id, ...ek] = [ad].flat(); for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([id, x, y, z, ...ek]); return l; };
const TBLOK = [...KUP(['wool', 11], -2, 63, -2, 2, 63, 2), ...KUP('slime', -1, 63, -1, 1, 63, 1)], OT = {defterGoster: true, sunucuDefter: {acik_kuyu: 'herkes'}, gorus: 1, bloklar: TBLOK, varliklar: [['villager', 3.4, 5.5], ['villager', -2.6, 6.2]]}, SET = (ne) => `/mp state set ~ acik_trambolin ${ne}`;
// ---- Sunucular ----
const YZ = (ic, gun = 'bugün') => ({ic, gun}), MOD = {...Object.fromEntries(['mappet', 'mclib', 'metamorph'].map((x) => [`mods/${x}-1.12.2.jar`, {boy: 1, gun: '1 Aralık'}])), 'world/level.dat': {boy: 1, gun: 'bugün'}}, SR = (defter, kisiler, ek = {}) => ({dosya: {...MOD, 'world/mappet/states.json': YZ(defter), ...ek}, konsol: ['[Server thread/INFO]: Done (4.812s)! For help, type "help" or "?"'], yedeksiz: true, oyuncular: Object.fromEntries(kisiler.map((x) => [x, {}]))});
const GV = (ben) => ({ben, opler: [ben], acik: false}), SELAM = M(F('main(c)', 'c.getSubject().send("§eHoş geldin!");')), JS = (ad, l) => ({[`world/mappet/scripts/${ad}.js`]: YZ(M(l))}), DORT = ['Ece', 'Can', 'Naz', 'Kaan'];
const K4 = {scripts: {selam: SELAM}, guvenlik: GV('Kaptan'), sunucu: {canli: SR({para_basla: 10}, DORT), deneme: SR({acik_carsi: 'herkes', test_puan: 999}, [], JS('carsi', C2))}};
const LOG = (l) => l.map(([s, duzey, yazi]) => ({saat: '2026_12_22 ' + s, duzey, yazi})), E = 'ERROR', I = 'INFO', JH = 'in main() at line 16: SyntaxError: Invalid JSON: <json>:1:0 Expected json literal but found e', CH = "[Mappet Script] 'carsi' failed ", EV = (ad) => `ev: ${ad} evini kaydetti`;
const CARSI5 = [...F('acikMi(c, ozellik, p)', ACMA, '', HERKES, '', `return d === "deneme" && ${DENEYEN};`), '', ...F('sepetOku(p)', YAZI, '', 'if (!yazi) return {};', '', JSOKU), '', ...F('main(c)', PP, '', ...DUR('!acikMi(c, "carsi", p)'), '', 'var sepet = sepetOku(p);', '', ...ANA6.slice(5, 8).map((x) => x.slice(4)))];
const EV5 = F('main(c)', 'var p = c.getSubject(),', '    yer = p.getPosition();', '', 'p.getStates().setNumber("ev_x", yer.x);', 'p.getStates().setNumber("ev_z", yer.z);', 'p.send("§aEvin kaydedildi.");', 'mappet.getLogger().info("ev: " + p.getName() + " evini kaydetti");'), ARENA5 = F('main(c)', 'var son = c.getServer().getStates().getString("arena_son"),', '    p = c.getServer().getPlayer(son);', '', '// son kazananın puanı', 'var puan = p.getStates().getNumber("arena_puan");', '', 'c.getSubject().send("§eRekor " + puan + ", sahibi " + son + ".");');
const K5 = {
  log: LOG([['19:02:11', E, '[Mappet Script] \'arena\' failed in main() at line 7: TypeError: null has no such function "getStates"'], ['19:40:00', I, EV('Ece')], ['19:55:31', I, EV('Can')], ['20:41:06', E, CH + JH], ['20:41:52', I, EV('Naz')], ['20:42:19', E, CH + JH], ['20:44:03', I, EV('Can')], ['20:52:19', E, `${CH}37 more times since the last line; latest ${JH}`], ['20:53:40', I, EV('Kaan')]]),
  scripts: {carsi: M(CARSI5), ev: M(EV5), arena: M(ARENA5)}, guvenlik: GV('Kaptan'), sunucu: {canli: SR({acik_carsi: 'herkes', acik_ev: 'herkes', acik_arena: 'herkes'}, DORT)},
};
export const KURULUM = {4: K4, 5: K5}; export const KONTROL = {1: [B1, C1], 2: [B2, C2], 6: [B6, C6]};
const TRB = TR('!== "acik"'), TETIK = {blocks: [{id: 'trigger', ad: 'Trambolin', sagYazi: 'Trambolinde zıpla', solYazi: '', x: 2, y: 64, z: 2, sol: [], sag: [{tur: 'script', siklik: 1, ad: 'trambolin', fonksiyon: '', satirici: false, kod: ''}], carpisir: true}], ...S({trambolin: TRB})}, OS = {...OT, kip: 0, konum: [0.5, 0.5], kontrol: ['blok:0', 'sohbet'], sunucuDefter: {}}, KE4 = {scripts: {selam: SELAM}, guvenlik: GV('Efe'), sunucu: {canli: SR({para_basla: 10}, ['Defne', 'Mert', 'Ada', 'Ali']), deneme: SR({acik_trambolin: 'herkes'}, [], JS('trambolin', TRB))}};
const TH = "[Mappet Script] 'trambolin' failed ", THS = 'in main() at line 13: TypeError: null has no such function "getName"', KE5 = {
  log: LOG([['19:14:02', E, '[Mappet Script] \'kuyu\' failed in main() at line 7: TypeError: p.sned is not a function'], ['19:32:40', I, 'kuyu: Ada su çekti, kalan 45'], ['20:18:09', I, 'kuyu: Ali su çekti, kalan 44'], ['21:06:12', E, TH + THS], ['21:06:58', I, 'kuyu: Defne su çekti, kalan 43'], ['21:07:30', E, TH + THS], ['21:15:44', E, `${TH}22 more times since the last line; latest ${THS}`], ['21:16:20', I, 'kuyu: Mert su çekti, kalan 42']]),
  scripts: {trambolin: M(TRB), selam: SELAM}, guvenlik: GV('Efe'), sunucu: {canli: SR({acik_trambolin: 'herkes', acik_kuyu: 'herkes'}, ['Defne', 'Mert', 'Ada', 'Ali'])},
};
const O = {kontrol: ['sunucu']}, W = ['world', 'world/mappet', 'world/mappet/scripts'].map((x) => 'dosya/' + x), DJS = (ad) => `${W[2]}/${ad}.js`, ALIR = (ad) => ['snc/deneme', ...W, DJS(ad), 'snc/kopyala'], KOYAR = ['snc/canli', ...W, 'snc/yapistir'], YOLLA = (ad) => [...ALIR(ad), ...KOYAR];
// ---- Tahta: ev ve lambalar. x artı sol, x eksi sağ taraftır ----
const BOS = KUP('air', -11, 64, 1, 11, 72, 13), EVIC = [...BOS, ...KUP('planks', -8, 63, 5, 8, 63, 10), ...KUP('quartz_block', -8, 64, 10, 8, 67, 10), ...KUP('planks', -8, 68, 6, 8, 68, 10), ...KUP('log', -8, 64, 9, -8, 67, 9), ...KUP('log', 8, 64, 9, 8, 67, 9)], LAMBA = (ad, ...l) => l.flatMap((x) => [[ad, x, 66, 8], ['fence', x, 67, 8]]), KOL = (...l) => l.flatMap((x) => [['planks', x, 64, 8], ['lever', x, 65, 8]]);
const ODALAR = [...EVIC, ...KUP('log', 3, 64, 7, 3, 67, 9), ...KUP('log', -3, 64, 7, -3, 67, 9), ['chest', 6, 64, 9], ['bookshelf', -1, 64, 9], ['bookshelf', 1, 64, 9], ['crafting_table', -6, 64, 9]], DUMAN = (x, ...l) => l.map((z) => [z, 'smoke', x + 0.5, 66, 7.8, 22, 0.4, 0.05]), SEV = (z, x, zz) => [z, 'happyVillager', x, 66, zz, 14, 0.5, 0.1];
const CARSIB = [...BOS, ...KUP('planks', -8, 63, 5, 8, 63, 10), ...KUP('brick_block', -8, 64, 10, 8, 67, 10), ...KUP('planks', -7, 64, 8, 7, 64, 8), ...KUP(['wool', 14], -8, 68, 7, 8, 68, 10), ['hay_block', 6, 65, 8], ['melon_block', 4, 65, 8], ['pumpkin', -4, 65, 8], ['hay_block', -6, 65, 8], ['glowstone', 3, 67, 9], ['glowstone', -3, 67, 9]];
const KISI = (ad, x, z, o) => ({tur: 'player', ad, x, z, yon: 180, ...o}), KOYLU = (ad, x, z, o) => ({tur: 'villager', ad, x, z, yon: 180, ...o});
const OYUN = (ad, o) => ({t: 'oyun', x: 210, y: 40, w: 1500, h: 800, ad, gir: 4, bak: [[0, 0.5, 0.6, 0, 1]], ...o}), B = (y, yazi, punto, r, an, son, o) => ({t: 'buyuk', y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), ALT = (l) => l.map(([yazi, r, an, son]) => B(890, yazi, 110, r, an, son));
const KOD = (x, y, w, punto, r, an, son, ...satirlar) => ({t: 'kod', x, y, w, punto, r, an, ...(son ? {son} : {}), satirlar}), KAGIT = (x, y, w, baslik, isler, an, son, o) => ({t: 'kagit', x, y, w, baslik, gir: an, goster: an, ...(son ? {gizle: son} : {}), isler, ...o});
// ---- Kurulumun JSON yazısındaki yerler ----
const DM = '"deneme":\\{"dosya"', CNL = (y) => `"canli":\\{(?:(?!${DM}).)*${y}`, DNM = (y) => `${DM}.*${y}`, SON_ = (y) => `${y}[^"]*"\\]`, ONCEKI = '"world/mappet-packs/onceki\\.zip":', KCARSI = CNL('"world/mappet/scripts/carsi\\.js":'), PAKETLI = {kod: CNL(ONCEKI)}, VAR4 = {kod: KCARSI}, ONAYLI = '"onay":\\{(?:(?!"sunucu":).)*"carsi":', BEL = (y) => `"bellek":\\{[^}]*${y}`;
const YOKOYUNCU = SON_("Player '[^']*' cannot be found"), SKAPALI = '(?:"Sunucu kapandı\\."|"Sunucu kapalı: konsol[^"]*")\\]', SKOMUT = '(?:' + SON_('Bu kopyadaki konsol şunları bilir') + '|' + SON_('Kullanım: /mp') + '|' + SON_('Mappet güvenliği') + ')', TANIM = (l) => l.join('\n').replace(/[\\"]/g, (x) => '\\' + x).replace(/\n/g, '\\n').replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
// ---- Kısa yollar ----
const BASILI = (yol) => ({panel: `${yol}"][aria-pressed="true"][data-p="${yol}`}), IS = (z, ...l) => [...l.map((y) => [z, 'isaret', 'panel:' + y]), [z, 'fare', 'panel:' + l[l.length - 1]]], KUT = ['@0', 'kutla', 'panel:snc/komut'], SON = {kod: '^$'}, BAS = (z, ...l) => l.map((x) => [z, 'panelbas', x]), YER = (z) => [[z, 'fare', '$yer']];
const KOMUT = (z, yazi) => [[z, 'fare', 'panel:snc/komut'], [z, 'etiket', 'panel:snc/komut', yazi, 'sari', '@0+900']], KN = (z, yazi) => [[z, 'panelyaz', 'snc/komut', yazi], [z, 'panelbas', 'snc/gonder']];
const b = (...l) => l.map((x) => ['bas', x]), yaz = (p, m) => ['yaz', p, m], KNS = (...l) => l.flatMap((x) => [yaz('snc/komut', x), ['bas', 'snc/gonder']]), IPU = ['ipucu'], BSN = b('bastan', 'sunucu');
const PEX = 'mp pack export ', ONAY = 'mp security approve ', ACIK = 'mp state set ~ acik_', DNY = (ad) => `mp state set ${ad} deneyen 1`, KAPA = ACIK + 'carsi kapali', PRT = 'mp state print ~';

export default ders(oku({
  slug: 'yayin-ve-bakim', no: 121, seviye: 'zor', baslik: 'Yayınla ve bak',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 4, kurulum: TETIK, ortam: OS, duzen: 'oyun', on: 0.9, art: 1.1, c: [
      'Yeni bir trambolin yaptım, kodu sunucuda duruyor. Zıplamayı deniyorum. Daha kapalı!',
      ['Tek satır komut yazıyorum.', null, 0.3],
      'Bir daha deniyorum. Hoppa!',
      ['Bir şey bozulursa yine tek satır.', null, 0.6],
      'Trambolin kapandı. Sunucu hâlâ açık, kimse oyundan düşmedi!',
    ], i: [['@0:deniyorum', 'panelbas', 'blok/0'], ['@0:kapalı', 'fare', 'sohbet'], ['@1:satır', 'sohbetyaz', SET('acik')], ['@2:deniyorum', 'panelbas', 'blok/0'], ['@2:hoppa', 'kutla', 'oyun'], ['@3:bozulursa', 'sohbetyaz', SET('kapali')], ['@4:kapandı', 'panelbas', 'blok/0'], ['@4:hâlâ', 'fare', 'sohbet']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: TRB, ortam: OT, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Sunucun açık, içeride oyuncular var. Bugün, oyun sürerken yayın yapacaksın.',
      'Özelliği bir düğmeye bağlayacak, üç kişiye açacak, bozulunca tek satırla kapatacaksın. Sonra eski bir oyuncunun sepetini kurtaracaksın.',
    ], perde: {gorsel: GIRIS(121, 'Zor', 'Yayınla ve bak', [['Özelliği düğmeye bağlamak', '@1'], ['Yalnız üç kişiye açmak', '@1:üç'], ['Bozulunca hemen kapatmak', '@1:bozulunca'], ['Eski oyuncuyu unutmamak', '@1:eski']])}},
    // ---- 1: kapalı doğan özellik ----
    {ad: 'lamba', kisim: 'anlat', bolum: 'Koymak ve açmak', gosteri: true, adim: 1, kod: TRB, ortam: OT, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Evine yeni bir lamba takıyorsun. Sigortayı kapatır, lambayı takar, sonra düğmeye basarsın.',
      'Duman çıkarsa, düğmeyi kapatırsın. Evi yıkmazsın.',
      'Oyunda da böyle. Kodu koymak bir iş, özelliği açmak ayrı bir iş. İkisinin arasına bir düğme koyacağız.',
    ], perde: {gorsel: [
      OYUN('Yeni lamba', {gizle: '@2-4', ek: [[0, [...EVIC, ...KOL(-4), ['iron_block', 5, 65, 9], ['stone_button', 5, 66, 9]]], ['@0:takar', LAMBA('redstone_lamp', 0)], ['@0:basarsın', LAMBA('glowstone', 0)], ['@1:kapatırsın', LAMBA('redstone_lamp', 0)]], parcacik: [...DUMAN(0, '@1', '@1:duman+10', '@1:çıkarsa'), SEV('@1:yıkmazsın', 0.5, 7)],
        canlilar: [KISI('Sen', 1.4, 6.4, {yol: [[8, 1.4, 6.4], ['@0:sigortayı', 4.4, 6.8], ['@0:kapatır', 4.4, 6.8], ['@0:takar', 1, 6.8], ['@0:sonra', 1, 6.8], ['@0:basarsın', -2.6, 6.8]], salla: ['@0:kapatır', '@0:takar', '@0:basarsın', '@1:kapatırsın'], unlem: '@1:çıkarsa', bit: '@1:kapatırsın'}), KISI('Sen', -2.6, 6.8, {bas: '@1:kapatırsın', salla: ['@1:düğmeyi', '@1:kapatırsın+6']})]}),
      ...ALT([['Sigorta kapalı', 'turuncu', '@0:sigortayı', '@0:lambayı#1-3'], ['Lamba takıldı, yanmıyor', 'mavi', '@0:takar', '@0:düğmeye-3'], ['Düğmeye bas: yandı!', 'yesil', '@0:düğmeye', '@1-4'], ['Duman çıktı!', 'pembe', '@1', '@1:düğmeyi-3'], ['Düğmeyi kapat, evi yıkma', 'yesil', '@1:düğmeyi', '@2-4']]),
      B(110, 'Kodu koymak', 150, 'mavi', '@2:kodu', undefined, {alt: 'lambayı takmak', altAn: '@2:koymak+6'}), B(460, 'düğme', 150, 'sari', '@2:düğme', undefined), B(740, 'Özelliği açmak', 150, 'yesil', '@2:özelliği', undefined, {alt: 'düğmeye basmak', altAn: '@2:açmak+6'}), B(400, 'İki ayrı iş', 190, 'sari', '@2+4', '@2:kodu-4'),
    ]}},
    {ad: 'dugme', kisim: 'anlat', gosteri: true, adim: 1, kod: TR('=== "kapali"'), ortam: {...OT, sira: 2}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Düğmemiz, sunucunun defterinde tek bir satır. Efe şöyle yazmış. Satırda kapali yazıyorsa, dur.',
      ['Yeni sunucusunda deniyorum. Uçtum! Ama trambolini kimse açmamıştı ki.', null, 0.3],
      ['Sunucunun defterine bak. Kuyunun satırı var, trambolinin yok. Kapali da yazmadığı için, kendiliğinden açıldı.', null, 0.2],
      ['Soruyu ters çeviriyorum. Acik yazmıyorsa, dur. Yeniden deniyorum. Şimdi kapalı doğdu!', null, 0.3],
    ], i: [['@0:defterinde', 'fare', '4:getStates'], ['@0:satırda', 'fare', '7:=== "kapali"'], ['@0:dur', 'fare', '10:return'], ['@1:deniyorum', 'tikla', 'calistir'], ['@1:kimse', 'fare', 'sohbet'], ['@2', 'fare', 'defter'], ['@2', 'isaret', 'defter', '@2:kendiliğinden'], ['@2:kendiliğinden', 'fare', '13:setMotion'], ['@3:ters', 'degistir', 7, '=== "kapali"', '!== "acik"'], ['@3:deniyorum', 'tikla', 'calistir'], ['@3:kapalı', 'fare', 'sohbet'], ['@3:doğdu', 'kutla', 'sohbet']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Yeni çarşı, gelen herkese ekmek veriyor. Onu sunucunun defterindeki acik_carsi satırına bağla.',
      'Satırda acik yazmıyorsa, çarşı henüz kapalı mesajı gitsin, ekmek gitmesin.',
    ], i: [['@0:ekmek', 'fare', '5:p.giveItem'], ['@0:sunucunun', 'fare', '3:var p'], ['@1:mesajı', 'fare', 'gorev']]},
    // ---- 2: üç konumlu düğme ----
    {ad: 'konum', bolum: 'Üç konumlu düğme', gosteri: true, adim: 2, kod: SATIR, ortam: {kontrol: ['sohbet'], defterGoster: true, sunucuDefter: {acik_trambolin: 'herkes', acik_kayik: 'deneme'}}, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Açık ile kapalı arasında bir durak daha lazım. Yeni lambayı, ilk gün tek bir odaya takarsın.',
      'Duman çıkarsa bir oda karanlıkta kalır, bütün ev değil.',
      'Bizim odamız, güvendiğin üç oyuncu. Satırda herkes yazarsa herkes girer. Deneme yazarsa, yalnız onlar. Başka ne yazarsa yazsın, kimse.',
    ], perde: {gorsel: [
      OYUN('Üç oda', {gizle: '@2-4', ek: [[0, [...ODALAR, ...LAMBA('glowstone', 5, 0, -5)]], ['@0:lambayı', LAMBA('air', 5)], ['@0:takarsın', LAMBA('sea_lantern', 5)], ['@1:çıkarsa', LAMBA('redstone_lamp', 5)]], parcacik: [...DUMAN(5, '@1', '@1:çıkarsa', '@1:oda'), SEV('@1:bütün', 0.5, 7.4), SEV('@1:ev', -4.5, 7.4)],
        canlilar: [KISI('Sen', 1, 5.6, {yol: [[6, 1, 5.6], ['@0:yeni', 1, 5.6], ['@0:gün', 4.6, 6.4]], salla: ['@0:takarsın'], unlem: '@1:çıkarsa'})]}),
      ...ALT([['Hemen bütün eve mi?', 'turuncu', '@0:arasında', '@0:tek-3'], ['Yeni lamba, tek oda', 'mavi', '@0:tek', '@1-4'], ['Bir oda karanlık, ev aydınlık', 'yesil', '@1:karanlıkta', '@2-4'], ['Duman çıktı!', 'pembe', '@1', '@1:karanlıkta-3']]),
      B(360, 'Oda = üç denemeci', 170, 'sari', '@2', '@2:satırda-4'), ...[['herkes', 'herkes girer', 'yesil', '@2:satırda'], ['deneme', 'yalnız üç denemeci', 'sari', '@2:deneme'], ['başka her şey', 'kimse giremez', 'pembe', '@2:başka']].map(([yazi, alt, r, an], i) => B(60 + i * 335, yazi, 140, r, an, undefined, {alt, altAn: an + '+10'})),
    ]}},
    {ad: 'fonk', gosteri: true, adim: 2, kod: SATIR, ortam: {kontrol: ['sohbet'], defterGoster: true, sunucuDefter: {acik_trambolin: 'herkes', acik_kayik: 'deneme'}}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Bu kuralı her scripte yeniden yazma. Özelliğin adını alan tek bir fonksiyon yeter, satırın adını o kurar.',
      ['Çalıştırıyorum. Trambolin herkese açık, kayık denemede. Aynı fonksiyon, iki ayrı düğme!', null, 0.2],
      ['Denemeci miyim? false, hayır. O satır, oyuncunun kendi defterinde durur.', null, 0.3],
      ['Kendi defterime o satırı yazdırıp bir daha çalıştırıyorum. Şimdi true, artık denemeciyim!', null, 0.3],
    ], i: [['@0:adını', 'fare', '1:ozellik'], ['@0:fonksiyon', 'fare', '1:satir'], ['@0:kurar', 'isaret', '5:"acik_" + ozellik', '@1'], ['@1+18', 'tikla', 'calistir'], ['@1:trambolin', 'fare', 'sohbet'], ['@1:aynı', 'fare', '13:satir(c'], ['@1:iki', 'fare', '14:satir(c'], ['@2', 'fare', '15:has'], ['@2:oyuncunun', 'isaret', '11:p.getStates()', '@3'], ['@3:satırı', 'ekle', 12, '    ben.setNumber("deneyen", 1);\n'], ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:artık', 'kutla', 'sohbet']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. acikMi fonksiyonu şimdilik herkese evet diyor, içini sen yaz.',
      'Satırda herkes yazıyorsa true. Deneme yazıyorsa, yalnız deneyen satırı olan oyuncuya true. Geri kalan her durumda false.',
    ], i: [['@0:fonksiyonu', 'fare', '1:acikMi'], ['@0:evet', 'fare', '5:return true'], ['@1', 'fare', 'gorev']]},
    // ---- 3: soru ----
    {ad: 'soru', bolum: 'Gece yarısı', soru: 3, duzen: 'soru', c: ['Kısa bir soru. Gece yarısı yeni çarşın bozuldu, içeride yirmi beş oyuncu var. Bu düğme sana ne kazandırır?']},
    // ---- 4: üç kişiye aç ----
    {ad: 'plan', bolum: 'Yayının sırası', gosteri: true, adim: 4, kurulum: KE4, ortam: O, duzen: 'tahta', on: 0.4, art: 1, c: [
      'İki sunucun olsun. Denemede her şeyi bozabilirsin. Canlıda ise oyuncular var.',
      'Canlıya yayının sırası hep aynı. Geri dönüş paketini al, dosyayı koyup onayla, en son düğmeyi üç kişiye aç.',
      'Paketi dosyadan sonra alırsan, yeni dosya onun da içine girer. Geri dönecek yerin kalmaz.',
      'Bir de, her yayında tek değişiklik. Beş lamba birden takarsan, sigortayı hangisi attırdı, bilemezsin.',
    ], perde: {gorsel: [
      ...[['deneme', 'burada her şeyi boz', 'mavi', 4], ['canli', 'burada oyuncular var', 'yesil', '@0:canlıda']].map(([yazi, alt, r, an], i) => B(150 + i * 420, yazi, 170, r, an, '@1-4', {alt, altAn: i ? an + '+10' : '@0:bozabilirsin'})),
      KAGIT(460, 70, 1000, 'Yayının sırası', [['1. Geri dönüş paketi', '@1:geri'], ['2. Dosya ve onay', '@1:dosyayı'], ['3. Düğme: üç kişi', '@1:düğmeyi']], '@1', '@2-4'), B(830, 'Hep bu sırayla', 120, 'sari', '@1:sırası', '@2-4'),
      KAGIT(560, 60, 800, 'onceki.zip', [['selam.js', '@2+6'], ['carsi.js, yenisi!', '@2:yeni']], '@2-2', '@3-4', {okuma: [[2, '@2:içine']]}), B(720, 'Geri dönecek yer yok', 140, 'pembe', '@2:geri', '@3-4'),
      OYUN('Beş yeni lamba', {goster: '@3-2', gir: '@3-2', ek: [[0, EVIC], ['@3:beş', LAMBA('glowstone', 6, 3, 0, -3, -6)], ['@3:sigortayı', LAMBA('redstone_lamp', 6, 3, 0, -3, -6)]], parcacik: [6, 3, 0, -3, -6].flatMap((x) => DUMAN(x, '@3:sigortayı', '@3:hangisi')), canlilar: [KISI('Sen', 1, 6, {unlem: '@3:hangisi', salla: ['@3:beş']})]}), ...ALT([['Bir yayın, tek değişiklik', 'sari', '@3+4', '@3:beş-4'], ['Beşi birden yandı', 'turuncu', '@3:beş', '@3:sigortayı-3'], ['Hangisi attırdı?', 'pembe', '@3:sigortayı']]),
    ]}},
    {ad: 'yayin', gosteri: true, adim: 4, kurulum: KE4, ortam: {...O, sira: 2}, panel: 'sunucu', duzen: 'oyun', on: 0.5, art: 1.2, c: [
      'Efe trambolini yayınlıyor. Canlının konsolunda paketi alıyorum, adı donus.',
      ['Deneme sekmesine geçiyorum. Klasörleri açıp script dosyasını kopyalıyorum.', null, 0.2],
      ['Canlıda da aynı klasöre girip yapıştırıyorum.', null, 0.2],
      ['Onaylıyorum. Dosya canlıda, ama kimse görmüyor. Çünkü defterde satırı yok!', null, 0.2],
      ['Şimdi satıra deneme yazıyorum. Defne de denemeci oldu. Yalnız o zıplayabilir!', null, 0.2],
    ], i: [...KN('@0:konsolunda', PEX + 'donus'), ...BAS('@1:sekmesine+12', ...ALIR('trambolin')), ...BAS('@2:da+12', ...KOYAR), ...KN('@3+20', ONAY + 'trambolin'), ['@3:kimse', 'fare', 'panel:' + DJS('trambolin')], ...KN('@4:satıra+12', ACIK + 'trambolin deneme'), ...KN('@4:defne', DNY('Defne')), ['@4:zıplayabilir', 'kutla', 'panel:snc/komut']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Çarşı deneme sunucusunda hazır. Canlıda onceki adıyla paketi al, sonra carsi dosyasını kopyala ve onayla.',
      'En son acik_carsi satırına deneme yaz. Denemecilerin Ece, Can ve Naz. Bütün komutlar canlının konsoluna.',
    ], i: [['@0:deneme', 'fare', 'panel:snc/deneme'], ...KOMUT('@0:onceki', PEX + 'onceki'), ['@1:canlının', 'isaret', 'panel:snc/canli']]},
    // ---- 5: tekrar eden hata ----
    {ad: 'alarm', bolum: 'Tekrar eden hata', gosteri: true, adim: 5, kurulum: KE5, ortam: O, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Üç kişi iki gün denedi, sorun çıkmadı. Herkese açtın. Ama yayın, açmakla bitmez.',
      'İlk yarım saat iki yere bak. Loglarda yeni bir hata, profile tablosunda yeni bir satır var mı?',
      'Duman alarmı bir kez bipleyip susarsa, pili eskimiştir. Durmadan ötüyorsa, duman var demektir.',
      'O zaman hemen kapat. Düşünmek sonra.',
    ], perde: {gorsel: [
      B(170, 'deneme', 170, 'sari', 4, '@0:herkese-4', {alt: 'üç kişi, iki gün', altAn: '@0:iki'}), B(170, 'herkes', 170, 'yesil', '@0:herkese', '@1-4', {alt: 'bütün sunucu', altAn: '@0:açtın'}), B(620, 'Yayın şimdi başladı', 140, 'turuncu', '@0:ama', '@1-4'),
      B(150, 'Loglar', 180, 'pembe', '@1:loglarda', '@2-4', {alt: 'yeni bir hata var mı?', altAn: '@1:hata'}), B(560, '/mp profile 30', 160, 'mavi', '@1:profile', '@2-4', {alt: 'yeni bir satır var mı?', altAn: '@1:satır'}), B(400, 'İlk yarım saat', 180, 'sari', '@1+2', '@1:loglarda-4'),
      OYUN('Duman alarmı', {goster: '@2-2', gir: '@2-2', ek: [[0, [...EVIC, ...LAMBA('glowstone', 4), ['wool', 0, 66, 9, 14], ['stone_button', 0, 67, 9], ['furnace', -4, 64, 9], ['chest', 3, 64, 9]]], ['@2:durmadan', [['lit_furnace', -4, 64, 9]]], ['@3:kapat', [['furnace', -4, 64, 9]]]],
        parcacik: [['@2:bipleyip', 'note', 0.5, 67.4, 8, 5, 0.3, 0.1], ...['@2:durmadan', '@2:durmadan+12', '@2:ötüyorsa', '@2:ötüyorsa+12', '@2:duman#2', '@2:var', '@2:demektir'].map((z) => [z, 'note', 0.5, 67.4, 8, 6, 0.5, 0.1]), ...['@2:durmadan', '@2:ötüyorsa', '@2:var', '@2!'].map((z) => [z, 'largesmoke', -3.5, 65.6, 8, 20, 0.5, 0.05])],
        canlilar: [KISI('Sen', 2, 6.2, {unlem: '@2:durmadan', bit: '@3'}), KISI('Sen', 2, 6.2, {bas: '@3', yol: [['@3', 2, 6.2], ['@3:kapat', -2.6, 6.8]], salla: ['@3:kapat']})]}),
      ...ALT([['Bir kez: eski bir iş', 'mavi', '@2:bir', '@2:durmadan-4'], ['Durmadan: senin yayının', 'pembe', '@2:durmadan', '@3-4'], ['Hemen kapat, sonra düşün', 'yesil', '@3']]),
    ]}},
    {ad: 'kapat', gosteri: true, adim: 5, kurulum: KE5, ortam: {...O, sira: 2}, panel: 'logs', duzen: 'oyun', on: 0.5, art: 1.2, c: [
      'Efe trambolini saat dokuzda herkese açtı. INFO kutusunu kapatıyorum, yalnız hatalar kalsın.',
      ['Kuyunun hatası yedide, yalnız bir kez. Eski bir iş, bekler. Trambolin ise dokuzdan beri susmuyor. Yirmi iki kez daha!', null, 0.3],
      ['Sunucunun bilgisayarına geçiyorum. Tek satır yazıyorum, trambolin kapandı.', null, 0.2],
      ['Satırlara bakıyorum. Kuyu hâlâ herkese açık, kimse düşmedi. Hatayı artık sakin sakin ararım.', null, 0.2],
    ], i: [...BAS('@0:kapatıyorum', 'log/INFO'), ['@1', 'fare', 'panel:log/satir/0'], ['@1', 'isaret', 'panel:log/satir/0', '@1:trambolin'], ['@1:trambolin', 'fare', 'panel:log/satir/2'], ['@1:yirmi', 'fare', 'panel:log/satir/3'], ['@1:yirmi', 'isaret', 'panel:log/satir/3', '@2'], ['@2:bilgisayarına+12', 'panelkapat'], ...BAS('@2:geçiyorum', 'sunucu'), ...KN('@2:tek', ACIK + 'trambolin kapali'), ...KN('@3:bakıyorum+12', PRT), ['@3:sakin', 'kutla', 'panel:snc/komut']]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Yeni bir özelliği bu akşam sekiz buçukta herkese açtın. Loglarda, ondan sonra başlayıp tekrar eden hatayı bul.',
      'O özelliğin satırına kapali yaz. Sunucu açık kalsın, öteki özellikler çalışsın.',
    ], i: [['@0:loglarda', 'fare', 'panel:log/INFO'], ['@1:satırına', 'fare', 'gorev']]},
    // ---- 6: eski oyuncu ----
    {ad: 'kaan', bolum: 'Eski oyuncu', gosteri: true, adim: 6, kod: BALON, ortam: {}, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Üç denemeci bu hatayı neden görmedi? Üçü de yeni oyuncuydu. Kaan ise geçen yıldan beri burada.',
      'Kaan’ın sepeti eski biçimde yazılmış. Yeni script ise JSON bekliyor. Eski fiş, yeni prize uymuyor.',
      'Hatayı yakalayıp boş sepet verirsen, alarmın pilini sökmüş olursun. Ses kesilir, Kaan’ın eşyaları da gider.',
      'Doğrusu, araya bir adaptör koymak. Eski yazıyı okuyup yeni biçime çevirmek.',
    ], perde: {gorsel: [
      OYUN('Yeni çarşı', {gizle: '@1-4', ek: [[0, CARSIB]], canlilar: [...[['Ece', 5.2, '@0:üçü'], ['Can', 2.6, '@0:de'], ['Naz', 0, '@0:yeni']].map(([ad, x, z]) => KOYLU(ad, x, 6.4, {salla: [z]})), KOYLU('Kaan', -8.4, 5, {bas: '@0:kaan-6', yol: [['@0:kaan', -8.4, 5], ['@0:geçen', -3.6, 6.4]], unlem: '@0:beri'})], parcacik: [SEV('@0:üçü', 5.2, 6), SEV('@0:de', 2.6, 6), SEV('@0:yeni', 0, 6), ['@0:beri', 'smoke', -3.6, 66, 6.4, 20, 0.4, 0.05]]}),
      ...ALT([['Neden görmediler?', 'sari', '@0:neden', '@0:üçü-3'], ['Üçü de yeni', 'yesil', '@0:üçü', '@0:kaan-4'], ['Kaan: bir yıllık oyuncu', 'pembe', '@0:kaan', '@1-4']]),
      B(60, 'Kaan’ın kaydı', 90, 'pembe', '@1', '@2-4'), KOD(250, 190, 1420, 100, 'pembe', '@1+4', '@2-4', 'ekmek:3,elma:2'), B(440, 'Scriptin beklediği', 90, 'yesil', '@1:yeni', '@2-4'), KOD(250, 570, 1420, 100, 'yesil', '@1:yeni+4', '@2-4', '{"ekmek":3,"elma":2}'), B(850, 'Eski fiş, yeni priz', 130, 'turuncu', '@1:eski#2', '@2-4'),
      KOD(410, 60, 1100, 80, 'turuncu', '@2-2', '@3-4', 'catch (e)', '{', '    return {};', '}'), B(670, 'Alarm sustu', 130, 'turuncu', '@2:ses', '@3-4'), B(850, '3 ekmek, 2 elma: gitti', 130, 'pembe', '@2:kaan', '@3-4'),
      KOD(250, 80, 1420, 100, 'pembe', '@3', undefined, 'ekmek:3,elma:2'), B(390, 'adaptör: sepetOku', 130, 'sari', '@3:adaptör'), KOD(250, 720, 1420, 100, 'yesil', '@3:yeni', undefined, '{"ekmek":3,"elma":2}'),
    ]}},
    {ad: 'balon', gosteri: true, adim: 6, kod: BALON, ortam: {}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Adaptörü balonlarda deneyelim. Beş kırmızı, iki mavi, hepsi tek bir yazının içinde.',
      ['Yazıyı noktalı virgülden bölüyorum, iki parça oldu. Her parçayı da eşittirden bölüyorum. Solda ad, sağda sayı.', null, 0.2],
      ['Bir kırmızı daha ekleyip çalıştırıyorum. Elli bir balon!', null, 0.3],
      ['Yazıdan gelen beş, hâlâ bir yazı. Yanına bir yazılınca elli bir oluyor. Number ile sayıya çeviriyorum.', null, 0.2],
      ['Yeniden. Beş, bir daha, altı!', null, 0.2],
    ], i: [['@0:beş', 'fare', '4:kirmizi=5'], ['@0:iki', 'fare', '4:mavi=2'], ['@1:noktalı', 'fare', '4:split'], ['@1:noktalı', 'etiket', '4:split', '"kirmizi=5"  "mavi=2"', 'mavi', '@1:her'], ['@1:eşittirden', 'fare', '9:split'], ['@1:solda', 'fare', '10:ikili[0]'], ['@1:sağda', 'fare', '10:ikili[1]'], ['@2:ekleyip', 'fare', '13:+ 1'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:elli', 'fare', 'sohbet'], ['@3:number', 'degistir', 10, '= ikili[1]', '= Number(ikili[1])'], ['@4+18', 'tikla', 'calistir'], ['@4:altı', 'fare', 'sohbet'], ['@4:altı', 'kutla', 'sohbet']]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende, Kaan’a bir adaptör yaz. sepetOku, bu eski yazıyı da okusun. Parçalar virgülle, ad ve sayı iki noktayla ayrılmış.',
      'Yeni kayıt süslü parantezle başlar, onu eskisi gibi oku. Kaan bir ekmek alınca, dört ekmeği ve iki elması olmalı.',
    ], i: [['@0:sepetoku', 'fare', '1:sepetOku'], ['@0:eski', 'fare', 'defter'], ['@0:parçalar', 'isaret', 'defter'], ['@1:eskisi', 'fare', '7:JSON.parse']]},
    // ---- 7: iki yazı ----
    {ad: 'ikiyazi', bolum: 'Kime yazıyorsun?', gosteri: true, adim: 6, kod: C6, ortam: {}, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Düzeltme hazır, düğme yine herkese açık. Geriye iki kısa yazı kaldı.',
      'Duyuruyu oyuncu okur. Ne değişti, ben ne yapacağım? Ona JSON hatasından söz etme, yalnız endişelenir.',
      'Betik günlüğünü altı ay sonraki sen okursun. Tarih, dosya, neden, nasıl geri dönülür.',
    ], perde: {gorsel: [
      B(380, 'İki yazı, iki okur', 170, 'sari', 4, '@1-4'), KAGIT(110, 90, 820, 'Duyuru', [['Ne değişti?', '@1:ne'], ['Ben ne yapacağım?', '@1:ben']], '@1-2'), B(700, 'Oyuncu okur', 100, 'yesil', '@1:oyuncu', undefined, {x: 110, w: 820}),
      KAGIT(990, 90, 820, 'Betik günlüğü', [['Tarih', '@2:tarih'], ['Dosya', '@2:dosya'], ['Neden', '@2:neden'], ['Geri dönüş', '@2:nasıl']], '@2-2'), B(860, 'Altı ay sonraki sen', 90, 'mavi', '@2:altı', undefined, {x: 990, w: 820}),
    ]}},
    {ad: 'sira7', gorev: 7, duzen: 'soru', c: ['Sıra sende, altı cümle var. Bunu okuyan ne yapacak? Oyuncunun işine mi yarar, senin işine mi?'], i: [['@0:altı', 'fare', 'parca-0'], ['@0:oyuncunun', 'fare', 'kutu-0'], ['@0:senin', 'fare', 'kutu-1']]},
    // ---- 8: yayın listesi ----
    {ad: 'sira8', bolum: 'Yayın listesi', gorev: 8, duzen: 'soru', c: [
      'Şimdi yayın listeni kur. On dört madde var, on tanesi kalacak. Uzun liste okunmaz.',
      'Her birine sor. Bunu atlarsam oyuncu zarar görür mü, ya da geri dönemez miyim? Seni zora sokan maddeyi de at.',
    ], i: [['@0:dört', 'fare', 'parca-0'], ['@0:kalacak', 'fare', 'kutu-0'], ['@1:at', 'fare', 'kutu-1']]},
    // ---- 9: kendi oyununda ----
    {ad: 'sira9', bolum: 'Kendi oyununda', gorev: 9, duzen: 'soru', c: ['Şimdi kendi yazdığın bir özellikle yap, bitirdikçe işaretle. Bir kez de bilerek kapat. Geri dönüşü, sakinken denemiş olursun.']},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 6, kod: C6, ortam: {}, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Kodu koymak ile özelliği açmak ayrı işlerdir. Satır yoksa, özellik kapalıdır.',
      'Yayının sırası, geri dönüş paketi, dosya, onay, üç kişi, sonra herkes.',
      'Tekrar eden hatada hemen kapat, sonra düşün.',
      'Eski kaydı olan bir oyuncuyla denemeden, herkese açma.',
    ], perde: {gorsel: OZET([['Satır yoksa kapalıdır.', '@0:satır'], ['Paket, dosya, onay, üç kişi, herkes.', '@1'], ['Tekrar ediyorsa hemen kapat.', '@2'], ['Eski kayıtla dene.', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık oyuncular içerideyken bile korkmadan yayın yaparsın, eline sağlık! Bugün bir özelliğine düğme tak. Sıradaki derste, elindeki parçalarla bir boss arenası kurmaya başlıyoruz.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-genel', hicsohbet: 's1-genel'},
      durum: [
        {hata: true, kod: '\\bc\\.getStates', ad: 's1-olay', yer: '~getStates', yazi: 'c.getServer().getStates()'}, {hata: true, kod: '[!=]==?\\s*acik\\b', ad: 's1-tirnak', yer: '~acik'}, {neden: 'satırı hiç yok', kod: '(?<![!=])={2,3}\\s*["\']kapal[ıi]["\']', ad: 's1-kapali', yer: '~kapal', yazi: '!== "acik"'}, {neden: 'satırı hiç yok', kod: '(?<![!=])={2,3}\\s*["\']acik["\']\\s*\\)\\s*\\{?\\s*p\\.send\\("§7', ad: 's1-ters', yer: '~acik"'},
        {neden: 'satırı hiç yok', kod: 'henüz kapalı', yok: 'return|\\belse\\b', ad: 's1-devam', yer: '~henüz kapalı'}, {neden: 'acik iken 0 ekmek', kod: 'getNumber|getBoolean', ad: 's1-sayi', yer: '~get', yazi: 'getString("acik_carsi")'}, {neden: 'acik iken 0 ekmek', yok: 'getServer', ad: 's1-oyuncu', yer: '~getStates'}, {neden: 'acik iken 0 ekmek', kod: 'get|has', ad: 's1-ad', yer: '~getString', yazi: '"acik_carsi" ve "acik"'},
        {neden: 'kapali iken çarşı yine', kod: '\\.has\\(', ad: 's1-has', yer: '~.has('}, {neden: 'Oyuncu neden bir şey', yok: 'satırı', ad: 's1-mesaj', yer: '~return', yazi: 'p.send("§7Çarşı henüz kapalı.");'}, {neden: 'açıkken de kapalı', ad: 's1-ikisi', yer: '~henüz kapalı'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni', eksik: 's2-genel', hicsohbet: 's2-genel'},
      durum: [
        {hata: null, kod: '\\{\\s*(?://[^\\n]*\\s*)?return true;\\s*\\}\\s*function main', ad: 's2-ayni', yer: '~return true'}, {hata: null, yok: 'function acikMi[^{]*\\{(?:(?!function main)[\\s\\S])*return', ad: 's2-don', yer: '~function acikMi', yazi: 'Cevabı return ile ver'}, {hata: null, kod: '["\']acik_?ozellik["\']', ad: 's2-tirnak', yer: '~ozellik"', yazi: '"acik_" + ozellik'},
        {neden: 'çarşı açık|da girdi', kod: '["\']deneme["\']\\s*\\|\\|', ad: 's2-veya', yer: '~||', yazi: '&&'}, {neden: 'olan oyuncu giremedi', kod: '(?:getServer\\(\\)\\.getStates\\(\\)|defter|sunucu)\\.(?:has|get\\w+)\\(\\s*["\']deneyen', ad: 's2-sunucu', yer: '~deneyen', yazi: DENEYEN}, {neden: 'acik_ev = herkes', ad: 's2-ev', yer: '~getString(', yazi: '"acik_" + ozellik'},
        {neden: 'da girdi', ad: 's2-hepsi', yer: '~deneme"', yazi: DENEYEN}, {neden: 'çarşı açık', ad: 's2-yok', yer: '~getString(', iyi: true}, {neden: 'herkes iken deneyen', ad: 's2-herkes', yer: '~deneme"', yazi: HERKES}, {neden: 'olan oyuncu giremedi', ad: 's2-denemeci', yer: '~deneyen', yazi: DENEYEN},
      ],
    },
    3: {dogru: ['s3-dogru'], soru: ['s3-dogru', 's3-duzelt', 's3-yedek'], ipucu: ['s3-ipucu']},
    4: {
      dogru: ['s4-dogru'], goster: 's4-goster', baska: false,
      kilavuz: [
        {ad: 'k-ekran', bitti: {panel: 'yol/'}}, {ad: 'k4-paket', bitti: PAKETLI}, {ad: 'k4-sekme', bitti: [VAR4, {panel: 'snc/yapistir'}, BASILI(DJS('carsi'))]}, {ad: 'k4-kopyala', bitti: [VAR4, {panel: 'snc/yapistir'}]}, {ad: 'k4-yapistir', bitti: VAR4}, {ad: 'k4-onay', bitti: {kod: ONAYLI}}, {ad: 'k4-ac', bitti: {kod: CNL(BEL('"acik_carsi":"deneme"'))}}, {ad: 'k4-kisi', bitti: SON},
      ],
      durum: [
        {kod: CNL(YOKOYUNCU), ad: 's4-adyok'}, {kod: CNL(SKAPALI), ad: 's-kapali'}, {kod: CNL(SKOMUT), ad: 's-komut'}, {neden: 'içinde carsi\\.js de var', ad: 's4-gec'}, {neden: 'onceki\\.zip yok', kod: KCARSI, ad: 's4-paketsiz'}, {neden: 'onceki\\.zip yok', kod: DNM(ONCEKI), ad: 's4-denemede'}, {neden: 'onceki\\.zip yok', kod: CNL('"world/mappet-packs/[^"]+\\.zip":'), ad: 's4-paketad'}, {neden: 'bir anda bütün', ad: 's4-herkes'},
        {neden: 'klasöründe carsi\\.js yok', kod: CNL('"(?!world/mappet/scripts/|scripts/)(?:[^"/]+/)*carsi\\.js":'), ad: 's4-yer'}, {neden: 'klasöründe carsi\\.js yok', kod: PAKETLI.kod, ad: 's4-paket', iyi: true}, {neden: 'onaysız duruyor', kod: PAKETLI.kod, ad: 's4-onay', iyi: true}, {neden: 'acik_carsi satırı yok', kod: DNM('"> mp state set ~'), ad: 's4-yanlisac'}, {neden: 'acik_carsi satırı yok', kod: '"> mp security approve all"', ad: 's4-hepsi', iyi: true},
        {neden: 'acik_carsi satırı yok', kod: ONAYLI, ad: 's4-ac', iyi: true}, {neden: 'acik_carsi = ', ad: 's4-deger'}, {neden: 'satırı olanlar: kimse', ad: 's4-kimse', iyi: true}, {neden: 'satırı olanlar: .*Kaan', ad: 's4-kaan'}, {neden: 'satırı olanlar: ', ad: 's4-kisi', iyi: true},
      ],
    },
    5: {
      dogru: ['s5-dogru'], goster: 's5-goster', baska: false,
      kilavuz: [{ad: 'k5-log', bitti: [{yapti: '^logsuz:'}, {panel: 'snc/gonder'}, {yapti: '^sunucu:'}]}, {ad: 'k5-bilgisayar', bitti: {panel: 'snc/gonder'}}, {ad: 'k5-komut', bitti: SON}],
      durum: [
        {kod: CNL(YOKOYUNCU), ad: 's5-dalga'}, {neden: 'Sunucuyu durdurdun|Sunucu kapalı', ad: 's5-durdu'}, {kod: CNL(SKOMUT), ad: 's-komut'}, {neden: 'carsi\\.js silinmiş', ad: 's5-sildi'}, {neden: 'acik_ev ve acik_arena', ad: 's5-temiz'}, {neden: 'acik_arena de kapanmış', ad: 's5-arena'}, {neden: 'acik_ev de kapanmış', ad: 's5-ev'}, {neden: 'hâlâ deneme', ad: 's5-deneme'},
        {neden: 'hâlâ herkes', kod: CNL(BEL('"(?!acik_carsi"|acik_ev"|acik_arena")[^"]+":')), ad: 's5-ad'}, {neden: 'hâlâ herkes', yok: `"carsi":"${TANIM(CARSI5)}`, ad: 's5-canlida'},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2', 's6-ipucu3'], goster: 's6-goster', tani: {degismedi: 's6-ayni', eksik: 's6-genel', hicsohbet: 's6-genel'},
      durum: [
        {hata: null, kod: '!yazi\\) return \\{\\};\\s*return JSON\\.parse\\(yazi\\);\\s*\\}', ad: 's6-ayni', yer: '~JSON.parse'}, {hata: null, kod: 'catch\\s*\\([^)]*\\)\\s*\\{[^}]*return\\s*(?:\\{\\s*\\}|sepet)\\s*;?\\s*\\}', ad: 's6-yut', yer: '~catch'}, {hata: true, kod: '!==?\\s*["\']\\{["\']\\s*\\)\\s*return\\s+JSON', ad: 's6-ters', yer: '~charAt', yazi: '=== "{"'}, {hata: null, kod: '!yazi\\)\\s*return\\s*;', ad: 's6-bos', yer: '~!yazi'},
        {hata: null, kod: 'split', yok: 'return\\s+(?!JSON)\\w+\\s*;?\\s*\\}', ad: 's6-don', yer: '~function sepetOku', yazi: 'En sonda: return sepet;'}, {kod: 'split\\(\\s*["\'](?![,:]["\'])', ad: 's6-ayrac', yer: '~split', yazi: 'split(",") ve split(":")'}, {hata: true, kod: 'JSON\\.parse', yok: 'split', ad: 's6-json', yer: '~JSON.parse'}, {neden: 'sepetinde "', ad: 's6-yazi', yer: '~ikili[1]', yazi: 'Number(ikili[1])'},
        {neden: 'elma yok', ad: 's6-tek', yer: '~split'}, {neden: 'sepetinde 1 yazıyor', kod: 'split', ad: 's6-nan', yer: '~ikili[', yazi: 'ikili[0] ad, ikili[1] sayı'}, {neden: '(?:^|\\n)Kaydı \\{', ad: 's6-yeni', yer: '~split', yazi: YENIMI},
      ],
    },
    7: {dogru: ['s7-dogru'], ipucu: ['s7-ipucu'], tasi: {0: 's7-acildi', 1: 's7-donus', 2: 's7-sepet', 3: 's7-profil', 4: 's7-aksam', 5: 's7-json'}},
    8: {dogru: ['s8-dogru'], ipucu: ['s8-ipucu'], tasi: Object.fromEntries(['tek', 'log', 'iki', 'paket', 'komut', 'hepsi', 'profil', 'yetki', 'kapali', 'op', 'uc', 'yazi', 'cuma', 'eski'].map((x, i) => [i, 's8-' + x]))},
    9: {dogru: ['s9-dogru']},
  },
  tepki: {
    'k-ekran': {c: ['Oyunun altındaki sunucu bilgisayarı düğmesine bas. İki sunucu da orada.'], i: IS('@0:düğmesine', 'sunucu')},
    's-kapali': {c: ['Canlı sunucu kapandı, içerideki herkes düştü. Yukarıdan başlat. Yayın için onu kapatman gerekmez.'], i: IS('@0:başlat', 'snc/baslat')},
    's-komut': {c: ['Konsol bu komutu tanımadı. Mappet’in komutları mp ile başlar, kelimelerin arasına birer boşluk konur.'], i: [['@0:kelimelerin', 'fare', 'panel:snc/komut']]},
    // ---- 1. Kapalı doğan özellik ----
    's1-dogru': {c: ['Çarşı kapalı doğdu! Kodu sunucuda, ama kimse görmüyor. Açmak artık tek satırlık bir komut.'], i: [['@0', 'kutla', 'sohbet']]},
    's1-ayni': {c: ['Çarşı hâlâ herkese ekmek veriyor. Vermeden önce, sunucunun defterindeki satıra baksın.'], i: [['@0:vermeden', 'fare', '5:p.giveItem']]},
    's1-olay': {c: ['Defter olayın değil, sunucunun. c’den sonra getServer yaz, sonra getStates.'].map((x) => [x, x.replace('c’den', 'ceden')]), i: YER('@0:getserver')},
    's1-tirnak': {c: ['Mappet acik diye bir kutu aradı, bulamadı. O bir yazı, iki tırnağın arasında dursun.'], i: YER('@0:tırnağın')},
    's1-kapali': {c: ['Kapali yazıyorsa kapat dedin. Yeni sunucuda o satır hiç yok, çarşı kendiliğinden açıldı. Acik yazmıyorsa kapat.'], i: YER('@0:yazmıyorsa')},
    's1-ters': {c: ['Şart ters duruyor. Açıkken kapatıyor, kapalıyken ekmek veriyor. Eşitse değil, eşit değilse diye sor.'], i: YER('@0:eşitse')},
    's1-devam': {c: ['Mesaj geldi, ama ekmek de geldi. Mesajın altına return yaz, script orada dursun.'], i: YER('@0:altına')},
    's1-sayi': {c: ['Bu satırda sayı değil, yazı duruyor. Onu getString ile oku.'], i: YER('@0:getstring')},
    's1-oyuncu': {c: ['Çarşı hiç açılmıyor, çünkü oyuncunun defterine bakıyorsun. Düğme, sunucunun defterinde.'], i: YER('@0:düğme')},
    's1-ad': {c: ['Çarşı, komutla açılınca da açılmıyor. Satırın adı acik_carsi, değeri acik olmalı. İkisinde de Türkçe harf yok.'], i: YER('@0:adı')},
    's1-has': {c: ['Satır var mı diye soruyorsun. Kapali yazınca da satır var! İçinde ne yazdığına bak.'], i: YER('@0:içinde')},
    's1-mesaj': {c: ['Ekmek gitmiyor, güzel! Ama oyuncu nedenini bilmiyor. Durmadan hemen üstte, çarşı henüz kapalı mesajını gönder.'], i: YER('@0:üstte')},
    's1-ikisi': {c: ['Çarşı açıkken de kapalı mesajı geliyor. O mesaj, şartın süslü parantezlerinin içinde dursun.'], i: YER('@0:mesaj#2')},
    's1-genel': {c: ['Daha olmadı. Satırda acik yazmıyorsa mesaj gitsin ve script dursun. Yazıyorsa ekmek gitsin.'], i: [['@0:satırda', 'fare', 'gorev']]},
    's1-ipucu': {c: ['Trambolini hatırla. Sunucunun defterini bir kutuya aldık, ekmekten önce ona sorduk.'], i: [['@0:kutuya', 'fare', '3:var p']]},
    's1-ipucu2': {c: ['Satır hiç yoksa getString boş yazı verir. Boş yazı da acik değildir, ayrıca sormana gerek yok.'], i: [['@0:getstring', 'etiket', 'editor', 'defter.getString("acik_carsi") !== "acik"', 'sari', '@0+900']]},
    's1-goster': {gosteri: true, kod: B1, ortam: {kontrol: ['sohbet'], defterGoster: true}, c: [
      ['Sunucunun defterini bir kutuya alıyorum.', null, 0.2], ['Satırda acik yazmıyorsa mesajı gönder ve dur.', null, 0.2], ['Çalıştırıyorum. Satır hiç yok, çarşı kapalı!', null, 0.3],
    ], i: [['@0:defterini', 'degistir', 3, PP, PD[0] + '\n    ' + PD[1]], ['@1:satırda+10', 'ekle', 5, DUR(SART1).map((x) => '    ' + x).join('\n') + '\n'], ['@2+18', 'tikla', 'calistir'], ['@2:satır', 'fare', 'sohbet'], ['@2:kapalı', 'kutla', 'sohbet']]},
    // ---- 2. acikMi ----
    's2-dogru': {c: ['Düğmenin artık üç konumu var! Yarın ev, öbür gün arena, hepsi bu fonksiyona sorar.'], i: [['@0', 'kutla', 'editor']]},
    's2-ayni': {c: ['Fonksiyon hâlâ herkese evet diyor. Sunucunun defterinden satırı oku, cevabı ona göre ver.'], i: YER('@0:evet')},
    's2-don': {c: ['Fonksiyon düşünüyor, ama cevabını söylemiyor. Bulduğun cevabın başına return yaz.'], i: YER('@0:cevabın')},
    's2-tirnak': {c: ['Tırnağın içindeki ozellik, yalnız bir yazı. Tırnağı alt çizgiden sonra kapat, adı artı ile ekle.'], i: YER('@0:tırnağı')},
    's2-veya': {c: ['İki soruyu veya ile bağladın, biri tutunca kapı açılıyor. İkisi birden tutmalı, ve işareti koy.'], i: YER('@0:ve')},
    's2-sunucu': {c: ['Denemeci satırını sunucunun defterinde aradın. O satır, oyuncunun kendi defterinde. p’den sor.'].map((x) => [x, x.replace('p’den', 'peden')]), i: YER('@0:oyuncunun')},
    's2-ev': {c: ['Evin düğmesi çarşıyı da açtı! Satırın adını, dışarıdan gelen ozellik ile kur.'], i: YER('@0:adını')},
    's2-hepsi': {c: ['Deneme yazınca herkes girdi. Oyuncunun kendi defterinde deneyen satırı var mı, onu da sor.'], i: YER('@0:oyuncunun')},
    's2-yok': {c: ['Konumlar tamam! Ama satır hiç yokken de çarşı açık. Yeni özellik kapalı doğsun, o durumda false dönsün.'], i: YER('@0:satır')},
    's2-herkes': {c: ['Denemeciler giriyor. Ama herkes yazınca, denemeci olmayan dışarıda kaldı. Herkes için hemen true döndür.'], i: YER('@0:hemen')},
    's2-denemeci': {c: ['Denemeci de dışarıda kaldı. Değerine değil, deneyen satırı var mı diye bak. Bunun emri has.'], i: YER('@0:deneyen')},
    's2-genel': {c: ['Daha olmadı. Görevdeki üç durumu sırayla dene. Herkes, deneme, geri kalan her şey.'], i: [['@0:görevdeki', 'fare', 'gorev']]},
    's2-ipucu': {c: ['Satırı bir kutuya oku. Adı, acik alt çizgi artı ozellik. Az önce trambolin ile kayık böyle okunmuştu.'], i: [['@0:kutuya', 'fare', '3:'], ['@0:adı', 'etiket', 'editor', '"acik_" + ozellik', 'sari', '@0+900']]},
    's2-ipucu2': {c: ['İki satır yeter. Herkes yazıyorsa hemen true. Kalanlar için, deneme yazıyor ve oyuncuda deneyen satırı var.'], i: [['@0:kalanlar', 'fare', '5:return']]},
    's2-goster': {gosteri: true, kod: B2, ortam: {kontrol: ['sohbet'], defterGoster: true, sunucuDefter: {acik_carsi: 'deneme'}}, c: [
      ['Satırı okuyorum, adı ozellik ile kuruluyor.', null, 0.2], ['Herkes yazıyorsa hemen true.', null, 0.2], ['Yoksa, deneme yazacak ve oyuncu denemeci olacak.', null, 0.2], ['Çalıştırıyorum. Ben denemeci değilim, kapı kapalı!', null, 0.3],
    ], i: [['@0:okuyorum', 'degistir', 3, '// herkes, deneme ya da kapalı', ACMA], ['@1:yazıyorsa', 'degistir', 5, 'return true;', HERKES], ['@2:deneme', 'ekle', 5, `\n    return d === "deneme" && ${DENEYEN};`], ['@3+18', 'tikla', 'calistir'], ['@3:kapı', 'fare', 'sohbet'], ['@3:kapalı', 'kutla', 'sohbet']]},
    // ---- 3. Soru ----
    's3-dogru': {c: ['Evet! Tek komut, tek satır. Ev kuran da arenada olan da hiçbir şey fark etmez. Sen de acele etmezsin.']},
    's3-duzelt': {c: ['Düğmeyi kapatınca lamba onarılmaz, yalnız duman durur. Hatayı yine sen ararsın. Peki öteki odalar ne olur?']},
    's3-yedek': {c: ['Yedek ayrı bir iş, onu paketle ya da zip ile alırsın. Düğmeyi kapatınca evde ne değişiyordu?']},
    's3-ipucu': {c: ['Dumanlı lambayı düşün. Düğmeyi kapattın, evi yıkmadın. Evdekiler ne yapmaya devam etti?']},
    // ---- 4. Üç kişiye aç ----
    's4-dogru': {c: ['Yayında! Çarşıyı yalnız üç kişi görüyor. Geri dönmek istersen, paketin de hazır.'], i: [KUT]},
    's4-paket': {c: ['Geri dönüşün hazır! Şimdi deneme sekmesinden carsi dosyasını kopyala, canlıda aynı klasöre yapıştır.'], i: IS('@0:deneme', 'snc/deneme')},
    's4-gec': {c: ['Paketi, dosyayı koyduktan sonra aldın. Yeni çarşı onun da içinde. Dosyayı canlıdan sil, paketi yeniden al, sonra yapıştır.'], i: IS('@0:sil', DJS('carsi'), 'snc/sil')},
    's4-paketsiz': {c: ['Dosya canlıya geldi, ama geri dönüş paketi yok. Dosyayı sil, paketi al, sonra yeniden yapıştır.'], i: IS('@0:sil', DJS('carsi'), 'snc/sil')},
    's4-denemede': {c: ['Paketi deneme sunucusunda aldın. Geri dönecek olan canlı. Üstten canlı sekmesine geç, komutu orada yaz.'], i: IS('@0:sekmesine', 'snc/canli')},
    's4-paketad': {c: ['Paket alındı, ama adı farklı. Bozulduğu gece aradığını hemen bul. onceki adıyla bir daha al.'], i: KOMUT('@0:adıyla', PEX + 'onceki')},
    's4-yer': {c: ['Dosya canlıya geldi, ama yanlış klasörde. Mappet scriptleri yalnız scripts klasöründe arar. Sil, oraya yapıştır.'], i: IS('@0:sil', 'snc/sil')},
    's4-onay': {c: ['Dosya yerinde! Dışarıdan gelen script onay bekler. Canlının konsolunda onu onayla.'], i: KOMUT('@0:onu', ONAY + 'carsi')},
    's4-hepsi': {c: ['Onay geçti, ama all, okumadığın scriptleri de onaylar. Bir dahaki sefer yalnız adını yaz. Şimdi satıra deneme yaz.'], i: KOMUT('@0:satıra', ACIK + 'carsi deneme')},
    's4-ac': {c: ['Onaylandı! Çarşı canlıda, ama kapalı duruyor. Tam istediğimiz gibi. Şimdi satırına deneme yaz.'], i: KOMUT('@0:satırına', ACIK + 'carsi deneme')},
    's4-yanlisac': {c: ['Bu satırı deneme sunucusuna yazdın, canlının haberi yok. Canlı sekmesine geç, orada yaz.'], i: IS('@0:sekmesine', 'snc/canli')},
    's4-herkes': {c: ['Çarşı bir anda bütün sunucuya açıldı! Duman çıkarsa herkes görür. Satıra deneme yaz, eskisinin üstüne geçer.'], i: KOMUT('@0:satıra', ACIK + 'carsi deneme')},
    's4-deger': {c: ['Satır yazıldı, ama değeri deneme değil. Fonksiyon başka her şeyi kapalı sayar. Küçük harfle deneme yaz.'], i: KOMUT('@0:küçük', ACIK + 'carsi deneme')},
    's4-kimse': {c: ['Düğme deneme konumunda, ama denemecin yok. Şu an kimse giremez. Ece’nin defterine deneyen satırını yaz.'], i: KOMUT('@0:ece’nin', DNY('Ece'))},
    's4-kisi': {c: ['Biri oldu! Yukarı ok tuşu son komutu geri getirir, yalnız adı değiştir. Ece, Can, Naz.'], i: KOMUT('@0:adı', DNY('Can'))},
    's4-kaan': {c: ['Kaan denemeci değildi. clear ile onun satırını sil, yalnız Ece, Can ve Naz kalsın.'].map((x) => [x, x.replace('clear', 'kliır')]), i: KOMUT('@0:sil', 'mp state clear Kaan deneyen')},
    's4-adyok': {c: ['Canlıda bu adda bir oyuncu yok. Adı tam yaz, büyük harfle başlasın. Sunucunun kendi defteri için dalga işareti koy.'], i: [['@0:adı', 'fare', 'panel:snc/komut']]},
    'k4-paket': {c: ['Canlı sekmesinde dur. Konsola mp pack export onceki yaz. Bu, geri dönüş yolun.'], i: [['@0', 'isaret', 'panel:snc/canli'], ...KOMUT('@0:konsola', PEX + 'onceki')]},
    'k4-sekme': {c: ['Deneme sekmesine geç. world, mappet, scripts içine gir, carsi dosyasını seç.'], i: [['@0', 'isaret', 'panel:snc/deneme'], ...IS('@0:world', ...W, DJS('carsi'))]},
    'k4-kopyala': {c: ['Dosya seçili. Kopyala düğmesine bas.'], i: IS('@0:düğmesine', 'snc/kopyala')},
    'k4-yapistir': {c: ['Kopyaladın. Canlı sekmesinde de world, mappet, scripts içine gir, buraya yapıştır düğmesine bas.'], i: [['@0:canlı', 'isaret', 'panel:snc/canli'], ...IS('@0:world', ...W), ['@0:yapıştır', 'fare', 'panel:snc/yapistir']]},
    'k4-onay': {c: ['Canlının konsoluna mp security approve carsi yaz.'], i: [['@0', 'isaret', 'panel:snc/canli'], ...KOMUT('@0:konsoluna', ONAY + 'carsi')]},
    'k4-ac': {c: ['Şimdi düğme. Canlının konsolunda acik_carsi satırına deneme yaz.'], i: [['@0:canlının', 'isaret', 'panel:snc/canli'], ...KOMUT('@0:konsolunda', ACIK + 'carsi deneme')]},
    'k4-kisi': {c: ['Üç denemeci kaldı. Ece, Can ve Naz için ayrı ayrı, deneyen satırını bir yap.'], i: [['@0', 'isaret', 'panel:snc/canli'], ...KOMUT('@0:deneyen', DNY('Ece'))]},
    's4-goster': {gosteri: true, kurulum: K4, ortam: O, panel: 'sunucu', duzen: 'oyun', c: [
      ['İlk iş, canlıda geri dönüş paketi.', null, 0.4], ['Deneme sekmesinden çarşının dosyasını kopyalıyorum.', null, 0.2], ['Canlıda aynı klasöre girip yapıştırıyorum.', null, 0.2], ['Onaylıyorum, satıra deneme yazıyorum.', null, 0.2], ['Sonra üç denemeci. Ece, Can, Naz. Yayında!', null, 0.2],
    ], i: [...KN('@0', PEX + 'onceki'), ...BAS('@1:sekmesinden+12', ...ALIR('carsi')), ...BAS('@2:aynı+12', ...KOYAR), ...KN('@3+20', ONAY + 'carsi'), ...KN('@3:satıra', ACIK + 'carsi deneme'), ...['Ece', 'Can', 'Naz'].flatMap((x) => KN('@4:' + x.toLowerCase(), DNY(x)))]},
    // ---- 5. Tekrar eden hata ----
    's5-dogru': {c: ['Çarşı kapandı, ev ve arena çalışıyor, kimse düşmedi! Şimdi hatayı sakin sakin arayabilirsin.'], i: [KUT]},
    's5-dalga': {c: ['Konsol o adı bir oyuncu sandı. Düğme sunucunun defterinde. set sözcüğünden sonra dalga işareti koy.'], i: KOMUT('@0:dalga', ACIK + '<özellik> kapali')},
    's5-durdu': {c: ['Sunucuyu durdurdun, bir çarşı için herkes oyundan düştü. Baştan kur düğmesine bas, bu kez yalnız düğmeyi kapat.'], i: IS('@0:baştan', 'bastan')},
    's5-sildi': {c: ['Dosyayı sildin, düzeltmek için o lazımdı. Lambayı söküp atma. Baştan kur, yalnız satırına kapali yaz.'], i: IS('@0:baştan', 'bastan')},
    's5-temiz': {c: ['Bütün defter silindi. Ev de arena da kapandı! Baştan kur, bu kez yalnız tek satırı değiştir.'], i: IS('@0:baştan', 'bastan')},
    's5-arena': {c: ['Arenanın hatası saat yedide, yalnız bir kez. Yayından önce. Arenaya yeniden herkes yaz, sonra tekrar eden ada bak.'], i: KOMUT('@0:herkes', ACIK + 'arena herkes')},
    's5-ev': {c: ['Evin günlükte hiç hatası yok, satırları yalnız haber veriyor. Eve yeniden herkes yaz, sonra hatalara bak.'], i: KOMUT('@0:herkes', ACIK + 'ev herkes')},
    's5-deneme': {c: ['Yalnız denemecilere kıstın, ama eski kaydı olan denemeci yine hata alır. Duman varken tamamen kapat, kapali yaz.'], i: KOMUT('@0:tamamen', KAPA)},
    's5-ad': {c: ['Deftere yeni bir satır yazdın, ama hiçbir script ona bakmıyor. Satırın adı acik ile başlar, alt çizgi, sonra scriptin adı.'], i: KOMUT('@0:adı', ACIK + '<özellik> kapali')},
    's5-canlida': {c: ['Oyuncular içerideyken scripti düzeltme, aceleyle ikinci bir hata eklersin. Şimdi yalnız düğmesini kapat.'], i: [['@0:düğmesini', 'fare', 'panel:kapat']]},
    'k5-log': {c: ['Loglar bölümünde INFO kutusunun işaretini kaldır, yalnız hatalar kalsın. Sonra saatlere bak.'], i: [['@0', 'isaret', 'panel:bolum/logs'], ...IS('@0:kutusunun', 'log/INFO')]},
    'k5-bilgisayar': {c: ['Saat sekiz buçuktan sonra başlayan ad hangisi? Onu aklında tut. Paneli kapat, sunucu bilgisayarını aç.'], i: [['@0:kapat', 'isaret', 'panel:kapat'], ...IS('@0:sunucu', 'sunucu')]},
    'k5-komut': {c: ['Konsola mp state set, dalga işareti, sonra tekrar eden özelliğin satırı. Sonuna kapali yaz.'], i: KOMUT('@0:konsola', ACIK + '<özellik> kapali')},
    's5-goster': {gosteri: true, kurulum: K5, ortam: O, panel: 'logs', duzen: 'oyun', c: [
      ['Yalnız hatalar kalsın. Çarşı, yayından beri otuz yedi kez daha takılmış.', null, 0.2], ['Sunucu bilgisayarında onun satırına kapali yazıyorum.', null, 0.2], ['Bir daha bakıyorum. Ev ile arena hâlâ herkese açık!', null, 0.2],
    ], i: [...BAS('@0', 'log/INFO'), ['@0:otuz', 'fare', 'panel:log/satir/3'], ['@0:otuz', 'isaret', 'panel:log/satir/3', '@1'], ['@1:bilgisayarında+12', 'panelkapat'], ...BAS('@1:bilgisayarında+12', 'sunucu'), ...KN('@1:satırına', KAPA), ...KN('@2:bakıyorum', PRT)]},
    // ---- 6. Eski oyuncu ----
    's6-dogru': {c: ['Kaan sepetini kaybetmedi! Kaydı da yeni biçime geçti, adaptöre bir daha ihtiyacı olmayacak.'], i: [['@0', 'kutla', 'defter']]},
    's6-ayni': {c: ['Kaan’ın eski yazısı hâlâ JSON.parse içine giriyor, orada takılıyor. O satırdan önce, yazı süslü parantezle mi başlıyor diye sor.'], i: YER('@0:satırdan')},
    's6-yut': {c: ['Kırmızı satır gitti, Kaan’ın üç ekmeğiyle iki elması da! Alarmın pilini sökme, eski yazıyı çevir.'], i: YER('@0:alarmın')},
    's6-ters': {c: ['Soru ters duruyor, eski yazıyı JSON.parse okumaya çalışıyor. Süslü parantezle başlıyorsa oku, eşit mi diye sor.'], i: YER('@0:eşit')},
    's6-bos': {c: ['Kaydı olmayan oyuncuya hiçbir şey vermiyorsun, script de orada takılıyor. Ona boş bir sepet döndür.'], i: YER('@0:boş')},
    's6-don': {c: ['Sepeti doldurdun, ama geri vermedin. Döngünün altında return ile sepeti döndür.'], i: YER('@0:döngünün')},
    's6-ayrac': {c: ['Deftere bir daha bak. Parçaların arasında virgül, ad ile sayının arasında iki nokta var. Oradan böl.'], i: [['@0', 'fare', 'defter'], ...YER('@0:oradan')]},
    's6-json': {c: ['Eski yazı hâlâ JSON.parse içine giriyor. Süslü parantezle başlamıyorsa, virgülden bölüp kendin oku.'], i: YER('@0:virgülden')},
    's6-yazi': {c: ['Üç ekmek, bir daha, otuz bir oldu! Yazıdan gelen sayı hâlâ yazı. Balonlardaki gibi Number ile çevir.'], i: YER('@0:number')},
    's6-tek': {c: ['Ekmekler tamam! Ama elmalar kayboldu. Virgülden böl, bütün parçaları bir döngüyle dolaş.'], i: YER('@0:virgülden')},
    's6-nan': {c: ['Kaan’ın üç ekmeği sepete girmedi. İkiye bölünce, sıfırıncısı ad, birincisi sayı.'], i: YER('@0:birincisi')},
    's6-yeni': {c: ['Kaan kurtuldu! Ama yeni kaydı olanın sepeti bozuldu. Yazı süslü parantezle başlıyorsa, onu JSON.parse okusun.'], i: YER('@0:yazı')},
    's6-genel': {c: ['Daha olmadı. Eski yazı, yeni yazı ve boş kayıt, üçünden de sağlam bir sepet dönmeli.'], i: [['@0:eski', 'fare', 'gorev']]},
    's6-ipucu': {c: ['İlk soru, yazı süslü parantezle mi başlıyor? Öyleyse yeni kayıt, onu JSON.parse okur.'], i: [['@0:onu', 'fare', '7:return'], ['@0:onu', 'etiket', 'editor', YENIMI, 'sari', '@0+900']]},
    's6-ipucu2': {c: ['Değilse eski yazı. Virgülden böl, her parçayı da iki noktadan. Balonlarda da iki kez bölmüştük.'], i: [['@0:virgülden', 'etiket', 'editor', 'yazi.split(",")   parca[i].split(":")', 'sari', '@0+900']]},
    's6-ipucu3': {c: ['Adı köşeli parantezle sepete yaz, sayıyı Number ile çevir. En sonda sepeti döndür.'], i: [['@0:adı', 'etiket', 'editor', 'sepet[ikili[0]] = Number(ikili[1]);', 'sari', '@0+900']]},
    's6-goster': {gosteri: true, kod: B6, ortam: {taze: 'kod', defter: {sepet: 'ekmek:3,elma:2'}, defterGoster: true}, c: [
      ['Boş bir sepet açıyorum. Süslü parantezle başlayan yeni kayıttır, eskisi gibi okunsun.', null, 0.2], ['Değilse virgülden, sonra iki noktadan bölüyorum. Sayıyı çeviriyorum, sepeti döndürüyorum.', null, 0.3], ['Çalıştırıyorum. Dört ekmek, elmalar da yerinde!', null, 0.3],
    ], i: [['@0:boş', 'degistir', 3, YAZI, YAZIS[0] + '\n    ' + YAZIS[1]], ['@0:süslü', 'degistir', 6, 'return {};', 'return sepet;\n    ' + YENIMI], ['@1:virgülden', 'degistir', 9, JSOKU, [...DONGU(), '', 'return sepet;'].map((x, i) => (x && i ? '    ' + x : x)).join('\n')], ['@2+18', 'tikla', 'calistir'], ['@2:dört', 'fare', 'sohbet'], ['@2:elmalar', 'fare', 'defter'], ['@2:yerinde', 'kutla', 'defter']]},
    // ---- 7. Kime yazıyorsun? ----
    's7-dogru': {c: ['Altısı da yerinde! Duyuru oyuncuyu rahatlatır, günlük seni.'], i: [['@0', 'kutla', 'metin']]},
    's7-ipucu': {c: ['Cümlede dosya, komut ya da sayı mı var, yoksa oyuncunun ne yapacağı mı?']},
    's7-acildi': {c: ['Bunu okuyan, koşup meydana gidecek. Bedava ekmeği kim ister?']},
    's7-donus': {c: ['Oyuncu bu komutu yazamaz ki. Gece yarısı bu satırı kim arar?']},
    's7-sepet': {c: ['Sepetim gitti mi diye merak eden kim? Cümle ona sesleniyor.']},
    's7-profil': {c: ['Milisaniye, oyuncuya bir şey söylemez. Yavaşlığın nereden geldiğini bir ay sonra kim arar?']},
    's7-aksam': {c: ['Sunucu kapanınca oyundan düşecek olan kim? Haberi ona ver.']},
    's7-json': {c: ['Dosya adı ve JSON, oyuncuyu yalnız endişelendirir. Bunu altı ay sonra kim okumak ister?']},
    // ---- 8. Yayın listesi ----
    's8-dogru': {c: ['On maddelik listen hazır! Bir kâğıda yaz, her yayında üstünden geç.'], i: [['@0', 'kutla', 'metin']]},
    's8-ipucu': {c: ['Çıkacak dört madde, işi hızlandırıyor gibi görünür. Ama ya riski büyütür, ya da hatayı gizler.']},
    's8-tek': {c: ['Beş lambayı hatırla. Bu madde olmasa, hangisinin attırdığını nasıl bulurdun?']},
    's8-log': {c: ['Yayın açmakla bitmiyordu. Alarmın öttüğünü nereden duyacaksın?']},
    's8-iki': {c: ['İki özellik daha eklersen, bu yayında kaç değişiklik olur?']},
    's8-paket': {c: ['Bunu atlarsan ve çarşı bozulursa, neye geri dönersin?']},
    's8-komut': {c: ['Gece yarısı, uykuluyken o komutu baştan düşünmek ister misin?']},
    's8-hepsi': {c: ['all, okumadığın scripti de onaylar. Bu seni korur mu, zora mı sokar?']},
    's8-profil': {c: ['Yavaşlık, Loglara hata yazmaz. Bunu atlarsan onu nereden görürsün?']},
    's8-yetki': {c: ['Geçen derste Naz’ın kolunu hatırla. Op hesabın neyi gizliyordu?']},
    's8-kapali': {c: ['Bu dersin ilk görevi buydu. Defterde satır yokken ne olmalı?']},
    's8-op': {c: ['Yetkili denemeci, sıradan oyuncunun gördüğünü görebilir mi?']},
    's8-uc': {c: ['Duman çıkarsa kaç kişi görsün istersin, üç mü, bütün sunucu mu?']},
    's8-yazi': {c: ['Altı ay sonra bu yayını nereden hatırlayacaksın?']},
    's8-cuma': {c: ['En kalabalık saatte bozulursa kaç kişi etkilenir? Başında kim olur?']},
    's8-eski': {c: ['Bu maddeyi atladığımızda, Kaan’ın başına ne gelmişti?']},
    's9-dogru': {c: ['Kendi özelliğin de artık bir düğmeye bağlı! Bundan sonra her yeni scriptin ilk satırı bu soru olsun.'], i: [['@0', 'kutla', 'metin']]},
  },
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-olay', C1.map((x) => x.replace('c.getServer().', 'c.'))], ['s1-tirnak', G1('defter.getString("acik_carsi") !== acik')], ['s1-kapali', G1('defter.getString("acik_carsi") === "kapali"')], ['s1-ters', G1('defter.getString("acik_carsi") === "acik"')], ['s1-devam', C1.filter((x) => !/return/.test(x))], ['s1-ipucu', [IPU]], ['s1-ipucu2', [IPU]],
      ['s1-sayi', G1('defter.getNumber("acik_carsi") !== 1')], ['s1-oyuncu', C1.map((x) => x.replace('c.getServer()', 'p'))], ['s1-ad', G1('defter.getString("açık_çarşı") !== "acik"')], ['s1-has', G1('!defter.has("acik_carsi")')], ['s1-mesaj', C1.filter((x) => !/henüz/.test(x))],
      ['s1-ikisi', F('main(c)', ...PD, '', 'p.send("§7Çarşı henüz kapalı.");', 'if (defter.getString("acik_carsi") !== "acik") return;', '', EKMEK, ALDIN)], ['s1-dogru', C1],
    ],
    2: [
      ['s2-ayni', B2], ['s2-don', S2(ACMA, '', 'var cevap = d === "herkes";')], ['s2-tirnak', S2(ACMA.replace('"acik_" + ozellik', '"acik_ozellik"'), '', HERKES, '', `return d === "deneme" && ${DENEYEN};`)], ['s2-ipucu', [IPU]], ['s2-ipucu2', [IPU]], ['s2-veya', S2(ACMA, '', HERKES, '', `return d === "deneme" || ${DENEYEN};`)],
      ['s2-sunucu', S2(ACMA, '', HERKES, '', 'return d === "deneme" && c.getServer().getStates().has("deneyen");')], ['s2-ev', S2(ACMA, '', 'if (c.getServer().getStates().getString("acik_ev") === "herkes") return true;', HERKES, '', `return d === "deneme" && ${DENEYEN};`)], ['s2-hepsi', S2(ACMA, '', HERKES, '', 'return d === "deneme";')], ['s2-yok', S2(ACMA.replace(';', ' || "herkes";'), '', HERKES, '', `return d === "deneme" && ${DENEYEN};`)],
      ['s2-herkes', S2(ACMA, '', `return d === "deneme" && ${DENEYEN};`)], ['s2-denemeci', S2(ACMA, '', HERKES, '', 'return d === "deneme" && p.getStates().getString("deneyen") === "evet";')], ['s2-dogru', C2],
    ],
    3: [['s3-ipucu', [IPU]], ['s3-duzelt', 1], ['s3-yedek', 2], ['s3-dogru', 0]],
    // s-kapali denenmiyor: canlı durunca 4. adımın üçüncü denetimi boş belleği okuyup konsola hata yazıyor (cevap yine de geliyor)
    4: [
      ['k-ekran', [...b('kapat'), IPU]], ['k4-paket', [...b('sunucu'), IPU]], ['s-komut', KNS('pack export onceki')], ['s4-paketad', [...BSN, ...KNS(PEX + 'yedek')]], ['s4-paketsiz', b(...YOLLA('carsi'))], ['s4-gec', KNS(PEX + 'onceki')], ['s4-denemede', [...BSN, ...b('snc/deneme'), ...KNS(PEX + 'onceki')]], ['s4-paket', [...b('snc/canli'), ...KNS(PEX + 'onceki')]],
      ['k4-sekme', [IPU]], ['k4-kopyala', [...b('snc/deneme', ...W, DJS('carsi')), IPU]], ['k4-yapistir', [...b('snc/kopyala'), IPU]], ['s4-yer', b('snc/canli', W[0], 'snc/yapistir')], ['s4-onay', b('snc/sil', ...YOLLA('carsi'))], ['k4-onay', [IPU]], ['s4-hepsi', KNS(ONAY + 'all')], ['s4-yanlisac', [...b('snc/deneme'), ...KNS(ACIK + 'carsi deneme')]], ['k4-ac', [IPU]],
      ['s4-herkes', [...b('snc/canli'), ...KNS(ACIK + 'carsi herkes')]], ['s4-deger', KNS(ACIK + 'carsi Deneme')], ['s4-kimse', KNS(ACIK + 'carsi deneme')], ['k4-kisi', [IPU]], ['s4-adyok', KNS('mp state set ece deneyen 1')], ['s4-kisi', KNS(DNY('Ece'))], ['s4-kaan', KNS(DNY('Kaan'))], 
      ['s4-ac', [...BSN, ...KNS(PEX + 'onceki'), ...b(...YOLLA('carsi')), ...KNS(ONAY + 'carsi')]], ['s4-dogru', KNS(ACIK + 'carsi deneme', ...['Ece', 'Can', 'Naz'].map(DNY))],
    ],
    5: [
      ['k5-log', [IPU]], ['k5-bilgisayar', [...b('log/INFO', 'log/DEBUG', 'log/DEBUG', 'log/satir/3', 'log/satir/3'), IPU]], ['k5-komut', [...b('kapat', 'sunucu'), IPU]], ['s-komut', KNS('state set acik_carsi kapali')], ['s5-dalga', KNS('mp state set acik_carsi kapali')], ['s5-ad', KNS('mp state set ~ carsi kapali')], ['s5-deneme', KNS(ACIK + 'carsi deneme')], ['s5-arena', KNS(ACIK + 'arena kapali')],
      ['s5-ev', [...BSN, ...KNS(ACIK + 'ev kapali')]], ['s5-temiz', [...BSN, ...KNS('mp state clear ~')]], ['s5-sildi', [...BSN, ...b(...W, DJS('carsi'), 'snc/sil')]], ['s5-durdu', [...BSN, ...KNS('stop')]],
      ['s5-canlida', [...b('bastan', 'bolum/scripts', 'kayit/carsi'), ['kod', CARSI5.map((x) => x.replace('return JSON.parse(yazi);', 'return JSON.parse(yazi) || {};'))], ...b('kaydet')]], ['s5-dogru', [...b('kapat', 'sunucu'), ...KNS(KAPA)]],
    ],
    6: [
      ['s6-ayni', B6], ['s6-yut', S6(YAZI, '', 'if (!yazi) return {};', '', 'try', '{', '    ' + JSOKU, '}', 'catch (e)', '{', '    return {};', '}')], ['s6-ters', C6.map((x) => x.replace('=== "{"', '!== "{"'))], ['s6-bos', C6.map((x) => x.replace('if (!yazi) return sepet;', 'if (!yazi) return;'))], ['s6-don', C6.filter((x) => x !== '    return sepet;')], ['s6-ipucu', [IPU]], ['s6-ipucu2', [IPU]], ['s6-ipucu3', [IPU]],
      ['s6-ayrac', S6(...YAZIS, '', 'if (!yazi) return sepet;', YENIMI, '', ...DONGU(undefined, ';'), '', 'return sepet;')], ['s6-json', S6(YAZI, '', 'if (yazi === "") return {};', '', JSOKU)], ['s6-yazi', S6(...YAZIS, '', 'if (!yazi) return sepet;', YENIMI, '', ...DONGU('ikili[1]'), '', 'return sepet;')],
      ['s6-tek', S6(...YAZIS, '', 'if (!yazi) return sepet;', YENIMI, '', 'var ikili = yazi.split(":");', 'sepet[ikili[0]] = Number(ikili[1].charAt(0));', '', 'return sepet;')], ['s6-nan', S6(...YAZIS, '', 'if (!yazi) return sepet;', YENIMI, '', ...DONGU('Number(ikili[2])'), '', 'return sepet;')], ['s6-yeni', C6.filter((x) => !/charAt/.test(x))], ['s6-dogru', C6],
    ],
    7: [['s7-ipucu', [IPU]], ...[['acildi', 2], ['donus', 1], ['sepet', 2], ['profil', 1], ['aksam', 2], ['json', 1]].map(([a, k], i) => ['s7-' + a, [['tasi', i + 1, k]]]), ['s7-dogru', [1, 2, 1, 2, 1, 2].map((k, i) => ['tasi', i + 1, k])]],
    8: [['s8-ipucu', [IPU]], ...['tek', 'log', 'iki', 'paket', 'komut', 'hepsi', 'profil', 'yetki', 'kapali', 'op', 'uc', 'yazi', 'cuma', 'eski'].map((a, i) => ['s8-' + a, [['tasi', i + 1, [2, 5, 9, 12].includes(i) ? 1 : 2]]]), ['s8-dogru', [1, 1, 2, 1, 1, 2, 1, 1, 1, 2, 1, 1, 2, 1].map((k, i) => ['tasi', i + 1, k])]],
  },
}));
