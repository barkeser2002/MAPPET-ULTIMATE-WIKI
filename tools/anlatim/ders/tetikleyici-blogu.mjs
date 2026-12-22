// 15. ders: tetikleyici bloğu, basılan duvar. Biçim: ../OKU.md (panel adımları)
import {GIRIS, KOY3, OZET, S, UCLU, ders} from './sahne/arac.mjs';
const kopya = (x) => JSON.parse(JSON.stringify(x));
const duvar = (n) => { const l = []; for (let y = 64; y < 67; y++) for (let x = -n; x <= n; x++) if (x || y !== 65) l.push(['stonebrick', x, y, 4]); return l; };
const SES = {tur: 'sound', siklik: 1, ses: 'entity.player.levelup', hedef: 'global'}, ELMA = {tur: 'item', siklik: 1, mod: 'ver', esya: {id: 'apple', n: 1}, hedef: 'subject'};
const VER = {tur: 'script', siklik: 1, ad: 'elma_ver', fonksiyon: '', satirici: false, kod: ''};
const BLOK = (sag = [], sol = [], scripts = {}) => ({scripts, blocks: [{id: 'trigger', x: 0, y: 65, z: 4, sol: kopya(sol), sag: kopya(sag), carpisir: true}]});
// Adımların dünyası; H: hayatta kalma modunda başlayan hâli
const O1 = {kip: 1, kontrol: ['sag', 'kip'], bloklar: duvar(2)}, O2 = {kip: 1, kontrol: ['sag', 'kip'], bloklar: duvar(1)};
const O4 = {kip: 1, kontrol: ['sag', 'kip', 'gun'], bloklar: duvar(1), defterGoster: true}, O5 = {kip: 1, kontrol: ['sol', 'sag', 'kip'], bloklar: duvar(1)};
const H = (o) => ({...o, kip: 0});
const KOD = ['function main(c)', '{', '    var p = c.getSubject();', '    var defter = p.getStates();', '', '    defter.setNumber("duvar_elma", 1);', '    defter.setExpiry("duvar_elma", 86400);', '', '    p.giveItem(mappet.createItem("minecraft:apple", 1));', '}'];
const BAK = ['', '    if (defter.has("duvar_elma"))', '    {', '        p.send("§cBugünkü hakkın bitti");', '        return;', '    }'];
const SAGLAM = [...KOD.slice(0, 4), ...BAK, ...KOD.slice(4)], G4 = BLOK([SES, ELMA], [], S({elma_ver: KOD}).scripts), G4B = BLOK([SES, ELMA], [], S({elma_ver: SAGLAM}).scripts);
const DOKUNMA = 'c.getSubject().sendActionBar("§7Dokunma!");', SELAM = 'c.getSubject().sendActionBar("§aSelam!");';
// Tahtadaki taş duvar: ortasında tetikleyici bloğu, arkasında ışıklı dekor
const TAS = [-2, -1, 0, 1, 2].flatMap((x) => [64, 65, 66].map((y) => [x || y !== 65 ? 'stonebrick' : 'mappet:trigger', x, y, 8])), DEKOR = [['glowstone', 0, 65, 9]];
const DUV = {ek: [[0, [...TAS, ...DEKOR]]], bak: [[0, 0.5, 4.2, 0, 2]], canlilar: []};
const AC = (z, el = 'sag') => [[z, 'panelbas', 'blokSag'], [z + '+20', 'panelbas', `tetik/${el}`]];

