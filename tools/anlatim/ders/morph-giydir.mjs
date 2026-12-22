// 48. ders: kurda dönüşmek, morph bloğu, eski kılığı saklamak, boy, can ve hız. Biçim: ../OKU.md
import {GIRIS, KOY3, OZET, ders} from './sahne/arac.mjs';
const F = (bas, ...ic) => [`function ${bas}`, '{', ...ic.map((x) => (x ? '    ' + x : x)), '}'], MAIN = (...s) => F('main(c)', 'var p = c.getSubject();', '', ...s);
// Morph metinleri
const HAYVAN = (ad, ek = '') => `{Name:"minecraft:${ad}"${ek}}`, KURT = HAYVAN('wolf'), TAVUK = HAYVAN('chicken'), ISKELET = HAYVAN('skeleton'), ZOMBI = HAYVAN('zombie');
const FRED = (ad, ek = '') => `{Name:"blockbuster.fred",Skin:"b.a:fred/skins/${ad}.png"${ek}}`, TUCCAR = FRED('tuccar'), YAP = (m) => `mappet.createMorph('${m}')`;
// 1. adım
const NOT1 = "// Kurt morph'unu burada giydir", GIY = (m = KURT) => `p.setMorph(${YAP(m)});`, B1 = MAIN(NOT1), C1 = MAIN(GIY());
// 4. adım
const F4 = (...ic) => [...F('eskisi(p)', ...ic), '', ...MAIN('p.send("Üzerindeki: " + (eskisi(p) || "yok, insansın"));')], AL = 'var m = p.getMorph();', CEVIR = 'mappet.toNBT(m).stringify()', D4 = `return m ? ${CEVIR} : "";`;
const B4 = F4('return "";'), C4 = F4(AL, '', D4), R4 = (x) => F4(AL, '', x);
// 5. adım: kurt iksiri
const DON = (son = 'p.getStates().reset("morph_eski");') => F('don(p)', 'var metin = p.getStates().getString("morph_eski");', '', 'p.setMorph(metin ? mappet.createMorph(metin) : null);', son).filter((x) => x.trim() || x === ''), GIYK = 'p.setMorph(mappet.createMorph(KURT));';
const BASI = (kurt = KURT, don = DON()) => [`var KURT = '${kurt}';`, '', ...don, ''], Z = (t, ...s) => [`c.scheduleScript(${t}, function (c2)`, '{', ...s.map((x) => (x ? '    ' + x : x)), '});'];
const BEK = 'if (defter.has("morph_eski")) return;', SAKLA = `defter.setString("morph_eski", m ? ${CEVIR} : "");`, OYN = 'var o = c2.getServer().getPlayer(ad);', IFO = 'if (o) don(o);', BUL = (t = 200, oyn = OYN, ifo = IFO) => ['var ad = p.getName();', '', ...Z(t, oyn, '', ifo)];
const IKSIR = ({bek = [BEK, ''], once = [AL, ''], sakla = [SAKLA], giy = [GIYK, ''], son = BUL(), kurt = KURT, don = DON()} = {}) => [...BASI(kurt, don), ...F('main(c)', 'var p = c.getSubject();', 'var defter = p.getStates();', '', ...bek, ...once, ...sakla, ...giy, ...son)];
const B5 = [...BASI(), ...MAIN(GIYK)], C5 = IKSIR(), HIZLI = IKSIR({son: BUL(180)});
// 6. adım: dev muhafız
const D6 = (metin, ...ek) => [`var DEV = '${metin}';`, '', ...F('main(c)', 'var p = c.getSubject();', 'var m = mappet.createMorph(DEV);', '', 'if (!m)', '{', '    p.send("§cMorph metni okunmadı");', '    return;', '}', '', ...ek, 'p.setMorph(m);', 'p.send("Canın: " + p.getHp() + " / " + p.getMaxHp());')];
const M6 = (ek) => D6(FRED('muhafiz', ek)), EK6 = ',Scale:1.5f,Settings:{HP:30}', B6 = M6(''), C6 = M6(EK6);
// 7. adım: hızlı kurt
const EK7 = ',Settings:{HP:8,Speed:0.2f}', M7 = (ek) => IKSIR({kurt: HAYVAN('wolf', ek)}), B7 = C5, C7 = M7(EK7), EMIRLI = (x) => IKSIR({giy: [GIYK, x, '']});
// Gösterilerin kendi örnekleri: tavuk, beş saniyelik tavuk tüyü, cüce demirci, hızlı tavuk
const KBEK = 'if (defter.has("kilik")) return;', TOZ = (...bek) => [`var TAVUK = '${TAVUK}';`, '', ...F('main(c)', 'var p = c.getSubject();', 'var defter = p.getStates();', '', ...bek, 'var eski = mappet.toNBT(p.getMorph()).stringify();', '', 'defter.setString("kilik", eski);', 'p.setMorph(mappet.createMorph(TAVUK));', '', ...Z(100, 'var metin = defter.getString("kilik");', '', 'if (metin) p.setMorph(mappet.createMorph(metin));', 'defter.reset("kilik");'))];
const CANLI = (ad, m) => [`var ${ad} = '${m}';`, '', ...MAIN(`p.setMorph(mappet.createMorph(${ad}));`, 'p.send("Canın: " + p.getHp() + " / " + p.getMaxHp());')], CUCE = CANLI('CUCE', FRED('demirci')), HTAVUK = CANLI('TAVUK', TAVUK), UZERI = 'p.send("Metni: " + mappet.toNBT(m).stringify());';
// Adımların dünyası
const G = {gorus: 2, varliklar: []}, O4 = {...G, morph: TUCCAR}, IKS = {tetik: 'sagtik', elde: {id: 'potion', ad: '§6Kurt iksiri'}}, O5 = {...G, ...IKS, morph: TUCCAR, defterGoster: true}, O6 = {...G, kontrol: ['can']}, O7 = {...G, ...IKS, defterGoster: true};
const OT = {...O5, elde: {id: 'feather', ad: '§eTavuk tüyü'}, morph: ISKELET}, TIK = 'tetik/sagtik', ARKADA = [['sheep', -2.5, -4], ['chicken', 2.4, -3], ['pig', 3.4, -6]];
const DUVAR = [64, 65, 66].flatMap((y) => [-1, 0, 1].filter((x) => x || y !== 65).map((x) => ['stonebrick', x, y, 4])), O3 = {gorus: 1, kip: 1, kontrol: ['sag', 'sol', 'kip'], bloklar: DUVAR, varliklar: []}, BLOK = () => ({scripts: {}, blocks: [{id: 'trigger', x: 0, y: 65, z: 4, sol: [], sag: [], carpisir: true}]});
const AC = (z, el) => [[z, 'panelbas', 'blokSag'], [z + '+20', 'panelbas', `tetik/${el}`]], EKLE = (z1, z2) => [[z1, 'panelbas', 'blok+'], [z2, 'panelbas', 'tur/morph']];
// Tahta: aynı yerde kılıktan kılığa giren biri. l: [tür, ne zaman, ek]
const KILIK = (l, x = 0.5, z = 4.6, ek = {}) => ({bak: [[0, 0.5, 1.5, 0, 8]], canlilar: [...l.map(([tur, an, o], i) => ({tur, x, z, yon: 180, ...(i ? {bas: an} : {}), ...(l[i + 1] ? {bit: l[i + 1][1]} : {}), ...o})), ...KOY3.slice(1)], parcacik: l.slice(1).map(([, an]) => [an, 'cloud', x, 64.8, z, 26, 0.5, 0.05]), ...ek});
const YANYANA = (x, l) => ({t: 'oyun', x, y: 110, w: 830, h: 600, ...KILIK([], 0, 0, {canlilar: l})}), YAZI = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o});
const TAS = [-2, -1, 0, 1, 2].flatMap((x) => [64, 65, 66].map((y) => [x || y !== 65 ? 'stonebrick' : 'mappet:trigger', x, y, 7]));
const KOS = (tur, z, l) => ({tur, x: l[0][1], z, yol: l.map(([an, x]) => [an, x, z])});
const YER = [['@0', 'isaret', '$yer']], KUTLA = ['@0', 'kutla', 'oyun'];
/** Yazılışı İngilizce olan sözcüklerin okunuşu */
const SOZ = [[/Metamorph/g, 'Metamorf'], [/Blockbuster/g, 'Blokbastır'], [/morph['’]?/g, 'morf'], [/Morph['’]?/g, 'Morf'], [/Scale['’]?/g, 'Skeyl'], [/Settings['’]?/g, 'Setings'], [/Speed['’]?/g, 'Spid'], [/HP['’]?/g, 'eyç pi'], [/\bwolf\b/g, 'volf'], [/\btick/g, 'tik'], [/\breturn\b/g, 'ritörn'], [/\bp\b/g, 'pe']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };

