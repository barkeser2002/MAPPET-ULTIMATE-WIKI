// 40. ders: NPC tasarla, araçla koy, konuştur, kalıp ile kurabiye, ad ve durum. Biçim: ../OKU.md (panel adımları)
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
// Adımların dünyası (dunyalar.py, demirci): gösterilerde de aynı köy görünsün
const dolu = (ad, x1, y1, z1, x2, y2, z2) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([ad, x, y, z]); return l; };
const ev = (x, z, duvar, cati) => {
  const b = [];
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) {
    for (let y = 64; y < 67; y++) {
      const kx = i % 4 === 0, kz = j % 3 === 0, bos = j === 0 && (i === 2 && y < 66 || i % 2 === 1 && y === 65);
      if ((kx || kz) && !bos) b.push([kx && kz ? 'log' : duvar, x + i, y, z + j]); else if (bos && i !== 2) b.push(['glass', x + i, y, z + j]);
    }
    b.push([cati, x + i, 67, z + j]);
  }
  for (let i = 1; i < 4; i++) b.push(...dolu(cati, x + i, 68, z + 1, x + i, 68, z + 2));
  return b;
};
const OCAK = ['-1,64', '0,64', '1,64', '0,65'];
const DEMIRHANE = [
  ...dolu('gravel', -1, 63, 1, 1, 63, 5), ...dolu('cobblestone', -4, 63, 6, 4, 63, 10), ...[-4, 4].flatMap((x) => [6, 10].flatMap((z) => dolu('log', x, 64, z, x, 66, z))),
  ...dolu('stonebrick', -3, 64, 10, 3, 66, 10).filter((k) => !OCAK.includes(`${k[1]},${k[2]}`)), ...dolu('brick_block', -4, 67, 6, 4, 67, 10), ...dolu('brick_block', -3, 68, 7, 3, 68, 9),
  ['lit_furnace', -1, 64, 10], ['lit_furnace', 1, 64, 10], ['lava', 0, 64, 10], ['iron_block', 0, 65, 10], ['anvil', -3, 64, 7], ['chest', 3, 64, 9], ['crafting_table', 3, 64, 8],
  ['coal_block', -3, 64, 9], ['hay_block', 6, 64, 8], ['hay_block', 6, 65, 8], ['hay_block', 7, 64, 8], ['fence', -6, 64, 6], ['fence', -7, 64, 6], ['fence', -8, 64, 6], ['torch', -6, 65, 6],
  ['yellow_flower', -2, 64, 3], ['red_flower', 3, 64, 2], ['tallgrass', 4, 64, 3], ['tallgrass', -5, 64, 3], ['glowstone', 0, 67, 6],
];
const KOY40 = [...DEMIRHANE, ...ev(8, 12, 'planks', 'hay_block'), ...ev(-14, 11, 'stonebrick', 'brick_block')];
const O = (kontrol, ek = {}) => ({kip: 1, kontrol, bloklar: KOY40, varliklar: [], ...ek}), TEZGAH = {koy: [0.5, 5.5]}, YAKIN = {konum: [0.5, 1.5]}, ELDE = {esyalar: ['mappet:npc_tool', '']};
const O1 = O([]), O2 = O(['hava', 'yere', 'npc'], {esyalar: ['mappet:npc_tool'], ...TEZGAH}), O3 = O(['npc', 'el', 'yere', 'hava'], {...ELDE, ...TEZGAH}), O4 = O(['npc', 'el', 'egil', 'yere'], {...ELDE, ...TEZGAH, ...YAKIN}), O5 = O(['npc', 'sohbet'], {esyalar: [], ...YAKIN}), O9 = O(['npc', 'sohbet', 'gece', 'gun'], YAKIN);
// Görünümler
const FRED = (ad) => `{Name:"blockbuster.fred",Skin:"b.a:fred/skins/${ad}.png"}`, DEMIRCI = FRED('demirci'), HAYVAN = (ad) => `{Name:"minecraft:${ad}"}`, TAVUK = HAYVAN('chicken'), KURT = HAYVAN('wolf'), GOLEM = HAYVAN('villager_golem');
// Tetikleyici blokları ve kayıtlar
const DOSYA = (ad) => [{tur: 'script', ad, fonksiyon: ''}], ICI = (kod) => [{tur: 'script', satirici: true, kod}], ADVER = 'c.getSubject().setName("§6Demirci Ayla");', ZZZ = 'c.getObject().send("§7Zzz...");';
const AYLA = {morph: DEMIRCI, yenilmez: true, bak: true}, PAMUK = {morph: TAVUK, bak: true}, KAYIT = (id, durum, ek = {}) => ({npcs: {[id]: {durumlar: {default: durum, ...ek}}}}), ARAC = (npc) => ({arac: {npc, durum: 'default'}});
const YERDE = (npc, x = 0.5, hal) => ({canlilar: [{npc, x, z: 5.5, ...(hal ? {hal} : {})}]});
// Scriptler
const NPCV = '    var npc = c.getSubject();', NOTP = '    // p: sağ tıklayan oyuncu', PV = '    var p = c.getObject();', KISI = '    if (!p || !p.isPlayer()) return;', SOYLE = '    p.send("§e[" + npc.getName() + "] §fHoş geldin " + p.getName() + ", kılıcın körelmiş.");', KOL = '    npc.swingArm();';
const F = (...s) => ['function main(c)', '{', ...s, '}'], SELAM0 = F(NPCV, NOTP, '', ''), SELAM = F(NPCV, PV, KISI, '', SOYLE, KOL), SC = (ad, l) => ({scripts: {[ad]: l.join('\n')}});
const GIT0 = F(NPCV, ''), GITP = '    p.send("Gıt gıdak " + p.getName());';
const G2 = KAYIT('ayla', AYLA), G3 = {...SC('ayla_selam', SELAM0), ...KAYIT('ayla', AYLA), ...ARAC('ayla')}, KONUSUR = {...AYLA, etkilesim: DOSYA('ayla_selam')};
const G4 = {...SC('ayla_selam', SELAM), ...KAYIT('ayla', KONUSUR), ...ARAC('ayla'), ...YERDE('ayla', 0.5, AYLA)}, G5 = {...SC('ayla_selam', SELAM), ...KAYIT('ayla', KONUSUR)}, ADLI = {...KONUSUR, baslatma: ICI(ADVER)}, G9 = {...SC('ayla_selam', SELAM), ...KAYIT('ayla', ADLI), ...YERDE('ayla')};
const SON = {...SC('ayla_selam', SELAM), ...KAYIT('ayla', ADLI, {gece: {morph: DEMIRCI, yenilmez: true, bak: false, etkilesim: ICI(ZZZ)}}), ...YERDE('ayla')};
const CAGIR = '/mp npc summon ayla default 2 64 6', DURUM = (id, d) => `/mp npc state @e[type=mappet:npc,mpid=${id},c=1] ${d}`, GECE = DURUM('ayla', 'gece');
// Tahtadaki demirhane
const DEM3 = [...[64, 65, 66].map((y) => ['air', 2, y, 4]), ...DEMIRHANE], USTA = {tur: 'player', x: 0.5, z: 5.8, yon: 180}, DEM = (ek = {}) => ({ek: [[0, DEM3]], bak: [[0, 0.5, 1.6, 0, 6]], canlilar: [{...USTA, ad: 'Ayla'}], ...ek});
// Kurulumun JSON yazısındaki yerler
const ETK = '"etkilesim":\\[\\{[^\\]]*', BAS = '"baslatma":\\[\\{[^\\]]*', KOYDE = '"canlilar":\\[\\{';
const KAPAT = ['@0', 'panelkapat'], KUTLA = ['@0+4', 'kutla', 'oyun'];
/** Altyazıda NPC yazar, ses "en pi si" okur */
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = (s.c ?? []).map((x) => { const [t, o, ...k] = [x].flat(); return /NPC/.test(t) ? [t, (o ?? t).replace(/NPC['’]?/g, 'en pi si'), ...k] : x; }); return D; };

export default ders(oku({
  slug: 'ilk-npc', no: 40, seviye: 'orta', baslik: "İlk NPC'n",
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 9, kurulum: SON, ortam: O9, duzen: 'oyun', on: 0.9, art: 1, c: [
      'Bu dersin sonunda demirhanede biri seni bekliyor olacak. Adı Ayla.',
      ['Sağ tıklıyorum. Selam verdi, üstelik adımı da biliyor!', null, 0.3],
      ['Tek komutla uykuya geçiriyorum.', null, 0.3],
      ['Şimdi yalnız horluyor.', null, 1.2],
    ], i: [['@0:demirhanede', 'kamera', {x: 0.5, z: 2.4, yon: 0, egim: 6}, 1.6], ['@0:adı', 'fare', 'panel:npc/ayla'], ['@1:tıklıyorum', 'panelbas', 'npc/ayla'], ['@1:selam', 'fare', 'sohbet'], ['@1:biliyor', 'kutla', 'oyun'], ['@2:tek', 'sohbetyaz', GECE], ['@3:şimdi', 'panelbas', 'npc/ayla'], ['@3:horluyor', 'fare', 'sohbet']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: {npcs: {}}, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Şimdiye kadar hep oyuncuyla uğraştık. Bugün köyün ilk sakinini getiriyoruz.',
      'NPC, oyuncunun yönetmediği karakter demek. Onu tasarlayacağız, köye koyacağız, konuşturacağız, en sonda da uyutacağız.',
    ], perde: {gorsel: GIRIS(40, 'Orta', "İlk NPC'n", [['Tasarla', '@1:tasarlayacağız'], ['Köye koy', '@1:köye'], ['Konuştur', '@1:konuşturacağız'], ['Uyut', '@1:uyutacağız']], '@1:onu')}},
    {ad: 'tasarim', kisim: 'anlat', bolum: 'Tasarım', gosteri: true, adim: 1, kurulum: {npcs: {}}, ortam: O1, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Bir NPC iki yerde yaşar. Panelde tasarımı durur, dünyada kendisi.',
      ['Görünüşüne morph denir. İnsan da olabilir, tavuk da, koyun da. Boş kalırsa NPC dünyada durur, ama kimse onu göremez.', 'Görünüşüne morf denir. İnsan da olabilir, tavuk da, koyun da. Boş kalırsa NPC dünyada durur, ama kimse onu göremez.'],
      'Ayarlar sekmelere bölünmüş. Görünüş genelde, yenilmezlik hasarda, oyuncuya bakmak davranışta.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 110, y: 170, w: 720, baslik: 'Panelde: tasarım', gir: '@0:iki', goster: '@0:iki', gizle: '@1-6', isler: [['Demirci kılığı', '@0:tasarımı'], ['Yenilmez', '@0:tasarımı+6'], ['Oyuncuya bakar', '@0:tasarımı+12']]},
      {t: 'oyun', x: 910, y: 120, w: 900, h: 680, ad: 'Dünyada: kendisi', gizle: '@1-6', ...DEM({canlilar: [{...USTA, ad: 'Ayla', bas: '@0:dünyada', salla: ['@0:kendisi']}]})},
      {t: 'oyun', x: 110, y: 120, w: 1000, h: 740, ad: 'Aynı yer, başka morph', goster: '@1', gizle: '@2-6', ...DEM({canlilar: [{...USTA, bas: '@1:insan', bit: '@1:tavuk'}, {tur: 'chicken', x: 0.5, z: 4.4, yon: 180, bas: '@1:tavuk', bit: '@1:koyun'}, {tur: 'sheep', x: 0.5, z: 5, yon: 180, bas: '@1:koyun', bit: '@1:boş'}]})},
      {t: 'buyuk', x: 1150, w: 720, y: 300, yazi: 'morph', punto: 120, r: 'sari', an: '@1:morph', son: '@1:boş', alt: 'nasıl göründüğü', altAn: '@1:insan'}, {t: 'buyuk', x: 1150, w: 720, y: 300, yazi: 'morph yok', punto: 110, r: 'pembe', an: '@1:boş', son: '@2-6', alt: 'orada, ama görünmez', altAn: '@1:göremez'},
      {t: 'maddeler', x: 260, y: 170, w: 1500, baslik: 'Hangi ayar nerede?', an: '@2', punto: 74, maddeler: [['Genel: görünüşü', '@2:genelde'], ['Hasar: yenilmez', '@2:hasarda'], ['Davranış: oyuncuya bak', '@2:davranışta']]},
    ]}},
    {ad: 'tasarim-yap', gosteri: true, adim: 1, kurulum: {npcs: {}}, ortam: O1, panel: 'npcs', duzen: 'oyun', on: 0.5, art: 0.8, c: [
      ['Şakacı bir tavukla başlayalım. Ekle düğmesine basıp adını Pamuk koyuyorum.', null, 0.1],
      ['Görünüşü boş, listeden tavuğu seçiyorum. Davranış sekmesinde de oyuncuya bak kutusunu işaretliyorum.', null, 0.2],
      ['Yenilmez kutusu ise hasar sekmesinde. Tavuğa gerekmiyor, ama bir demirciye çok lazım.', null, 0.2],
    ], i: [
      ['@0:ekle', 'panelbas', '+'], ['@0:adını', 'panelyaz', 'ad', 'pamuk'], ['@0:koyuyorum', 'panelbas', 'tamam'], ['@1:boş', 'fare', 'panel:alan/morph'], ['@1:tavuğu', 'panelsec', 'alan/morph', TAVUK], ['@1:davranış', 'panelbas', 'sekme/5'], ['@1:oyuncuya', 'panelbas', 'alan/bak'],
      ['@2:hasar', 'panelbas', 'sekme/3'], ['@2:sekmesinde', 'fare', 'panel:alan/yenilmez'], ['@2:sekmesinde', 'isaret', 'panel:alan/yenilmez'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende, köyün demircisini tasarla. Adını küçük harfle ayla yaz.',
      'Demirci gibi görünsün, kimse ona zarar veremesin, gelen oyuncuya da baksın.',
    ], i: [['@0:köyün', 'fare', 'panel:+'], ['@0:köyün', 'isaret', 'panel:+'], ['@1:demirci', 'fare', 'gorev']]},
    {ad: 'damga', bolum: 'NPC aracı', gosteri: true, adim: 2, kurulum: KAYIT('pamuk', PAMUK), ortam: O2, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Tasarım hazır, ama köyde hâlâ kimse yok. Elimizdeki alet NPC aracı. Onu bir damga gibi düşün.',
      'Havaya sağ tıklarsan, damgaya kimi takacağını sorar. Yere sağ tıklarsan, onu oraya basar.',
      'Kimseyi takmadan basarsan, kimliği olmayan bir yabancı gelir.',
      'Bir NPC varken ona sağ tıklarsan, ayarları açılır. Eğilip tıklarsan silinir, hem de sormadan.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 110, w: 960, h: 720, ad: 'Demirhane', elde: [[0, 'mappet:npc_tool']], vur: ['@1:havaya', '@1:basar', '@2:basarsan', '@3:sağ', '@3:tıklarsan#2'], parcacik: [['@3:silinir', 'explode', 0.5, 65, 5.8, 18, 0.4, 0.02]],
        ...DEM({canlilar: [{...USTA, ad: 'Ayla', bas: '@1:basar', bit: '@2'}, {...USTA, ad: 'Yabancı', bas: '@2:yabancı', bit: '@3', unlem: '@2:yabancı'}, {...USTA, ad: 'Ayla', bas: '@3', bit: '@3:silinir'}]})},
      {t: 'kagit', x: 1130, y: 130, w: 700, baslik: 'NPC aracı, sağ tık', gir: '@0:alet', goster: '@0:alet', isler: [['Havaya: kimi?', '@1:havaya'], ['Yere: koyar', '@1:yere'], ["NPC'ye: ayarı", '@3:ayarları'], ['Eğilip: siler', '@3:eğilip']], okuma: [[1, '@1:havaya'], [2, '@1:yere'], [3, '@3:ayarları'], [4, '@3:eğilip']]},
    ]}},
    {ad: 'damga-yap', gosteri: true, adim: 2, kurulum: KAYIT('pamuk', PAMUK), ortam: O2, duzen: 'oyun', on: 0.5, art: 1, c: [
      ["Havaya sağ tıklıyorum. Listeden Pamuk'u seçip ekranı kapatıyorum.", null, 0.1],
      ["Şimdi yere sağ tıklıyorum. Açılan ekran, yalnız bu Pamuk'un ayarları.", null, 0.2],
      ['Onu da kapatıyorum. İşte Pamuk, nereye gitsem bana bakıyor!', null, 0.2],
    ], i: [
      ['@0:havaya', 'panelbas', 'hava'], ['@0:pamuk', 'panelbas', 'arac/npc/pamuk'], ['@0:kapatıyorum', 'panelkapat'], ['@1:yere', 'panelbas', 'yere'], ['@1:açılan', 'fare', 'panel:sekme/0'], ['@2:kapatıyorum', 'panelkapat'],
      ['@2:işte', 'kamera', {x: 1.9, z: 3.6, yon: 36, egim: 24}, 1], ['@2:nereye', 'kamera', {x: -1.1, z: 3.6, yon: -40, egim: 24}, 1.6],
    ]},
    {ad: 'sira2', bolum: 'Köye koy', gorev: 2, duzen: 'esit', c: [
      "Sıra sende. Aracı Ayla'ya ayarla, sonra onu demirhaneye koy.",
      'Açılan ekranda bir şey değiştirme, kapatman yeter.',
    ], i: [['@0:aracı', 'fare', 'panel:hava'], ['@0:aracı', 'isaret', 'panel:hava'], ['@0:demirhaneye', 'fare', 'panel:yere']]},
    {ad: 'zil', bolum: 'Konuştur', gosteri: true, adim: 3, kurulum: {...SC('pamuk_selam', GIT0), ...KAYIT('pamuk', PAMUK), ...ARAC('pamuk')}, ortam: O3, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Ayla bakıyor, ama susuyor. Boş elle sağ tıklayınca çalışan bir tetikleyicisi var, adı etkileşim.',
      'Bunu kapı zili gibi düşün. Zil evindir, basan ise misafir.',
      "Burada da tetikleyici NPC'nin. Özne konuşulan NPC olur, nesne ise ona tıklayan oyuncu.",
      "Karıştırırsan mesaj NPC'ye gider, onu da kimse okumaz.",
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 120, w: 960, h: 720, ad: 'Demirhane', gizle: '@1-6', vur: ['@0:sağ'], ...DEM(), bak: [[0, 0.5, 2.6, 0, 6]]}, {t: 'buyuk', x: 1110, w: 760, y: 360, yazi: 'Susuyor', punto: 110, r: 'pembe', an: '@0:susuyor', son: '@0:tetikleyicisi-4'}, {t: 'buyuk', x: 1110, w: 760, y: 360, yazi: 'Etkileşim', punto: 110, r: 'sari', an: '@0:tetikleyicisi', son: '@1-6', alt: 'boş elle sağ tık'},
      {t: 'kutu', x: 300, y: 170, boy: 430, ad: 'zil', r: 'yesil', gir: '@1', goster: '@1', gizle: '@2-6', deger: [['@1:evindir', 'ev']]}, {t: 'kutu', x: 1180, y: 170, boy: 430, ad: 'basan', r: 'sari', gir: '@1:zili', goster: '@1:zili', gizle: '@2-6', deger: [['@1:misafir', 'misafir']]},
      {t: 'parcali', x: 260, y: 130, w: 1400, punto: 72, goster: '@2', parcalar: [['var npc = '], ['c.getSubject()', 'konuşulan NPC', '@2:özne', 'yesil'], [';']]}, {t: 'parcali', x: 260, y: 400, w: 1400, punto: 72, goster: '@2:nesne', parcalar: [['var p = '], ['c.getObject()', 'ona tıklayan oyuncu', '@2:nesne', 'sari'], [';']]},
      {t: 'duzelt', x: 260, y: 670, w: 1400, punto: 56, baslik: 'Mesaj kime?', yanlis: 'npc.send("Selam");', dogru: 'p.send("Selam");', an: '@3', duzelt: '@3:onu'},
    ]}},
    {ad: 'zil-yap', gosteri: true, adim: 3, kurulum: {...SC('pamuk_selam', GIT0), ...KAYIT('pamuk', PAMUK), ...ARAC('pamuk')}, ortam: O3, panel: 'scripts/pamuk_selam', duzen: 'oyun', on: 0.5, art: 1, c: [
      ['Pamuk da selam versin. Tıklayan oyuncuyu alıyorum, sonra ona adıyla sesleniyorum.', null, 0.1],
      ["Şimdi bağlayalım. NPC'ler, Pamuk, davranış sekmesi. Etkileşim tetikleyicisine scripti ekliyorum.", null, 0.2],
      ["Pamuk'u yere koyuyorum. Elimde araç varken tıklarsam ayarı açılır, o yüzden elimi boşaltıyorum.", null, 0.2],
      ['Sağ tık. Gıt gıdak! Adımı da öğrenmiş.', null, 0.2],
    ], i: [
      ['@0:tıklayan', 'ekle', 3, PV], ['@0:adıyla', 'yaz', 5, GITP], ['@1:npc', 'panelbas', 'bolum/npcs'], ['@1:pamuk', 'panelbas', 'kayit/pamuk'], ['@1:davranış', 'panelbas', 'sekme/5'], ['@1:etkileşim', 'panelbas', 'alan/etkilesim'], ['@1:tetikleyicisine', 'panelbas', 'blok+'], ['@1:scripti', 'panelbas', 'tur/script'], ['@1:ekliyorum', 'panelsec', 'alan/ad', 'pamuk_selam'], ['@1!', 'panelbas', 'bitti'],
      ['@2', 'panelkapat'], ['@2:yere', 'panelbas', 'yere'], ['@2:elimde', 'panelkapat'], ['@2:elimi', 'panelsec', 'el', '1'], ['@3', 'kamera', {x: 0.5, z: 3, yon: 0, egim: 22}, 0.8], ['@3:tık', 'panelbas', 'npc/pamuk'], ['@3:gıt', 'fare', 'sohbet'], ['@3:adımı', 'kutla', 'oyun'],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Ayla, tıklayan oyuncuya adıyla hoş geldin desin, bir de kolunu sallasın.',
      "Scripti bitir, etkileşime bağla, Ayla'yı koy ve boş elle konuş. Takılırsan ipucuna bas.",
    ], i: [['@0:tıklayan', 'fare', '4://'], ['@0:tıklayan', 'isaret', `4:${NOTP.trim()}`], ['@1:etkileşime', 'fare', 'gorev']]},
    {ad: 'kalip', bolum: 'Kalıp ve kurabiye', gosteri: true, adim: 4, kurulum: {...KAYIT('pamuk', PAMUK), ...ARAC('pamuk'), ...YERDE('pamuk', -1.5)}, ortam: O4, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      "Şimdi NPC'lerde en çok vakit yediren hataya bakalım. Panel, bir kurabiye kalıbı gibidir.",
      'NPC köye konurken, kalıbın o anki hali kopyalanır. Kalıbı sonradan değiştirirsen, eski kurabiye aynı kalır.',
    ], perde: {gorsel: [
      {t: 'buyuk', x: 100, w: 780, y: 330, yazi: 'En sık hata', punto: 100, r: 'pembe', an: '@0:en', son: '@0:panel-4', alt: 'panel değişti, köy aynı', altAn: '@0:hataya'},
      {t: 'kutu', x: 290, y: 110, boy: 400, ad: 'kalıp', r: 'sari', gir: '@0:panel', goster: '@0:panel', deger: [['@0:kurabiye', 'tavuk'], ['@1:sonradan', 'golem']]}, {t: 'buyuk', x: 100, w: 780, y: 790, yazi: 'Paneldeki', punto: 84, r: 'sari', an: '@0:kurabiye'},
      {t: 'oyun', x: 940, y: 110, w: 880, h: 640, ad: 'Köy', ...DEM({bak: [[0, 0.5, 2.2, 0, 14]], canlilar: [{tur: 'chicken', x: 0.5, z: 4.8, yon: 180, bas: '@1:kopyalanır', unlem: '@1:aynı'}]})}, {t: 'buyuk', x: 940, w: 880, y: 790, yazi: 'Köydeki', punto: 84, r: 'yesil', an: '@1:kopyalanır'},
    ]}},
    {ad: 'kalip-yap', gosteri: true, adim: 4, kurulum: {...KAYIT('pamuk', PAMUK), ...ARAC('pamuk'), ...YERDE('pamuk', -1.5)}, ortam: O4, panel: 'npcs/pamuk', duzen: 'oyun', on: 0.5, art: 1, c: [
      ["Panelde Pamuk'u demir goleme çeviriyorum. Kapatıp bakıyorum, köydeki hâlâ tavuk.", null, 0.1],
      ['Yere sağ tıklayıp yenisini koyuyorum. O, kalıbın bugünkü halinden çıktı!', null, 0.2],
      ['Eski tavuğu istemiyorum. Eğiliyorum, araçla ona sağ tıklıyorum, gitti.', null, 0.3],
    ], i: [
      ['@0:pamuk', 'panelbas', 'sekme/0'], ['@0:goleme', 'panelsec', 'alan/morph', GOLEM], ['@0:kapatıp', 'panelkapat'], ['@0:köydeki', 'kamera', {x: -0.8, z: 2.6, yon: 12, egim: 18}, 0.8], ['@1:yere', 'panelbas', 'yere'], ['@1:koyuyorum', 'panelkapat'], ['@1:kalıbın', 'kamera', {x: -0.4, z: 0.2, yon: 0, egim: 4}, 0.8], ['@1:çıktı', 'fare', 'oyun'],
      ['@2:eğiliyorum', 'panelbas', 'ayar/egil'], ['@2:tıklıyorum', 'panelbas', 'npc/pamuk'], ['@2:gitti', 'fare', 'oyun'],
    ]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Buradaki Ayla, tetikleyicisi eklenmeden konmuş, o yüzden susuyor. Paneldeki kaydı ise sağlam.',
      'Onu konuştur. Köyde de tek bir Ayla kalsın.',
    ], i: [['@0:buradaki', 'fare', 'panel:npc/ayla'], ['@0:buradaki', 'isaret', 'panel:npc/ayla'], ['@1:onu', 'fare', 'gorev']]},
    {ad: 'yaka', bolum: 'Adını doğarken alsın', gosteri: true, adim: 5, kurulum: KAYIT('pamuk', PAMUK), ortam: O5, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      ['Ayla selam verirken kendine Mappet NPC diyor. Çünkü küçük harfli ayla onun kimliği. Okul numarası gibi, komutlar onu kullanır.'],
      'Görünen adı ise yaka kartı gibidir. O kartı doğarken takarız.',
      'Bunun için başlatma tetikleyicisi var. NPC dünyaya gelince bir kere çalışır. Kod tek satır, onu bloğun içine yazarız.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 260, y: 150, boy: 420, ad: 'kimlik', r: 'mavi', gir: '@0:çünkü', goster: '@0:çünkü', gizle: '@2-6', deger: [['@0:kimliği', 'ayla']]}, {t: 'buyuk', x: 90, w: 780, y: 740, yazi: 'Okul numarası', punto: 80, r: 'mavi', an: '@0:okul', son: '@2-6'},
      {t: 'kutu', x: 1180, y: 150, boy: 420, ad: 'görünen', r: 'sari', gir: 4, gizle: '@2-6', deger: [['@0:mappet', 'Mappet NPC'], ['@1:takarız', 'Demirci Ayla']]}, {t: 'buyuk', x: 1010, w: 780, y: 740, yazi: 'Yaka kartı', punto: 80, r: 'sari', an: '@1:yaka', son: '@2-6'},
      {t: 'kagit', x: 460, y: 110, w: 1000, baslik: 'Başlatma tetikleyicisi', gir: '@2', goster: '@2', isler: [['NPC doğunca, bir kere', '@2:dünyaya']], okuma: [[1, '@2:kere']]},
      {t: 'parcali', x: 110, y: 520, w: 1700, punto: 56, goster: '@2:kod', parcalar: [['c.getSubject()', 'doğan NPC', '@2:kod', 'yesil'], ['.setName('], ['"§6Demirci Ayla"', 'görünen adı', '@2:satır', 'sari'], [');']]},
    ]}},
    {ad: 'yaka-yap', gosteri: true, adim: 5, kurulum: KAYIT('pamuk', PAMUK), ortam: O5, panel: 'npcs/pamuk', duzen: 'oyun', on: 0.5, art: 1, c: [
      ["Pamuk'un başlatma tetikleyicisine bir script ekliyorum. Satır içi kutusunu işaretleyip kodu buraya yazıyorum.", null, 0.2],
      ['Bu kez araç yok, komutla çağıracağız. Kimliğini, durumunu ve yerini yazıyorum.', null, 0.2],
      ['İşte geldi, adı da başının üstünde!', null, 0.2],
    ], i: [
      ['@0:pamuk', 'panelbas', 'sekme/5'], ['@0:başlatma', 'panelbas', 'alan/baslatma'], ['@0:tetikleyicisine', 'panelbas', 'blok+'], ['@0:script', 'panelbas', 'tur/script'], ['@0:satır', 'panelbas', 'alan/satirici'], ['@0:kodu', 'panelyaz', 'alan/kod', 'c.getSubject().setName("§ePamuk");'], ['@1', 'panelbas', 'bitti'], ['@1+4', 'panelkapat'],
      ['@1:komutla', 'fare', 'sohbetKutusu'], ['@1:kimliğini', 'sohbetyaz', '/mp npc summon pamuk default 0 64 5'], ['@2:işte', 'kamera', {x: 0.5, z: 2.6, yon: 0, egim: 16}, 1], ['@2:üstünde', 'kutla', 'oyun'],
    ]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      "Sıra sende. Ayla'nın başlatma tetikleyicisine adını veren kodu koy.",
      'Sonra onu görev metnindeki komutla çağır, gelince de konuş.',
    ], i: [['@0:başlatma', 'fare', 'panel:sekme/5'], ['@0:başlatma', 'isaret', 'panel:sekme/5'], ['@1:görev', 'fare', 'metin'], ['@1:komutla', 'fare', 'sohbetKutusu']]},
    {ad: 'sira6', bolum: 'Panelde mi, dünyada mı?', gorev: 6, duzen: 'soru', c: ['Kalıp mı değişecek, kurabiye mi? Bir iş seç, sonra yapılacağı yere dokun.'], i: [['@0:iş', 'fare', 'parca-0'], ['@0:iş', 'isaret', 'parca-0'], ['@0:yere', 'fare', 'kutu-0']]},
    {ad: 'sira7', bolum: 'İki kısa soru', soru: 7, duzen: 'soru', on: 0.5, c: ["Kısa bir soru. Elinde NPC aracı var, eğildin ve Ayla'ya sağ tıkladın. Ne olur?"]},
    {ad: 'sira8', soru: 8, duzen: 'soru', on: 0.5, c: ["Bir tane daha. Ayla'nın etkileşim scriptinde özne kimdir? Kapı zilini hatırla."]},
    {ad: 'pijama', bolum: 'Zor hali: gece uyuyan Ayla', gosteri: true, adim: 9, kurulum: {...KAYIT('pamuk', PAMUK), ...YERDE('pamuk')}, ortam: O9, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      "Geldik zor hale, Ayla gece uyusun. Gündüz iş önlüğü, gece pijama giyer. Kişi aynı, kıyafeti başka.",
      ["NPC'de her kıyafet bir durumdur. Görünüş, davranış, tetikleyici, hepsi içindedir. Şimdiye kadar hep default durumunu doldurduk.", "NPC'de her kıyafet bir durumdur. Görünüş, davranış, tetikleyici, hepsi içindedir. Şimdiye kadar hep difolt durumunu doldurduk."],
      'Yeni durumu kopyalayarak aç. Boş açarsan görünüşü de boş olur, NPC kaybolur.',
      "Köydekini başka duruma bir komut geçirir. Köşeli parantez kimi istediğini anlatır. Türü NPC, kimliği Ayla, en yakın bir tane.",
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 120, w: 820, h: 620, ad: 'Gündüz', gizle: '@1-6', ...DEM({canlilar: [{...USTA, ad: 'Ayla', el: 'iron_sword', salla: ['@0:iş', '@0:önlüğü+8']}]}), bak: [[0, 0.5, 2.6, 0, 6]]}, {t: 'oyun', x: 1000, y: 120, w: 820, h: 620, ad: 'Gece', saat: 18000, goster: '@0:pijama-6', gizle: '@1-6', ...DEM({canlilar: [{...USTA, ad: 'Zzz', yon: 90}]}), bak: [[0, 0.5, 2.6, 0, 6]]},
      {t: 'kagit', x: 120, y: 150, w: 800, baslik: 'default', gir: '@1', goster: '@1', gizle: '@3-6', isler: [['Görünüş: demirci', '@1:görünüş'], ['Oyuncuya bakar', '@1:davranış'], ['Selam verir', '@1:tetikleyici']]}, {t: 'kagit', x: 1000, y: 150, w: 800, baslik: 'gece', gir: '@2', goster: '@2', gizle: '@3-6', isler: [['Görünüş: demirci', '@2:kopyalayarak'], ['Bakmaz', '@2:kopyalayarak+6'], ['Horlar', '@2:kopyalayarak+12']]}, {t: 'buyuk', x: 1000, w: 800, y: 760, yazi: 'Kopyala, sonra değiştir', punto: 64, r: 'yesil', an: '@2:boş', son: '@3-6'},
      {t: 'buyuk', y: 130, x: 110, w: 1700, yazi: '/mp npc state', punto: 84, kod: true, r: 'mavi', an: '@3', alt: 'duruma geçir', altAn: '@3:komut'}, {t: 'parcali', x: 110, y: 430, w: 1700, punto: 56, goster: '@3:köşeli', parcalar: [['@e['], ['type=mappet:npc', 'türü NPC', '@3:türü', 'sari'], [','], ['mpid=ayla', 'kimliği', '@3:kimliği', 'yesil', 'ust'], [','], ['c=1', 'en yakın bir tane', '@3:yakın', 'pembe'], ['] '], ['gece', 'yeni durum', '@3:tane', 'mavi', 'ust']]},
    ]}},
    {ad: 'pijama-yap', gosteri: true, adim: 9, kurulum: {...KAYIT('pamuk', PAMUK), ...YERDE('pamuk')}, ortam: O9, panel: 'npcs/pamuk', duzen: 'oyun', on: 0.5, art: 1, c: [
      ['Pamuk kızınca kurda dönsün. Durum düğmesinden bu durumu kopyalıyorum, adı kızgın. Yalnız görünüşünü kurt yapıyorum.', null, 0.1],
      ['Kapatıp komutu yazıyorum.', null, 0.2],
      ['Tavuk gitti, kurt geldi!', null, 1.4],
      ['Aynı komutla eski durumuna alıyorum.', null, 0.3],
      ['Yine bizim Pamuk.', null, 1.2],
    ], i: [
      ['@0:durum', 'panelbas', 'durumlar'], ['@0:kopyalıyorum', 'panelbas', 'durum/kopyala'], ['@0:adı', 'panelyaz', 'ad', 'kizgin'], ['@0:kızgın', 'panelbas', 'tamam'], ['@0:yalnız', 'panelbas', 'sekme/0'], ['@0:kurt', 'panelsec', 'alan/morph', KURT], ['@1:kapatıp', 'panelkapat'], ['@1:kapatıp+4', 'kamera', {x: 0.5, z: 2.2, yon: 0, egim: 14}, 0.8], ['@1:komutu', 'sohbetyaz', DURUM('pamuk', 'kizgin')], ['@2:kurt', 'kutla', 'oyun'],
      ['@3:komutla', 'sohbetyaz', DURUM('pamuk', 'default')], ['@4:bizim', 'fare', 'oyun'],
    ]},
    {ad: 'sira9', gorev: 9, duzen: 'esit', c: [
      "Sıra sende. Ayla'nın gece durumunu kopyalayarak aç. Bu durumda oyuncuya bakmasın.",
      ['Konuşunca da selam yerine Zzz yazsın. Sonra görev metnindeki komutla onu geceye geçir.', 'Konuşunca da selam yerine zızız yazsın. Sonra görev metnindeki komutla onu geceye geçir.'],
    ], i: [['@0:gece', 'fare', 'panel:durumlar'], ['@0:gece', 'isaret', 'panel:durumlar'], ['@1:görev', 'fare', 'metin'], ['@1:komutla', 'fare', 'sohbetKutusu']]},
    {ad: 'sira10', bolum: 'Kendi oyununda yap', gorev: 10, duzen: 'soru', on: 0.5, c: [
      'Şimdi kendi dünyanda kur. Yerde yalnız bir gölge görürsen, görünüşü boş kalmış demektir.',
      'Her işi bitirince işaretle. Oyunun yanında değilse geç, sonra dönersin.',
    ], i: [['@0:kendi', 'fare', 'madde-0'], ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 9, kurulum: SON, ortam: O9, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Panel kalıptır, köydeki ise kurabiye.',
      "NPC tetikleyicisinde özne NPC, nesne tıklayan oyuncudur.",
      'Görünen adını doğarken veririz.',
      'Her durum, ayrı bir kıyafettir.',
    ], perde: {gorsel: OZET([['Panel kalıp, köydeki kurabiye.', '@0:panel'], ['Özne NPC, nesne tıklayan oyuncu.', '@1:özne'], ['Görünen ad doğarken verilir.', '@2:görünen'], ['Her durum ayrı bir kıyafet.', '@3:durum']], 68)}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Eline sağlık! Köyün artık bir sakini var. Sıradaki derste, yerinde durmayan bir NPC geliyor. Devriye gezen bir muhafız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false,
      kilavuz: [
        {ad: 'k1-ac', bitti: [{acik: true}, {kod: '"ayla".*"bak":true'}]}, {ad: 'k1-ekle', bitti: [{panel: 'ad'}, {kod: '"npcs":\\{"'}]}, {ad: 'k1-ad', bitti: {kod: '"npcs":\\{"'}}, {ad: 's1-ad', bitti: {kod: '"ayla":'}}, {ad: 'k1-morph', bitti: {kod: 'demirci\\.png'}},
        {ad: 'k1-hasar', bitti: [{panel: 'alan/yenilmez'}, {kod: '"yenilmez":true'}]}, {ad: 'k1-yenilmez', bitti: {kod: '"yenilmez":true'}}, {ad: 'k1-davranis', bitti: [{panel: 'alan/bak'}, {kod: '"bak":true'}]}, {ad: 'k1-bak', bitti: {kod: '"bak":true'}}, {ad: 'k1-kapat', bitti: {acik: false}},
      ],
      durum: [
        {neden: 'Kimlik ayla olmalı', ad: 's1-ad'}, {neden: 'Görünüm boş', ad: 's1-gorunus', iyi: true}, {neden: 'demirci değil', ad: 's1-baska'}, {kod: '"oldurulur":false', neden: 'Yenilmez işaretli değil', ad: 's1-oldurulur'}, {kod: '"kipirdamaz":true', neden: 'Yenilmez işaretli değil', ad: 's1-kipirdamaz'},
        {neden: 'Yenilmez işaretli değil', ad: 's1-yenilmez', iyi: true}, {kod: '"etraf":true', neden: 'Oyuncuya bak işaretli değil', ad: 's1-etraf'}, {neden: 'Oyuncuya bak işaretli değil', ad: 's1-bak', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], goster: 's2-goster', baska: false,
      kilavuz: [{ad: 'k2-hava', bitti: [{panel: 'arac/npc/ayla'}, {kod: '"arac":\\{"npc":"ayla"'}]}, {ad: 'k2-sec', bitti: {kod: '"arac":\\{"npc":"ayla"'}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k2-yere', bitti: {yapti: '^arac:koy'}}],
      durum: [{neden: 'kimliği boş', ad: 's2-yabanci'}, {neden: 'Fazlasını', ad: 's2-cok'}, {kod: '"arac":\\{"npc":"ayla"', neden: 'henüz NPC yok', ad: 's2-ayarli', iyi: true}, {kod: '"arac":\\{"npc":""', neden: 'henüz NPC yok', ad: 's2-secmedi'}, {neden: 'NPC yok', ad: 's2-gitti'}],
    },
    3: {
      dogru: ['s3-dogru'], goster: 's3-goster', baska: false, kod: SELAM.join('\n'),
      kilavuz: [
        {ad: 'k3-ac', bitti: [{acik: true}, {kod: `swingArm.*${ETK}`}]}, {ad: 'k3-p', bitti: {kod: 'getObject'}}, {ad: 'k3-soyle', bitti: {kod: '\\.send\\('}}, {ad: 'k3-kol', bitti: {kod: 'swingArm'}},
        {ad: 'k3-npc', bitti: [{panel: 'sekme/5'}, {kod: ETK}]}, {ad: 'k3-davranis', bitti: [{panel: 'alan/etkilesim'}, {panel: 'blok+'}, {kod: ETK}]}, {ad: 'k3-etki', bitti: [{panel: 'blok+'}, {kod: ETK}]}, {ad: 'k3-ekle', bitti: {kod: '"etkilesim":\\[[^\\]]*"tur":"script"'}}, {ad: 'k3-sec', bitti: {kod: `${ETK}("ad":"ayla_selam"|"satirici":true)`}},
        {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k3-yere', bitti: {kod: KOYDE}}, {ad: 'k3-konus', bitti: {yapti: '^npc:konus'}},
      ],
      durum: [
        {kod: 'npc\\.send\\(|p = c\\.getSubject|getSubject\\(\\)\\.send', ad: 's3-ozne'}, {yok: '\\.send\\(', ad: 's3-bos'}, {kod: `"(baslatma|hasarAldi|oldu|tik|hedefAldi|carpisma)":\\[\\{`, yok: '"etkilesim":\\[\\{', ad: 's3-baskayer'}, {kod: `${ETK}"ad":""[^\\]]*"satirici":false`, ad: 's3-secilmedi'}, {neden: 'tetikleyicisi boş', ad: 's3-bagsiz', iyi: true},
        {neden: 'bir şey yazılmadı', ad: 's3-sustu'}, {neden: 'içinde .hoş geldin', ad: 's3-hosgeldin'}, {neden: 'adı geçmiyor', ad: 's3-adsiz'}, {neden: 'swingArm', ad: 's3-kol'}, {neden: 'araçla dünyaya koy', ad: 's3-koy', iyi: true}, {neden: 'Ona sağ tıkla', ad: 's3-konus', iyi: true},
      ],
    },
    4: {
      dogru: ['s4-dogru'], goster: 's4-goster', baska: false,
      kilavuz: [{ad: 'k4-sil', bitti: [{yapti: '^arac:sil'}, {kod: `${KOYDE}.*${ETK}`}]}, {ad: 'k4-yere', bitti: [{yapti: '^arac:koy'}, {kod: `${KOYDE}.*${ETK}`}]}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 's4-iki', bitti: {yok: '"no":\\d+.*"no":\\d+'}}, {ad: 'k3-konus', bitti: {yapti: '^npc:konus'}}],
      durum: [
        {neden: 'silinmiş, yenisi', ad: 's4-koy', iyi: true}, {neden: 'Köyde \\d+ Ayla var', ad: 's4-iki'}, {neden: 'Paneldeki kaydın tetikleyicisini', ad: 's4-panel'}, {kod: `${KOYDE}.*${ETK}"ad":""[^\\]]*"satirici":false`, ad: 's4-secilmedi'}, {neden: 'hâlâ susuyor', kod: '"npcs":.*"bak":false.*"canlilar"', ad: 's4-kalip'},
        {neden: 'hâlâ susuyor', ad: 's4-susuyor'}, {neden: 'cevabını gör', ad: 's4-konus', iyi: true},
      ],
    },
    5: {
      dogru: ['s5-dogru'], goster: 's5-goster', baska: false, tani: {bos: 's5-kodhata'},
      kilavuz: [
        {ad: 'k5-ac', bitti: [{acik: true}, {kod: 'setName'}]}, {ad: 'k5-davranis', bitti: [{panel: 'alan/baslatma'}, {panel: 'blok+'}, {kod: BAS}]}, {ad: 'k5-baslatma', bitti: [{panel: 'blok+'}, {kod: BAS}]}, {ad: 'k3-ekle', bitti: {kod: '"baslatma":\\[[^\\]]*"tur":"script"'}}, {ad: 'k5-ici', bitti: {kod: `${BAS}"satirici":true`}}, {ad: 'k5-kod', bitti: {kod: `${BAS}setName`}},
        {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k5-komut', bitti: {yapti: '^komut:/?mp npc summon ayla\\b'}}, {ad: 'k5-konus', bitti: {yapti: '^npc:konus'}},
      ],
      durum: [
        {kod: '"etkilesim":\\[[^\\]]*setName', ad: 's5-yanlisyer'}, {kod: '"baslatma":\\[\\{"tur":"(?!script)', ad: 's5-tur'}, {kod: `${BAS}"satirici":false`, ad: 's5-dosya'}, {kod: `${BAS}"kod":""`, ad: 's5-kodbos'}, {kod: 'getObject\\(\\)\\.setName', hata: null, ad: 's5-nesne'}, {kod: '"baslatma":\\[\\]', neden: 'hâlâ Mappet NPC', ad: 's5-bos'}, {neden: 'hâlâ Mappet NPC', hata: null, ad: 's5-kodhata'},
        {neden: 'içinde Ayla geçmiyor', ad: 's5-baskaad'}, {neden: 'Selam bozulmuş', ad: 's5-selam'}, {neden: 'npc summon ayla yaz', ad: 's5-komut', iyi: true}, {neden: 'Gelen Ayla', ad: 's5-konus', iyi: true},
      ],
    },
    6: {dogru: ['s6-dogru'], tasi: {0: 's6-hepsi', 1: 's6-tek', 2: 's6-eski', 3: 's6-komut'}},
    7: {soru: ['s7-ayar', 's7-dogru', 's7-kopya'], ipucu: ['s7-ipucu']},
    8: {soru: ['s8-dogru', 's8-oyuncu', 's8-yakin'], ipucu: ['s8-ipucu']},
    9: {
      dogru: ['s9-dogru'], goster: 's9-goster', baska: false, tani: {bos: 's5-kodhata'},
      kilavuz: [
        {ad: 'k9-ac', bitti: [{acik: true}, {kod: '"gece":\\{.*Zzz'}]}, {ad: 'k9-durum', bitti: [{panel: 'durum/kopyala'}, {panel: 'ad'}, {kod: '"gece":\\{'}]}, {ad: 'k9-kopyala', bitti: [{panel: 'ad'}, {kod: '"gece":\\{'}]}, {ad: 'k9-ad', bitti: {kod: '"gece":\\{'}}, {ad: 'k9-bak', bitti: {kod: '"gece":\\{.*"bak":false.*"canlilar"'}},
        {ad: 'k9-etki', bitti: [{panel: 'alan/satirici'}, {kod: '"gece":\\{.*[Zz][Zz][Zz]'}]}, {ad: 'k9-zzz', bitti: {kod: '"gece":\\{.*[Zz][Zz][Zz]'}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k9-komut', bitti: {yapti: '^komut:/?mp npc state'}},
      ],
      durum: [
        {kod: '("benzersiz".*){3}', neden: 'gece adlı bir durum yok', ad: 's9-durumad'}, {neden: 'default durumunu değiştirmişsin', ad: 's9-gunduz'}, {neden: 'gece adlı bir durum yok', ad: 's9-yok'}, {neden: 'görünümü boş', ad: 's9-bosgorunus'},
        {neden: 'Oyuncuya bak hâlâ', ad: 's9-bak', iyi: true}, {neden: 'Ayla kalmamış', ad: 's9-kalmadi'}, {kod: '"gece":\\{.*"etkilesim":\\[[^\\]]*"ad":"ayla_selam".*"canlilar"', yok: '"gece":\\{.*(zzz|"etkilesim":\\[[^\\]]*"satirici":true)', ad: 's9-selam', iyi: true}, {neden: 'Dünyadaki Ayla hâlâ', ad: 's9-komut', iyi: true}, {neden: 'Zzz yazmıyor', ad: 's9-zzz'},
      ],
    },
    10: {dogru: ['s10-dogru']},
  },
  tepki: {
    'k-kapat': {c: ['Bu ekrandaki iş tamam. Kapat düğmesine bas.'], i: [['@0:kapat', 'fare', 'panel:kapat'], ['@0:kapat', 'isaret', 'panel:kapat']]},
    's1-dogru': {c: ["Ayla'nın tasarımı hazır! Ama köye bak, tezgâhın başı hâlâ boş."], i: [KAPAT, KUTLA, ['@0:tezgâhın', 'fare', 'oyun']]},
    'k1-ac': {c: ["Paneli aç, NPC'ler bölümüne gir."], i: [['@0:paneli', 'fare', 'panel:panelAc'], ['@0:paneli', 'isaret', 'panel:panelAc']]},
    'k1-ekle': {c: ['Listenin altındaki ekle düğmesine bas.'], i: [['@0:ekle', 'fare', 'panel:+'], ['@0:ekle', 'isaret', 'panel:+']]},
    'k1-ad': {c: ['Açılan kutuya küçük harfle ayla yaz, tamam de.'], i: [['@0:kutuya', 'fare', 'panel:ad'], ['@0:kutuya', 'isaret', 'panel:ad']]},
    'k1-morph': {c: ["Kayıt açıldı. Genel sekmesinde, NPC'nin morph'u kutusundan demirciyi seç."].map((x) => [x, x.replace("morph'u", 'morfu')]), i: [['@0:genel', 'fare', 'panel:sekme/0'], ['@0:kutusundan', 'fare', 'panel:alan/morph'], ['@0:kutusundan', 'isaret', 'panel:alan/morph']]},
    'k1-hasar': {c: ['Demirciye benziyor. Şimdi üstteki sekmelerden hasarı aç.'], i: [['@0:hasarı', 'fare', 'panel:sekme/3'], ['@0:hasarı', 'isaret', 'panel:sekme/3']]},
    'k1-yenilmez': {c: ['Yenilmez kutusunu işaretle.'], i: [['@0:yenilmez', 'fare', 'panel:alan/yenilmez'], ['@0:yenilmez', 'isaret', 'panel:alan/yenilmez']]},
    'k1-davranis': {c: ['Artık kimse onu yaralayamaz. Sıra davranış sekmesinde.'], i: [['@0:davranış', 'fare', 'panel:sekme/5'], ['@0:davranış', 'isaret', 'panel:sekme/5']]},
    'k1-bak': {c: ['En üstteki oyuncuya bak kutusunu işaretle.'], i: [['@0:oyuncuya', 'fare', 'panel:alan/bak'], ['@0:oyuncuya', 'isaret', 'panel:alan/bak']]},
    'k1-kapat': {c: ['Üç ayar da yerinde. Paneli kapat.'], i: [['@0:kapat', 'fare', 'panel:kapat'], ['@0:kapat', 'isaret', 'panel:kapat']]},
    's1-ad': {c: ['Kaydın adı ayla olmalı, hepsi küçük harf. Yeniden adlandır düğmesine bas.'], i: [['@0:yeniden', 'fare', 'panel:adlandir'], ['@0:yeniden', 'isaret', 'panel:adlandir']]},
    's1-gorunus': {c: ['Kayıt var, görünüşü boş. Bu haliyle köyde yalnız gölgesi görünür. Genel sekmesinden demirciyi seç.'], i: [['@0:genel', 'fare', 'panel:alan/morph']]},
    's1-baska': {c: ['Görünüşü seçilmiş, ama demirci değil. Aynı kutuyu aç, demirciyi bul.'], i: [['@0:kutuyu', 'fare', 'panel:alan/morph']]},
    's1-oldurulur': {c: ['Öldürülebilir işaretini kaldırmışsın. O yalnız ölmesini engeller, canı yine yanar. Hemen üstündeki yenilmez kutusunu işaretle.'], i: [['@0:yenilmez', 'fare', 'panel:alan/yenilmez']]},
    's1-kipirdamaz': {c: ['Bu işaret onu itilmekten korur, vurulmaktan değil. Hasar sekmesindeki yenilmez kutusunu bul.'], i: [['@0:hasar', 'fare', 'panel:sekme/3']]},
    's1-yenilmez': {c: ['Bir eksik kaldı. Biri kızıp vurursa Ayla ölür. Hasar sekmesinde onu yenilmez yap.'], i: [['@0:hasar', 'fare', 'panel:sekme/3']]},
    's1-etraf': {c: ['Etrafa bak işaretli, o yüzden gözü sağda solda gezer. Üstündeki oyuncuya bak kutusunu işaretle.'], i: [['@0:üstündeki', 'fare', 'panel:alan/bak']]},
    's1-bak': {c: ['Son bir ayar kaldı. Davranış sekmesinde oyuncuya bak kutusunu işaretle.'], i: [['@0:davranış', 'fare', 'panel:sekme/5']]},
    's1-goster': {gosteri: true, kurulum: {npcs: {}}, ortam: O1, panel: 'npcs', c: [['Ekle diyorum, adını ayla yazıyorum. Görünüşü demirci.', null, 0.2], ['Hasar sekmesinde yenilmez, davranış sekmesinde oyuncuya bak. Hepsi bu.', null, 0.2]], i: [
      ['@0:ekle', 'panelbas', '+'], ['@0:adını', 'panelyaz', 'ad', 'ayla'], ['@0:yazıyorum', 'panelbas', 'tamam'], ['@0:demirci', 'panelsec', 'alan/morph', DEMIRCI], ['@1:hasar', 'panelbas', 'sekme/3'], ['@1:yenilmez', 'panelbas', 'alan/yenilmez'], ['@1:davranış', 'panelbas', 'sekme/5'], ['@1:oyuncuya', 'panelbas', 'alan/bak'],
    ]},
    's2-dogru': {c: ['Ayla tezgâhının başında! Ekranını kapatıyorum, bak, gözünü senden ayırmıyor.'], i: [['@0:ekranını', 'panelkapat'], ['@0:bak', 'kutla', 'oyun']]},
    'k2-hava': {c: ['Araç elinde. Havaya sağ tıkla düğmesine bas.'], i: [['@0:havaya', 'fare', 'panel:hava'], ['@0:havaya', 'isaret', 'panel:hava']]},
    'k2-sec': {c: ["Soldaki listeden Ayla'yı seç."], i: [['@0:ayla', 'fare', 'panel:arac/npc/ayla'], ['@0:ayla', 'isaret', 'panel:arac/npc/ayla']]},
    'k2-yere': {c: ['Damgada artık Ayla var. Yere sağ tıkla düğmesine bas.'], i: [['@0:yere', 'fare', 'panel:yere'], ['@0:yere', 'isaret', 'panel:yere']]},
    's2-ayarli': {c: ["Araç Ayla'ya ayarlandı. Şimdi onu yere bas."], i: [['@0:yere', 'fare', 'panel:yere'], ['@0:yere', 'isaret', 'panel:yere']]},
    's2-secmedi': {c: ["Araçta daha kimse yok. Havaya sağ tıkla, listeden Ayla'yı seç."], i: [['@0:havaya', 'fare', 'panel:hava'], ['@0:havaya', 'isaret', 'panel:hava']]},
    's2-yabanci': {c: ["Bu gelen Ayla değil, kimliği boş bir yabancı. Baştan kur düğmesiyle köyü boşalt, sonra aracı Ayla'ya ayarla."], i: [['@0:baştan', 'fare', 'panel:bastan'], ['@0:baştan', 'isaret', 'panel:bastan']]},
    's2-cok': {c: ['Köyde birden çok NPC oldu, bize bir tane yeter. Baştan kur düğmesine bas, aracı ayarla ve bir kez koy.'], i: [['@0:baştan', 'fare', 'panel:bastan'], ['@0:baştan', 'isaret', 'panel:bastan']]},
    's2-gitti': {c: ['Köyde kimse kalmadı. Yere sağ tıkla, yenisi gelsin.'], i: [['@0:yere', 'fare', 'panel:yere']]},
    's2-goster': {gosteri: true, kurulum: G2, ortam: O2, c: [["Havaya sağ tık. Listeden Ayla, sonra kapat.", null, 0.2], ['Yere sağ tık. Açılan ekranı da kapatıyorum, Ayla geldi.', null, 0.2]], i: [['@0:havaya', 'panelbas', 'hava'], ['@0:ayla', 'panelbas', 'arac/npc/ayla'], ['@0:kapat', 'panelkapat'], ['@1:yere', 'panelbas', 'yere'], ['@1:kapatıyorum', 'panelkapat'], ['@1:geldi', 'fare', 'oyun']]},
    's3-dogru': {c: ['İşte bu! Tıkladın, Ayla seni adınla karşıladı ve el salladı. Artık bir heykel değil.'], i: [KAPAT, KUTLA, ['@0:karşıladı', 'fare', 'sohbet']]},
    'k3-ac': {c: ['Paneli aç, scriptler bölümünde Ayla selamı bul.'], i: [['@0:paneli', 'fare', 'panel:panelAc'], ['@0:paneli', 'isaret', 'panel:panelAc']]},
    'k3-p': {c: ['Notun yerine, tıklayan oyuncuyu alan satırı yaz. O, tetikleyicinin nesnesiydi.'], i: [['@0:notun', 'fare', '4://'], ['@0:notun', 'isaret', `4:${NOTP.trim()}`], ['@0:nesnesiydi', 'etiket', '4://', 'var p = c.getObject();', 'sari']]},
    'k3-soyle': {c: ['Oyuncu elinde. Altına ona hoş geldin diyen satırı yaz, içinde adı da geçsin.'], i: [['@0:altına', 'fare', 'editor']]},
    'k3-kol': {c: ["Selam tamam. Bir satır daha ekle, NPC kolunu sallasın."], i: [['@0:ekle', 'fare', 'editor'], ['@0:kolunu', 'etiket', '3:var', 'npc.swingArm();', 'yesil']]},
    'k3-npc': {c: ["Script hazır, sıra bağlamakta. Soldan NPC'ler bölümünü aç, Ayla'yı seç."], i: [['@0:soldan', 'fare', 'panel:bolum/npcs'], ['@0:soldan', 'isaret', 'panel:bolum/npcs'], ['@0:ayla', 'fare', 'panel:kayit/ayla']]},
    'k3-davranis': {c: ['Davranış sekmesini aç, tetikleyiciler orada.'], i: [['@0:davranış', 'fare', 'panel:sekme/5'], ['@0:davranış', 'isaret', 'panel:sekme/5']]},
    'k3-etki': {c: ['NPC etkileşim tetikleyicisi satırına bas.'], i: [['@0:etkileşim', 'fare', 'panel:alan/etkilesim'], ['@0:etkileşim', 'isaret', 'panel:alan/etkilesim']]},
    'k3-ekle': {c: ['Ekle düğmesine bas ve scripti seç.'], i: [['@0:ekle', 'fare', 'panel:blok+'], ['@0:ekle', 'isaret', 'panel:blok+']]},
    'k3-sec': {c: ['Script kutusundan Ayla selamı seç.'], i: [['@0:kutusundan', 'fare', 'panel:alan/ad'], ['@0:kutusundan', 'isaret', 'panel:alan/ad']]},
    'k3-yere': {c: ["Kalıp hazır. Yere sağ tıkla, Ayla gelsin."], i: [['@0:yere', 'fare', 'panel:yere'], ['@0:yere', 'isaret', 'panel:yere']]},
    'k3-konus': {c: ["Elinde kutusundan boşu seç, sonra Ayla'ya sağ tıkla. Araç eldeyken konuşmaz, ayarı açılır."], i: [['@0:elinde', 'fare', 'panel:el'], ['@0:elinde', 'isaret', 'panel:el'], ['@0:sağ', 'fare', 'panel:npc/ayla']]},
    's3-ozne': {c: ["Mesajı Ayla'nın kendisine yolluyorsun, onu kimse okuyamaz. Tıklayan oyuncu nesnedir, satırda onu al."], i: [['@0:tıklayan', 'fare', 'panel:panelAc'], ['@0:nesnedir', 'etiket', 'oyun', 'var p = c.getObject();', 'sari']]},
    's3-bos': {c: ['Script daha selam vermiyor. Oyuncuyu al, ona hoş geldin mesajı gönder.'], i: [['@0:oyuncuyu', 'fare', 'panel:panelAc']]},
    's3-baskayer': {c: ['Scripti başka bir tetikleyiciye koymuşsun. Sağ tıklayınca çalışan, etkileşim tetikleyicisi. Oraya taşı.'], i: [['@0:etkileşim', 'fare', 'panel:panelAc']]},
    's3-secilmedi': {c: ['Tetikleyicide script bloğu var, hangi script olduğu seçilmemiş. Kutudan Ayla selamı seç.'], i: [['@0:kutudan', 'fare', 'panel:panelAc']]},
    's3-bagsiz': {c: ["Script yazılmış, ama onu çalıştıran yok. NPC'ler bölümünde Ayla'nın etkileşim tetikleyicisine ekle."], i: [['@0:bölümünde', 'fare', 'panel:panelAc']]},
    's3-sustu': {c: ['Tetikleyici bağlı, ama oyuncuya mesaj gitmiyor. Scriptte mesajı tıklayan oyuncuya gönder.'], i: [['@0:scriptte', 'fare', 'panel:panelAc']]},
    's3-hosgeldin': {c: ['Mesaj geliyor, güzel. Görev içinde hoş geldin geçmesini istiyor, onu da ekle.'], i: [['@0:görev', 'fare', 'gorev']]},
    's3-adsiz': {c: ['Selam geliyor, ama herkese aynı. Mesaja oyuncunun adını da ekle.'], i: [['@0:mesaja', 'fare', 'panel:panelAc'], ['@0:adını', 'etiket', 'oyun', 'p.getName()', 'sari']]},
    's3-kol': {c: ['Selam tamam, kolu kıpırdamıyor. Scriptin sonuna kolunu sallatan satırı ekle.'], i: [['@0:scriptin', 'fare', 'panel:panelAc'], ['@0:kolunu', 'etiket', 'oyun', 'npc.swingArm();', 'yesil']]},
    's3-koy': {c: ["Kalıp hazır! Şimdi yere sağ tıkla, Ayla köye gelsin."], i: [['@0:yere', 'fare', 'panel:yere'], ['@0:yere', 'isaret', 'panel:yere']]},
    's3-konus': {c: ["Ayla geldi. Ekranını kapat, elini boşalt ve ona sağ tıkla."], i: [['@0:elini', 'fare', 'panel:el'], ['@0:sağ', 'fare', 'panel:npc/ayla']]},
    's3-goster': {gosteri: true, kurulum: G3, ortam: O3, panel: 'scripts/ayla_selam', c: [['Tıklayan oyuncuyu alıyorum. Ona adıyla selam gönderiyorum, NPC kolunu sallıyor.', null, 0.2], ["Ayla'nın etkileşim tetikleyicisine bu scripti ekliyorum.", null, 0.3], ['Yere koyuyorum, elimi boşaltıyorum. Sağ tık, selam geldi!', null, 0.2]], i: [
      ['@0:tıklayan', 'degistir', 4, NOTP, PV], ['@0:alıyorum', 'ekle', 4, KISI], ['@0:adıyla', 'yaz', 7, SOYLE], ['@0:kolunu', 'ekle', 7, KOL],
      ['@1', 'panelbas', 'bolum/npcs'], ['@1+4', 'panelbas', 'kayit/ayla'], ['@1:etkileşim', 'panelbas', 'sekme/5'], ['@1:etkileşim+4', 'panelbas', 'alan/etkilesim'], ['@1:tetikleyicisine', 'panelbas', 'blok+'], ['@1:scripti', 'panelbas', 'tur/script'], ['@1:ekliyorum', 'panelsec', 'alan/ad', 'ayla_selam'], ['@1!', 'panelbas', 'bitti'],
      ['@2', 'panelkapat'], ['@2:koyuyorum', 'panelbas', 'yere'], ['@2:elimi', 'panelkapat'], ['@2:boşaltıyorum', 'panelsec', 'el', '1'], ['@2:sağ', 'panelbas', 'npc/ayla'], ['@2:selam', 'fare', 'sohbet'],
    ]},
    's4-dogru': {c: ['Konuştu! Paneli değiştirip köyde bir şey görmezsen, bunu hatırla. Kalıp başka, kurabiye başka.'], i: [KAPAT, KUTLA, ['@0:kalıp', 'fare', 'sohbet']]},
    'k4-sil': {c: ["Eğil kutusunu işaretle, elinde araç varken Ayla'ya sağ tıkla. Eskisi silinir."], i: [['@0:eğil', 'fare', 'panel:ayar/egil'], ['@0:eğil', 'isaret', 'panel:ayar/egil'], ['@0:sağ', 'fare', 'panel:npc/ayla']]},
    'k4-yere': {c: ['Yeri boşaldı. Yere sağ tıkla, yeni Ayla kalıbın bugünkü haliyle gelsin.'], i: [['@0:yere', 'fare', 'panel:yere'], ['@0:yere', 'isaret', 'panel:yere']]},
    's4-koy': {c: ['Eskisi gitti. Şimdi araçla yere sağ tıkla, yenisi gelsin.'], i: [['@0:yere', 'fare', 'panel:yere'], ['@0:yere', 'isaret', 'panel:yere']]},
    's4-iki': {c: ['Köyde birden çok Ayla oldu, eskisi hâlâ susuyor. Eğil, elinde araçla eskisine sağ tıkla.'], i: [['@0:eğil', 'fare', 'panel:ayar/egil'], ['@0:eskisine', 'fare', 'panel:npc/ayla']]},
    's4-panel': {c: ['Paneldeki tetikleyici gitmiş, yeni gelen her Ayla susar. Etkileşim tetikleyicisine Ayla selamı geri ekle.'], i: [['@0:etkileşim', 'fare', 'panel:panelAc']]},
    's4-secilmedi': {c: ["Köydeki Ayla'ya script bloğu eklenmiş, hangi script olduğu seçilmemiş. Ona araçla sağ tıkla, Ayla selamı seç."], i: [['@0:araçla', 'fare', 'panel:npc/ayla']]},
    's4-kalip': {c: ["Değişikliği panelde yaptın, o kalıp. Köydeki Ayla'ya ulaşmaz. Eskisini sil, yenisini koy."], i: [['@0:köydeki', 'fare', 'panel:npc/ayla']]},
    's4-susuyor': {c: ["Bu Ayla eski kalıptan çıkmış, içinde tetikleyici yok. Ya onu silip yenisini koy ya da araçla tıklayıp ona da ekle."], i: [['@0:silip', 'fare', 'panel:ayar/egil'], ['@0:araçla', 'fare', 'panel:npc/ayla']]},
    's4-konus': {c: ["Şimdi içinde tetikleyici var. Elini boşalt, Ayla'ya sağ tıkla."], i: [['@0:elini', 'fare', 'panel:el'], ['@0:sağ', 'fare', 'panel:npc/ayla']]},
    's4-goster': {gosteri: true, kurulum: G4, ortam: O4, c: [['Eğiliyorum, araçla eskisine sağ tıklıyorum. Silindi.', null, 0.2], ['Doğrulup yere sağ tıklıyorum, yenisi geldi. Ekranını kapatıyorum.', null, 0.2], ['Elimi boşaltıp konuşuyorum. Selam verdi!', null, 0.2]], i: [
      ['@0:eğiliyorum', 'panelbas', 'ayar/egil'], ['@0:sağ', 'panelbas', 'npc/ayla'], ['@1:doğrulup', 'panelbas', 'ayar/egil'], ['@1:yere', 'panelbas', 'yere'], ['@1:kapatıyorum', 'panelkapat'], ['@2:elimi', 'panelsec', 'el', '1'], ['@2:konuşuyorum', 'panelbas', 'npc/ayla'], ['@2:selam', 'fare', 'sohbet'],
    ]},
    's5-dogru': {c: ['Demirci Ayla! Adı hem başının üstünde, hem selamında.'], i: [KAPAT, KUTLA, ['@0:selamında', 'fare', 'sohbet']]},
    'k5-ac': {c: ["Paneli aç, NPC'ler bölümünde Ayla'yı seç."], i: [['@0:paneli', 'fare', 'panel:panelAc'], ['@0:paneli', 'isaret', 'panel:panelAc']]},
    'k5-davranis': {c: ['Ayla\'nın kaydında davranış sekmesini aç.'], i: [['@0:davranış', 'fare', 'panel:sekme/5'], ['@0:davranış', 'isaret', 'panel:sekme/5']]},
    'k5-baslatma': {c: ['NPC başlatma tetikleyicisi satırına bas.'], i: [['@0:başlatma', 'fare', 'panel:alan/baslatma'], ['@0:başlatma', 'isaret', 'panel:alan/baslatma']]},
    'k5-ici': {c: ['Satır içi kutusunu işaretle, kod için bir yer açılsın.'], i: [['@0:satır', 'fare', 'panel:alan/satirici'], ['@0:satır', 'isaret', 'panel:alan/satirici']]},
    'k5-kod': {c: ['Görev metnindeki ad veren satırı kod kutusuna yaz.'], i: [['@0:görev', 'fare', 'metin'], ['@0:kod', 'fare', 'panel:alan/kod'], ['@0:kod', 'isaret', 'panel:alan/kod']]},
    'k5-komut': {c: ["Kalıp hazır. Sohbete görevdeki çağırma komutunu yaz."], i: [['@0:sohbete', 'fare', 'sohbetKutusu'], ['@0:sohbete', 'isaret', 'sohbetKutusu'], ['@0:komutunu', 'etiket', 'sohbetKutusu', CAGIR, 'mavi']]},
    'k5-konus': {c: ["Ayla geldi. Ona sağ tıkla, selamında adını duy."], i: [['@0:sağ', 'fare', 'panel:npc/ayla'], ['@0:sağ', 'isaret', 'panel:npc/ayla']]},
    's5-yanlisyer': {c: ['Ad veren kod etkileşimde duruyor, orası konuşunca çalışır. Onu başlatma tetikleyicisine koy, etkileşimde selam kalsın.'], i: [['@0:başlatma', 'fare', 'panel:panelAc']]},
    's5-tur': {c: ['Başlatmaya başka türde bir blok koymuşsun. Ad vermek için script bloğu gerekir.'], i: [['@0:script', 'fare', 'panel:panelAc']]},
    's5-dosya': {c: ['Script bloğu hazır, ama bir dosya arıyor. Satır içi kutusunu işaretle, kodu oraya yaz.'], i: [['@0:satır', 'fare', 'panel:panelAc']]},
    's5-kodbos': {c: ['Satır içi işaretli, kod kutusu boş. Ad veren satırı oraya yaz.'], i: [['@0:ad', 'fare', 'metin']]},
    's5-nesne': {c: ["Doğarken ona kimse tıklamadı, o yüzden nesne yok. Adını alacak olan özne, yani doğan NPC."], i: [['@0:özne', 'fare', 'metin']]},
    's5-bos': {c: ['Başlatma tetikleyicisi daha boş, gelen Ayla yine adsız olur. Ad veren kodu oraya koy, sonra onu çağır.'], i: [['@0:başlatma', 'fare', 'panel:panelAc']]},
    's5-baskaad': {c: ['Bir ad aldı, ama içinde Ayla geçmiyor. Tırnağın içini düzelt.'], i: [['@0:tırnağın', 'fare', 'panel:panelAc']]},
    's5-selam': {c: ['Adı geldi, selamı gitti. Etkileşim tetikleyicisine Ayla selam scriptini geri ekle.'], i: [['@0:etkileşim', 'fare', 'panel:panelAc']]},
    's5-komut': {c: ['Kalıp hazır. Şimdi sohbete çağırma komutunu yaz, yeni Ayla adıyla gelsin.'], i: [['@0:sohbete', 'fare', 'sohbetKutusu'], ['@0:sohbete', 'isaret', 'sohbetKutusu']]},
    's5-konus': {c: ['Ayla geldi. Bir sağ tıkla, bakalım kendine ne diyor.'], i: [['@0:sağ', 'fare', 'panel:npc/ayla']]},
    's5-kodhata': {c: ['Satır içi kodda bir yanlış var. Tırnakları, parantezleri ve harfleri görev metniyle karşılaştır.'], i: [['@0:görev', 'fare', 'metin']]},
    's5-goster': {gosteri: true, kurulum: G5, ortam: O5, panel: 'npcs/ayla', c: [['Davranış sekmesi, başlatma tetikleyicisi. Script bloğunu satır içi yapıp kodu yazıyorum.', null, 0.2], ['Kapatıp komutla çağırıyorum. Demirci Ayla geldi, selamında da adı var!', null, 0.2]], i: [
      ['@0:davranış', 'panelbas', 'sekme/5'], ['@0:başlatma', 'panelbas', 'alan/baslatma'], ['@0:tetikleyicisi', 'panelbas', 'blok+'], ['@0:script', 'panelbas', 'tur/script'], ['@0:satır', 'panelbas', 'alan/satirici'], ['@0:kodu', 'panelyaz', 'alan/kod', ADVER], ['@1', 'panelbas', 'bitti'], ['@1+4', 'panelkapat'],
      ['@1:komutla', 'sohbetyaz', CAGIR], ['@1:geldi', 'panelbas', 'npc/ayla'], ['@1:selamında', 'fare', 'sohbet'],
    ]},
    's6-dogru': {c: ['Hepsi yerinde! Yeni gelecekler için kalıp, köydeki biri için kendisi.']},
    's6-hepsi': {c: ['Bundan sonra gelecek bütün demirciler diyor. Yeni gelenler neyden kopyalanıyordu?']},
    's6-tek': {c: ['Yalnız bir muhafız değişecek, ötekiler aynı kalacak. Kalıbı değiştirmek ona ulaşır mı?']},
    's6-eski': {c: ['Kalıp zaten doğruymuş, sorun eski kurabiyede. İş nerede yapılacak?']},
    's6-komut': {c: ['Komut da kalıptan kopya çıkarır. Yanlış ad her seferinde nereden geliyor?']},
    's7-dogru': {c: ['Evet, silinir. Sormaz, geri de almaz. Kaydı panelde durduğu için yenisini koyabilirsin.']},
    's7-ayar': {c: ['O, eğilmeden tıklayınca olur. Eğilince araç başka bir iş yapıyordu, tavuğu hatırla.']},
    's7-kopya': {c: ['Yenisini koymak için yere tıklarız. Eğilip tavuğa tıkladığımda ne olmuştu?']},
    's7-ipucu': {c: ['Eğilip eski tavuğa araçla sağ tıklamıştım. Köyde ona ne oldu?']},
    's8-dogru': {c: ["Doğru! Zil evinse, tetikleyici de Ayla'nın. Özne odur."]},
    's8-oyuncu': {c: ['Zile basan misafirdi, o nesne. Peki zil kimin?']},
    's8-yakin': {c: ['Yakınlığın önemi yok, tıklayan bellidir. Tetikleyicinin sahibi kim?']},
    's8-ipucu': {c: ['Tetikleyici kimin kaydında duruyorsa, özne odur.']},
    's9-dogru': {c: ['Ayla uyudu! İstersen sağ tıkla, yalnız horlar. Aynı yolla kızgın bir Ayla da yaparsın.'], i: [KAPAT, KUTLA, ['@0:sağ', 'fare', 'panel:npc/ayla']]},
    'k9-ac': {c: ["Paneli aç, Ayla'nın kaydına gir."], i: [['@0:paneli', 'fare', 'panel:panelAc'], ['@0:paneli', 'isaret', 'panel:panelAc']]},
    'k9-durum': {c: ['Kaydın en üstündeki durum düğmesine bas.'], i: [['@0:durum', 'fare', 'panel:durumlar'], ['@0:durum', 'isaret', 'panel:durumlar']]},
    'k9-kopyala': {c: ['Bu durumu kopyala düğmesine bas, dolu gelsin.'], i: [['@0:kopyala', 'fare', 'panel:durum/kopyala'], ['@0:kopyala', 'isaret', 'panel:durum/kopyala']]},
    'k9-ad': {c: ['Adını gece yaz ve tamam de.'], i: [['@0:adını', 'fare', 'panel:ad'], ['@0:adını', 'isaret', 'panel:ad']]},
    'k9-bak': {c: ['Gece durumu açık. Davranış sekmesinde oyuncuya bak işaretini kaldır.'], i: [['@0:davranış', 'fare', 'panel:sekme/5'], ['@0:oyuncuya', 'fare', 'panel:alan/bak'], ['@0:oyuncuya', 'isaret', 'panel:alan/bak']]},
    'k9-etki': {c: ['Artık bakmıyor. Aynı sekmede etkileşim tetikleyicisini aç, bloğu seç.'], i: [['@0:etkileşim', 'fare', 'panel:alan/etkilesim'], ['@0:etkileşim', 'isaret', 'panel:alan/etkilesim']]},
    'k9-zzz': {c: [['Bloğu satır içi yap. Koda, tıklayan oyuncuya Zzz gönderen satırı yaz.', 'Bloğu satır içi yap. Koda, tıklayan oyuncuya zızız gönderen satırı yaz.']], i: [['@0:satır', 'fare', 'panel:alan/satirici'], ['@0:satır', 'isaret', 'panel:alan/satirici'], ['@0:tıklayan', 'etiket', 'panel:alan/satirici', ZZZ, 'sari']]},
    'k9-komut': {c: ['Gece durumu hazır. Sohbete görev metnindeki durum komutunu yaz.'], i: [['@0:sohbete', 'fare', 'sohbetKutusu'], ['@0:sohbete', 'isaret', 'sohbetKutusu'], ['@0:görev', 'fare', 'metin']]},
    's9-yok': {c: ['Kayıtta tek durum var. Durum düğmesinden kopyala, adını gece koy.'], i: [['@0:durum#2', 'fare', 'panel:panelAc']]},
    's9-durumad': {c: ['Yeni durum var, ama komut onu gece adıyla arayacak. Yeniden adlandır, küçük harfle gece yaz.'], i: [['@0:yeniden', 'fare', 'panel:panelAc']]},
    's9-gunduz': {c: ['İşareti gündüz durumundan kaldırmışsın. Onu geri koy, sonra üstten geceyi seçip orada kaldır.'], i: [['@0:üstten', 'fare', 'panel:panelAc']]},
    's9-bosgorunus': {c: ['Gece durumunun görünüşü boş, Ayla geceleri kaybolur. O durumda demirciyi seç ya da kopyalayarak yeniden aç.'], i: [['@0:demirciyi', 'fare', 'panel:panelAc']]},
    's9-bak': {c: ['Gece durumu açıldı. Uyuyan biri bakmaz, bu durumda oyuncuya bak işaretini kaldır.'], i: [['@0:oyuncuya', 'fare', 'panel:panelAc']]},
    's9-kalmadi': {c: ['Köyde Ayla kalmamış. Sohbete çağırma komutunu yaz, geri gelsin.'], i: [['@0:sohbete', 'fare', 'sohbetKutusu'], ['@0:komutunu', 'etiket', 'sohbetKutusu', '/mp npc summon ayla', 'mavi']]},
    's9-selam': {c: ['Bakmıyor, güzel. Ama uykusunda hâlâ selam veriyor. Gece durumunun etkileşim bloğunu satır içi yap.'], i: [['@0:gece', 'fare', 'panel:panelAc'], ['@0:satır', 'etiket', 'oyun', ZZZ, 'sari']]},
    's9-komut': {c: ['Gece durumu hazır, Ayla ise hâlâ gündüzde. Görevdeki komutla onu geceye geçir.'], i: [['@0:komutla', 'fare', 'sohbetKutusu'], ['@0:komutla', 'isaret', 'sohbetKutusu']]},
    's9-zzz': {c: [['Ayla geceye geçti, ama konuşunca Zzz demiyor. Gece durumunun etkileşim koduna bak.', 'Ayla geceye geçti, ama konuşunca zızız demiyor. Gece durumunun etkileşim koduna bak.']], i: [['@0:gece', 'fare', 'panel:panelAc'], ['@0:koduna', 'etiket', 'oyun', ZZZ, 'sari']]},
    's9-goster': {gosteri: true, kurulum: G9, ortam: O9, panel: 'npcs/ayla', c: [['Durumu kopyalıyorum, adı gece. Davranışta oyuncuya bak işaretini kaldırıyorum.', null, 0.2], ['Etkileşimdeki bloğu satır içi yapıp yalnız horlatıyorum.', null, 0.2], ['Komutla geceye geçiriyorum. Sağ tık, uyuyor!', null, 0.3]], i: [
      ['@0:durumu', 'panelbas', 'durumlar'], ['@0:kopyalıyorum', 'panelbas', 'durum/kopyala'], ['@0:adı', 'panelyaz', 'ad', 'gece'], ['@0:gece', 'panelbas', 'tamam'], ['@0:davranışta', 'panelbas', 'sekme/5'], ['@0:işaretini', 'panelbas', 'alan/bak'],
      ['@1:etkileşimdeki', 'panelbas', 'alan/etkilesim'], ['@1:bloğu', 'panelbas', 'blok/0'], ['@1:satır', 'panelbas', 'alan/satirici'], ['@1:yalnız', 'panelyaz', 'alan/kod', ZZZ], ['@2', 'panelbas', 'bitti'], ['@2+4', 'panelkapat'], ['@2:geceye', 'sohbetyaz', GECE], ['@2:sağ', 'panelbas', 'npc/ayla'], ['@2:uyuyor', 'fare', 'sohbet'],
    ]},
    's10-dogru': {c: ['Kendi köyünün de bir sakini oldu! Artık istediğin karakteri tasarlayabilirsin.']},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs). Deneme düz görünümde yapılır, orada "Elinde" kutusu çalışmaz: 3. ve 4. adımın konuşan sonu burada yok
  dene: {
    1: [
      ['k1-ac', [['bas', 'kapat'], ['ipucu']]], ['k1-ekle', [['bas', 'panelAc'], ['ipucu']]], ['k1-ad', [['bas', '+'], ['ipucu']]], ['s1-ad', [['yaz', 'ad', 'Ayla'], ['bas', 'tamam']]], ['s1-gorunus', [['bas', 'adlandir'], ['yaz', 'ad', 'ayla'], ['bas', 'tamam']]], ['k1-morph', [['ipucu']]],
      ['s1-baska', [['sec', 'alan/morph', TAVUK], ['bas', 'kapat']]], ['s1-yenilmez', [['bas', 'panelAc'], ['sec', 'alan/morph', DEMIRCI], ['bas', 'kapat']]], ['k1-hasar', [['bas', 'panelAc'], ['ipucu']]], ['k1-yenilmez', [['bas', 'sekme/3'], ['ipucu']]], ['s1-oldurulur', [['bas', 'alan/oldurulur'], ['bas', 'kapat']]],
      ['s1-kipirdamaz', [['bas', 'panelAc'], ['bas', 'alan/oldurulur'], ['bas', 'sekme/4'], ['bas', 'alan/kipirdamaz'], ['bas', 'kapat']]], ['s1-bak', [['bas', 'panelAc'], ['bas', 'sekme/3'], ['bas', 'alan/yenilmez'], ['bas', 'kapat']]], ['k1-davranis', [['bas', 'panelAc'], ['ipucu']]],
      ['s1-etraf', [['bas', 'sekme/5'], ['bas', 'alan/etraf'], ['bas', 'kapat']]], ['k1-bak', [['bas', 'panelAc'], ['ipucu']]], ['k1-kapat', [['bas', 'alan/bak'], ['ipucu']]], ['s1-dogru', [['bas', 'kapat']]],
    ],
    2: [
      ['k2-hava', [['ipucu']]], ['k2-sec', [['bas', 'hava'], ['ipucu']]], ['s2-yabanci', [['bas', 'kapat'], ['bas', 'yere']]], ['s2-cok', [['bas', 'kapat'], ['bas', 'hava'], ['bas', 'arac/npc/ayla'], ['bas', 'kapat'], ['bas', 'yere']]],
      ['k-kapat', [['bas', 'kapat'], ['bas', 'bastan'], ['bas', 'hava'], ['bas', 'arac/npc/ayla'], ['ipucu']]], ['s2-ayarli', [['bas', 'kapat']]], ['k2-yere', [['ipucu']]], ['s2-dogru', [['bas', 'yere']]],
    ],
    3: [
      ['k3-ac', [['bas', 'kapat'], ['ipucu']]], ['k3-p', [['bas', 'panelAc'], ['ipucu']]], ['s3-ozne', [['kod', F(NPCV, '    npc.send("Hoş geldin");')], ['bas', 'kaydet']]], ['s3-bos', [['kod', F(NPCV, PV)], ['bas', 'kaydet']]], ['k3-soyle', [['ipucu']]], ['k3-kol', [['kod', F(NPCV, PV, SOYLE)], ['ipucu']]], ['s3-bagsiz', [['bas', 'kaydet']]],
      ['k3-npc', [['kod', SELAM], ['ipucu']]], ['k3-davranis', [['bas', 'bolum/npcs'], ['bas', 'kayit/ayla'], ['ipucu']]], ['k3-etki', [['bas', 'sekme/5'], ['ipucu']]], ['s3-baskayer', [['bas', 'alan/baslatma'], ['bas', 'blok+'], ['bas', 'tur/script'], ['sec', 'alan/ad', 'ayla_selam'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['k3-ekle', [['bas', 'panelAc'], ['bas', 'alan/baslatma'], ['bas', 'kaldir'], ['bas', 'bitti'], ['bas', 'alan/etkilesim'], ['ipucu']]], ['k3-sec', [['bas', 'blok+'], ['bas', 'tur/script'], ['ipucu']]], ['s3-secilmedi', [['bas', 'bitti'], ['bas', 'kapat']]], ['k-kapat', [['bas', 'panelAc'], ['bas', 'alan/etkilesim'], ['sec', 'alan/ad', 'ayla_selam'], ['ipucu']]],
      ['s3-sustu', [['bas', 'bitti'], ['bas', 'bolum/scripts'], ['kod', F(NPCV, PV, '    if (!p) p.send("Hoş geldin");')], ['bas', 'kaydet']]], ['s3-hosgeldin', [['kod', F(NPCV, PV, '    p.send("Selam " + p.getName());', KOL)], ['bas', 'kaydet']]], ['s3-adsiz', [['kod', F(NPCV, PV, '    p.send("Hoş geldin!");', KOL)], ['bas', 'kaydet']]], ['s3-kol', [['kod', F(NPCV, PV, SOYLE)], ['bas', 'kaydet']]],
      ['s3-koy', [['kod', SELAM], ['bas', 'kapat']]], ['k3-yere', [['ipucu']]], ['s3-konus', [['bas', 'yere']]], ['k3-konus', [['bas', 'kapat'], ['ipucu']]],
    ],
    4: [
      ['k4-sil', [['ipucu']]], ['s4-susuyor', [['bas', 'panelAc'], ['bas', 'kayit/ayla'], ['bas', 'sekme/5'], ['bas', 'alan/etraf'], ['bas', 'kapat']]], ['s4-kalip', [['bas', 'panelAc'], ['bas', 'alan/bak'], ['bas', 'kapat']]], ['s4-panel', [['bas', 'panelAc'], ['bas', 'alan/bak'], ['bas', 'alan/etkilesim'], ['bas', 'kaldir'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['s4-secilmedi', [['bas', 'panelAc'], ['bas', 'alan/etkilesim'], ['bas', 'blok+'], ['bas', 'tur/script'], ['sec', 'alan/ad', 'ayla_selam'], ['bas', 'bitti'], ['bas', 'kapat'], ['bas', 'npc/ayla'], ['bas', 'sekme/5'], ['bas', 'alan/etkilesim'], ['bas', 'blok+'], ['bas', 'tur/script'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['s4-koy', [['bas', 'ayar/egil'], ['bas', 'npc/ayla']]], ['k4-yere', [['ipucu']]], ['s4-konus', [['bas', 'ayar/egil'], ['bas', 'yere']]], ['k-kapat', [['ipucu']]], ['s4-iki', [['bas', 'kapat'], ['bas', 'yere']]], ['k3-konus', [['bas', 'kapat'], ['bas', 'ayar/egil'], ['bas', 'npc/ayla'], ['ipucu']]],
    ],
    5: [
      ['k5-ac', [['bas', 'kapat'], ['ipucu']]], ['k5-davranis', [['bas', 'panelAc'], ['ipucu']]], ['k5-baslatma', [['bas', 'sekme/5'], ['ipucu']]], ['s5-bos', [['bas', 'alan/etraf'], ['bas', 'kapat']]], ['k3-ekle', [['bas', 'panelAc'], ['bas', 'alan/baslatma'], ['ipucu']]], ['s5-tur', [['bas', 'blok+'], ['bas', 'tur/command'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['k5-ici', [['bas', 'panelAc'], ['bas', 'alan/baslatma'], ['bas', 'kaldir'], ['bas', 'blok+'], ['bas', 'tur/script'], ['ipucu']]], ['s5-dosya', [['bas', 'bitti'], ['bas', 'kapat']]], ['k5-kod', [['bas', 'panelAc'], ['bas', 'alan/baslatma'], ['bas', 'alan/satirici'], ['ipucu']]], ['s5-kodbos', [['bas', 'bitti'], ['bas', 'kapat']]],
      ...[['s5-nesne', 'c.getObject().setName("§6Demirci Ayla");'], ['s5-kodhata', 'c.getSubject().setName("§6Demirci Ayla);'], ['s5-baskaad', 'c.getSubject().setName("§6Demirci");']].map(([ad, x]) => [ad, [['bas', 'panelAc'], ['bas', 'alan/baslatma'], ['yaz', 'alan/kod', x], ['bas', 'bitti'], ['bas', 'kapat']]]),
      ['s5-yanlisyer', [['bas', 'panelAc'], ['bas', 'alan/etkilesim'], ['bas', 'alan/satirici'], ['yaz', 'alan/kod', ADVER], ['bas', 'bitti'], ['bas', 'kapat']]], ['s5-selam', [['bas', 'panelAc'], ['bas', 'alan/etkilesim'], ['bas', 'kaldir'], ['bas', 'bitti'], ['bas', 'alan/baslatma'], ['yaz', 'alan/kod', ADVER], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['k-kapat', [['bas', 'panelAc'], ['bas', 'alan/etkilesim'], ['bas', 'blok+'], ['bas', 'tur/script'], ['sec', 'alan/ad', 'ayla_selam'], ['bas', 'bitti'], ['ipucu']]], ['s5-komut', [['bas', 'kapat']]], ['k5-komut', [['ipucu']]], ['s5-konus', [['sohbet', CAGIR]]], ['k5-konus', [['ipucu']]], ['s5-dogru', [['bas', 'npc/ayla']]],
    ],
    7: [['s7-ayar', 0], ['s7-kopya', 2], ['s7-dogru', 1]],
    8: [['s8-oyuncu', 1], ['s8-yakin', 2], ['s8-dogru', 0]],
    9: [
      ['k9-ac', [['bas', 'kapat'], ['ipucu']]], ['s9-yok', [['bas', 'panelAc'], ['bas', 'sekme/5'], ['bas', 'alan/etraf'], ['bas', 'kapat']]], ['k9-durum', [['bas', 'panelAc'], ['ipucu']]], ['k9-kopyala', [['bas', 'durumlar'], ['ipucu']]], ['k9-ad', [['bas', 'durum/kopyala'], ['ipucu']]], ['s9-durumad', [['yaz', 'ad', 'uyku'], ['bas', 'tamam'], ['bas', 'kapat']]],
      ['s9-bak', [['bas', 'panelAc'], ['bas', 'durumlar'], ['bas', 'npcdurum/uyku'], ['bas', 'durumlar'], ['bas', 'durum/adlandir'], ['yaz', 'ad', 'gece'], ['bas', 'tamam'], ['bas', 'kapat']]], ['k9-bak', [['bas', 'panelAc'], ['ipucu']]], ['s9-gunduz', [['bas', 'durumlar'], ['bas', 'npcdurum/default'], ['bas', 'sekme/5'], ['bas', 'alan/bak'], ['bas', 'kapat']]],
      ['s9-selam', [['bas', 'panelAc'], ['bas', 'alan/bak'], ['bas', 'durumlar'], ['bas', 'npcdurum/gece'], ['bas', 'alan/bak'], ['bas', 'kapat']]], ['k9-etki', [['bas', 'panelAc'], ['ipucu']]], ['k9-zzz', [['bas', 'alan/etkilesim'], ['bas', 'blok/0'], ['ipucu']]], ['s9-bosgorunus', [['bas', 'bitti'], ['bas', 'sekme/0'], ['sec', 'alan/morph', ''], ['bas', 'kapat']]],
      ['s9-komut', [['bas', 'panelAc'], ['sec', 'alan/morph', DEMIRCI], ['bas', 'sekme/5'], ['bas', 'alan/etkilesim'], ['bas', 'blok/0'], ['bas', 'alan/satirici'], ['yaz', 'alan/kod', 'c.getObject().send("Horr");'], ['bas', 'bitti'], ['bas', 'kapat']]], ['k-kapat', [['bas', 'panelAc'], ['bas', 'alan/etkilesim'], ['bas', 'blok/0'], ['yaz', 'alan/kod', ZZZ], ['ipucu']]], ['k9-komut', [['bas', 'bitti'], ['bas', 'kapat'], ['ipucu']]],
      ['s9-kalmadi', [['sohbet', '/mp npc despawn @e[type=mappet:npc,c=1]']]], ['s9-zzz', [['sohbet', '/mp npc summon ayla'], ['bas', 'panelAc'], ['bas', 'alan/etkilesim'], ['bas', 'blok/0'], ['yaz', 'alan/kod', 'c.getObject().send("Horr");'], ['bas', 'bitti'], ['bas', 'kapat'], ['sohbet', GECE]]], ['s9-dogru', [['bas', 'panelAc'], ['bas', 'alan/etkilesim'], ['bas', 'blok/0'], ['yaz', 'alan/kod', ZZZ], ['bas', 'bitti'], ['bas', 'kapat']]],
    ],
  },
}));