export default ders({
  slug: 'tetikleyici-blogu', no: 15, seviye: 'kolay', baslik: 'Tetikleyici bloğu: basılan duvar',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 4, kurulum: BLOK([SES, VER], [], S({elma_ver: SAGLAM}).scripts), ortam: H(O4), duzen: 'oyun', on: 0.9, art: 0.9, c: [
      'Bu dersin sonunda duvardaki bir bloğu, herkesin basabileceği bir düğmeye çevireceksin.',
      ['Basıyorum. Ses çaldı, bir de elma geldi!', null, 0.3],
      ['Bir daha basıyorum. Bugünkü hakkım bitmiş, duvar bunu da hatırlıyor.', null, 0.3],
    ], i: [
      ['@0:duvardaki', 'fare', 'oyun'], ['@1:basıyorum', 'panelbas', 'blokSag'], ['@1:elma', 'fare', 'hotbar'], ['@1:geldi', 'kutla', 'hotbar'],
      ['@2:basıyorum', 'panelbas', 'blokSag'], ['@2:bugünkü', 'fare', 'sohbet'], ['@2:hatırlıyor', 'fare', 'defter'],
    ]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: BLOK(), ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste scripti bir eşyaya ve bir olaya bağladık. Şimdi sıra dünyanın kendisinde.',
      'Dört şey öğreneceksin. Bloğa ses bağlamak, eşya vermek, günde bir kez demek ve tıklamaları saymak.',
    ], perde: {gorsel: GIRIS(15, 'Kolay', 'Tetikleyici bloğu: basılan duvar', [['Bloğa ses bağlamak', '@1:bloğa'], ['Eşya vermek', '@1:eşya'], ['Günde bir kez demek', '@1:günde'], ['Tıklamaları saymak', '@1:tıklamaları']])}},
    {ad: 'blok', kisim: 'anlat', bolum: 'Tetikleyici bloğu', gosteri: true, adim: 1, kurulum: BLOK(), ortam: O1, duzen: 'tahta', on: 0.5, art: 0.7, c: [
      'Duvarın ortasındaki farklı blok, bir tetikleyici bloğu. Tıklamayı dinler.',
      'İçinde iki liste taşır, biri sol tık, öteki sağ tık için. Tıklayınca o listedeki işleri sırayla yapar.',
      ['Gerçek oyunda bu blok görünmez. Oyuncu onu değil, arkasındaki dekoru görür ve ona bastığını sanır.', null, 0.2],
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 110, w: 900, h: 800, ad: 'Duvar', ...DUV, ek: [...DUV.ek, ['@2:görünmez', [['air', 0, 65, 8]]]], vur: ['@1:tıklayınca'], hedef: {id: 'mappet:trigger', x: 0, y: 65, z: 8, bas: '@0:farklı', son: '@2:görünmez'}},
      {t: 'kagit', x: 1080, y: 110, w: 740, baslik: 'Sol tık', gir: '@1:sol', goster: '@1:sol', isler: [['Uyarı yaz', '@1:sol']]},
      {t: 'kagit', x: 1080, y: 420, w: 740, baslik: 'Sağ tık', gir: '@1:sağ', goster: '@1:sağ', isler: [['Ses çal', '@1:sağ'], ['Elma ver', '@1:sağ+6']], okuma: [[1, '@1:listedeki'], [2, '@1:sırayla']]},
    ]}},
    {ad: 'kip', kisim: 'anlat', gosteri: true, adim: 1, kurulum: BLOK(), ortam: O1, duzen: 'tahta', art: 0.8, c: [
      'Bloğa hangi modda tıkladığın önemli. Yaratıcı modda sağ tık, bloğun ayar ekranını açar.',
      'Hayatta kalma modunda ise listeyi çalıştırır.',
      'Yani yaratıcı modda kurarsın, hayatta kalma modunda denersin.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 110, w: 820, h: 620, ad: 'Yaratıcı mod', ...DUV, vur: ['@0:sağ']},
      {t: 'kagit', x: 230, y: 280, w: 560, baslik: 'Ayar ekranı', gir: '@0:ayar', goster: '@0:ayar', isler: [['Sol tık listesi', '@0:ayar'], ['Sağ tık listesi', '@0:ayar+4']]},
      {t: 'oyun', x: 1000, y: 110, w: 820, h: 620, ad: 'Hayatta kalma', goster: '@1-4', ...DUV, vur: ['@1:listeyi'], esyalar: [[0, 'apple', '@1:çalıştırır']], parcacik: [['@1:çalıştırır', 'note', 0.5, 66.4, 7.8, 8, 0.4, 1]]},
      {t: 'buyuk', x: 100, w: 820, y: 770, yazi: 'Burada kur', punto: 84, r: 'turuncu', an: '@2:yaratıcı'}, {t: 'buyuk', x: 1000, w: 820, y: 770, yazi: 'Burada dene', punto: 84, r: 'yesil', an: '@2:hayatta'},
    ]}},
    {ad: 'kur', kisim: 'anlat', bolum: 'Basınca ses çalsın', gosteri: true, adim: 1, kurulum: BLOK(), ortam: O1, duzen: 'oyun', on: 0.5, art: 0.4, c: [
      ['Yaratıcı moddayım, bloğa sağ tıklıyorum. İki satır var, ben sağ tıklama listesini açıyorum.', null, 0.3],
      ['Ekle diyorum. Hazır işler burada, ben ses olayını seçiyorum.', null, 0.3],
      ['Hangi ses çalacak? Kutudan birini beğeniyorum.', null, 0.3],
      ['Tamam, sonra kapat. Ayrı bir kaydet düğmesi yok, ekran kapanınca kendisi kaydolur.', null, 0.2],
    ], i: [
      ['@0:tıklıyorum', 'panelbas', 'blokSag'], ['@0:iki', 'fare', 'panel:tetik/sol'], ['@0:listesini', 'panelbas', 'tetik/sag'], ['@1:ekle', 'panelbas', 'blok+'], ['@1:hazır', 'fare', 'panel:tur/item'], ['@1:seçiyorum', 'panelbas', 'tur/sound'],
      ['@2:kutudan', 'panelsec', 'alan/ses', SES.ses], ['@3', 'panelbas', 'bitti'], ['@3:kapat', 'panelkapat'],
    ]},
    {ad: 'dene', kisim: 'anlat', gosteri: true, adim: 1, kurulum: BLOK([SES]), ortam: O1, duzen: 'oyun', art: 0.7, c: [
      ['Şimdi oyuncu gibi deneyeyim. Modu hayatta kalma yapıyorum.', null, 0.2],
      ['Sağ tıklıyorum. İşte, duvar ses verdi!', null, 0.2],
    ], i: [['@0:modu', 'panelsec', 'kip', '0'], ['@1:tıklıyorum', 'panelbas', 'blokSag'], ['@1:duvar', 'kutla', 'oyun'], ['@1:duvar', 'fare', 'oyun']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bloğun sağ tık listesine bir ses olayı ekle ve istediğin sesi seç.',
      'Ekranı kapat, hayatta kalma moduna geç, bloğa yeniden sağ tıkla.',
    ], i: [['@0:bloğun', 'fare', 'panel:blokSag'], ['@0:bloğun', 'isaret', 'panel:blokSag'], ['@1:hayatta', 'fare', 'panel:kip']]},
    {ad: 'tuzak', bolum: 'Bir de elma versin', gosteri: true, adim: 2, kurulum: BLOK([SES]), ortam: O2, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Listeye istediğin kadar iş eklersin, yukarıdan aşağı çalışır. Şimdi bir de elma verelim.',
      'Yalnız bir tuzak var. Eşya eklediğinde, işlem kutusu Al olarak gelir.',
      'Öyle bırakırsan blok elma vermez, oyuncudan elma ister. Oyuncuda yoksa liste orada durur, altındakiler hiç çalışmaz.',
      'Anahtarı al ve kapıyı aç demek böyle kurulur. Biz elma vereceğiz, o yüzden Ver yapacağız.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 130, y: 130, w: 780, baslik: 'Sağ tık listesi', isler: [['Ses çal', 4], ['Elma: Al', '@1:eşya'], ['Kapıyı aç', '@2:oyuncuda#2']], okuma: [[1, '@2:öyle'], [2, '@2:ister']]},
      {t: 'etiket', x: 520, y: 565, yazi: 'Elma yok, liste burada durdu', an: '@2:durur', son: '@3:vereceğiz', yer: 'alt', uzak: 70, r: 'pembe', punto: 48},
      {t: 'buyuk', x: 960, w: 860, y: 180, yazi: 'İşlem: Al', punto: 130, r: 'pembe', an: '@1:işlem', son: '@3:vereceğiz', alt: 'Oyuncudan ister', altAn: '@2:oyuncudan'},
      {t: 'buyuk', x: 960, w: 860, y: 180, yazi: 'İşlem: Ver', punto: 130, r: 'yesil', an: '@3:ver#2', alt: 'Oyuncuya verir', altAn: '@3:ver#2+8'},
      {t: 'oyun', x: 1090, y: 480, w: 600, h: 430, olcek: 0.8, ad: 'Oyuncu', goster: '@3:ver#2', ...DUV, vur: ['@3:ver#2+4'], esyalar: [[0, 'apple', '@3:ver#2+12']]},
    ]}},
    {ad: 'elma', gosteri: true, adim: 2, kurulum: BLOK([SES]), ortam: O2, duzen: 'oyun', on: 0.5, art: 0.7, c: [
      ['Yine yaratıcı moddayım. Sağ tık listesinde ses duruyor, altına eşya ekliyorum.', null, 0.3],
      ['İşlem kutusunu Ver yapıyorum, eşyayı da elma seçiyorum.', null, 0.3],
      ['Kapatıyorum, modu değiştirip basıyorum. Ses de geldi, elma da!', null, 0.3],
    ], i: [
      ...AC('@0:yaratıcı'), ['@0:ses', 'fare', 'panel:blok/0'], ['@0:ekliyorum', 'panelbas', 'blok+'], ['@0:ekliyorum+15', 'panelbas', 'tur/item'], ['@1:işlem', 'panelsec', 'alan/mod', 'ver'], ['@1:eşyayı', 'panelsec', 'alan/esya/id', 'apple'],
      ['@2:kapatıyorum', 'panelbas', 'bitti'], ['@2:kapatıyorum+10', 'panelkapat'], ['@2:modu', 'panelsec', 'kip', '0'], ['@2:basıyorum', 'panelbas', 'blokSag'], ['@2:elma', 'fare', 'hotbar'], ['@2:elma', 'kutla', 'hotbar'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Sesin altına bir eşya ekle, blok oyuncuya bir elma versin.',
      'İşlem kutusuna bakmayı unutma. Sonra hayatta kalma modunda dene.',
    ], i: [['@0:sesin', 'fare', 'panel:blokSag'], ['@0:sesin', 'isaret', 'panel:blokSag'], ['@1:hayatta', 'fare', 'panel:kip']]},
    {ad: 'soru', bolum: 'Kısa soru', soru: 3, duzen: 'soru', on: 0.5, c: ['Kısa bir soru. Arkadaşın bloğu kurmuş, ama tıklayınca hep ayar ekranı açılıyor. Sence ne oluyor?']},
    {ad: 'sure', bolum: 'Günde bir elma', gosteri: true, adim: 4, kurulum: G4, ortam: O4, duzen: 'tahta', on: 0.6, art: 0.7, c: [
      'Duvar şu an sınırsız elma dağıtıyor. Bugün aldı mı diye sormak için script gerekir.',
      'Elmayı verince oyuncunun defterine bir satır yazarız. Yeni olan şey, bu satıra süre verebilmemiz.',
      ['Süre saniyeyle yazılır, bu sayı tam bir gün eder. Gün dolunca satır kendiliğinden silinir.', null, 0.2],
    ], perde: {gorsel: [
      {t: 'oyun', x: 460, y: 150, w: 1000, h: 640, ad: 'Sınırsız elma', ...DUV, esyalar: [[0, 'apple', 4, 1], [1, 'apple', '@0:sınırsız', 9], [2, 'apple', '@0:elma', 24], [3, 'apple', '@0:dağıtıyor', 64]], vur: [6, '@0:sınırsız', '@0:elma', '@0:dağıtıyor'], gizle: '@1:oyuncunun'},
      {t: 'kutu', x: 760, y: 90, boy: 380, ad: 'duvar_elma', deger: [['@1:satır', '1']], gir: '@1:oyuncunun', goster: '@1:oyuncunun', gizle: '@2:silinir'},
      {t: 'parcali', x: 130, y: 720, w: 1660, punto: 64, goster: '@1:süre', parcalar: [['defter.'], ['setExpiry', 'süre ver', '@1:süre', 'mavi'], ['('], ['"duvar_elma"', 'bu satıra', '@1:satıra', 'sari', 'ust'], [', '], ['86400', '1 gün', '@2:gün', 'mor'], [');']]},
      {t: 'buyuk', y: 330, yazi: 'Satır silindi, hakkı geri geldi', punto: 92, r: 'yesil', an: '@2:silinir+10'},
    ]}},
    {ad: 'gun', gosteri: true, adim: 4, kurulum: G4, ortam: O4, duzen: 'tahta', art: 0.9, c: [
      'Oyuncu ilk kez basınca defterde satır yoktur, elmasını alır.',
      'Bir daha basınca satır duruyordur, script bunu görür ve hakkın bitti der.',
      'Ertesi gün satır silinmiştir, elma yeniden gelir.',
    ], perde: {gorsel: UCLU([
      ['İlk tık', 'Satır yok: elma', 4, {...DUV, bak: [[0, 0.5, 3.6, 0, 2]], vur: ['@0:basınca'], esyalar: [[0, 'apple', '@0:alır']]}],
      ['İkinci tık', 'Satır var: dur', '@1:bir', {...DUV, bak: [[0, 0.5, 3.6, 0, 2]], vur: ['@1:basınca'], esyalar: [[0, 'apple', -20]], sohbet: [['@1:görür', '§cBugünkü hakkın bitti']]}],
      ['Ertesi gün', 'Satır silindi: elma', '@2:ertesi', {...DUV, bak: [[0, 0.5, 3.6, 0, 2]], vur: ['@2:elma-6'], esyalar: [[0, 'apple', -20, 1], [0, 'apple', '@2:elma', 2]]}],
    ])}},
    {ad: 'kontrol', gosteri: true, adim: 4, kurulum: G4, ortam: O4, panel: 'scripts/elma_ver', duzen: 'oyun', on: 0.5, art: 0.7, c: [
      'Bu script hiç bakmadan veriyor. Deftere yazan satırların üstüne bir kontrol koyuyorum.',
      ['Satır varsa, oyuncuya hakkının bittiğini yaz ve işi orada bitir.', null, 0.3],
      'Kontrol yukarıda durmalı. Aşağıda olsaydı kendi yazdığı satırı görür, hiç elma vermezdi.',
    ], i: [
      ['@0:deftere', 'fare', '6:setNumber'], ['@0:deftere', 'odak', [6, 7]], ['@0:koyuyorum', 'odak', null], ['@0:koyuyorum', 'ekle', 4, BAK.slice(0, 3).join('\n')], ['@1:hakkının', 'ekle', 7, BAK[3]], ['@1:bitir', 'ekle', 8, BAK.slice(4).join('\n')],
      ['@2:yukarıda', 'odak', [6, 7, 8, 9, 10]], ['@2:yukarıda', 'fare', '6:defter.has'], ['@2:aşağıda', 'fare', '12:setNumber'], ['@2:hiç', 'odak', null],
    ]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Aynı kontrolü elma veren scripte ekle.',
      'Sonra bloğa dön. Listeden eski eşyayı kaldır, yerine bu scripti bağla ve iki kez bas.',
      'Ertesi güne geç düğmesiyle yarını da deneyebilirsin.',
    ], i: [['@0:scripte', 'fare', 'panel:panelAc'], ['@0:scripte', 'isaret', 'panel:panelAc'], ['@1:bloğa', 'fare', 'panel:blokSag']]},
    {ad: 'siklik', bolum: 'Sayan ve konuşan blok', gosteri: true, adim: 5, kurulum: BLOK(), ortam: O5, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Son iki küçük araç. Birincisi sıklık. Üç yazarsan, o iş yalnız her üçüncü tıklamada yapılır.',
      ['Bir, iki, üç. İşte ödül geldi.', null, 0.3],
      'Sayan, oyuncu değil bloğun kendisidir. Üç ayrı kişi birer kez bassa, ödülü üçüncüsü alır.',
    ], perde: {gorsel: [
      {t: 'buyuk', x: 60, w: 760, y: 130, yazi: 'Sıklık: 3', punto: 130, r: 'mor', an: 4, son: '@1-6', alt: 'her üçüncü tıklamada', altAn: '@0:üçüncü'},
      {t: 'kutu', x: 250, y: 100, boy: 400, ad: 'blok', deger: [['@1:bir', '1'], ['@1:iki', '2'], ['@1:üç', '3']], gir: '@1-4', goster: '@1-4', not: 'Sayacı blok tutar'},
      {t: 'oyun', x: 860, y: 110, w: 960, h: 720, ad: 'Duvar', ...DUV, canlilar: [{tur: 'player', ad: 'Ada', x: 1.8, z: 7, yon: 200, bas: '@2:üç', salla: ['@2:ayrı']}, {tur: 'player', ad: 'Can', x: 0.4, z: 7, yon: 180, bas: '@2:üç+6', salla: ['@2:kişi']}, {tur: 'player', ad: 'Ece', x: -1, z: 7, yon: 160, bas: '@2:üç+12', salla: ['@2:birer'], unlem: '@2:üçüncüsü'}],
        vur: ['@1:bir', '@1:iki', '@1:üç'], esyalar: [[0, 'gold_nugget', '@1:ödül']], sohbet: [['@2:üçüncüsü', '§eEce ödülü aldı']]},
    ]}},
    {ad: 'satirici', gosteri: true, adim: 5, kurulum: BLOK(), ortam: O5, duzen: 'tahta', art: 0.7, c: [
      'İkincisi satır içi kod. Kısacık bir iş için ayrı script açmazsın, kodu doğrudan bloğun içine yazarsın.',
      'Tıklayanı bul ve ekranın altına şunu yaz. İş tanımına hiç gerek yok.',
    ], perde: {gorsel: [
      {t: 'buyuk', y: 130, yazi: 'Satır içi', punto: 170, r: 'mavi', an: '@0:satır', alt: 'Kod, bloğun içinde durur', altAn: '@0:kodu'},
      {t: 'parcali', x: 110, y: 540, w: 1700, punto: 62, goster: '@0:doğrudan', parcalar: [['c.getSubject()', 'tıklayan', '@1:tıklayanı', 'turuncu'], ['.'], ['sendActionBar', 'ekranın altına yaz', '@1:ekranın', 'yesil', 'ust'], ['('], ['"§7Dokunma!"', 'bu yazıyı', '@1:şunu', 'sari'], [');']]},
    ]}},
    {ad: 'ici', gosteri: true, adim: 5, kurulum: BLOK(), ortam: O5, duzen: 'oyun', on: 0.5, art: 0.7, c: [
      ['Yerini göstereyim. Script ekliyorum ve satır içi kutusunu işaretliyorum.', null, 0.3],
      ['Kod yeri açıldı, kısacık bir selam yazıyorum. Sıklık da hemen burada durur.', null, 0.3],
      ['Kapatıp hayatta kalma modunda basıyorum. Selam verdi!', null, 0.3],
    ], i: [
      ...AC('@0:yerini'), ['@0:script', 'panelbas', 'blok+'], ['@0:ekliyorum', 'panelbas', 'tur/script'], ['@0:işaretliyorum', 'panelbas', 'alan/satirici'], ['@1:kod', 'panelyaz', 'alan/kod', SELAM], ['@1:sıklık', 'fare', 'panel:alan/siklik'], ['@1:sıklık', 'isaret', 'panel:alan/siklik', '@2'],
      ['@2:kapatıp', 'panelbas', 'bitti'], ['@2:kapatıp+10', 'panelkapat'], ['@2:hayatta', 'panelsec', 'kip', '0'], ['@2:basıyorum', 'panelbas', 'blokSag'], ['@2:selam', 'fare', 'hotbar'], ['@2:selam', 'kutla', 'hotbar'],
    ]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende, bu kez sol tık listesi. Her vuruşta ekranın altında Dokunma yazsın.',
      'Her üçüncü vuruşta da bir altın parçası gelsin. Sonra bloğa en az üç kez vur.',
    ], i: [['@0:sol', 'fare', 'panel:blokSag'], ['@0:sol', 'isaret', 'panel:blokSag'], ['@0:dokunma', 'fare', 'metin']]},
    {ad: 'sira6', bolum: 'Kendi oyununda yap', gorev: 6, duzen: 'soru', on: 0.5, c: [
      'Şimdi kendi dünyanda dene. Bloğu yaratıcı envanterde, Mappet sekmesinde bulursun.',
      ['Blok oyunda görünmez. Koyduğun yeri kaybedersen yaratıcı modda F3 tuşuna bas, sarı bir küp belirir.', 'Blok oyunda görünmez. Koyduğun yeri kaybedersen yaratıcı modda ef üç tuşuna bas, sarı bir küp belirir.'],
      'Her işi bitirince işaretle. Oyunun yanında değilse geç, sonra dönersin.',
    ], i: [['@0:bloğu', 'fare', 'madde-0'], ['@1:koyduğun', 'fare', 'madde-3'], ['@2:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 5, kurulum: BLOK(), ortam: O5, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Yaratıcı modda kurar, hayatta kalma modunda denersin.',
      'Liste yukarıdan aşağı çalışır. Eşya eklerken işlem kutusuna hep bak.',
      'Sıklık üç ise, her üçüncü tıklamada çalışır.',
      'Basit işler hazır tetikleyiciyle, karar isteyen işler scriptle yapılır.',
    ], perde: {gorsel: OZET([['Yaratıcıda kur, hayatta kalmada dene.', '@0:yaratıcı'], ['Liste yukarıdan aşağı. Al mı, Ver mi?', '@1:liste'], ['Sıklık 3: her üçüncü tıklama.', '@2:sıklık'], ['Basit iş hazır, karar script ister.', '@3:basit']], 68)}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık istediğin duvarı düğmeye çevirebilirsin, eline sağlık! Sıradaki derste bir işi birkaç saniye sonraya bırakmayı öğreneceğiz.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false,
      kilavuz: [
        {ad: 'k1-ac', bitti: [{panel: 'tetik/sag'}, {kod: '"sag":\\[\\{'}]}, {ad: 'k2-liste', bitti: [{panel: 'blok+'}, {kod: '"sag":\\[\\{'}]}, {ad: 'k1-ekle', bitti: [{panel: 'tur/sound'}, {kod: '"sag":\\[\\{'}]},
        {ad: 'k1-tur', bitti: {kod: '"tur":"sound"'}}, {ad: 'k1-ses', bitti: {kod: '"ses":"[^"]+"'}}, {ad: 'k2-kapat', bitti: {acik: false}}, {ad: 'k1-dene', bitti: {yapti: '^blok:sag'}},
      ],
      durum: [
        {kod: '"sol":\\[\\{', yok: '"sag":\\[\\{', ad: 's1-sol'}, {kod: '"sag":\\[[^\\]]*"tur":"sound"[^}]*"ses":""', ad: 's1-sessiz'}, {kod: '"sag":\\[\\{', yok: '"tur":"sound"', ad: 's1-tur'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], goster: 's2-goster', baska: false,
      kilavuz: [
        {ad: 'k1-ac', bitti: [{panel: 'tetik/sag'}, {kod: '"tur":"item"'}]}, {ad: 'k2-liste', bitti: [{panel: 'blok+'}, {kod: '"tur":"item"'}]}, {ad: 'k2-ekle', bitti: [{panel: 'tur/item'}, {kod: '"tur":"item"'}]}, {ad: 'k2-tur', bitti: {kod: '"tur":"item"'}},
        {ad: 'k2-ver', bitti: {yok: '"mod":"al"'}}, {ad: 'k2-elma', bitti: {kod: '"id":"apple"'}}, {ad: 'k2-kapat', bitti: {acik: false}}, {ad: 'k1-dene', bitti: {yapti: '^blok:sag'}},
      ],
      durum: [
        {kod: '"sol":\\[[^\\]]*"tur":"item"', ad: 's2-sol'}, {kod: '"tur":"item"[^}]*"mod":"al"', ad: 's2-al'}, {kod: '"tur":"item"[^}]*"esya":\\{"id":""', ad: 's2-bos'},
        {kod: '"esya":\\{"id":"(?!apple")[^"]+"', ad: 's2-baska'}, {kod: '"id":"apple","n":(?!1\\b)\\d', ad: 's2-cok'}, {kod: '"tur":"item"', yok: '"tur":"sound"', ad: 's2-ses'},
      ],
    },
    3: {soru: ['s3-dogru', 's3-kaydet', 's3-dosya'], ipucu: ['s3-ipucu']},
    4: {
      dogru: ['s4-dogru'], goster: 's4-goster', baska: false, kod: SAGLAM.join('\n'),
      kilavuz: [
        {ad: 'k4-panel', bitti: [{panel: 'calistir'}, {kod: 'has\\('}]}, {ad: 'k4-kontrol', bitti: {kod: 'has\\('}}, {ad: 'k4-dur', bitti: {kod: 'return'}}, {ad: 'k4-blok', bitti: [{panel: 'tetik/sag'}, {yok: '"tur":"item"'}]},
        {ad: 'k2-liste', bitti: [{panel: 'blok+'}, {yok: '"tur":"item"'}]}, {ad: 'k4-kaldir', bitti: {yok: '"tur":"item"'}}, {ad: 'k4-bagla', bitti: {kod: '"tur":"script"'}}, {ad: 'k4-sec', bitti: {kod: '"ad":"elma_ver"'}},
        {ad: 'k2-kapat', bitti: {acik: false}}, {ad: 'k4-dene', bitti: {yapti: '^blok:sag'}},
      ],
      durum: [
        {neden: 'scriptinde \\d+\\. satırda hata', ad: 's4-bozuk'}, {kod: '"tur":"script"[^}]*"ad":""', ad: 's4-secilmedi'}, {kod: '"tur":"script"[^\\]]*"tur":"item"|"tur":"item"[^\\]]*"tur":"script"', ad: 's4-iki'},
        {yok: 'setExpiry', ad: 's4-suresiz'}, {kod: '!\\s*defter\\.has', ad: 's4-ters'}, {kod: 'setNumber.*has\\(', ad: 's4-sonra'}, {kod: 'has\\((?!\\\\"duvar_elma\\\\")', ad: 's4-satiradi'}, {kod: 'has\\(', yok: 'return', ad: 's4-durmuyor'},
        {kod: 'has\\(', yok: 'hakk[ıi]n\\s+bitti', ad: 's4-sessiz'}, {kod: '"ad":"elma_ver"', yok: 'has\\(', ad: 's4-bakmiyor'},
      ],
    },
    5: {
      dogru: ['s5-dogru'], goster: 's5-goster', baska: false, tani: {bos: 's5-kodhata'},
      kilavuz: [
        {ad: 'k5-ac', bitti: [{panel: 'tetik/sol'}, {kod: '"sol":\\[\\{'}]}, {ad: 'k5-liste', bitti: [{panel: 'blok+'}, {kod: '"sol":\\[\\{'}]}, {ad: 'k5-script', bitti: {kod: '"tur":"script"'}}, {ad: 'k5-ici', bitti: {kod: '"satirici":true'}}, {ad: 'k5-kod', bitti: {kod: 'sendActionBar'}},
        {ad: 'k5-esya', bitti: {kod: '"tur":"item"'}}, {ad: 'k5-ver', bitti: {kod: '"mod":"ver"'}}, {ad: 'k5-altin', bitti: {kod: '"id":"gold_nugget"'}}, {ad: 'k5-siklik', bitti: {kod: '"tur":"item","siklik":3'}}, {ad: 'k2-kapat', bitti: {acik: false}}, {ad: 'k5-dene', bitti: {yapti: '^blok:sol'}},
      ],
      durum: [
        {kod: '"sag":\\[\\{', ad: 's5-sag'}, {kod: '"tur":"script"[^}]*"satirici":false', ad: 's5-kutu'}, {kod: '"satirici":true,"kod":""', ad: 's5-kodbos'}, {kod: '"satirici":true,"kod":"(?!.*sendActionBar)', ad: 's5-yanlisyer'}, {kod: '"tur":"script","siklik":(?!1\\b)', ad: 's5-hepsiklik'},
        {kod: '"tur":"item"[^}]*"mod":"al"', ad: 's2-al'}, {kod: '"esya":\\{"id":"gold_ingot"', ad: 's5-kulce'}, {kod: '"esya":\\{"id":"(?!gold_nugget")', ad: 's5-esya'}, {kod: '"tur":"item","siklik":(?!3\\b)', ad: 's5-siklik'},
      ],
    },
    6: {dogru: ['s6-dogru']},
  },
  tepki: {
    's1-dogru': {c: ['Duvar artık bir düğme! Üstelik tek satır kod yazmadın.'], i: [['@0', 'kutla', 'oyun']]},
    'k1-ac': {c: ['İlk iş bloğun ayar ekranı. Oyunun altındaki bloğa sağ tıkla düğmesine bas.'], i: [['@0:oyunun', 'fare', 'panel:blokSag'], ['@0:oyunun', 'isaret', 'panel:blokSag']]},
    'k1-ekle': {c: ['Başlıkta Sağ tık yazıyorsa doğru yerdesin. Şimdi ekle düğmesine bas.'], i: [['@0:ekle', 'fare', 'panel:blok+'], ['@0:ekle', 'isaret', 'panel:blok+']]},
    'k1-tur': {c: ['Açılan türlerden ses olayını seç.'], i: [['@0:ses', 'fare', 'panel:tur/sound'], ['@0:ses', 'isaret', 'panel:tur/sound']]},
    'k1-ses': {c: ['Ses olayı eklendi, ama hangi sesin çalacağı boş. Kutuyu aç, birini seç.'], i: [['@0:kutuyu', 'fare', 'panel:alan/ses'], ['@0:kutuyu', 'isaret', 'panel:alan/ses']]},
    'k1-dene': {c: ['Kurulum tamam. Oyunun altından modu hayatta kalma yap, sonra bloğa sağ tıkla.'], i: [['@0:modu', 'fare', 'panel:kip'], ['@0:modu', 'isaret', 'panel:kip'], ['@0:bloğa', 'fare', 'panel:blokSag']]},
    's1-sol': {c: ['Ses eklenmiş, ama sol tık listesine. Biz sağ tıklayacağız, alttaki satırın listesini doldur.'], i: [['@0:biz', 'fare', 'panel:blokSag']]},
    's1-sessiz': {c: ['Ses olayı var, ama ses kutusu boş kalmış. Bloğu yeniden aç ve oradan bir ses seç.'], i: [['@0:bloğu', 'fare', 'panel:blokSag']]},
    's1-tur': {c: ['Listede başka bir iş var. Onu kaldır, yerine ses olayı ekle.'], i: [['@0:onu', 'fare', 'panel:blokSag']]},
    's1-goster': {gosteri: true, kurulum: BLOK(), ortam: O1, c: [
      ['Bloğa sağ tıklıyorum, alttaki listeyi açıyorum.', null, 0.2], ['Ekle, ses olayı, sonra bir ses.', null, 0.2], ['Kapatıyorum, modu hayatta kalma yapıp basıyorum. Çaldı!', null, 0.2],
    ], i: [
      ['@0:bloğa', 'panelbas', 'blokSag'], ['@0:alttaki', 'panelbas', 'tetik/sag'], ['@1:ekle', 'panelbas', 'blok+'], ['@1:ses', 'panelbas', 'tur/sound'], ['@1:bir', 'panelsec', 'alan/ses', SES.ses],
      ['@2:kapatıyorum', 'panelbas', 'bitti'], ['@2:kapatıyorum+10', 'panelkapat'], ['@2:modu', 'panelsec', 'kip', '0'], ['@2:basıyorum', 'panelbas', 'blokSag'],
    ]},
    's2-dogru': {c: ['Ses de çaldı, elma da geldi! Liste yukarıdan aşağı çalıştı.'], i: [['@0', 'kutla', 'hotbar']]},
    'k2-liste': {c: ['İki satırdan alttakini, sağ tıklama satırını aç.'], i: [['@0:alttakini', 'fare', 'panel:tetik/sag'], ['@0:alttakini', 'isaret', 'panel:tetik/sag']]},
    'k2-ekle': {c: ['Ses yerinde duruyor, ona dokunma. Ekle düğmesiyle altına yeni bir iş koy.'], i: [['@0:ses', 'fare', 'panel:blok/0'], ['@0:ekle', 'fare', 'panel:blok+'], ['@0:ekle', 'isaret', 'panel:blok+']]},
    'k2-tur': {c: ['Bu kez türlerden eşyayı seç.'], i: [['@0:eşyayı', 'fare', 'panel:tur/item'], ['@0:eşyayı', 'isaret', 'panel:tur/item']]},
    'k2-ver': {c: ['İşlem kutusunda Al yazıyor. Onu Ver yap.'], i: [['@0:işlem', 'fare', 'panel:alan/mod'], ['@0:işlem', 'isaret', 'panel:alan/mod']]},
    'k2-elma': {c: ['Verecek, ama neyi vereceği boş. Eşya kutusundan elmayı seç.'], i: [['@0:eşya', 'fare', 'panel:alan/esya/id'], ['@0:eşya', 'isaret', 'panel:alan/esya/id']]},
    'k2-kapat': {c: ['Liste hazır. Tamam de, sonra ekranı kapat, kendisi kaydolur.'], i: [['@0:tamam', 'fare', 'panel:bitti'], ['@0:kapat', 'fare', 'panel:kapat']]},
    's2-sol': {c: ['Eşyayı sol tık listesine eklemişsin. Oradan kaldır, sesin olduğu listeye ekle.'], i: [['@0:oradan', 'fare', 'panel:blokSag']]},
    's2-al': {c: ['İşlem kutusu Al olarak kalmış. Blok şu an vermiyor, istiyor. Bloğu yeniden aç ve onu Ver yap.'], i: [['@0:bloğu', 'fare', 'panel:blokSag']]},
    's2-bos': {c: ['İşlem doğru, ama eşya kutusu boş. Boş eşya listeyi durdurur, oradan elmayı seç.'], i: [['@0:oradan', 'fare', 'panel:blokSag']]},
    's2-baska': {c: ['Blok bir şey veriyor, ama elma değil. Eşya kutusundan elmayı seç.'], i: [['@0:blok', 'fare', 'hotbar'], ['@0:eşya', 'fare', 'panel:blokSag']]},
    's2-cok': {c: ['Fazla cömert davrandın! Yanındaki sayı bir kalsın, tek elma yeter.'], i: [['@0:yanındaki', 'fare', 'panel:blokSag']]},
    's2-ses': {c: ['Elma tamam, ama ses kaybolmuş. Ses olayını geri ekle, ikisi birlikte dursun.'], i: [['@0:ses', 'fare', 'panel:blokSag']]},
    's2-goster': {gosteri: true, kurulum: BLOK([SES]), ortam: O2, c: [
      ['Listeyi açıyorum ve sesin altına eşya ekliyorum.', null, 0.2], ['İşlem Ver, eşya elma.', null, 0.2], ['Kapatıyorum, modu değiştiriyorum, basıyorum. Elma geldi!', null, 0.2],
    ], i: [
      ...AC('@0:listeyi'), ['@0:altına', 'panelbas', 'blok+'], ['@0:eşya', 'panelbas', 'tur/item'], ['@1:ver', 'panelsec', 'alan/mod', 'ver'], ['@1:elma', 'panelsec', 'alan/esya/id', 'apple'],
      ['@2:kapatıyorum', 'panelbas', 'bitti'], ['@2:kapatıyorum+10', 'panelkapat'], ['@2:modu', 'panelsec', 'kip', '0'], ['@2:basıyorum', 'panelbas', 'blokSag'], ['@2:elma', 'fare', 'hotbar'],
    ]},
    's3-dogru': {c: [['Doğru! Yaratıcı modda ayakta sağ tık, düzenlemek demektir. Shift basılıyken tıklarsa liste yine çalışır.', 'Doğru! Yaratıcı modda ayakta sağ tık, düzenlemek demektir. Şift basılıyken tıklarsa liste yine çalışır.']]},
    's3-kaydet': {c: ['Burada kaydet düğmesi yok ki unutsun. Ekran kapanınca kendisi kaydolur.']},
    's3-dosya': {c: ['Ses eksik olsaydı sessizlik olurdu, ayar ekranı açılmazdı. O ekranı açan şey ne?']},
    's3-ipucu': {c: ['Sen bloğu kurarken ayar ekranı neden açılıyordu? Hangi moddaydın?']},
    's4-dogru': {c: ['Panel işi yaptı, script karar verdi. İkisi birlikte gerçek bir sistem oldu!'], i: [['@0', 'kutla', 'oyun']]},
    'k4-panel': {c: ['Scriptten başlayalım. Paneli aç, elma veren script orada.'], i: [['@0:paneli', 'fare', 'panel:panelAc'], ['@0:paneli', 'isaret', 'panel:panelAc']]},
    'k4-kontrol': {c: ['Defter kutusunun açıldığı satırın altına yaz. Eğer defterde bu satır varsa diye başlayacak.'], i: [['@0:defter', 'fare', '4:var defter'], ['@0:defter', 'isaret', '4:var defter = p.getStates();']]},
    'k4-dur': {c: ['Kontrol başladı. İçine iki satır koy, biri oyuncuya haber versin, öteki işi orada bitirsin.'], i: [['@0:içine', 'fare', 'editor']]},
    'k4-blok': {c: ['Script hazır görünüyor. Paneli kapat ve bloğa sağ tıkla, sıra onu bağlamakta.'], i: [['@0:kapat', 'fare', 'panel:kapat'], ['@0:bloğa', 'fare', 'panel:blokSag'], ['@0:bloğa', 'isaret', 'panel:blokSag']]},
    'k4-kaldir': {c: ['Listede elma veren eski satırı seç, sonra kaldır düğmesine bas. Artık elmayı script verecek.'], i: [['@0:elma', 'fare', 'panel:blok/1'], ['@0:elma', 'isaret', 'panel:blok/1'], ['@0:kaldır', 'fare', 'panel:kaldir']]},
    'k4-bagla': {c: ['Şimdi ekle düğmesine bas ve türlerden scripti seç.'], i: [['@0:ekle', 'fare', 'panel:blok+'], ['@0:ekle', 'isaret', 'panel:blok+']]},
    'k4-sec': {c: ['Script kutusu henüz boş. Oradan elma veren scripti seç.'], i: [['@0:kutusu', 'fare', 'panel:alan/ad'], ['@0:kutusu', 'isaret', 'panel:alan/ad']]},
    'k4-dene': {c: ['Hepsi yerinde. Hayatta kalma moduna geç ve bloğa iki kez bas.'], i: [['@0:hayatta', 'fare', 'panel:kip'], ['@0:hayatta', 'isaret', 'panel:kip'], ['@0:bloğa', 'fare', 'panel:blokSag']]},
    's4-bozuk': {c: ['Blok scripti buldu, ama içinde bir yazım hatası var. Paneli aç ve aşağıda yazan satıra bak.'], i: [['@0:paneli', 'fare', 'panel:panelAc']]},
    's4-secilmedi': {c: ['Listeye script eklemişsin, ama hangisi olduğu seçilmemiş. Böyle kalırsa sessizce hiçbir şey yapmaz.'], i: [['@0:listeye', 'fare', 'panel:blokSag']]},
    's4-iki': {c: ['Eski eşya hâlâ listede duruyor, script de veriyor. İlk tıklamada iki elma çıkar, eskisini kaldır.'], i: [['@0:eski', 'fare', 'panel:blokSag'], ['@0:iki', 'fare', 'hotbar']]},
    's4-suresiz': {c: ['Süre veren satır silinmiş. O olmazsa oyuncu bir daha hiç elma alamaz, geri koy.']},
    's4-ters': {c: ['Kontrolün başındaki ünlem soruyu ters çevirmiş. Satır yoksa değil, satır varsa dursun.']},
    's4-sonra': {c: ['Kontrol, deftere yazan satırın altında kalmış. Kendi yazdığını görüp hep durur, onu yukarı taşı.']},
    's4-satiradi': {c: ['Kontrol başka bir satır adına bakıyor. Deftere hangi adla yazıyorsak, aynı adla sormalıyız.']},
    's4-durmuyor': {c: ['Haber veriyor ama durmuyor, elma yine de çıkar. Mesajın altına işi bitiren satırı ekle.']},
    's4-sessiz': {c: ['Duruyor, güzel. Ama oyuncu neden elma alamadığını bilmiyor, ona hakkının bittiğini yaz.']},
    's4-bakmiyor': {c: ['Scripti bağladın, ama o hâlâ bakmadan veriyor. Paneli aç, kontrolü ekle.'], i: [['@0:paneli', 'fare', 'panel:panelAc'], ['@0:paneli', 'isaret', 'panel:panelAc']]},
    's4-goster': {gosteri: true, kurulum: G4, ortam: O4, panel: 'scripts/elma_ver', c: [
      ['Yazan satırların üstüne kontrolü koyuyorum. Satır varsa haber ver ve dur.', null, 0.2], ['Bloğun listesinden eski elmayı kaldırıyorum.', null, 0.2], ['Yerine scripti ekleyip seçiyorum.', null, 0.2], ['Modu değiştirip iki kez basıyorum. Birinde elma, ötekinde hakkın bitti.', null, 0.2],
    ], i: [
      ['@0:kontrolü', 'ekle', 4, BAK.join('\n')], ['@1', 'panelkapat'], ['@1:bloğun', 'panelbas', 'blokSag'], ['@1:listesinden', 'panelbas', 'tetik/sag'], ['@1:eski', 'panelbas', 'blok/1'], ['@1:kaldırıyorum', 'panelbas', 'kaldir'],
      ['@2:yerine', 'panelbas', 'blok+'], ['@2:scripti', 'panelbas', 'tur/script'], ['@2:seçiyorum', 'panelsec', 'alan/ad', 'elma_ver'], ['@2!', 'panelbas', 'bitti'], ['@2!+4', 'panelkapat'],
      ['@3:modu', 'panelsec', 'kip', '0'], ['@3:iki', 'panelbas', 'blokSag'], ['@3:basıyorum', 'panelbas', 'blokSag'], ['@3:hakkın', 'fare', 'sohbet'],
    ]},
    's5-dogru': {c: ['Biri sayıyor, öteki konuşuyor. Ayrı bir script dosyası bile açmadın!'], i: [['@0', 'kutla', 'oyun']]},
    'k5-ac': {c: ['Yaratıcı moddayken bloğa sağ tıkla, ayar ekranı yine oradan açılır.'], i: [['@0:bloğa', 'fare', 'panel:blokSag'], ['@0:bloğa', 'isaret', 'panel:blokSag']]},
    'k5-liste': {c: ['Bu kez üstteki satırı, sol tıklama listesini aç.'], i: [['@0:üstteki', 'fare', 'panel:tetik/sol'], ['@0:üstteki', 'isaret', 'panel:tetik/sol']]},
    'k5-script': {c: ['Yazıdan başlayalım. Ekle düğmesine bas ve script türünü seç.'], i: [['@0:ekle', 'fare', 'panel:blok+'], ['@0:ekle', 'isaret', 'panel:blok+']]},
    'k5-ici': {c: ['Satır içi kutusunu işaretle, altında kod yeri açılacak.'], i: [['@0:satır', 'fare', 'panel:alan/satirici'], ['@0:satır', 'isaret', 'panel:alan/satirici']]},
    'k5-kod': {c: ['Görev metnindeki tek satırlık kodu buraya yaz ya da yapıştır.'], i: [['@0:görev', 'fare', 'metin'], ['@0:buraya', 'fare', 'panel:alan/kod'], ['@0:buraya', 'isaret', 'panel:alan/kod']]},
    'k5-esya': {c: ['Yazı tamam. Şimdi ödül için bir ekle daha, türü eşya olsun.'], i: [['@0:ekle', 'fare', 'panel:blok+'], ['@0:ekle', 'isaret', 'panel:blok+']]},
    'k5-ver': {c: ['Tuzağı hatırla, işlem kutusunu Ver yap.'], i: [['@0:işlem', 'fare', 'panel:alan/mod'], ['@0:işlem', 'isaret', 'panel:alan/mod']]},
    'k5-altin': {c: ['Eşya kutusundan altın parçasını seç. Külçe değil, parça.'], i: [['@0:eşya', 'fare', 'panel:alan/esya/id'], ['@0:eşya', 'isaret', 'panel:alan/esya/id']]},
    'k5-siklik': {c: ['Altın her vuruşta değil, üçüncüde gelecek. Bu eşyanın sıklığını üç yap.'], i: [['@0:sıklığını', 'fare', 'panel:alan/siklik'], ['@0:sıklığını', 'isaret', 'panel:alan/siklik']]},
    'k5-dene': {c: ['Kurulum tamam. Hayatta kalma moduna geç ve bloğa üç kez sol tıkla.'], i: [['@0:hayatta', 'fare', 'panel:kip'], ['@0:hayatta', 'isaret', 'panel:kip'], ['@0:bloğa', 'fare', 'panel:blokSol']]},
    's5-sag': {c: ['Bunlar sağ tık listesine girmiş. Bu görev vurmakla ilgili, sol tık listesini doldur.'], i: [['@0:sol', 'fare', 'panel:blokSag']]},
    's5-kutu': {c: ['Script eklendi, ama satır içi kutusu işaretli değil. İşaretleyince kod yeri açılır.'], i: [['@0:satır', 'fare', 'panel:blokSag']]},
    's5-kodbos': {c: ['Satır içi seçili, kod yeri ise boş. Ekranın altına yazan satırı oraya koy.'], i: [['@0:ekranın', 'fare', 'panel:blokSag']]},
    's5-yanlisyer': {c: ['Kod çalışır, ama yazı istediğimiz yere gitmez. Aksiyon çubuğuna yazan emri kullan.'], i: [['@0:aksiyon', 'fare', 'hotbar']]},
    's5-hepsiklik': {c: ['Yazının sıklığı bir kalmalı ki her vuruşta çıksın. Üç olacak olan, eşyanınki.'], i: [['@0:üç', 'fare', 'panel:blokSag']]},
    's5-kulce': {c: ['Bu altın külçe, epey değerli! Biz küçük olanı, altın parçasını istiyoruz.'], i: [['@0:küçük', 'fare', 'panel:blokSag']]},
    's5-esya': {c: ['Ödül için eşya kutusundan altın parçasını seç.'], i: [['@0:eşya', 'fare', 'panel:blokSag']]},
    's5-siklik': {c: ['Altın yanlış vuruşta geliyor. Eşyanın altındaki sıklık üç olmalı.'], i: [['@0:altın', 'fare', 'hotbar'], ['@0:eşyanın', 'fare', 'panel:blokSag']]},
    's5-kodhata': {c: ['Satır içi kodda bir yanlış var. Tırnakları, parantezleri ve harfleri görev metnindekiyle karşılaştır.'], i: [['@0:görev', 'fare', 'metin']]},
    's5-goster': {gosteri: true, kurulum: BLOK(), ortam: O5, c: [
      ['Sol tık listesine script ekliyorum, satır içi yapıp kodu yazıyorum.', null, 0.2], ['Bir de eşya. Ver, altın parçası, sıklık üç.', null, 0.2], ['Modu değiştirip üç kez vuruyorum. Üçüncüde altın geldi!', null, 0.3],
    ], i: [
      ...AC('@0:sol', 'sol'), ['@0:script', 'panelbas', 'blok+'], ['@0:ekliyorum', 'panelbas', 'tur/script'], ['@0:satır', 'panelbas', 'alan/satirici'], ['@0:kodu', 'panelyaz', 'alan/kod', DOKUNMA],
      ['@1:bir', 'panelbas', 'blok+'], ['@1:eşya', 'panelbas', 'tur/item'], ['@1:ver', 'panelsec', 'alan/mod', 'ver'], ['@1:altın', 'panelsec', 'alan/esya/id', 'gold_nugget'], ['@1:sıklık', 'panelyaz', 'alan/siklik', '3', 1], ['@1!', 'panelbas', 'bitti'], ['@1!+4', 'panelkapat'],
      ['@2:modu', 'panelsec', 'kip', '0'], ['@2:üç', 'panelbas', 'blokSol'], ['@2:kez', 'panelbas', 'blokSol'], ['@2:vuruyorum', 'panelbas', 'blokSol'], ['@2:altın', 'fare', 'hotbar'],
    ]},
    's6-dogru': {c: ['Kendi dünyanda basılan bir duvarın var! Arkadaşlarını çağır, onlar da denesin.']},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['k1-ac', [['ipucu']]], ['k2-liste', [['bas', 'blokSag'], ['ipucu']]], ['s1-sol', [['bas', 'tetik/sol'], ['bas', 'blok+'], ['bas', 'tur/sound'], ['sec', 'alan/ses', SES.ses], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['k1-ekle', [['bas', 'blokSag'], ['bas', 'tetik/sol'], ['bas', 'kaldir'], ['bas', 'bitti'], ['bas', 'tetik/sag'], ['ipucu']]], ['k1-tur', [['bas', 'blok+'], ['ipucu']]], ['s1-tur', [['bas', 'tur/command'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['k1-ses', [['bas', 'blokSag'], ['bas', 'tetik/sag'], ['bas', 'kaldir'], ['bas', 'blok+'], ['bas', 'tur/sound'], ['ipucu']]], ['s1-sessiz', [['bas', 'bitti'], ['bas', 'kapat']]],
      ['k2-kapat', [['bas', 'blokSag'], ['bas', 'tetik/sag'], ['sec', 'alan/ses', SES.ses], ['ipucu']]], ['k1-dene', [['bas', 'bitti'], ['bas', 'kapat'], ['ipucu']]], ['s1-dogru', [['sec', 'kip', '0'], ['bas', 'blokSag']]],
    ],
    2: [
      ['k1-ac', [['ipucu']]], ['k2-liste', [['bas', 'blokSag'], ['ipucu']]], ['k2-ekle', [['bas', 'tetik/sag'], ['ipucu']]], ['k2-tur', [['bas', 'blok+'], ['ipucu']]], ['k2-ver', [['bas', 'tur/item'], ['ipucu']]], ['s2-al', [['sec', 'alan/esya/id', 'apple'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['s2-bos', [['bas', 'blokSag'], ['bas', 'tetik/sag'], ['bas', 'blok/1'], ['sec', 'alan/mod', 'ver'], ['sec', 'alan/esya/id', ''], ['bas', 'bitti'], ['bas', 'kapat']]], ['s2-baska', [['bas', 'blokSag'], ['bas', 'tetik/sag'], ['bas', 'blok/1'], ['sec', 'alan/esya/id', 'golden_apple'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['k2-elma', [['bas', 'blokSag'], ['bas', 'tetik/sag'], ['bas', 'blok/1'], ['ipucu']]], ['s2-cok', [['sec', 'alan/esya/id', 'apple'], ['yaz', 'alan/esya/n', '5'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['s2-ses', [['bas', 'blokSag'], ['bas', 'tetik/sag'], ['bas', 'blok/1'], ['yaz', 'alan/esya/n', '1'], ['bas', 'blok/0'], ['bas', 'kaldir'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['k2-kapat', [['bas', 'blokSag'], ['bas', 'tetik/sag'], ['bas', 'blok+'], ['bas', 'tur/sound'], ['sec', 'alan/ses', SES.ses], ['ipucu']]], ['s2-dogru', [['bas', 'bitti'], ['bas', 'kapat'], ['sec', 'kip', '0'], ['bas', 'blokSag']]],
    ],
    3: [['s3-kaydet', 1], ['s3-dosya', 2], ['s3-dogru', 0]],
    4: [
      ['k4-panel', [['ipucu']]], ['k4-kontrol', [['bas', 'panelAc'], ['ipucu']]], ['s4-sonra', [['kod', [...KOD.slice(0, 8), ...BAK, ...KOD.slice(8)]], ['bas', 'kaydet']]], ['s4-durmuyor', [['kod', SAGLAM.filter((x) => !/return/.test(x))], ['bas', 'kaydet']]], ['k4-dur', [['ipucu']]],
      ['s4-sessiz', [['kod', SAGLAM.filter((x) => !/p\.send/.test(x))], ['bas', 'kaydet']]], ['s4-ters', [['kod', SAGLAM.map((x) => x.replace('(defter.has', '(!defter.has'))], ['bas', 'kaydet']]], ['s4-satiradi', [['kod', SAGLAM.map((x) => x.replace('has("duvar_elma")', 'has("elma")'))], ['bas', 'kaydet']]], ['s4-suresiz', [['kod', SAGLAM.filter((x) => !/setExpiry/.test(x))], ['bas', 'kaydet']]],
      ['k4-blok', [['kod', SAGLAM], ['bas', 'kaydet'], ['ipucu']]], ['k4-kaldir', [['bas', 'kapat'], ['bas', 'blokSag'], ['bas', 'tetik/sag'], ['ipucu']]], ['s4-secilmedi', [['bas', 'blok+'], ['bas', 'tur/script'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['s4-iki', [['bas', 'blokSag'], ['bas', 'tetik/sag'], ['bas', 'blok/2'], ['sec', 'alan/ad', 'elma_ver'], ['bas', 'bitti'], ['bas', 'kapat']]], ['k4-bagla', [['bas', 'blokSag'], ['bas', 'tetik/sag'], ['bas', 'blok/2'], ['bas', 'kaldir'], ['bas', 'blok/1'], ['bas', 'kaldir'], ['ipucu']]], ['k4-sec', [['bas', 'blok+'], ['bas', 'tur/script'], ['ipucu']]],
      ['k4-dene', [['sec', 'alan/ad', 'elma_ver'], ['bas', 'bitti'], ['bas', 'kapat'], ['ipucu']]], ['s4-bakmiyor', [['bas', 'panelAc'], ['kod', KOD], ['bas', 'kapat']]], ['s4-bozuk', [['bas', 'panelAc'], ['kod', SAGLAM.map((x) => x.replace('bitti");', 'bitti);'))], ['bas', 'kapat']]],
      ['tirnak', [['sec', 'kip', '0'], ['bas', 'blokSag']]], ['s4-dogru', [['bas', 'panelAc'], ['kod', SAGLAM], ['bas', 'kapat'], ['bas', 'blokSag']]],
    ],
    5: [
      ['k5-ac', [['ipucu']]], ['k5-liste', [['bas', 'blokSag'], ['ipucu']]], ['s5-sag', [['bas', 'tetik/sag'], ['bas', 'blok+'], ['bas', 'tur/script'], ['bas', 'bitti'], ['bas', 'kapat']]], ['k5-script', [['bas', 'blokSag'], ['bas', 'tetik/sag'], ['bas', 'kaldir'], ['bas', 'bitti'], ['bas', 'tetik/sol'], ['ipucu']]],
      ['k5-ici', [['bas', 'blok+'], ['bas', 'tur/script'], ['ipucu']]], ['s5-kutu', [['bas', 'bitti'], ['bas', 'kapat']]], ['k5-kod', [['bas', 'blokSag'], ['bas', 'tetik/sol'], ['bas', 'alan/satirici'], ['ipucu']]], ['s5-kodbos', [['bas', 'bitti'], ['bas', 'kapat']]],
      ['s5-yanlisyer', [['bas', 'blokSag'], ['bas', 'tetik/sol'], ['yaz', 'alan/kod', 'c.getSubject().send("Dokunma!");'], ['bas', 'bitti'], ['bas', 'kapat']]], ['s5-hepsiklik', [['bas', 'blokSag'], ['bas', 'tetik/sol'], ['yaz', 'alan/kod', DOKUNMA], ['yaz', 'alan/siklik', '3'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['k5-esya', [['bas', 'blokSag'], ['bas', 'tetik/sol'], ['yaz', 'alan/siklik', '1'], ['ipucu']]], ['k5-ver', [['bas', 'blok+'], ['bas', 'tur/item'], ['ipucu']]], ['s2-al', [['bas', 'bitti'], ['bas', 'kapat']]], ['k5-altin', [['bas', 'blokSag'], ['bas', 'tetik/sol'], ['bas', 'blok/1'], ['sec', 'alan/mod', 'ver'], ['ipucu']]],
      ['s5-kulce', [['sec', 'alan/esya/id', 'gold_ingot'], ['bas', 'bitti'], ['bas', 'kapat']]], ['s5-esya', [['bas', 'blokSag'], ['bas', 'tetik/sol'], ['bas', 'blok/1'], ['sec', 'alan/esya/id', 'apple'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['k5-siklik', [['bas', 'blokSag'], ['bas', 'tetik/sol'], ['bas', 'blok/1'], ['sec', 'alan/esya/id', 'gold_nugget'], ['ipucu']]], ['s5-siklik', [['bas', 'bitti'], ['bas', 'kapat']]], ['k5-dene', [['bas', 'blokSag'], ['bas', 'tetik/sol'], ['bas', 'blok/1'], ['yaz', 'alan/siklik', '3'], ['bas', 'bitti'], ['bas', 'kapat'], ['ipucu']]],
      ['s5-kodhata', [['bas', 'blokSag'], ['bas', 'tetik/sol'], ['bas', 'blok/0'], ['yaz', 'alan/kod', 'c.getSubject().sendActionBar("§7Dokunma!);'], ['bas', 'bitti'], ['bas', 'kapat'], ['sec', 'kip', '0'], ['bas', 'blokSol']]],
      ['s5-dogru', [['sec', 'kip', '1'], ['bas', 'blokSag'], ['bas', 'tetik/sol'], ['bas', 'blok/0'], ['yaz', 'alan/kod', DOKUNMA], ['bas', 'bitti'], ['bas', 'kapat'], ['sec', 'kip', '0'], ['bas', 'blokSol']]],
    ],
  },
});