export default ders(oku({
  slug: 'morph-giydir', no: 48, seviye: 'orta', baslik: 'Başka bir şeye dönüş',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 5, kod: HIZLI, ortam: {...O5, varliklar: ARKADA}, duzen: 'oyun', on: 0.9, art: 1, c: [
      'Üstümde bir tüccar kılığı var, elimde de kurt iksiri. İçiyorum.',
      ['Kurt oldum! Eski kılığım ise defterde, bir satır yazı olarak duruyor.', null, 0.2],
      ['Süre doluyor, hiçbir şeye basmıyorum.', null, 0.2],
      ['İşte, yine tüccarım!', null, 1.4],
    ], i: [['@0:tüccar', 'fare', 'oyun'], ['@0:elimde', 'fare', 'hotbar'], ['@0:içiyorum', 'panelbas', TIK], ['@1:kurt', 'fare', 'oyun'], ['@1:defterde', 'fare', 'defter'], ['@3:tüccarım', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: G, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Bugün kılıktan kılığa gireceğiz. Oyunda bunun adı morph.',
      'Kurda dönüşeceğiz, bunu bir de kodsuz yapacağız. Eski kılığımızı geri alacağız. Sonra boyu, canı ve hızı değiştireceğiz.',
    ], perde: {gorsel: GIRIS(48, 'Orta', 'Başka bir şeye dönüş', [['Kurda dönüşmek', '@1:kurda'], ['Kodsuz kostüm odası', '@1:kodsuz'], ['Eski kılığı geri almak', '@1:eski'], ['Boy, can ve hız', '@1:boyu']])}},
    {ad: 'kostum', kisim: 'anlat', bolum: 'Morph bir kostümdür', gosteri: true, adim: 1, kod: B1, ortam: G, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Morph bir kostümdür. Giyersin, herkes seni öyle görür.',
      'Altında hâlâ sen varsın. Adın, eşyaların ve defterin değişmez.',
      'Hayvanlar ve canavarlar Metamorph modundan gelir. Demirci gibi insan biçimli modeller ise Blockbuster modundan.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 110, w: 1000, h: 760, ad: 'Köy', gizle: '@2-6', ...KILIK([['player', 0], ['wolf', '@0:giyersin'], ['zombie', '@0:herkes'], ['chicken', '@0:öyle'], ['wolf', '@1:sen']])},
      YAZI(1130, 720, 330, 'morph', 150, 'sari', '@0:morph', '@1-4', {alt: 'giydiğin kostüm', altAn: '@0:kostümdür'}),
      {t: 'kagit', x: 1150, y: 200, w: 680, baslik: 'Altında hâlâ sen', gir: '@1', goster: '@1', gizle: '@2-6', isler: [['Adın', '@1:adın'], ['Eşyaların', '@1:eşyaların'], ['Defterin', '@1:defterin']]},
      {...YANYANA(90, [{tur: 'wolf', x: 1.9, z: 4.4, yon: 170}, {tur: 'zombie', x: 0.4, z: 5, yon: 180}, {tur: 'chicken', x: -0.8, z: 4, yon: 190}]), ad: 'Canlılar', goster: '@2:hayvanlar'}, YAZI(90, 830, 740, 'Metamorph', 88, 'yesil', '@2:metamorph'),
      {...YANYANA(1000, [{tur: 'player', x: 1.3, z: 4.8, yon: 170, el: 'iron_sword', salla: ['@2:demirci', '@2:modeller']}, {tur: 'player', x: -0.4, z: 5.2, yon: 190}]), ad: 'İnsan biçimli modeller', goster: '@2:demirci'}, YAZI(1000, 830, 740, 'Blockbuster', 88, 'mavi', '@2:blockbuster'),
    ]}},
    {ad: 'metin', kisim: 'anlat', bolum: 'Metinden kostüme', gosteri: true, adim: 1, kod: B1, ortam: G, duzen: 'tahta', on: 0.5, art: 1.3, c: [
      'Her morph’un bir metni vardır. Kurdunki bu kadarcık.',
      'Metni bir dikiş tarifi gibi düşün. Tarifi giyemezsin, ondan bir kostüm dikmen gerekir.',
      'Birinci emir metinden morph yapar. İkincisi onu oyuncuya giydirir.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 160, y: 90, w: 1600, punto: 88, gir: 4, parcalar: [['{Name:'], ['"minecraft:wolf"', 'kurdun adı', '@0:kurdunki', 'sari'], ['}']]},
      {t: 'kagit', x: 130, y: 430, w: 820, baslik: 'Dikiş tarifi', gir: '@1:dikiş', goster: '@1:dikiş', gizle: '@2-6', isler: [['Kurt kulağı', '@1:tarifi'], ['Kurt kuyruğu', '@1:düşün']]},
      {t: 'kod', x: 110, y: 470, w: 1010, punto: 44, an: '@2:birinci', r: 'sari', satirlar: ['var m = mappet.createMorph(metin);']}, {t: 'kod', x: 110, y: 680, w: 1010, punto: 44, an: '@2:ikincisi', r: 'yesil', satirlar: ['p.setMorph(m);']},
      {t: 'oyun', x: 1180, y: 400, w: 660, h: 510, ad: 'Oyun', gizle: '@2:giydirir-4', ...KILIK([['wolf', 0], ['player', '@1:giyemezsin']])},
      {t: 'oyun', x: 1180, y: 400, w: 660, h: 510, ad: 'Oyun', goster: '@2:giydirir-4', ...KILIK([['player', 0], ['wolf', '@2:giydirir+14']])},
    ]}},
    {ad: 'tavuk', kisim: 'anlat', gosteri: true, adim: 1, kod: MAIN(''), ortam: G, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Bir tavukla deneyelim. Metinden morph yapıp kutuya koyuyorum.', null, 0.2],
      ['Sonra oyuncuya giydiriyorum.', null, 0.2],
      ['Çalıştırıyorum. Gıt gıdak, tavuk oldum!', null, 0.3],
    ], i: [['@0:metinden', 'ekle', 4, `    var m = ${YAP(TAVUK)};`], ['@1:oyuncuya', 'yaz', 6, '    p.setMorph(m);'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:gıt', 'fare', 'oyun'], ['@2:oldum', 'kutla', 'oyun']]},
    {ad: 'sira1', bolum: 'Kurda dönüş', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu kez kurda dönüş.',
      'Kurdun metni burada. Onu tek tırnakla aç, tek tırnakla kapat.',
    ], i: [['@0:kurda', 'fare', '5://'], ['@0:kurda', 'isaret', `5:${NOT1}`], ['@1:metni', 'fare', 'gorev'], ['@1:metni', 'etiket', 'gorev', KURT, 'sari', '@1+1800']]},
    {ad: 'sira2', bolum: 'Kısa bir soru', soru: 2, duzen: 'soru', on: 0.5, c: ['Kısa bir soru. Kitapta yazıları hep çift tırnakla yazdık. Bu metni neden tek tırnağa aldık?']},
    {ad: 'oda', bolum: 'Kodsuz kostüm odası', gosteri: true, adim: 3, kurulum: BLOK(), ortam: O3, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Yalnız kostüm değiştiren bir yer için kod gerekmez. Tetikleyicilerin içinde hazır bir morph bloğu var.',
      'İçinde morph seçiliyse onu giydirir. Boş bırakırsan üstündekini çıkarır.',
      'Bir tuzağı var. Sunucu ayarlarındaki olaylarda, tek başına duran boş blok hiç çalışmaz. Orada yanına bir iş daha koy.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 110, w: 960, h: 760, ad: 'Kostüm odası', ...KILIK([['player', 0], ['skeleton', '@1:giydirir'], ['player', '@1:çıkarır']], 1.2, 5.6, {bak: [[0, 0.5, 2.4, 0, 5]], ek: [[0, TAS]]}), vur: ['@1:giydirir-6', '@1:çıkarır-6']},
      YAZI(1090, 770, 330, 'Kod yok', 130, 'yesil', '@0:kod', '@0:tetikleyicilerin-4'), YAZI(1090, 770, 330, 'Morph bloğu', 110, 'sari', '@0:içinde', '@1-4', {alt: 'tetikleyicilerin içinde', altAn: '@0:bloğu'}),
      {t: 'kagit', x: 1110, y: 130, w: 720, baslik: 'Dolu blok', gir: '@1:içinde', goster: '@1:içinde', gizle: '@2-6', isler: [['Morph: İskelet', '@1:seçiliyse']], okuma: [[1, '@1:giydirir']]}, {t: 'kagit', x: 1110, y: 470, w: 720, baslik: 'Boş blok', gir: '@1:boş', goster: '@1:boş', gizle: '@2-6', isler: [['Morph’u kaldır', '@1:bırakırsan']], okuma: [[1, '@1:çıkarır']]},
      {t: 'kagit', x: 1110, y: 130, w: 720, baslik: 'Oyuncu giriş yaptı', gir: '@2:sunucu', goster: '@2:sunucu', isler: [['Morph’u kaldır', '@2:tek'], ['Ses çal', '@2:yanına']], okuma: [[1, '@2:tek'], [2, '@2:yanına']]},
      YAZI(1110, 720, 540, 'Çalışmaz', 110, 'pembe', '@2:hiç', '@2:yanına-4'), YAZI(1110, 720, 540, 'Çalışır', 110, 'yesil', '@2:yanına'),
    ]}},
    {ad: 'oda-yap', gosteri: true, adim: 3, kurulum: BLOK(), ortam: O3, duzen: 'oyun', on: 0.5, art: 0.8, c: [
      ['Bloğu açıyorum. Sağ tık listesine morph ekliyorum, listeden iskeleti seçiyorum.', null, 0.2],
      ['Kapatıyorum, modu hayatta kalma yapıyorum.', null, 0.2],
      ['Sağ tıklıyorum. İskelet oldum!', null, 0.3],
    ], i: [...AC('@0:bloğu', 'sag'), ...EKLE('@0:morph', '@0:ekliyorum'), ['@0:iskeleti', 'panelsec', 'alan/morph', ISKELET], ['@1:kapatıyorum', 'panelbas', 'bitti'], ['@1:kapatıyorum+10', 'panelkapat'], ['@1:modu', 'panelsec', 'kip', '0'], ['@2:tıklıyorum', 'panelbas', 'blokSag'], ['@2:iskelet', 'fare', 'oyun'], ['@2:oldum', 'kutla', 'oyun']]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Bu bloğa sağ tıklayan kurda dönüşsün, sol tıklayan yeniden insan olsun.',
      'Kurunca hayatta kalma moduna geç, ikisini de dene.',
    ], i: [['@0:bloğa', 'fare', 'panel:blokSag'], ['@0:bloğa', 'isaret', 'panel:blokSag'], ['@1:hayatta', 'fare', 'panel:kip']]},
    {ad: 'eski', bolum: 'Eski kılığın metni', gosteri: true, adim: 4, kod: B4, ortam: O4, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Oyuncu her zaman insan olarak gelmez. Belki görevden kazandığı bir tüccar kılığı vardır.',
      'Onu kurt yapıp sonra çıkarırsan geriye insan kalır. Kazandığı kılık kaybolur.',
      'O yüzden dönüştürmeden eskisini alırız. İki emir, morph’u yeniden metne çevirir. Kostümden tarife dönmek gibi.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 110, w: 960, h: 760, ad: 'Köy', gizle: '@2-6', ...KILIK([['villager', 0, {ad: 'Tüccar', unlem: '@0:kazandığı'}], ['wolf', '@1:kurt'], ['player', '@1:çıkarırsan']])},
      YAZI(1090, 770, 330, 'Tüccar', 130, 'yesil', '@0:tüccar', '@1-4', {alt: 'görev ödülü', altAn: '@0:kılığı'}), YAZI(1090, 770, 330, 'Kurt', 130, 'sari', '@1:kurt', '@1:çıkarırsan-4'), YAZI(1090, 770, 330, 'İnsan', 130, 'pembe', '@1:çıkarırsan', '@2-6', {alt: 'tüccar kılığı kayboldu', altAn: '@1:kaybolur'}),
      {t: 'parcali', x: 160, y: 100, w: 1600, punto: 78, gir: '@2', goster: '@2', parcalar: [['var m = '], ['p.getMorph()', 'üstündeki morph', '@2:eskisini', 'sari'], [';']]},
      {t: 'parcali', x: 160, y: 500, w: 1600, punto: 78, gir: '@2:iki', goster: '@2:iki', parcalar: [['mappet.toNBT(m)', 'içini aç', '@2:emir', 'mavi'], ['.stringify()', 'metne çevir', '@2:metne', 'yesil']]},
    ]}},
    {ad: 'eski-yap', gosteri: true, adim: 4, kod: MAIN(AL, ''), ortam: {...G, morph: ZOMBI}, duzen: 'esit', on: 0.5, art: 0.4, c: [
      ['Şimdi zombi kılığındayım. Üstümdekini metne çevirip sohbete yazıyorum.', null, 0.2],
      ['İşte zombinin metni. Bu artık bir yazı, deftere sığar.', null, 0.2],
    ], i: [['@0:zombi', 'fare', 'oyun'], ['@0:üstümdekini', 'yaz', 6, `    ${UZERI}`], ['@1', 'tikla', 'calistir'], ['@1:metni', 'fare', 'sohbet']]},
    {ad: 'eski-yap2', gosteri: true, adim: 4, kod: MAIN(AL, UZERI), ortam: G, duzen: 'esit', on: 0.3, art: 0.5, c: [
      ['Kılığım yokken aynı kod hata veriyor. İnsanda morph boştur, çevrilecek bir şey yoktur.', null, 0.2],
    ], i: [['@0:aynı', 'tikla', 'calistir'], ['@0:insanda', 'fare', '5:getMorph'], ['@0:çevrilecek', 'fare', '6:toNBT']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Bu fonksiyon, üstündeki morph’un metnini döndürsün.',
      'Morph boşsa hata vermesin, boş bir yazı döndürsün.',
    ], i: [['@0:fonksiyon', 'fare', '1:eskisi'], ['@0:metnini', 'isaret', '3:return "";'], ['@1:boş', 'fare', '3:""']]},
    {ad: 'iksir', bolum: 'On saniyelik kurt', gosteri: true, adim: 5, kod: B5, ortam: O5, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Parçaları birleştirelim. İksiri içince eski kılık deftere yazılır, oyuncu kurt olur, süre dolunca geri döner.',
      'Peki kurtken bir daha içerse?',
      'Kod üstüne bakar, kurdu görür. Eskisi diye kurdu yazar, tüccar silinir!',
      'Çaresi bir bekçi. Defterde kayıt varsa hiçbir şey yapma.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 110, w: 960, h: 760, ad: 'Köy', ...KILIK([['villager', 0, {ad: 'Tüccar'}], ['wolf', '@0:kurt'], ['villager', '@0:geri', {ad: 'Tüccar'}], ['wolf', '@1:kurtken', {unlem: '@1:içerse'}], ['wolf', '@3', {}], ['villager', '@3:hiçbir', {ad: 'Tüccar'}]])},
      {t: 'kutu', x: 1260, y: 120, boy: 420, ad: 'morph_eski', r: 'sari', gir: 4, deger: [['@0:deftere', 'tüccar'], ['@2:yazar', 'kurt'], ['@3:kayıt', 'tüccar']]},
      YAZI(1090, 770, 720, 'Kurt mu, tüccar mı?', 78, 'sari', '@1:kurtken', '@2:eskisi-4'), YAZI(1090, 770, 720, 'Üstüne yazıldı', 88, 'pembe', '@2:yazar', '@3-4'), YAZI(1090, 770, 720, 'Kayıt var: dokunma', 80, 'yesil', '@3:kayıt'),
    ]}},
    {ad: 'toz', gosteri: true, adim: 5, kod: TOZ(), ortam: OT, duzen: 'oyun', on: 0.5, art: 0.4, c: [
      ['Bende de sihirli bir tavuk tüyü var, beş saniye sürüyor. İskeletken iki kez basıyorum.', null, 0.1],
      ['İkinci basışta kod, eskisi diye tavuğu yazdı.', null, 0.2],
      ['Süre doldu, hâlâ tavuğum. İskelet kılığım gitti!', null, 1.3],
      ['Başa bekçiyi yazıyorum.', null, 0.3],
    ], i: [['@0:tavuk', 'fare', 'hotbar'], ['@0:iki', 'panelbas', TIK], ['@0:basıyorum', 'panelbas', TIK], ['@1:eskisi', 'fare', 'defter'], ['@2:iskelet', 'fare', 'oyun'], ['@3', 'duzen', 'esit'], ['@3:bekçiyi', 'ekle', 7, `    ${KBEK}\n`]]},
    {ad: 'toz2', gosteri: true, adim: 5, kod: TOZ(KBEK, ''), ortam: {...OT, seviye: 1}, duzen: 'oyun', on: 0.3, art: 0.8, c: [
      ['Yine iskeletim, yine iki kez basıyorum.', null, 0.1],
      ['Defterde hâlâ iskelet var. Bekçi ikinci basışı geri çevirdi.', null, 0.2],
      ['İşte, eski kılığım geldi!', null, 1],
    ], i: [['@0:iki', 'panelbas', TIK], ['@0:basıyorum', 'panelbas', TIK], ['@1:defterde', 'fare', 'defter'], ['@1:bekçi', 'duzen', 'esit'], ['@1:ikinci', 'fare', '8:defter.has'], ['@2', 'duzen', 'oyun'], ['@2:geldi', 'kutla', 'oyun']]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Bekçiyi koy, eskisini sakla, kurdu giydir, iki yüz tick sonra geri dön.',
      'Geri döndüren fonksiyon hazır. Beklerken oyuncu çıkmış olabilir, onu adıyla yeniden bul.',
    ], i: [['@0:bekçiyi', 'fare', '13:getSubject'], ['@0:bekçiyi', 'isaret', '13:var p = c.getSubject();'], ['@0:kurdu', 'fare', '15:setMorph'], ['@1:geri', 'fare', '3:don'], ['@1:geri', 'isaret', '3:function don(p)']]},
    {ad: 'olcu', bolum: 'Boyu ve canı', gosteri: true, adim: 6, kod: B6, ortam: O6, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Kurt olunca kalplerin azaldı, fark ettin mi? Morph, en çok canını da değiştirir. Tavukta dört, demir golemde yüz.',
      'Kendi ölçünü metne yazarsın. Scale boyunu, Settings içindeki HP de canını söyler.',
      'Aralarına virgül koymayı unutma. Biri eksikse metin okunmaz, üstelik hata da çıkmaz.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 110, w: 960, h: 760, ad: 'Köy', gizle: '@1-6', ...KILIK([['player', 0], ['wolf', '@0:kurt'], ['chicken', '@0:tavukta'], ['villager_golem', '@0:demir']])},
      {t: 'kutu', x: 1260, y: 170, boy: 420, ad: 'en çok can', r: 'pembe', gir: 4, gizle: '@1-6', deger: [[8, '20'], ['@0:kalplerin', '8'], ['@0:dört', '4'], ['@0:yüz', '100']]},
      {t: 'parcali', x: 260, y: 130, w: 1400, punto: 66, gir: '@1', goster: '@1', parcalar: [['{...,'], ['Scale:1.5f', 'bir buçuk kat boy', '@1:scale', 'sari'], [','], ['Settings:{HP:30}', 'en çok can', '@1:settings', 'yesil', 'ust'], ['}']]},
      {t: 'kagit', x: 560, y: 470, w: 800, baslik: 'Ölçü kağıdı', gir: '@1:ölçünü', goster: '@1:ölçünü', gizle: '@2-6', isler: [['Boy: bir buçuk kat', '@1:boyunu'], ['Can: otuz', '@1:canını']]},
      {t: 'duzelt', x: 260, y: 560, w: 1400, punto: 56, baslik: 'Virgül yoksa morph da yok', yanlis: 'Scale:1.5f Settings:{HP:30}', dogru: 'Scale:1.5f,Settings:{HP:30}', an: '@2', duzelt: '@2:eksikse'},
    ]}},
    {ad: 'cuce', gosteri: true, adim: 6, kod: CUCE, ortam: O6, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Bir cüce demirci yapalım. Kapanan parantezden önceye yazıyorum. Boyu yarım, canı altı.', null, 0.2],
      ['Çalıştırıyorum. Küçücük kaldım, üç kalbim var!', null, 0.3],
    ], i: [['@0:kapanan', 'arasina', 1, "}'", ',Scale:0.5f'], ['@0:canı', 'arasina', 1, "}'", ',Settings:{HP:6}'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:küçücük', 'fare', 'oyun'], ['@1:var', 'kutla', 'oyun']]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Bu muhafız dev olsun. Boyu bir buçuk kat, canı otuz.',
      'Yalnız en üstteki metne dokunman yeter.',
    ], i: [['@0:muhafız', 'fare', '1:muhafiz'], ['@1:üstteki', 'fare', "1:}'"], ['@1:üstteki', 'isaret', "1:}'"]]},
    {ad: 'hiz', bolum: 'Zor hali: kurt gibi koş', gosteri: true, adim: 7, kod: B7, ortam: O7, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Geldik zor hale. Kurt oldun, ama insan gibi yürüyorsun.',
      'Oyuncunun hızını değiştiren emir burada tutmaz. Sen yazarsın, morph her tick üstüne kendi hızını yazar.',
      'O yüzden hızı morph’un içine koyarız. İki katı istiyorsan, sıfır nokta iki.',
      'Kostüm çıkınca hız da onunla gider.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 110, w: 960, h: 660, ad: 'Köy yolu', bak: [[0, 0.5, 0.4, 0, 9]], canlilar: [KOS('player', 5.6, [[4, 4.4], ['@0:kurt', 3.2], ['@1', 1.6], ['@2', -0.6], ['@3!', -4]]), {...KOS('wolf', 4.2, [[4, 3], ['@0:kurt', 1.8], ['@1', 0.2], ['@2', -2], ['@2:koyarız', 3.4], ['@2:iki#2', -1.4]]), bit: '@3:kostüm'}, {tur: 'player', x: -1.4, z: 4.2, yon: 180, bas: '@3:kostüm'}], parcacik: [['@3:kostüm', 'cloud', -1.4, 64.8, 4.2, 26, 0.5, 0.05]]},
      {t: 'kutu', x: 1120, y: 170, boy: 370, ad: 'hız', r: 'mavi', gir: 4, deger: [[8, '0.1'], ['@1:yazarsın', '0.2'], ['@1:kendi', '0.1'], ['@2:sıfır', '0.2'], ['@3:gider', '0.1']]},
      YAZI(1080, 700, 700, 'Morph geri yazdı', 66, 'pembe', '@1:kendi', '@2-4'),
      YAZI(90, 1440, 820, 'Settings:{HP:8,Speed:0.2f}', 74, 'yesil', '@2:içine', undefined, {kod: true}),
    ]}},
    {ad: 'hiz-yap', gosteri: true, adim: 7, kod: HTAVUK, ortam: O6, duzen: 'esit', on: 0.5, art: 0.8, c: [
      ['Tavuğumu hızlandırıyorum. Settings içine yalnız hızı yazdım.', null, 0.2],
      ['Canı yirmi oldu! Settings yazınca hazır ayar silinir, canı da sen söylersin.', null, 0.2],
      ['Dört can ekliyorum. Şimdi tam bir tavuk, hem de hızlı.', null, 0.2],
    ], i: [['@0:tavuğumu', 'arasina', 1, "}'", ',Settings:{Speed:0.2f}'], ['@1', 'tikla', 'calistir'], ['@1:yirmi', 'fare', 'sohbet'], ['@2:dört', 'arasina', 1, 'Speed', 'HP:4,'], ['@2:şimdi', 'tikla', 'calistir'], ['@2:tam', 'fare', 'sohbet']]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende. Kurdun iki kat hızlı koşsun, canı yine sekiz olsun.',
      'Kodun kalanı doğru, yalnız kurdun metni değişecek.',
    ], i: [['@0:kurdun', 'fare', "1:}'"], ['@0:kurdun', 'isaret', "1:}'"], ['@1:kalanı', 'fare', '11:main']]},
    {ad: 'sira8', bolum: 'Kendi oyununda yap', gorev: 8, duzen: 'soru', on: 0.5, c: [
      'Şimdi kendi dünyanda dene. Uzun metni elle yazmazsın, script düzenleyicisi seçtiğin morph’u yapıştırır.',
      'Her işi bitirince işaretle. Oyunun yanında değilse geç, sonra dönersin.',
    ], i: [['@0:düzenleyicisi', 'fare', 'madde-0'], ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 7, kod: C7, ortam: O7, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Morph, metinden yapılan bir kostümdür.',
      'Dönüştürmeden eskisinin metnini sakla.',
      'Kayıt varsa üstüne yazma.',
      'Boy, can ve hız kostümün kendi metninde durur.',
    ], perde: {gorsel: OZET([['Morph, metinden yapılan bir kostüm.', '@0:morph'], ['Eskisinin metnini sakla.', '@1'], ['Kayıt varsa üstüne yazma.', '@2'], ['Boy, can, hız: metnin içinde.', '@3']], 70)}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık her kılığa girip güvenle geri dönebiliyorsun, eline sağlık! Sıradaki derste köyde senin müziğin çalacak.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni'},
      durum: [
        {hata: true, kod: 'createMorph\\(\\s*"\\{[^\\\\]*"\\w', ad: 's1-cift', yer: '~createMorph', yazi: 'Metnin içinde çift tırnak var: dıştaki tırnakları tek tırnak yap.'}, {hata: true, kod: '(?:p\\.|[^.\\w])createMorph', ad: 's1-mappet', yer: '~createMorph', yazi: 'Emrin tamamı: mappet.createMorph(...)'}, {hata: true, kod: 'mappet\\.setMorph', ad: 's1-kim', yer: '~setMorph', yazi: 'Kostümü oyuncu giyer: p.setMorph(...)'},
        {hata: true, kod: 'setMorph', yok: 'createMorph', ad: 's1-cevir', yer: '~setMorph', yazi: 'Metin önce morph olur: mappet.createMorph(metin)'}, {hata: null, kod: 'createMorph\\(\\s*\\{', ad: 's1-tirnaksiz', yer: '~createMorph'}, {kod: 'createMorph', yok: 'setMorph', ad: 's1-giymedi', yer: '~createMorph', iyi: true},
        {neden: 'kurda değil', ad: 's1-baska', yer: '~minecraft'}, {neden: 'hâlâ insan', kod: 'Name:\\s*minecraft', ad: 's1-ic', yer: '~minecraft'}, {neden: 'hâlâ insan', kod: 'createMorph', ad: 's1-metin', yer: '~createMorph'},
      ],
    },
    2: {soru: ['s2-tek', 's2-dogru', 's2-hiz'], ipucu: ['s2-ipucu']},
    3: {
      dogru: ['s3-dogru'], goster: 's3-goster', baska: false,
      kilavuz: [
        {ad: 'k3-ac', bitti: [{panel: 'tetik/sag'}, {panel: 'blok+'}, {kod: '"sag":\\[\\{'}]}, {ad: 'k3-liste', bitti: [{panel: 'blok+'}, {kod: '"sag":\\[\\{'}]}, {ad: 'k3-ekle', bitti: [{panel: 'tur/morph'}, {kod: '"sag":\\[[^\\]]*"tur":"morph"'}]}, {ad: 'k3-tur', bitti: {kod: '"sag":\\[[^\\]]*"tur":"morph"'}}, {ad: 'k3-kurt', bitti: {kod: '"sag":\\[[^\\]]*minecraft:wolf'}},
        {ad: 'k3-sol', bitti: {kod: '"sol":\\[[^\\]]*"tur":"morph"'}}, {ad: 'k3-bos', bitti: {kod: '"sol":\\[[^\\]]*"morph":""'}}, {ad: 'k3-kapat', bitti: {acik: false}}, {ad: 'k3-sagtik', bitti: {yapti: '^blok:sag'}}, {ad: 'k3-soltik', bitti: {yapti: '^blok:sol'}},
      ],
      durum: [
        {neden: 'Sağ tık listesi boş', kod: '"sol":\\[[^\\]]*minecraft:wolf', ad: 's3-ters'}, {neden: 'görünüşün değişmedi', yok: '"sag":\\[[^\\]]*"tur":"morph"', ad: 's3-tur'}, {neden: 'görünüşün değişmedi', kod: '"sag":\\[[^\\]]*"hedef":"object"', ad: 's3-hedef'}, {neden: 'görünüşün değişmedi', ad: 's3-bos'}, {neden: 'kurt yerine', ad: 's3-baska'},
        {neden: 'Sol tık listesi boş', kod: '"sag":\\[[^\\]]*"tur":"morph"[^\\]]*"tur":"morph"', ad: 's3-ikisi'}, {neden: 'Sol tık listesi boş', kod: '"sag":\\[[^\\]]*minecraft:wolf', ad: 's3-solyok', iyi: true}, {neden: 'Sol tıkladıktan', yok: '"sol":\\[[^\\]]*"tur":"morph"', ad: 's3-soltur'}, {neden: 'Sol tıkladıktan', ad: 's3-soldolu'}, {neden: 'bir kez sağ', kod: '"sol":\\[\\{', ad: 's3-dene', iyi: true},
      ],
    },
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-ayni', bostirnak: 's4-hepbos'},
      durum: [
        {hata: null, kod: '(?:p\\.|[^.\\w])toNBT', ad: 's4-mappet', yer: '~toNBT', yazi: 'Emrin tamamı: mappet.toNBT(m)'}, {hata: null, kod: '(?:\\bm|getMorph\\(\\))\\.stringify', ad: 's4-dogrudan', yer: '~stringify', yazi: 'Araya mappet.toNBT(...) girer: mappet.toNBT(m).stringify()'}, {kod: 'JSON\\.', ad: 's4-json', yer: '~JSON'}, {kod: '\\?\\s*""\\s*:', ad: 's4-ters', yer: '~?'}, {hata: null, neden: 'no such function', ad: 's4-bekci', yer: '~stringify'},
        {neden: 'yazı değil', ad: 's4-nbt', yer: '~toNBT', iyi: true}, {kod: '\\bm\\.name|getMorph\\(\\)\\.name', ad: 's4-ad', yer: '~.name'}, {neden: 'dönen: "undefined"', ad: 's4-donus', yer: '~stringify'}, {neden: 'dönen: "morph:', ad: 's4-nesne', yer: '~return'}, {neden: 'hiçbir şey', ad: 's4-iyok', yer: '~stringify', iyi: true}, {neden: 'İnsan oyuncu için', ad: 's4-insan', yer: '~return', iyi: true}, {neden: 'için dönen: ""', yok: 'getMorph', ad: 's4-ayni'}, {neden: 'için dönen: ""', ad: 's4-hepbos', yer: '~return'},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', tani: {degismedi: 's5-ayni'},
      durum: [
        {hata: null, neden: 'no such function', ad: 's5-insan', yer: '~stringify'}, {hata: null, neden: 'Zamanlanmış işte', ad: 's5-icerde', yer: '~scheduleScript'}, {kod: 'if \\(\\s*!\\s*[^\\n]*\\.has\\(', ad: 's5-bekciters', yer: '~.has('}, {neden: 'kurt olmadı', kod: 'setString[\\s\\S]*\\.has\\(', ad: 's5-bekcisonra', yer: '~.has('}, {neden: 'kurt olmadı', yok: 'createMorph\\(KURT\\)', ad: 's5-kurtyok', yer: '~function main'},
        {neden: 'kurt olmadı', kod: '\\bdon\\(p\\)\\s*;', ad: 's5-hemen', yer: '~don(p);'}, {neden: 'dolmadan', ad: 's5-erken', yer: '~scheduleScript', yazi: '20 tick = 1 saniye, 200 tick = 10 saniye'}, {kod: 'setMorph\\(null\\)', neden: 'kılığı kayboldu', ad: 's5-bos', yer: '~setMorph(null)'}, {neden: 'kılığı kayboldu', kod: 'setString\\("(?!morph_eski")', ad: 's5-ad', yer: '~setString'},
        {neden: 'kılığı kayboldu', kod: 'setString\\("morph_eski",\\s*(?:m|p\\.getMorph\\(\\))\\s*\\)', ad: 's5-nesne', yer: '~setString'}, {neden: 'kılığı kayboldu', yok: 'setString', ad: 's5-kayitsiz', yer: '~createMorph(KURT)'}, {neden: 'hâlâ (?:wolf|kurt)', kod: 'createMorph\\(KURT\\)[\\s\\S]*getMorph\\(\\)', ad: 's5-sira', yer: '~getMorph'}, {neden: 'hâlâ (?:wolf|kurt)', yok: 'getMorph|setString|scheduleScript', ad: 's5-ayni'}, {neden: 'hâlâ (?:wolf|kurt)', yok: 'scheduleScript', ad: 's5-donmuyor', yer: '~createMorph(KURT)', iyi: true},
        {neden: 'hâlâ (?:wolf|kurt)', kod: 'getPlayer\\("', ad: 's5-tirnakli', yer: '~getPlayer'}, {neden: 'hâlâ (?:wolf|kurt)', kod: 'scheduleScript\\((?!200\\b)\\d', ad: 's5-gec', yer: '~scheduleScript', yazi: '20 tick = 1 saniye, 200 tick = 10 saniye'}, {neden: 'hâlâ (?:wolf|kurt)', ad: 's5-cagirmadi', yer: '~scheduleScript', iyi: true}, {neden: 'Kurtken yeniden', ad: 's5-bekcisiz', yer: '~function main', iyi: true}, {neden: 'ikinci kez', ad: 's5-silinmedi', yer: '~function don'},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', tani: {degismedi: 's6-ayni'},
      durum: [
        {hata: null, kod: 'setScale|setMaxHp|setHp\\(', ad: 's6-emir', yer: '~DEV ='}, {kod: 'Scale:\\s*\\d+,\\d', ad: 's6-nokta', yer: '~DEV ='}, {neden: 'okuyamadı', kod: 'png"\\s*\\}\\s*,?\\s*(?:Scale|Settings)', ad: 's6-disari', yer: '~DEV ='}, {neden: 'okuyamadı', kod: 'png"\\s*(?:Scale|Settings)|Scale:[\\d.]+f?\\s*Settings|\\}\\s*Scale', ad: 's6-virgul', yer: '~DEV ='}, {neden: 'okuyamadı', kod: "Settings:\\{[^}]*\\}'", ad: 's6-suslu', yer: '~DEV ='}, {neden: 'okuyamadı', ad: 's6-metin', yer: '~DEV ='},
        {neden: 'Boyu değişmedi', kod: 'Settings:\\{[^}]*Scale', ad: 's6-boydisari', yer: '~DEV ='}, {neden: 'En çok canı', kod: 'HP:', yok: 'Settings:\\{[^}]*HP', ad: 's6-canicine', yer: '~DEV ='}, {neden: 'En çok canı', yok: 'HP:', kod: 'Scale:', ad: 's6-yalnizboy', yer: '~DEV =', iyi: true}, {neden: 'Boyu değişmedi', yok: 'Scale:', kod: 'HP:30', ad: 's6-yalnizcan', yer: '~DEV =', iyi: true},
        {neden: 'Boyu [\\d.]+ kat', ad: 's6-boy', yer: '~DEV ='}, {neden: 'En çok canı', kod: 'HP:(?!30\\b)', ad: 's6-can', yer: '~DEV ='}, {neden: 'Boyu değişmedi|En çok canı', kod: 'Scale:|HP:', ad: 's6-harf', yer: '~DEV ='},
      ],
    },
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu', 's7-ipucu2'], goster: 's7-goster', tani: {degismedi: 's7-ayni'},
      durum: [
        {kod: 'setWalkSpeed', ad: 's7-yuru', yer: '~setWalkSpeed'}, {kod: 'setModifier', neden: 'İnsan oldu', ad: 's7-ek', yer: '~setModifier'}, {kod: 'Speed:\\s*\\d+,\\d', ad: 's7-nokta', yer: '~KURT ='}, {neden: 'kurt olmadı', kod: 'Settings|Speed', ad: 's7-metin', yer: '~KURT ='}, {neden: 'yürüme hızı', kod: 'Speed:', yok: 'Settings:\\{[^}]*Speed', ad: 's7-disari', yer: '~KURT ='},
        {neden: 'yürüme hızı', kod: 'Speed:', ad: 's7-hiz', yer: '~KURT ='}, {neden: 'yürüme hızı', kod: 'Settings:\\{[^}]*HP', ad: 's7-hizsiz', yer: '~KURT =', iyi: true}, {neden: 'en çok canı', yok: 'HP:', ad: 's7-cansiz', yer: '~KURT =', iyi: true}, {neden: 'en çok canı', ad: 's7-can', yer: '~KURT ='},
      ],
    },
    8: {dogru: ['s8-dogru']},
  },
  tepki: {
    's1-dogru': {c: ['Kurt oldun! Kalplerin de azaldı, ona birazdan bakacağız.'], i: [KUTLA]},
    's1-ayni': {c: ['Kod şimdilik yalnız seni buluyor. Metinden morph yap, sonra oyuncuya giydir.'], i: [['@0:metinden', 'fare', '5:'], ['@0:metinden', 'isaret', `5:${NOT1}`]]},
    's1-cevir': {c: ['Oyuncuya metnin kendisini verdin, tarifi giyemez. Araya metinden morph yapan emri koy.'], i: YER},
    's1-cift': {c: ['Metnin içinde de çift tırnak var, yazı orada bitti sanıldı. Dıştaki iki tırnağı tek tırnak yap.'], i: YER},
    's1-tirnaksiz': {c: ['Metin tırnaksız kalmış. Süslü parantezleriyle birlikte tek tırnak içine al.'], i: YER},
    's1-ic': {c: ['Kurdun adının çevresinde çift tırnak eksik. İki noktadan sonrasını çift tırnağa al.'], i: YER},
    's1-mappet': {c: ['Metinden morph yapan emir Mappet’in işidir. Başına mappet yaz, sonra nokta koy.'], i: YER},
    's1-kim': {c: ['Kostümü Mappet değil, oyuncu giyer. Giydiren emri p ile başlat.'], i: YER},
    's1-giymedi': {c: ['Morph hazır, ama kimse giymedi. Onu oyuncuya giydiren emri de yaz.'], i: YER},
    's1-baska': {c: ['Dönüştün, ama kurda değil. Metindeki adı wolf yap.'], i: YER},
    's1-metin': {c: ['Metin okunamadı, o yüzden hâlâ insansın. Doğrusu burada, harf harf karşılaştır.'], i: [...YER, ['@0:doğrusu', 'etiket', 'gorev', KURT, 'sari', '@0+900']]},
    's1-ipucu': {c: ['İki iş var. Metinden morph yap, sonra oyuncuya giydir.'], i: [['@0:metinden', 'fare', '5:']]},
    's1-ipucu2': {c: ['Tavuk kodunun aynısı, yalnız adı kurt. İki emri iç içe tek satırda da yazabilirsin.'], i: [['@0:kurt', 'etiket', 'gorev', KURT, 'sari', '@0+900']]},
    's1-goster': {gosteri: true, kod: B1, ortam: G, c: [['Giydiren emrin içine, metinden morph yapan emri yazıyorum.', null, 0.2], ['Çalıştırıyorum. Kurt oldum!', null, 0.3]], i: [['@0:giydiren', 'degistir', 5, NOT1, GIY()], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:kurt', 'fare', 'oyun']]},
    's2-dogru': {c: ['Evet! Çift tırnakla açsaydık, yazı kurdun adına gelmeden biterdi.']},
    's2-tek': {c: ['Oyun tırnağın türüne bakmaz. Peki kurdun metninin içinde ne görüyorsun?']},
    's2-hiz': {c: ['İkisi de aynı hızda okunur. İpucu, kurdun metninin içinde.']},
    's2-ipucu': {c: ['Kurdun metnini gözünün önüne getir. Adı hangi tırnağın arasındaydı?']},
    's3-dogru': {c: ['Kostüm odan hazır! Aynısını bir bölgeye ya da köylüye de bağlayabilirsin.'], i: [KUTLA]},
    'k3-ac': {c: ['Bloğun ayar ekranından başla. Oyunun altındaki sağ tıkla düğmesine bas.'], i: [['@0:oyunun', 'fare', 'panel:blokSag'], ['@0:oyunun', 'isaret', 'panel:blokSag']]},
    'k3-liste': {c: ['Alttaki satırı, sağ tıklama listesini aç.'], i: [['@0:alttaki', 'fare', 'panel:tetik/sag'], ['@0:alttaki', 'isaret', 'panel:tetik/sag']]},
    'k3-ekle': {c: ['Sağ tık listesindesin. Ekle düğmesine bas.'], i: [['@0:ekle', 'fare', 'panel:blok+'], ['@0:ekle', 'isaret', 'panel:blok+']]},
    'k3-tur': {c: ['Türlerden morph olanı seç.'], i: [['@0:morph', 'fare', 'panel:tur/morph'], ['@0:morph', 'isaret', 'panel:tur/morph']]},
    'k3-kurt': {c: ['Bloğun morph kutusu daha kurt değil. Kutuyu aç, listeden kurdu seç.'], i: [['@0:kutuyu', 'fare', 'panel:alan/morph'], ['@0:kutuyu', 'isaret', 'panel:alan/morph']]},
    'k3-sol': {c: ['Sağ tık hazır. Tamam de, sol tıklama satırını aç, oraya da bir morph bloğu ekle.'], i: [['@0:tamam', 'fare', 'panel:bitti'], ['@0:sol', 'fare', 'panel:tetik/sol'], ['@0:sol', 'isaret', 'panel:tetik/sol']]},
    'k3-bos': {c: ['Sol tıktaki blok bir şey giydiriyor. Kutusunda morph yok seçili olsun.'], i: [['@0:kutusunda', 'fare', 'panel:alan/morph'], ['@0:kutusunda', 'isaret', 'panel:alan/morph']]},
    'k3-kapat': {c: ['İki liste de hazır. Tamam de, ekranı kapat.'], i: [['@0:tamam', 'fare', 'panel:bitti'], ['@0:kapat', 'fare', 'panel:kapat']]},
    'k3-sagtik': {c: ['Şimdi dene. Modu hayatta kalma yap, bloğa sağ tıkla.'], i: [['@0:modu', 'fare', 'panel:kip'], ['@0:modu', 'isaret', 'panel:kip'], ['@0:bloğa', 'fare', 'panel:blokSag']]},
    'k3-soltik': {c: ['Bir de sol tıkla, bakalım insana dönecek misin.'], i: [['@0:sol', 'fare', 'panel:blokSol'], ['@0:sol', 'isaret', 'panel:blokSol']]},
    's3-ters': {c: ['Kurt sol tık listesine girmiş. Sağ tıklayan dönüşecek, kurdu öteki listeye koy.'], i: [['@0:kurdu', 'fare', 'panel:blokSag']]},
    's3-tur': {c: ['Listedeki blok başka bir iş yapıyor. Onu kaldır, yerine morph ekle.'], i: [['@0:onu', 'fare', 'panel:blokSag']]},
    's3-hedef': {c: ['Morph’u kimin giyeceği yanlış seçilmiş. Hedef kutusunda oyuncu kalsın.'], i: [['@0:hedef', 'fare', 'panel:blokSag']]},
    's3-bos': {c: ['Sağ tıktaki morph bloğu boş, boş blok kostüm çıkarır. İçinde kurdu seç.'], i: [['@0:içinde', 'fare', 'panel:blokSag']]},
    's3-baska': {c: ['Bu da güzel bir kılık, ama görev kurt istiyor. Morph kutusundan kurdu seç.'], i: [['@0:morph', 'fare', 'panel:blokSag']]},
    's3-ikisi': {c: ['İki blok da sağ tık listesinde. Boş olanı oradan kaldır, sol tık listesine ekle.'], i: [['@0:boş', 'fare', 'panel:blokSag']]},
    's3-solyok': {c: ['Kurt tamam! Şimdi sol tık listesine de bir morph bloğu ekle, içini boş bırak.'], i: [['@0:sol', 'fare', 'panel:blokSag']]},
    's3-soltur': {c: ['Sol tıktaki blok kostümü çıkarmıyor. Oraya boş bir morph bloğu koy.'], i: [['@0:oraya', 'fare', 'panel:blokSag']]},
    's3-soldolu': {c: ['Sol tıktaki blok yeni bir kostüm giydiriyor. İnsan olmak için kutusunda morph yok seçili kalsın.'], i: [['@0:kutusunda', 'fare', 'panel:blokSag']]},
    's3-dene': {c: ['İki liste de doğru. Hayatta kalma moduna geç, bir sağ bir sol tıkla.'], i: [['@0:hayatta', 'fare', 'panel:kip'], ['@0:hayatta', 'isaret', 'panel:kip'], ['@0:sağ', 'fare', 'panel:blokSag']]},
    's3-goster': {gosteri: true, kurulum: BLOK(), ortam: O3, c: [['Sağ tık listesine morph ekliyorum, kurdu seçiyorum.', null, 0.2], ['Sol tık listesine de morph ekliyorum, ama boş bırakıyorum.', null, 0.2], ['Kapatıp hayatta kalma modunda deniyorum. Sağ tık kurt, sol tık insan!', null, 0.3]], i: [
      ...AC('@0:sağ', 'sag'), ...EKLE('@0:morph', '@0:ekliyorum'), ['@0:kurdu', 'panelsec', 'alan/morph', KURT], ['@1', 'panelbas', 'bitti'], ['@1:sol', 'panelbas', 'tetik/sol'], ...EKLE('@1:morph', '@1:ekliyorum'), ['@1:boş', 'fare', 'panel:alan/morph'],
      ['@2:kapatıp', 'panelbas', 'bitti'], ['@2:kapatıp+10', 'panelkapat'], ['@2:hayatta', 'panelsec', 'kip', '0'], ['@2:sağ', 'panelbas', 'blokSag'], ['@2:sol', 'panelbas', 'blokSol'],
    ]},
    's4-dogru': {c: ['İnsanda boş yazı, kılıkta morph’un metni. Artık her görünüm deftere sığar.'], i: [['@0', 'kutla', 'sohbet']]},
    's4-ayni': {c: ['Fonksiyon herkese boş yazı veriyor, tüccara bile. Üstündeki morph’u al, metne çevir, onu döndür.'], i: [['@0:tüccara', 'fare', 'oyun'], ['@0:üstündeki', 'isaret', '3:return "";']]},
    's4-bekci': {c: ['Tüccarda çalıştı! İnsanda morph boş olduğu için hata çıktı. Çevirmeden, morph dolu mu diye sor.'], i: YER},
    's4-nesne': {c: ['Morph’un kendisini döndürdün, o deftere yazılmaz. Metne çeviren iki emri de ekle.'], i: YER},
    's4-nbt': {c: ['Çok yaklaştın. İçini açtın, bir de sonuna yazıya çeviren emri ekle.'], i: YER},
    's4-ad': {c: ['Bu yalnız modelin adı, tüccarın kıyafeti içinde yok. Bütün metni al.'], i: YER},
    's4-json': {c: ['Bu çeviri morph’un içini görmez. Mappet’in kendi çevirisini kullan.'], i: YER},
    's4-ters': {c: ['Yanıtların yeri karışmış. Morph doluysa metni, boşsa boş yazıyı ver.'], i: YER},
    's4-donus': {c: ['Metin hazırlandı, ama geri verilmedi. O satırın başına return koy.'], i: YER},
    's4-iyok': {c: ['Tüccarda tamam. İnsan için bir cevap yok, en alta boş yazı döndüren satırı ekle.'], i: YER},
    's4-insan': {c: ['Tüccarda tamam. İnsan için ise boş yazı istiyoruz, iki tırnak yan yana.'], i: YER},
    's4-hepbos': {c: ['Tüccar için de boş yazı döndü. Morph’u metne çevirip onu döndür.'], i: YER},
    's4-mappet': {c: ['Morph’un içini açan emir Mappet’in işidir. Başına mappet yaz, sonra nokta koy.'], i: YER},
    's4-dogrudan': {c: ['Morph doğrudan yazıya dönmez. Araya, içini açan Mappet emrini koy.'], i: YER},
    's4-ipucu': {c: ['İlk satırda üstündeki morph’u bir kutuya al. Sonra kutu boş mu diye bak.'], i: [['@0:ilk', 'isaret', '3:']]},
    's4-ipucu2': {c: ['Kutu doluysa metne çevrilmiş halini, boşsa boş yazıyı döndür.'], i: [['@0:metne', 'etiket', 'gorev', CEVIR, 'sari', '@0+900']]},
    's4-goster': {gosteri: true, kod: B4, ortam: O4, c: [['Üstündeki morph’u kutuya alıyorum.', null, 0.2], ['Kutu doluysa metni, boşsa boş yazıyı döndürüyorum.', null, 0.2], ['Çalıştırıyorum. Tüccarın metni geldi!', null, 0.3]], i: [['@0:üstündeki', 'ekle', 2, `    ${AL}\n`], ['@1:kutu', 'degistir', 5, 'return "";', D4], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:tüccarın', 'fare', 'sohbet']]},
    's5-dogru': {c: ['Tüccar içti, kurt oldu, süre dolunca yine tüccar. Kaç kez basarsa bassın, kılığı güvende!'], i: [KUTLA]},
    's5-ayni': {c: ['Kurt oluyorsun, ama geri dönüş yok. Eskisini saklamakla başla, sonra süreyi kur.'], i: [['@0:eskisini', 'isaret', '15:']]},
    's5-bekcisiz': {c: ['Tek içişte tamam! Kurtken bir daha içince ise tüccar kayboldu. En başa bekçiyi koy.'], i: YER},
    's5-bekciters': {c: ['Ünlem işi ters çevirdi, kayıt yokken duruyor. Kayıt varsa dursun.'], i: YER},
    's5-bekcisonra': {c: ['Bekçi az önce yazdığın kaydı görüp durdu. Onu, saklayan satırın üstüne taşı.'], i: YER},
    's5-kurtyok': {c: ['Saklama tamam, ama kurt morph’u giydirilmiyor. Hazır koddaki satırı geri koy.'], i: YER},
    's5-hemen': {c: ['Geri dönüş beklemeden oldu, kurdu kimse göremedi. O satırı iki yüz tick sonraya bırak.'], i: YER},
    's5-erken': {c: ['Kurt çok çabuk geri döndü. On saniye, iki yüz tick eder.'], i: YER},
    's5-gec': {c: ['Süre fazla uzun olmuş. On saniye, iki yüz tick eder.'], i: YER},
    's5-bos': {c: ['Süre dolunca herkes insan oluyor, tüccar kılığı gitti. Oraya hazır fonksiyonu çağır.'], i: YER},
    's5-ad': {c: ['Eski kılığı başka bir ada yazdın. Geri döndüren fonksiyon, morph eski satırını okuyor.'], i: YER},
    's5-nesne': {c: ['Deftere morph’un kendisi yazılmaz, metni yazılır. Az önceki çevirmeyi burada da kullan.'], i: YER},
    's5-insan': {c: ['Tüccarda oldu, insanda hata verdi. Morph boşsa deftere boş yazı koy.'], i: YER},
    's5-kayitsiz': {c: ['Eski kılık hiçbir yere yazılmadı, dönünce insan kaldı. Kurdu giydirmeden onu deftere yaz.'], i: YER},
    's5-sira': {c: ['Kurt olduktan sonra baktın, üstünde kurdu buldun. Eskisini, giydiren satırdan önceye al.'], i: YER},
    's5-donmuyor': {c: ['Saklama yolunda. Şimdi en alta, iki yüz tick sonra geri döndüren işi kur.'], i: YER},
    's5-tirnakli': {c: ['Tırnak içindeki, adın kendisi değil, düz yazı. Oyuncunun adını tutan kutuyu tırnaksız ver.'], i: YER},
    's5-cagirmadi': {c: ['Süre kuruldu, ama dolunca kimse geri dönmüyor. İçinde hazır fonksiyonu oyuncuyla çağır.'], i: YER},
    's5-silinmedi': {c: ['Kayıt silinmeden kaldı, bekçi ikinci iksiri de geri çeviriyor. Dönünce o satırı sil.'], i: YER},
    's5-icerde': {c: ['Süre doldu, bekleyen iş hata verdi. Kırmızı yazıdaki satıra bak.'], i: [['@0:kırmızı', 'fare', 'gorev']]},
    's5-ipucu': {c: ['Dört iş var. Kayıt varsa dur, eskisini deftere yaz, kurdu giydir, iki yüz tick sonra geri dön.'], i: [['@0:kurdu', 'fare', '15:']]},
    's5-ipucu2': {c: ['Beklemeden önce oyuncunun adını kutuya al. Süre dolunca onu adıyla bul, hazır fonksiyona ver.'], i: [['@0:hazır', 'fare', '3:']]},
    's5-goster': {gosteri: true, kod: B5, ortam: O5, c: [['Bekçi en başa. Kayıt varsa dur.', null, 0.2], ['Eskisini deftere yazıyorum, insansa boş yazı.', null, 0.2], ['En alta da geri dönüşü kuruyorum.', null, 0.2], ['İksiri içiyorum. Kurt oldum, on saniye sonra yine tüccar olacağım.', null, 0.3]], i: [
      ['@0:bekçi', 'ekle', 13, `    var defter = p.getStates();\n\n    ${BEK}`], ['@1:eskisini', 'ekle', 17, `    ${AL}\n\n    ${SAKLA}`], ['@2:alta', 'ekle', 21, ['', ...BUL()].map((x) => (x ? '    ' + x : x)).join('\n')], ['@3:içiyorum', 'panelbas', TIK], ['@3:kurt', 'fare', 'oyun'], ['@3:tüccar', 'fare', 'defter'],
    ]},
    's6-dogru': {c: ['Bir buçuk kat boy, on beş kalp. Bu muhafızın önünden kimse geçemez!'], i: [KUTLA]},
    's6-ayni': {c: ['Muhafız geldi, ama ölçüleri olağan. Boyu ve canı, kapanan süslü parantezden önceye yaz.'], i: [['@0:kapanan', 'isaret', "1:}'"]]},
    's6-emir': {c: ['Boy ve can bir emirle değil, metnin içinden verilir. En üstteki satıra yaz.'], i: YER},
    's6-nokta': {c: ['Kodda ondalık sayı virgülle değil, noktayla yazılır. Bir nokta beş yap.'], i: YER},
    's6-disari': {c: ['Yeni parçalar süslü parantezin dışında kaldı. Kapanan parantezi en sona al.'], i: YER},
    's6-virgul': {c: ['Metin okunamadı, çünkü parçaların arasında bir virgül eksik. Onu koy.'], i: YER},
    's6-suslu': {c: ['Metnin sonunda bir süslü parantez eksik. Biri ayarları, öteki bütün metni kapatır.'], i: YER},
    's6-metin': {c: ['Metin okunamadı, o yüzden morph boş geldi. Virgülleri, iki noktaları ve parantezleri say.'], i: YER},
    's6-boydisari': {c: ['Can tuttu. Boy ise ayarların içine girmiş, onu dışarı, bir üst basamağa al.'], i: YER},
    's6-canicine': {c: ['Boy tuttu. HP dışarıda kalmış, onu Settings içine koy.'], i: YER},
    's6-yalnizboy': {c: ['Boy tuttu! Şimdi canı ekle, Settings içine HP otuz.'], i: YER},
    's6-yalnizcan': {c: ['Can tuttu! Şimdi boyu ekle, Scale bir nokta beş.'], i: YER},
    's6-boy': {c: ['Boyu değişti, ama ölçüsü başka. Scale bir nokta beş olsun, tırnaksız.'], i: YER},
    's6-can': {c: ['Canı değişti, ama otuz değil. HP yanındaki sayıyı düzelt.'], i: YER},
    's6-harf': {c: ['Metin okundu, ama bir parçanın adı tanınmadı. Scale ve Settings büyük harfle başlar, HP ise hep büyüktür.'], i: YER},
    's6-ipucu': {c: ['Cüce demircideki iki parçanın aynısı. Yalnız sayılar büyüyecek.'], i: [['@0:yalnız', 'isaret', "1:}'"]]},
    's6-ipucu2': {c: ['Resmin adından sonra virgül, Scale, virgül, Settings. Sonda iki süslü parantez olur.'], i: [['@0:virgül', 'etiket', 'gorev', EK6.slice(1), 'sari', '@0+900'], ['@0:sonda', 'isaret', "1:}'"]]},
    's6-goster': {gosteri: true, kod: B6, ortam: O6, c: [['Kapanan parantezin önüne boyu yazıyorum.', null, 0.2], ['Virgül koyup canı da ekliyorum.', null, 0.2], ['Çalıştırıyorum. Dev gibi oldum!', null, 0.3]], i: [['@0:kapanan', 'arasina', 1, "}'", ',Scale:1.5f'], ['@1:virgül', 'arasina', 1, "}'", ',Settings:{HP:30}'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:dev', 'fare', 'oyun']]},
    's7-dogru': {c: ['İki kat hızlı bir kurt! Morph çıkınca hız da gitti, geri alacak bir şey kalmadı.'], i: [KUTLA]},
    's7-ayni': {c: ['Kurt hâlâ insan hızında. Kurdun metnine, Settings içinde can ve hız ekle.'], i: [['@0:metnine', 'isaret', "1:}'"]]},
    's7-yuru': {c: ['Bu emri morph her tick eziyor, kurt hızlanmadı. Onu sil, hızı kurdun metnine yaz.'], i: YER},
    's7-ek': {c: ['Kurt hızlandı, ama insan olunca da hızlı kaldı. Hızı kurdun metnine koy, kostümle birlikte çıksın.'], i: YER},
    's7-nokta': {c: ['Ondalık sayı noktayla yazılır. Sıfır nokta iki yap.'], i: YER},
    's7-metin': {c: ['Kurdun metni okunamadı. Aradaki virgüllere ve sondaki iki süslü paranteze bak.'], i: YER},
    's7-disari': {c: ['Hız dışarıda kalmış, oyun onu görmüyor. Speed, Settings içinde durmalı.'], i: YER},
    's7-hiz': {c: ['Hız değişti, ama iki kat değil. Olağan hız sıfır nokta bir, iki katı sıfır nokta iki.'], i: YER},
    's7-hizsiz': {c: ['Can tamam. Yanına virgül koy, bir de Speed ekle.'], i: YER},
    's7-cansiz': {c: ['Hız tamam! Ama kurdun canı yirmi oldu. Settings içine HP sekiz de yaz.'], i: YER},
    's7-can': {c: ['Hız tamam, can başka. Bir kurdun canı sekizdir.'], i: YER},
    's7-ipucu': {c: ['Hızlı tavuğu hatırla. Can ve hız, Settings içinde yan yana durur.'], i: [['@0:can', 'isaret', "1:}'"]]},
    's7-ipucu2': {c: ['Yalnız ilk satır değişecek. Can sekiz, hız sıfır nokta iki.'], i: [['@0:ilk', 'isaret', "1:}'"], ['@0:can', 'etiket', 'gorev', EK7.slice(1), 'sari', '@0+900']]},
    's7-goster': {gosteri: true, kod: B7, ortam: O7, c: [['Kurdun metnine Settings ekliyorum. Can sekiz, hız iki katı.', null, 0.2], ['İksiri içiyorum. Kurt oldum, hızım da onunla geldi.', null, 0.3]], i: [['@0:metnine', 'arasina', 1, "}'", EK7], ['@1:içiyorum', 'panelbas', TIK], ['@1:kurt', 'fare', 'oyun']]},
    's8-dogru': {c: ['Kendi dünyanda da kılık değiştirdin! Başkasının modelini koyarken iznini sormayı unutma.']},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-cevir', MAIN(`p.setMorph('${KURT}');`)], ['s1-cift', MAIN(`p.setMorph(mappet.createMorph("${KURT}"));`)], ['s1-tirnaksiz', MAIN(`p.setMorph(mappet.createMorph(${KURT}));`)], ['s1-ic', MAIN(GIY('{Name:minecraft:wolf}'))], ['s1-mappet', MAIN(GIY().replace('mappet.', ''))], ['s1-kim', MAIN(GIY().replace('p.', 'mappet.'))],
      ['s1-giymedi', MAIN(`var m = ${YAP(KURT)};`)], ['s1-baska', MAIN(GIY(TAVUK))], ['s1-metin', MAIN(GIY('{Name="minecraft:wolf"}'))], ['parantez', MAIN(GIY().replace('));', ');'))], ['s1-dogru', C1],
    ],
    2: [['s2-tek', 0], ['s2-hiz', 2], ['s2-dogru', 1]],
    3: [
      ['k3-liste', [['ipucu']]], ['s3-ters', [['bas', 'tetik/sol'], ['bas', 'blok+'], ['bas', 'tur/morph'], ['sec', 'alan/morph', KURT], ['bas', 'bitti'], ['bas', 'kapat']]], ['k3-ac', [['ipucu']]], ['k3-ekle', [['bas', 'blokSag'], ['bas', 'tetik/sol'], ['bas', 'kaldir'], ['bas', 'bitti'], ['bas', 'tetik/sag'], ['ipucu']]],
      ['k3-tur', [['bas', 'blok+'], ['ipucu']]], ['s3-tur', [['bas', 'tur/sound'], ['bas', 'bitti'], ['bas', 'kapat']]], ['k3-kurt', [['bas', 'blokSag'], ['bas', 'tetik/sag'], ['bas', 'kaldir'], ['bas', 'blok+'], ['bas', 'tur/morph'], ['ipucu']]], ['s3-bos', [['bas', 'bitti'], ['bas', 'kapat']]],
      ['s3-baska', [['bas', 'blokSag'], ['bas', 'tetik/sag'], ['sec', 'alan/morph', TAVUK], ['bas', 'bitti'], ['bas', 'kapat']]], ['s3-hedef', [['bas', 'blokSag'], ['bas', 'tetik/sag'], ['sec', 'alan/morph', KURT], ['sec', 'alan/hedef', 'object'], ['bas', 'bitti'], ['bas', 'kapat']]], ['s3-solyok', [['bas', 'blokSag'], ['bas', 'tetik/sag'], ['sec', 'alan/hedef', 'player'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['s3-ikisi', [['bas', 'blokSag'], ['bas', 'tetik/sag'], ['bas', 'blok/0'], ['bas', 'kaldir'], ['bas', 'blok+'], ['bas', 'tur/morph'], ['bas', 'blok+'], ['bas', 'tur/morph'], ['sec', 'alan/morph', KURT], ['bas', 'bitti'], ['bas', 'kapat']]], ['k3-sol', [['bas', 'blokSag'], ['bas', 'tetik/sag'], ['bas', 'blok/0'], ['bas', 'kaldir'], ['ipucu']]],
      ['s3-soltur', [['bas', 'bitti'], ['bas', 'tetik/sol'], ['bas', 'blok+'], ['bas', 'tur/sound'], ['bas', 'bitti'], ['bas', 'kapat']]], ['s3-soldolu', [['bas', 'blokSag'], ['bas', 'tetik/sol'], ['bas', 'kaldir'], ['bas', 'blok+'], ['bas', 'tur/morph'], ['sec', 'alan/morph', TAVUK], ['bas', 'bitti'], ['bas', 'kapat']]], ['k3-bos', [['bas', 'blokSag'], ['bas', 'tetik/sol'], ['ipucu']]],
      ['k3-kapat', [['sec', 'alan/morph', ''], ['ipucu']]], ['s3-dene', [['bas', 'bitti'], ['bas', 'kapat']]], ['k3-sagtik', [['ipucu']]], ['k3-soltik', [['sec', 'kip', '0'], ['bas', 'blokSag'], ['ipucu']]], ['s3-dogru', [['bas', 'blokSol']]],
    ],
    4: [
      ['s4-ayni', B4], ['s4-bekci', F4('return mappet.toNBT(p.getMorph()).stringify();')], ['s4-nesne', F4('return p.getMorph() || "";')], ['s4-nbt', R4('return m ? mappet.toNBT(m) : "";')], ['s4-ad', R4('return m ? m.name : "";')], ['s4-json', R4('return m ? JSON.stringify(m) : "";')], ['s4-ters', R4(`return m ? "" : ${CEVIR};`)],
      ['s4-donus', R4(`if (m) ${CEVIR};`)], ['s4-iyok', R4(`if (m) return ${CEVIR};`)], ['s4-insan', R4(`return m ? ${CEVIR} : "insan";`)], ['s4-hepbos', R4('return "";')], ['s4-mappet', R4(D4.replace('mappet.', ''))], ['s4-dogrudan', R4('return m ? m.stringify() : "";')], ['s4-dogru', C4],
    ],
    5: [
      ['s5-ayni', B5], ['s5-bekcisiz', IKSIR({bek: []})], ['s5-bekciters', IKSIR({bek: [BEK.replace('(defter', '(!defter'), '']})], ['s5-bekcisonra', IKSIR({bek: [], sakla: [SAKLA, BEK]})], ['s5-kurtyok', IKSIR({giy: ['']})], ['s5-hemen', IKSIR({son: ['don(p);']})], ['s5-erken', IKSIR({son: BUL(20)})], ['s5-gec', IKSIR({son: BUL(2000)})],
      ['s5-bos', IKSIR({son: BUL(200, OYN, 'if (o) o.setMorph(null);')})], ['s5-ad', IKSIR({sakla: [SAKLA.replace('morph_eski', 'eski')]})], ['s5-nesne', IKSIR({sakla: ['defter.setString("morph_eski", m);']})], ['s5-insan', IKSIR({sakla: [`defter.setString("morph_eski", ${CEVIR});`]})], ['s5-kayitsiz', IKSIR({once: [], sakla: []})], ['s5-sira', IKSIR({once: [], sakla: [], giy: [GIYK, AL, SAKLA, '']})],
      ['s5-donmuyor', IKSIR({son: []})], ['s5-tirnakli', IKSIR({son: BUL(200, OYN.replace('(ad)', '("ad")'))})], ['s5-cagirmadi', IKSIR({son: BUL(200, OYN, '')})], ['s5-silinmedi', IKSIR({don: DON('')})], ['s5-icerde', IKSIR({son: BUL(200, OYN, 'if (o) don(oyuncu);')})], ['s5-dogru', C5],
    ],
    6: [
      ['s6-ayni', B6], ['s6-emir', D6(FRED('muhafiz'), 'm.setScale(1.5);')], ['s6-nokta', M6(',Scale:1,5f,Settings:{HP:30}')], ['s6-disari', D6(FRED('muhafiz') + EK6)], ['s6-virgul', M6(' Scale:1.5f,Settings:{HP:30}')], ['s6-suslu', D6(FRED('muhafiz', EK6).slice(0, -1))], ['s6-metin', M6(',Scale=1.5f,Settings:{HP:30}')],
      ['s6-boydisari', M6(',Settings:{Scale:1.5f,HP:30}')], ['s6-canicine', M6(',Scale:1.5f,HP:30')], ['s6-yalnizboy', M6(',Scale:1.5f')], ['s6-yalnizcan', M6(',Settings:{HP:30}')], ['s6-boy', M6(',Scale:2f,Settings:{HP:30}')], ['s6-can', M6(',Scale:1.5f,Settings:{HP:20}')], ['s6-harf', M6(',scale:1.5f,Settings:{HP:30}')], ['s6-dogru', C6],
    ],
    7: [
      ['s7-ayni', B7], ['s7-yuru', EMIRLI('p.setWalkSpeed(0.2);')], ['s7-ek', EMIRLI('p.setModifier("generic.movementSpeed", 0.1);')], ['s7-nokta', M7(',Settings:{HP:8,Speed:0,2f}')], ['s7-metin', M7(',Settings:{HP:8 Speed:0.2f}')], ['s7-disari', M7(',Speed:0.2f,Settings:{HP:8}')], ['s7-hiz', M7(',Settings:{HP:8,Speed:0.4f}')],
      ['s7-hizsiz', M7(',Settings:{HP:8}')], ['s7-cansiz', M7(',Settings:{Speed:0.2f}')], ['s7-can', M7(',Settings:{HP:20,Speed:0.2f}')], ['s7-dogru', C7],
    ],
  },
}));
