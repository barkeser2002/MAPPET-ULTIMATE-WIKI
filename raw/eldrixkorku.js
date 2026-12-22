// =====================================================================// ---------------------------------------------------
var YETKILILER = ["oyuncuadi"];            // Boş = scripti çalıştıran herkes kullanır. Örn: ["Oyuncu1", "Oyuncu2"]
var YETKILILER = ["oyuncuadi"];  
var DIL = "tr";                 // Sahte sistem mesajlarının dili: "tr" veya "en"
var YAKIN_MESAFE = 20;          // "Yakındakiler" hedefinin yarıçapı (blok)
var BAKIS_MESAFESI = 48;        // "Baktığım kişi" için maksimum mesafe
var MENZIL = 64;                // Sahte morphların görüneceği maksimum mesafe
var MAKS_BLOK = 160;            // Tek bir sahte blok yapısındaki en fazla blok
var YOKOL_MESAFE = 15;          // "Yaklaş-Yok Ol" hareketinde gölgenin hedeften uzaklığı (blok)
var YOKOL_ADIM = 3.5;           // Hedef bu kadar yaklaşınca (≈3-4 adım) gölge yok olur
var MAKS_ADET = 12;             // Tek seferde en fazla gölge sayısı

var MAKS_KILIT_SN = 120;        // Kaçış kilidinin üst sınırı (saniye)
var GLITCH_ARALIK = 5;          // Glitch karesi aralığı (tick). Büyütürsen daha yavaş/yumuşak olur
var VARSAYILAN_MODEL = "blockbuster.fred";   // Oyuncu görünümlü morphlar için model

// Skin kütüphanesine hazır eklemek istediklerin: [ad, değer]
// Değer: PNG adresi, kaynak yolu, @hedef, @ben veya oyuncu adı olabilir.
// Örnek: ["Gölge", "https://siten.com/golge.png"]
var SKIN_ONAYARLARI = [];

// Blok morphları ızgaraya oturmuyorsa (yarım blok kayma) bunları ayarla:
var BLOK_OFS_X = 0.5;
var BLOK_OFS_Y = 0.0;
var BLOK_OFS_Z = 0.5;

// ---------------------------------------------------
//  SABİTLER
// ---------------------------------------------------
var S = "\u00a7";               // bölüm işareti (kodlama sorunu olmasın diye)

var K_CFG = "korku_cfg";        // Oyuncu state: panel taslağı (JSON)
var K_KUYRUK = "korku_kuyruk";  // Oyuncu state: zaman çizelgesi (JSON)
var K_MESAJ = "korku_mesaj";    // Oyuncu state: durum satırı
var K_JETON = "korku_jeton_";   // Sunucu state: döngü iptal jetonu (+ oyuncu adı)
var K_KAYIT = "korku_kayit";    // Sunucu state: kayıtlı gösteriler (JSON)
var K_SKIN = "korku_skin";      // Sunucu state: skin kütüphanesi (JSON)
var K_ETKILI = "korku_etkili";  // Sunucu state: halüsinasyon uygulanan oyuncular
var K_KILIT = "korku_kilit";    // Hedef state: ekran kilidinin bitiş zamanı (ms), 0 = kilit yok
var K_SAHNE = "korku_sahne";    // Hedef state: sahne seri numarası
var K_SAHNE_ACIK = "korku_sahne_acik";  // Hedef state: 1 = sahne açık
var K_DONMA = "korku_donma";    // Hedef state: konum kilidi bizden (1) mi

// Panel ölçüleri
var W = 440;
var H = 278;
var CX = 126;                   // sağ içerik alanının sol kenarı
var BY = 56;                    // gövde üst kenarı
var SATIR = 18;                 // kontrol satır aralığı
var CH = 16;                    // kontrol yüksekliği
var MARJ = 16;                  // arka plan parıltısı için taşma payı
var BAR_Y = 230;                // alt çubuk etiket satırı
var BTN_Y = 246;                // alt çubuk düğme satırı

// Yön / hareket / şekil sabitleri
var Y_ON = 0, Y_ARKA = 1, Y_SOL = 2, Y_SAG = 3, Y_UST = 4, Y_ALT = 5, Y_RAST = 6, Y_BAKIS = 7, Y_HALKA = 8;
var HR_SABIT = 0, HR_YAKLASAN = 1, HR_UZAKLASAN = 2, HR_DONEN = 3, HR_TITREYEN = 4, HR_KOVALAYAN = 5, HR_ISINLANAN = 6, HR_YOKOL = 7;
var SK_TEK = 0, SK_DUVAR = 1, SK_ZEMIN = 2, SK_ODA = 3, SK_SUTUN = 4, SK_HALKA = 5;
var MT_SOHBET = 0, MT_FISILTI = 1, MT_GIRDI = 2, MT_CIKTI = 3, MT_OLUM = 4, MT_SISTEM = 5, MT_BASLIK = 6, MT_ACTIONBAR = 7, MT_UYARI = 8;

// ---------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------
function simdi() { return new Date().getTime(); }

function kucuk(s) { return String(s).toLowerCase(); }

function sinirla(v, a, b) { return Math.max(a, Math.min(b, v)); }

function say(v, vars)
{
    var n = Number(v);

    return isNaN(n) ? vars : n;
}

function kirp(s)
{
    if (s === undefined || s === null) return "";

    return String(s).replace(/^\s+|\s+$/g, "");
}

function kisalt(s, n)
{
    s = String(s).replace(/[\r\n]+/g, " ");

    return s.length > n ? s.substring(0, n - 1) + "…" : s;
}

function kopya(o) { return JSON.parse(JSON.stringify(o)); }

function T(tr, en) { return DIL === "en" ? en : tr; }

function argb(a, rgb) { return (a * 16777216 + rgb) | 0; }

function lerp(a, b, t) { return a + (b - a) * t; }

function radyan(d) { return d * Math.PI / 180; }

function rint(a, b) { return Math.floor(a + Math.random() * (b - a + 1)); }

function rastgeleSec(dizi) { return dizi[Math.floor(Math.random() * dizi.length)]; }

// UI yazılarında "[" biçim kodu sayıldığı için güvenli hale getirir
function uiMetin(s) { return String(s).replace(/\[/g, "(").replace(/\]/g, ")"); }

function sunucuState(c) { return c.getServer().getStates(); }

function jsonOku(st, anahtar, vars)
{
    try
    {
        var r = String(st.getString(anahtar));

        if (r === "" || r === "null" || r === "undefined") return vars;

        var o = JSON.parse(r);

        return (o === null || o === undefined) ? vars : o;
    }
    catch (err)
    {
        return vars;
    }
}

function jsonYaz(st, anahtar, nesne) { st.setString(anahtar, JSON.stringify(nesne)); }

function tumOyuncular(c)
{
    var sonuc = [];

    try
    {
        var l = c.getServer().getAllPlayers();

        for (var i = 0; i < l.size(); i++) sonuc.push(l.get(i));
    }
    catch (err) {}

    return sonuc;
}

function oyuncuBul(c, ad)
{
    var hedef = kucuk(kirp(ad));

    if (hedef === "") return null;

    var l = tumOyuncular(c);

    for (var i = 0; i < l.length; i++)
    {
        if (kucuk(l[i].getName()) === hedef) return l[i];
    }

    return null;
}

function yetkili(player)
{
    if (YETKILILER.length === 0) return true;

    var ad = kucuk(player.getName());

    for (var i = 0; i < YETKILILER.length; i++)
    {
        if (kucuk(YETKILILER[i]) === ad) return true;
    }

    return false;
}

function hataBildir(c, yer, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (satır " + err.lineNumber + ")" : "";

        c.getSubject().send(S + "c[Korku hatası @" + yer + "] " + S + "f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e2) {}
}

// ---------------------------------------------------
//  ZAMANLAMA MOTORU
//  Her hedef için bir "jeton" tutulur. DURDUR basılınca jeton artar ve
//  o hedefe ait çalışan tüm döngüler kendiliğinden biter.
// ---------------------------------------------------
function jetonOku(c, ad)
{
    try { return Number(sunucuState(c).getNumber(K_JETON + kucuk(ad))); }
    catch (err) { return 0; }
}

function jetonArtir(c, ad)
{
    try { sunucuState(c).setNumber(K_JETON + kucuk(ad), jetonOku(c, ad) + 1); }
    catch (err) {}
}

// Bir kez, "tick" sonra çalıştırır (tick <= 0 ise hemen).
function sonra(c, tick, fn)
{
    tick = Math.round(tick);

    if (tick <= 0)
    {
        fn(c);

        return;
    }

    c.scheduleScript(tick, function (e)
    {
        try { fn(e); } catch (err) { hataBildir(e, "zamanlayıcı", err); }
    });
}

// Hedef oyuncu için tekrarlayan döngü. İlk adım hemen çalışır.
// fn(adim, e, hedefOyuncu) false dönerse döngü durur.
function dongu(c, ad, aralik, adimSayisi, fn)
{
    var jeton = jetonOku(c, ad);
    var adim = function (e, i)
    {
        try
        {
            if (jetonOku(e, ad) !== jeton) return;

            var h = oyuncuBul(e, ad);

            if (h === null) return;
            if (fn(i, e, h) === false) return;

            if (i + 1 < adimSayisi)
            {
                e.scheduleScript(Math.max(1, Math.round(aralik)), function (e2) { adim(e2, i + 1); });
            }
        }
        catch (err)
        {
            hataBildir(e, "döngü", err);
        }
    };

    adim(c, 0);
}

// Jeton değişmediyse (DURDUR basılmadıysa) çalıştırır.
function jetonluSonra(c, ad, tick, fn)
{
    var jeton = jetonOku(c, ad);

    sonra(c, tick, function (e)
    {
        if (jetonOku(e, ad) === jeton) fn(e);
    });
}

// ---------------------------------------------------
//  VERİ TABLOLARI
// ---------------------------------------------------
var YONLER = ["Ön", "Arka", "Sol", "Sağ", "Üst", "Alt", "Rastgele", "Bakış Yönü", "Halka"];
var HAREKETLER = ["Sabit", "Yaklaşan", "Uzaklaşan", "Dönen", "Titreyen", "Kovalayan", "Işınlanan", "Yok Ol"];
var SES_HAREKETLERI = ["Sabit", "Yaklaşan", "Uzaklaşan", "Dönen"];
var SEKILLER = ["Tek Blok", "Duvar", "Zemin", "Oda (Küp)", "Sütun", "Halka (Çit)"];
var TURLER = ["Sohbet", "Fısıltı", "Oyuna Girdi", "Oyundan Çıktı", "Ölüm Mesajı", "Sistem Mesajı", "Başlık", "Action Bar", "Kırmızı Uyarı"];

// [ad, morph NBT]  (@ ile başlayanlar özel davranır)
var MORFLAR = [
    ["Gölge İnsan", '{Name:"' + VARSAYILAN_MODEL + '"}'],
    ["Alex", '{Name:"blockbuster.alex"}'],
    ["Steve", '{Name:"blockbuster.steve"}'],
    ["Hedefin Klonu", "@hedef"],
    ["Oyuncu Klonu", "@oyuncu"],
    ["Özel Morph (NBT)", "@ozel"],
    ["Zombi", '{Name:"minecraft:zombie"}'],
    ["Zombi Köylü", '{Name:"minecraft:zombie_villager"}'],
    ["Husk", '{Name:"minecraft:husk"}'],
    ["İskelet", '{Name:"minecraft:skeleton"}'],
    ["Wither İskeleti", '{Name:"minecraft:wither_skeleton"}'],
    ["Creeper", '{Name:"minecraft:creeper"}'],
    ["Enderman", '{Name:"minecraft:enderman"}'],
    ["Örümcek", '{Name:"minecraft:spider"}'],
    ["Mağara Örümceği", '{Name:"minecraft:cave_spider"}'],
    ["Cadı", '{Name:"minecraft:witch"}'],
    ["İllüzyonist", '{Name:"minecraft:illusion_illager"}'],
    ["Vex", '{Name:"minecraft:vex"}'],
    ["Evoker", '{Name:"minecraft:evocation_illager"}'],
    ["Vindicator", '{Name:"minecraft:vindication_illager"}'],
    ["Ghast", '{Name:"minecraft:ghast"}'],
    ["Wither", '{Name:"minecraft:wither"}'],
    ["Ender Ejderhası", '{Name:"minecraft:ender_dragon"}'],
    ["Dev (Giant)", '{Name:"minecraft:giant"}'],
    ["Köylü", '{Name:"minecraft:villager"}'],
    ["Demir Golem", '{Name:"minecraft:villager_golem"}'],
    ["Kar Golemi", '{Name:"minecraft:snowman"}'],
    ["Yarasa", '{Name:"minecraft:bat"}'],
    ["Kurt", '{Name:"minecraft:wolf"}'],
    ["Kedi", '{Name:"minecraft:ocelot"}'],
    ["Tavuk", '{Name:"minecraft:chicken"}'],
    ["İnek", '{Name:"minecraft:cow"}'],
    ["Domuz", '{Name:"minecraft:pig"}'],
    ["Koyun", '{Name:"minecraft:sheep"}'],
    ["At", '{Name:"minecraft:horse"}'],
    ["Blaze", '{Name:"minecraft:blaze"}'],
    ["Slime", '{Name:"minecraft:slime"}'],
    ["Gümüş Balık", '{Name:"minecraft:silverfish"}'],
    ["Muhafız", '{Name:"minecraft:guardian"}'],
    ["Yaşlı Muhafız", '{Name:"minecraft:elder_guardian"}'],
    ["Shulker", '{Name:"minecraft:shulker"}']
];

// [ad, blok id, meta]
var BLOKLAR = [
    ["Magma (Lav Görünümü)", "minecraft:magma", 0],
    ["Su Görünümü (Mavi Cam)", "minecraft:stained_glass", 3],
    ["Obsidyen", "minecraft:obsidian", 0],
    ["Bedrock", "minecraft:bedrock", 0],
    ["Taş", "minecraft:stone", 0],
    ["Kırma Taş", "minecraft:cobblestone", 0],
    ["Yosunlu Taş", "minecraft:mossy_cobblestone", 0],
    ["Taş Tuğla", "minecraft:stonebrick", 0],
    ["Elmas Bloğu", "minecraft:diamond_block", 0],
    ["Altın Bloğu", "minecraft:gold_block", 0],
    ["Zümrüt Bloğu", "minecraft:emerald_block", 0],
    ["Kırmızı Taş Bloğu", "minecraft:redstone_block", 0],
    ["Kömür Bloğu", "minecraft:coal_block", 0],
    ["Kemik Bloğu", "minecraft:bone_block", 0],
    ["Cam", "minecraft:glass", 0],
    ["Demir Parmaklık", "minecraft:iron_bars", 0],
    ["Örümcek Ağı", "minecraft:web", 0],
    ["TNT", "minecraft:tnt", 0],
    ["Kaktüs", "minecraft:cactus", 0],
    ["Canavar Üretici", "minecraft:mob_spawner", 0],
    ["Sandık", "minecraft:chest", 0],
    ["Kitaplık", "minecraft:bookshelf", 0],
    ["Netherrack", "minecraft:netherrack", 0],
    ["Ruh Kumu", "minecraft:soul_sand", 0],
    ["Parıltı Taşı", "minecraft:glowstone", 0],
    ["Deniz Feneri", "minecraft:sea_lantern", 0],
    ["Cadılar Bayramı Kabağı", "minecraft:lit_pumpkin", 0],
    ["Kırmızı Yün", "minecraft:wool", 14],
    ["Siyah Yün", "minecraft:wool", 15],
    ["Ejderha Yumurtası", "minecraft:dragon_egg", 0],
    ["Bariyer", "minecraft:barrier", 0]
];

// [ad, ses kimliği]
var SESLER = [
    ["Ayak Sesi (Taş)", "block.stone.step"],
    ["Ayak Sesi (Çim)", "block.grass.step"],
    ["Ayak Sesi (Ahşap)", "block.wood.step"],
    ["Kalp Atışı (lub-dub)", "@kalp"],
    ["Fısıltı (Mağara)", "ambient.cave"],
    ["Kapı Açılıyor", "block.wooden_door.open"],
    ["Kapı Kapanıyor", "block.wooden_door.close"],
    ["Demir Kapı", "block.iron_door.open"],
    ["Sandık Gıcırtısı", "block.chest.open"],
    ["Zombi İnlemesi", "entity.zombie.ambient"],
    ["Zombi Kapıyı Kırıyor", "entity.zombie.attack_door_wood"],
    ["İskelet", "entity.skeleton.ambient"],
    ["Örümcek", "entity.spider.ambient"],
    ["Creeper Tıslaması", "entity.creeper.primed"],
    ["Patlama", "entity.generic.explode"],
    ["Gök Gürültüsü", "entity.lightning.thunder"],
    ["Yıldırım Çarpması", "entity.lightning.impact"],
    ["Enderman Bakışı", "entity.enderman.stare"],
    ["Enderman Çığlığı", "entity.enderman.scream"],
    ["Işınlanma", "entity.endermen.teleport"],
    ["Ghast Çığlığı", "entity.ghast.scream"],
    ["Wither", "entity.wither.ambient"],
    ["Wither Doğuyor", "entity.wither.spawn"],
    ["Yaşlı Muhafız Laneti", "entity.elder_guardian.curse"],
    ["Köylü Hayır", "entity.villager.no"],
    ["Kurt Uluması", "entity.wolf.howl"],
    ["Kedi Tıslaması", "entity.cat.hiss"],
    ["Yarasa", "entity.bat.ambient"],
    ["Portal", "block.portal.ambient"],
    ["Portal Tetiklendi", "block.portal.trigger"],
    ["Cam Kırılması", "block.glass.break"],
    ["Örs Düşüşü", "block.anvil.land"],
    ["Oyuncu Acı", "entity.player.hurt"],
    ["Oyuncu Ölüm", "entity.player.death"],
    ["Zil (Not)", "block.note.bell"],
    ["Davul (Not)", "block.note.basedrum"],
    ["Lav Kabarcığı", "block.lava.pop"],
    ["Lav Uğultusu", "block.lava.ambient"],
    ["Ateş Topu", "item.firecharge.use"],
    ["TNT Fitili", "entity.tnt.primed"]
];

// [ad, parçacık adı, hız]
var PARCACIKLAR = [
    ["Hayalet Yüzü (Korku)", "mobappearance", 0],
    ["Duman", "smoke", 0.02],
    ["Kara Duman", "largesmoke", 0.02],
    ["Alev", "flame", 0.02],
    ["Lav Damlaları", "lava", 0.1],
    ["Portal", "portal", 0.6],
    ["Büyü Yazıları", "enchantmenttable", 0.6],
    ["Cadı Büyüsü", "witchMagic", 0.2],
    ["Ender Çubuğu", "endRod", 0.03],
    ["Ejder Nefesi", "dragonbreath", 0.03],
    ["Totem", "totem", 0.3],
    ["Kırmızı Toz", "reddust", 0],
    ["Bulut", "cloud", 0.02],
    ["Kalp", "heart", 0],
    ["Kızgın Köylü", "angryVillager", 0],
    ["Nota", "note", 0],
    ["Patlama", "largeexplode", 0],
    ["Havai Fişek", "fireworksSpark", 0.1],
    ["Kritik Vuruş", "crit", 0.3],
    ["Damla (Su)", "dripWater", 0]
];

// Etkiler: pot = iksir adı, ozel = özel davranış
var ETKILER = [
    { ad: "Mide Bulantısı", pot: "nausea", acik: "Ekran dalgalanır, her şey yalpalar. Süre boyunca yenilenir; süt içse de geçmez." },
    { ad: "Körlük", pot: "blindness", acik: "Görüş kapanır. Kısa sürelerle kullan; asıl korku buradadır." },
    { ad: "Yavaşlık", pot: "slowness", acik: "Bacaklar ağırlaşır. Kâbustaki koşamama hissi." },
    { ad: "Hızlanma", pot: "speed", acik: "Hedef istemeden hızlanır; panik koşusu için ideal." },
    { ad: "Gece Görüşü", pot: "night_vision", acik: "Dünya aşırı parlak görünür. Gerçeklik 'yanık' gibi durur." },
    { ad: "Havalanma", pot: "levitation", acik: "Hedef yavaşça yukarı süzülür. Kısa süre kullan." },
    { ad: "Yüksek Zıplama", pot: "jump_boost", acik: "Zıplama gücü artar. Yerçekimi bozulmuş gibi." },
    { ad: "Zayıflık", pot: "weakness", acik: "Vuruşlar güçsüz kalır; güçsüzlük hissi." },
    { ad: "Yorgunluk", pot: "mining_fatigue", acik: "Kazma ve vuruş yavaşlar." },
    { ad: "Donma (Tam Kilit)", ozel: "don", acik: "Hedef kıpırdayamaz ve kamerasını çeviremez. Süre bitince serbest kalır." },
    { ad: "Donma (Sadece Hareket)", ozel: "don_h", acik: "Hedef yürüyemez ama etrafa bakabilir. Süre bitince serbest kalır." },
    { ad: "Kamera Kilidi", ozel: "kamera", acik: "Hedef yürüyebilir ama kamerasını çeviremez. Süre bitince serbest kalır." },
    { ad: "Titreme (Sarsıntı)", ozel: "titre", acik: "Hedefi ve kamerayı hafifçe sarsar. Sunucu desteğine bağlı." },
    { ad: "Bakışı Çevir (180)", ozel: "cevir", acik: "Hedefin başını bir anda arkaya çevirir. Ürkütücü bir sıçrama." },
    { ad: "Geri İt", ozel: "it", acik: "Görünmez bir el hedefi arkaya doğru iter." },
    { ad: "Panik (Hız + Bulantı)", ozel: "panik", acik: "Hızlanma ve bulantı birlikte: kontrolsüz koşuş." }
];

// Sahte ölüm mesajları: [ad, TR, EN]
var OLUMLER = [
    ["Zombi", "{p}, Zombi tarafından öldürüldü", "{p} was slain by Zombie"],
    ["Creeper", "{p}, Creeper tarafından havaya uçuruldu", "{p} was blown up by Creeper"],
    ["İskelet", "{p}, İskelet tarafından vuruldu", "{p} was shot by Skeleton"],
    ["Yüksekten Düşme", "{p} yüksek bir yerden düştü", "{p} fell from a high place"],
    ["Boğulma", "{p} boğuldu", "{p} drowned"],
    ["Yanma", "{p} yanarak öldü", "{p} burned to death"],
    ["Lav", "{p} lavda yüzmeye çalıştı", "{p} tried to swim in lava"],
    ["Açlık", "{p} açlıktan öldü", "{p} starved to death"],
    ["Büyü", "{p} büyüyle öldürüldü", "{p} was killed by magic"],
    ["Boşluk", "{p} dünyanın dışına düştü", "{p} fell out of the world"],
    ["Wither", "{p} soldu", "{p} withered away"],
    ["Gerçeklikten Silindi", "{p} gerçeklikten silindi", "{p} was erased from reality"]
];

var HAZIR_MESAJLAR = [
    "Seni görüyorum.",
    "Arkana bak...",
    "Bu gerçek değil.",
    "Kimse yok. Hiç kimse.",
    "Neden bana cevap vermiyorsun?",
    "Az önce yanından geçtim.",
    "Duydun mu?",
    "Hâlâ uyanmadın mı?",
    "Beni hatırlıyor musun?",
    "Buradan çık. Şimdi.",
    "Gözlerine güvenme.",
    "Kaç."
];

var SAHNE_ADLARI = [
    "Kanlı Ekran", "Glitch", "Karanlık Fısıltı", "Gözler", "Büyük Göz", "Fener Karanlığı",
    "Çatlak Ekran", "Beyaz Flaş", "Ölüm Ekranı", "Arazi Yükleniyor",
    "Sahte Ban", "Bağlantı Koptu", "Sistem Uyarısı", "Çökme Raporu"
];

var SAHNE_ACIK = {
    "Kanlı Ekran": "Kenarlardan kızıl bir karartı atar, kalp atışı gibi nabız tutar.",
    "Glitch": "Renkli bozulma ve bozuk yazılar. Gerçeklik parçalanıyor gibi.",
    "Karanlık Fısıltı": "Ekran kararır, satırlar teker teker belirir. Satırları | ile ayır.",
    "Gözler": "Karanlıkta bir bir açılan kızıl gözler.",
    "Büyük Göz": "Karanlıkta ekranın ortasında kocaman bir göz yavaşça açılır ve göz kırpar.",
    "Fener Karanlığı": "Her yer kararır; görüş alanı gittikçe daralan titrek bir daireye iner.",
    "Çatlak Ekran": "Ekranda yayılan çatlaklar; cam kırılma sesiyle birlikte çok etkilidir.",
    "Beyaz Flaş": "Ani beyaz parlama, hızla sönen. Süre ayarı yok.",
    "Ölüm Ekranı": "Sahte 'Öldün!' ekranı. Hedef öldüğünü sanar. Metin kutusu: puan/sebep.",
    "Arazi Yükleniyor": "Sahte 'arazi yükleniyor' ekranı. Çubuk dolar ama bir türlü bitmez (lag yanılsaması).",
    "Sahte Ban": "Sahte 'sunucudan yasaklandın' ekranı. Metin kutusu: sebep.",
    "Bağlantı Koptu": "Sahte bağlantı kopması ekranı. Metin kutusu: hata mesajı.",
    "Sistem Uyarısı": "Sahte sistem penceresi. Satırları | ile ayır.",
    "Çökme Raporu": "Sahte Minecraft çökme raporu ekranı."
};

// ---------------------------------------------------
//  DENETİM TANIMLARI (GUI bu tablolardan otomatik kurulur)
//  t: sayi (trackpad) | sec (döngülü buton) | ack (anahtar) | yazi (metin kutusu)
//  y: satır, s/n: n sütunlu satırda s. sütun
// ---------------------------------------------------
function adlar(dizi, alan)
{
    var a = [];

    for (var i = 0; i < dizi.length; i++) a.push(alan === undefined ? dizi[i][0] : dizi[i][alan]);

    return a;
}

// [anahtar, ad, genişlik]
var SEKMELER = [
    ["golge", "Gölge", 44], ["ses", "Ses", 36], ["blok", "Blok", 40], ["mesaj", "Mesaj", 44],
    ["ekran", "Ekran", 42], ["etki", "Etki", 38], ["parcacik", "Parçacık", 62], ["gosteri", "Gösteri", 52],
    ["skin", "Skin", 38]
];

var SPEC = {
    golge: {
        lw: 138,
        liste: { k: "morf", o: adlar(MORFLAR), v: "Gölge İnsan" },
        yazilar: [
            { k: "skin", e: "Skin (ad/@hedef/URL)", y: 132, v: "", lib: true },
            { k: "nbt", e: "Özel NBT / klon adı  |  Morph seç →", y: 158, v: "", picker: true },
            { k: "host", e: "Konak oyuncu (üstüne giydir)", y: 184, v: "" }
        ],
        kont: [
            { k: "yon", t: "sec", e: "Yön", y: 0, s: 0, n: 2, o: YONLER, v: Y_ARKA },
            { k: "hareket", t: "sec", e: "Hareket", y: 0, s: 1, n: 2, o: HAREKETLER, v: HR_SABIT },
            { k: "mesafe", t: "sayi", e: "Mesafe", y: 1, min: 0, max: 60, v: 6 },
            { k: "yuk", t: "sayi", e: "Yükseklik", y: 2, min: -10, max: 30, v: 0 },
            { k: "sure", t: "sayi", e: "Süre (sn)", y: 3, min: 1, max: 300, v: 15, tam: true },
            { k: "adet", t: "sayi", e: "Adet", y: 4, min: 1, max: MAKS_ADET, v: 1, tam: true },
            { k: "hiz", t: "sayi", e: "Hız (b/sn)", y: 5, min: 0.5, max: 12, v: 3 },
            { k: "gec", t: "sayi", e: "Gecikme (sn)", y: 6, min: 0, max: 300, v: 0 },
            { k: "bak", t: "ack", e: "Bak", y: 7, s: 0, n: 3, v: true, ip: "Hedefe doğru baksın" },
            { k: "takip", t: "ack", e: "Takip", y: 7, s: 1, n: 3, v: false, ip: "Hedef hareket edince onu izlesin" },
            { k: "zemin", t: "ack", e: "Zemin", y: 7, s: 2, n: 3, v: true, ip: "Zemine otursun" },
            { k: "kaybol", t: "ack", e: "Kaybol", y: 8, s: 0, n: 3, v: false, ip: "Hedef ona bakınca duman olup yok olur" },
            { k: "ayak", t: "ack", e: "Adım", y: 8, s: 1, n: 3, v: false, ip: "Hareket ederken ayak sesi çıkarsın" },
            { k: "duman", t: "ack", e: "Duman", y: 8, s: 2, n: 3, v: false, ip: "Etrafında kara duman çıksın" }
        ]
    },
    ses: {
        lw: 138,
        liste: { k: "ses", o: adlar(SESLER), v: "Ayak Sesi (Taş)" },
        yazilar: [
            { k: "ozel", e: "Özel ses kimliği (isteğe bağlı)", y: 176, v: "" }
        ],
        kont: [
            { k: "yon", t: "sec", e: "Yön", y: 0, s: 0, n: 2, o: YONLER, v: Y_ARKA },
            { k: "hareket", t: "sec", e: "Hareket", y: 0, s: 1, n: 2, o: SES_HAREKETLERI, v: HR_SABIT },
            { k: "mesafe", t: "sayi", e: "Mesafe", y: 1, min: 0, max: 60, v: 8 },
            { k: "seviye", t: "sayi", e: "Ses", y: 2, min: 0.1, max: 4, v: 1 },
            { k: "perde", t: "sayi", e: "Perde", y: 3, min: 0.5, max: 2, v: 1 },
            { k: "tekrar", t: "sayi", e: "Tekrar", y: 4, min: 1, max: 60, v: 1, tam: true },
            { k: "aralik", t: "sayi", e: "Aralık (sn)", y: 5, min: 0.1, max: 10, v: 0.5 },
            { k: "gec", t: "sayi", e: "Gecikme (sn)", y: 6, min: 0, max: 300, v: 0 }
        ]
    },
    blok: {
        lw: 138,
        liste: { k: "blok", o: adlar(BLOKLAR), v: "Magma (Lav Görünümü)" },
        yazilar: [
            { k: "ozel", e: "Özel blok (id veya id:meta)", y: 176, v: "" }
        ],
        kont: [
            { k: "sekil", t: "sec", e: "Şekil", y: 0, s: 0, n: 2, o: SEKILLER, v: SK_DUVAR },
            { k: "yon", t: "sec", e: "Yön", y: 0, s: 1, n: 2, o: YONLER, v: Y_ON },
            { k: "mesafe", t: "sayi", e: "Mesafe", y: 1, min: 0, max: 30, v: 3 },
            { k: "genislik", t: "sayi", e: "Genişlik", y: 2, min: 1, max: 15, v: 5, tam: true },
            { k: "yukseklik", t: "sayi", e: "Yükseklik", y: 3, min: 1, max: 10, v: 3, tam: true },
            { k: "sure", t: "sayi", e: "Süre (sn)", y: 4, min: 1, max: 300, v: 20, tam: true },
            { k: "gec", t: "sayi", e: "Gecikme (sn)", y: 5, min: 0, max: 300, v: 0 },
            { k: "ses", t: "ack", e: "Yerleşme sesi", y: 6, s: 0, n: 1, v: true, ip: "Blok belirirken yerleştirme sesi çal" }
        ]
    },
    mesaj: {
        lw: 0,
        kont: [
            { k: "tur", t: "sec", e: "Tür", y: 0, s: 0, n: 2, o: TURLER, v: MT_SOHBET },
            { k: "olum", t: "sec", e: "Ölüm", y: 0, s: 1, n: 2, o: adlar(OLUMLER), v: 0 },
            { k: "isim", t: "yazi", e: "Gönderen", y: 1, v: "Herobrine", max: 24 },
            { k: "mesaj", t: "yazi", e: "Mesaj", y: 2, v: "Arkana bak...", max: 120 },
            { k: "alt", t: "yazi", e: "Alt başlık", y: 3, v: "", max: 80 },
            { k: "sure", t: "sayi", e: "Süre", y: 4, s: 0, n: 2, min: 1, max: 30, v: 3, tam: true },
            { k: "gec", t: "sayi", e: "Gecik.", y: 4, s: 1, n: 2, min: 0, max: 300, v: 0 },
            { k: "hazir", t: "sec", e: "Hazır", y: 5, s: 0, n: 1, o: HAZIR_MESAJLAR, v: 0 },
            { k: "bozuk", t: "ack", e: "Bozuk yazı", y: 6, s: 0, n: 2, v: false, ip: "Bazı kelimeler titreyen bozuk yazıya dönüşsün" },
            { k: "daktilo", t: "ack", e: "Daktilo", y: 6, s: 1, n: 2, v: false, ip: "Başlık ve Action Bar harf harf yazılsın" }
        ]
    },
    ekran: {
        lw: 140,
        liste: { k: "sahne", o: SAHNE_ADLARI, v: "Glitch" },
        acik: { y: 4, h: 80 },
        kont: [
            { k: "metin", t: "yazi", e: "Metin", y: 0, v: "", max: 160, lw: 38 },
            { k: "sure", t: "sayi", e: "Süre (sn)", y: 1, min: 1, max: MAKS_KILIT_SN, v: 4, tam: true },
            { k: "gec", t: "sayi", e: "Gecikme (sn)", y: 2, min: 0, max: 300, v: 0 },
            { k: "kilit", t: "ack", e: "Kaçış kilidi (ESC yok)", y: 3, s: 0, n: 1, v: true, ip: "Açıkken hedef ESC veya düğmeyle çıkamaz; süre dolunca otomatik kapanır" }
        ]
    },
    etki: {
        lw: 140,
        liste: { k: "etki", o: adlar(ETKILER, "ad"), v: "Mide Bulantısı" },
        acik: { y: 3, h: 84 },
        kont: [
            { k: "sure", t: "sayi", e: "Süre (sn)", y: 0, min: 1, max: 300, v: 10, tam: true },
            { k: "seviye", t: "sayi", e: "Seviye", y: 1, min: 1, max: 10, v: 1, tam: true },
            { k: "gec", t: "sayi", e: "Gecikme (sn)", y: 2, min: 0, max: 300, v: 0 }
        ]
    },
    parcacik: {
        lw: 140,
        liste: { k: "parcacik", o: adlar(PARCACIKLAR), v: "Duman" },
        kont: [
            { k: "yon", t: "sec", e: "Yön", y: 0, s: 0, n: 1, o: YONLER, v: Y_ON },
            { k: "mesafe", t: "sayi", e: "Mesafe", y: 1, min: 0, max: 30, v: 3 },
            { k: "yuk", t: "sayi", e: "Yükseklik", y: 2, min: -3, max: 10, v: 1 },
            { k: "adet", t: "sayi", e: "Adet", y: 3, min: 1, max: 400, v: 30, tam: true },
            { k: "yayilim", t: "sayi", e: "Yayılma", y: 4, min: 0, max: 5, v: 0.5 },
            { k: "tekrar", t: "sayi", e: "Tekrar", y: 5, min: 1, max: 40, v: 1, tam: true },
            { k: "gec", t: "sayi", e: "Gecikme (sn)", y: 6, min: 0, max: 300, v: 0 }
        ]
    },
    gosteri: {
        lw: 146,
        liste: { k: "show", o: [], v: "" },
        yazilar: [],
        kont: []
    },
    skin: {
        lw: 138,
        liste: { k: "skinsec", o: ["(boş)"], v: "(boş)" },
        yazilar: [],
        kont: []
    }
};

// Bir sekmenin varsayılan parametre nesnesi
function varsayilanlar(tab)
{
    var sp = SPEC[tab];
    var d = {};

    if (sp.liste) d[sp.liste.k] = sp.liste.v;

    if (sp.yazilar)
    {
        for (var i = 0; i < sp.yazilar.length; i++) d[sp.yazilar[i].k] = sp.yazilar[i].v;
    }

    for (var j = 0; j < sp.kont.length; j++) d[sp.kont[j].k] = sp.kont[j].v;

    if (tab === "gosteri")
    {
        d.kayit_ad = "";
        d.ksec = 0;
    }

    if (tab === "golge") d.picker = "";

    if (tab === "skin")
    {
        d.skin_ad = "";
        d.skin_deger = "";
        d.show_skin = "";
        d.show_dost = "";
    }

    return d;
}

// ---------------------------------------------------
//  GEOMETRİ
// ---------------------------------------------------
// yaw'a göre ileri/sağ vektörü (Minecraft: yaw 0 = +Z, 90 = -X)
function yonVektoru(yaw, ileri, sag)
{
    var r = radyan(yaw);

    return {
        x: (-Math.sin(r) * ileri) + (-Math.cos(r) * sag),
        z: (Math.cos(r) * ileri) + (-Math.sin(r) * sag)
    };
}

// (dx, dz) yönüne bakmak için gereken yaw
function bakisYaw(dx, dz) { return Math.atan2(-dx, dz) * 180 / Math.PI; }

// En yakın ana yön: [x, z]
function kardinal(yaw)
{
    var k = ((Math.round(yaw / 90) % 4) + 4) % 4;

    return [[0, 1], [-1, 0], [0, -1], [1, 0]][k];
}

// Hedefe göre bir nokta bulur. yer=true ise zemine oturtmak mantıklıdır.
function noktaBul(h, yon, mesafe, yuk, i, adet)
{
    var p = h.getPosition();
    var yaw = Number(h.getYaw());
    var px = Number(p.x), py = Number(p.y), pz = Number(p.z);
    var ileri = 0, sag = 0, dy = 0;

    if (yon === Y_ON) ileri = mesafe;
    else if (yon === Y_ARKA) ileri = -mesafe;
    else if (yon === Y_SOL) sag = -mesafe;
    else if (yon === Y_SAG) sag = mesafe;
    else if (yon === Y_UST) dy = mesafe;
    else if (yon === Y_ALT) dy = -mesafe;
    else if (yon === Y_RAST)
    {
        var a = Math.random() * Math.PI * 2;

        ileri = Math.cos(a) * mesafe;
        sag = Math.sin(a) * mesafe;
    }
    else if (yon === Y_BAKIS)
    {
        var look = h.getLook();

        return {
            x: px + Number(look.x) * mesafe,
            y: py + Number(h.getEyeHeight()) + Number(look.y) * mesafe + yuk,
            z: pz + Number(look.z) * mesafe,
            yer: false
        };
    }
    else
    {
        var n = Math.max(1, adet);
        var a2 = (Math.PI * 2 / n) * i;

        ileri = Math.cos(a2) * mesafe;
        sag = Math.sin(a2) * mesafe;
    }

    var v = yonVektoru(yaw, ileri, sag);

    return { x: px + v.x, y: py + dy + yuk, z: pz + v.z, yer: (yon !== Y_UST && yon !== Y_ALT) };
}

// Verilen noktanın altındaki zemini bulur (yoksa aynı y döner)
function zeminY(dunya, x, y, z)
{
    try
    {
        var bx = Math.floor(x), bz = Math.floor(z), by = Math.floor(y);

        for (var k = 2; k >= -8; k--)
        {
            var b = dunya.getBlock(bx, by + k, bz);

            if (!b.isAir() && b.hasCollision(dunya, bx, by + k, bz)) return by + k + 1;
        }
    }
    catch (err) {}

    return y;
}

// ---------------------------------------------------
//  SKİN SİSTEMİ
//  Girdi şunlardan biri olabilir (öncelik sırasıyla):
//   1) Skin kütüphanesindeki ad       2) @hedef   3) @ben
//   4) Çevrimiçi oyuncu adı           5) URL / kaynak yolu (olduğu gibi)
// ---------------------------------------------------
function skinTemizle(s)
{
    s = kirp(s).replace(/["\\\r\n{}]/g, "");

    return s.length > 300 ? s.substring(0, 300) : s;
}

function oyuncuSkin(o)
{
    try
    {
        var s = String(o.getSkin());

        if (s === "" || s === "null" || s === "undefined") return "";

        return skinTemizle(s);
    }
    catch (err)
    {
        return "";
    }
}

// Kütüphane: hazır ayarlar + sunucuda kayıtlı olanlar
function skinKutuphanesi(c)
{
    var m = {};
    var i;

    for (i = 0; i < SKIN_ONAYARLARI.length; i++) m[String(SKIN_ONAYARLARI[i][0])] = String(SKIN_ONAYARLARI[i][1]);

    var kayit = jsonOku(sunucuState(c), K_SKIN, {});

    for (var k in kayit) m[k] = String(kayit[k]);

    return m;
}

function skinAdlari(c)
{
    var m = skinKutuphanesi(c);
    var a = [];

    for (var k in m) a.push(k);

    a.sort(function (x, y) { return kucuk(x) < kucuk(y) ? -1 : (kucuk(x) > kucuk(y) ? 1 : 0); });

    return a;
}

// Girdiyi gerçek skin dizgesine çevirir ("" = skin yok / varsayılan)
function skinCoz(c, h, girdi, derin)
{
    girdi = kirp(girdi);

    if (girdi === "") return "";

    var kut = skinKutuphanesi(c);
    var gl = kucuk(girdi);

    for (var k in kut)
    {
        if (kucuk(k) === gl)
        {
            return derin === true ? skinTemizle(kut[k]) : skinCoz(c, h, kut[k], true);
        }
    }

    if (gl === "@hedef") return h !== null && h !== undefined ? oyuncuSkin(h) : "";

    if (gl === "@ben")
    {
        var ben = c.getSubject();

        return (ben !== null && ben !== undefined) ? oyuncuSkin(ben) : "";
    }

    var o = oyuncuBul(c, girdi);

    if (o !== null)
    {
        var s = oyuncuSkin(o);

        if (s !== "") return s;
    }

    return skinTemizle(girdi);
}

// ---------------------------------------------------
//  MORPH YARDIMCILARI
// ---------------------------------------------------
function klonNbt(skin)
{
    return '{Name:"' + VARSAYILAN_MODEL + '"' + (skin !== "" ? ',Skin:"' + skin + '"' : "") + "}";
}

// Blockbuster model morphlarına skin ekler (başka morphlara dokunmaz)
function nbtSkinEkle(nbt, skin)
{
    if (skin === "" || nbt.indexOf('Name:"blockbuster.') < 0 || nbt.indexOf("Skin:") >= 0) return nbt;

    var i = nbt.lastIndexOf("}");

    if (i < 0) return nbt;

    return nbt.substring(0, i) + ',Skin:"' + skin + '"' + nbt.substring(i);
}

// Oyuncunun GERCEK morph'unu NBT metni olarak alir (morph yoksa oyuncu goruntulu klon)
function gercekMorph(o, skin)
{
    try
    {
        var m = o.getMorph();

        if (m)
        {
            var sm = String(mappet.toNBT(m).stringify());

            if (sm.length > 2 && sm.charAt(0) === "{") return nbtSkinEkle(sm, skin);
        }
    }
    catch (err) {}

    return klonNbt(skin !== "" ? skin : oyuncuSkin(o));
}

function morfNbt(c, h, ad, ozel, skinGirdi, picker)
{
    var nbt = null;
    var skin = skinCoz(c, h, skinGirdi);

    ozel = kirp(ozel);

    for (var i = 0; i < MORFLAR.length; i++)
    {
        if (MORFLAR[i][0] === ad) nbt = MORFLAR[i][1];
    }

    if (nbt === null) nbt = MORFLAR[0][1];

    // Kutuya doğrudan NBT yazıldıysa, listeden seçilene bakmadan onu kullan
    if (ozel.charAt(0) === "{") return nbtSkinEkle(ozel, skin);

    // Blockbuster morph secicisinden secilen morph (listeden once gelir)
    picker = kirp(picker);

    if (picker.charAt(0) === "{") return nbtSkinEkle(picker, skin);

    // Hedefin klonu: hedefin GERCEK morph'u
    if (nbt === "@hedef") return gercekMorph(h, skin);

    if (nbt === "@oyuncu")
    {
        var o = oyuncuBul(c, ozel);

        // Aranan oyuncu çevrimdışıysa hedefin skinini DEĞİL, varsayılan görünümü kullan
        return o !== null ? gercekMorph(o, skin) : klonNbt(skin);
    }

    if (nbt === "@ozel") return nbtSkinEkle(ozel !== "" ? ozel : MORFLAR[0][1], skin);

    return nbtSkinEkle(nbt, skin);
}

var PICKER_BOS_NBT = '{Name:"item"}';   // morph secici bos iken gosterilen yer tutucu (secim sayilmaz)

function pickerBosMu(ms)
{
    try { return ms === String(mappet.toNBT(morfYap(PICKER_BOS_NBT)).stringify()); }
    catch (err) { return false; }
}

function morfYap(nbt)
{
    try { return mappet.createMorph(nbt); }
    catch (err) { return null; }
}

function blokMorf(id, meta)
{
    return morfYap('{Name:"block",Block:"' + id + '",Meta:' + meta + 'b}');
}

// Morph'u SADECE hedef oyuncuya, dünya koordinatında gösterir
function morfGoster(h, morf, tick, x, y, z, yaw, pitch)
{
    h.getWorld().displayMorph(morf, Math.max(1, Math.round(tick)), x, y, z, yaw, pitch, MENZIL, h);
}

function bulAd(dizi, ad)
{
    for (var i = 0; i < dizi.length; i++)
    {
        if (dizi[i].ad === ad) return dizi[i];
    }

    return dizi[0];
}

function tabloBul(tablo, ad)
{
    for (var i = 0; i < tablo.length; i++)
    {
        if (tablo[i][0] === ad) return tablo[i];
    }

    return tablo[0];
}

// Parçacık tipi önbelleği (bir çağrı içinde)
function parcacikTipi(ad)
{
    try { return mappet.getParticleType(ad); }
    catch (err) { return null; }
}

// Hedefe özel parçacık patlaması (hata verirse sessiz geçer)
function parcacikAt(h, ad, x, y, z, adet, dx, dy, dz, hiz)
{
    try
    {
        var tip = parcacikTipi(ad);

        if (tip !== null && tip !== undefined) h.getWorld().spawnParticles(h, tip, true, x, y, z, adet, dx, dy, dz, hiz);
    }
    catch (err) {}
}

// ---------------------------------------------------
//  EFEKT: GÖLGE (sahte varlık / klon / giydirme)
// ---------------------------------------------------
function aktorKonum(h, a, t, sn, hareket)
{
    var pos = h.getPosition();
    var aci = a.aci, mes = a.mes, dy = a.dy;

    if (hareket === HR_YAKLASAN) mes = lerp(a.mes, Math.min(a.mes, 1.6), t);
    else if (hareket === HR_UZAKLASAN) mes = lerp(a.mes, a.mes * 3 + 4, t);
    else if (hareket === HR_DONEN) aci = a.aci + sn * 0.9;
    else if (hareket === HR_TITREYEN)
    {
        mes = a.mes + (Math.random() - 0.5) * 0.4;
        dy = a.dy + (Math.random() - 0.5) * 0.3;
    }

    return {
        x: Number(pos.x) + Math.cos(aci) * mes,
        y: Number(pos.y) + dy,
        z: Number(pos.z) + Math.sin(aci) * mes,
        yer: a.yer
    };
}

function yap_golge(c, h, p)
{
    var ad = String(h.getName());
    var nbt = morfNbt(c, h, p.morf, p.nbt, p.skin, p.picker);
    var morf = morfYap(nbt);

    if (morf === null) return S + "cMorph oluşturulamadı: " + kisalt(nbt, 36);

    var sureTick = Math.max(2, Math.round(say(p.sure, 15) * 20));
    var yuk = say(p.yuk, 0);
    var skinNot = (kirp(p.skin) !== "" && nbt.indexOf("Skin:") < 0) ? " (bu morphta skin yok)" : "";

    // Konak: başka bir oyuncunun üstüne, sadece hedefin gözüne görünen morph giydir
    var hostAd = kirp(p.host);

    if (hostAd !== "")
    {
        var host = oyuncuBul(c, hostAd);

        if (host === null) return S + "cKonak oyuncu çevrimdışı: " + hostAd;

        host.displayMorph(morf, sureTick, 0, yuk, 0, 0, 0, true, h);

        return "Giydirildi: " + host.getName() + " üstünde (" + ad + " görüyor)" + skinNot;
    }

    var adet = sinirla(Math.round(say(p.adet, 1)), 1, MAKS_ADET);
    var yon = Math.round(say(p.yon, Y_ARKA));
    var mesafe = say(p.mesafe, 6);
    var hareket = Math.round(say(p.hareket, HR_SABIT));

    if (hareket === HR_YOKOL) mesafe = YOKOL_MESAFE;

    var hiz = sinirla(say(p.hiz, 3), 0.5, 12);
    var bak = p.bak !== false;
    var zemin = p.zemin !== false;
    var takip = p.takip === true;
    var kaybol = p.kaybol === true;
    var ayak = p.ayak === true;
    var duman = p.duman === true;
    var pos = h.getPosition();
    var aktorler = [];

    for (var i = 0; i < adet; i++)
    {
        var n0 = noktaBul(h, yon, mesafe, yuk, i, adet);
        var dx = n0.x - Number(pos.x), dz = n0.z - Number(pos.z);
        var mes = Math.sqrt(dx * dx + dz * dz);

        aktorler.push({
            aci: Math.atan2(dz, dx),
            mes: mes,
            mes0: Math.max(2, mes),
            dy: n0.y - Number(pos.y),
            yer: n0.yer,
            rast: Math.random() * 360,
            olu: false,
            bt: 0
        });
    }

    // Tek adım: tüm aktörleri günceller, kaç tanesinin hâlâ görünür olduğunu döndürür
    var goster = function (hh, tick, t, sn, no)
    {
        var dunya = hh.getWorld();
        var tp = hh.getPosition();
        var tx = Number(tp.x), ty = Number(tp.y), tz = Number(tp.z);
        var look = hh.getLook();
        var lx = Number(look.x), ly = Number(look.y), lz = Number(look.z);
        var ln = Math.sqrt(lx * lx + lz * lz);
        var canli = 0;
        var ilk = true;

        for (var k = 0; k < aktorler.length; k++)
        {
            var a = aktorler[k];

            if (a.olu) continue;

            var q;

            if (hareket === HR_KOVALAYAN)
            {
                if (a.ax === undefined)
                {
                    a.ax = tx + Math.cos(a.aci) * a.mes;
                    a.az = tz + Math.sin(a.aci) * a.mes;
                }

                var ddx = tx - a.ax, ddz = tz - a.az;
                var dd = Math.sqrt(ddx * ddx + ddz * ddz);

                if (dd > 1.4)
                {
                    var m = Math.min(hiz * 0.15, dd - 1.4);

                    a.ax += ddx / dd * m;
                    a.az += ddz / dd * m;
                }

                q = { x: a.ax, y: ty + a.dy, z: a.az, yer: a.yer };
            }
            else if (hareket === HR_YOKOL)
            {
                // Dünyada SABİT bir noktada, hedeften saklanmış (sırtı dönük) bekler.
                // Hedef ~3-4 adım yaklaşınca duman olup yok olur.
                if (a.ax === undefined)
                {
                    a.ax = tx + Math.cos(a.aci) * a.mes;
                    a.az = tz + Math.sin(a.aci) * a.mes;
                    a.d0 = a.mes;
                }

                var ex = tx - a.ax, ez = tz - a.az;
                var ed = Math.sqrt(ex * ex + ez * ez);

                if (sn > 0.4 && ed <= Math.max(1.5, a.d0 - YOKOL_ADIM))
                {
                    a.olu = true;

                    var yy = (zemin && a.yer) ? zeminY(dunya, a.ax, ty + a.dy, a.az) : ty + a.dy;

                    parcacikAt(hh, "largesmoke", a.ax, yy + 1, a.az, 30, 0.3, 0.8, 0.3, 0.03);

                    try { hh.playSound("entity.endermen.teleport", a.ax, yy, a.az, 1, 0.8); } catch (e3) {}

                    continue;
                }

                q = { x: a.ax, y: ty + a.dy, z: a.az, yer: a.yer };
            }
            else if (hareket === HR_ISINLANAN)
            {
                if (sn >= a.bt)
                {
                    a.bt = sn + 0.8 + Math.random() * 1.4;
                    a.aci = Math.random() * Math.PI * 2;
                    a.mes = sinirla(a.mes0 * (0.6 + Math.random() * 0.8), 2, 60);
                }

                q = aktorKonum(hh, a, 0, sn, HR_SABIT);
            }
            else
            {
                q = aktorKonum(hh, a, t, sn, hareket);
            }

            var y = q.y;

            if (zemin && q.yer) y = zeminY(dunya, q.x, ty + a.dy, q.z);

            // Hedef ona bakınca duman olup yok olur
            if (kaybol && sn > 0.6 && ln > 0.01 && Math.abs(ly) < 0.8)
            {
                var vx = q.x - tx, vz = q.z - tz;
                var L = Math.sqrt(vx * vx + vz * vz);

                if (L > 0.5 && L < 48 && (vx * lx + vz * lz) / (L * ln) > 0.86)
                {
                    a.olu = true;
                    parcacikAt(hh, "largesmoke", q.x, y + 1, q.z, 30, 0.3, 0.8, 0.3, 0.03);

                    try { hh.playSound("entity.endermen.teleport", q.x, y, q.z, 1, 0.8); } catch (e1) {}

                    continue;
                }
            }

            var yaw = bak ? bakisYaw(tx - q.x, tz - q.z) : a.rast;

            if (hareket === HR_YOKOL) yaw = bakisYaw(q.x - tx, q.z - tz);   // sırtı hedefe dönük (saklanmış)

            morfGoster(hh, morf, tick, q.x, y, q.z, yaw, 0);
            canli++;

            if (duman && no % 3 === 0) parcacikAt(hh, "largesmoke", q.x, y + 1, q.z, 2, 0.25, 0.7, 0.25, 0.01);

            if (ayak && ilk && no % 3 === 0 && (hareket === HR_YAKLASAN || hareket === HR_KOVALAYAN || hareket === HR_DONEN))
            {
                try { hh.playSound("block.stone.step", q.x, y, q.z, 0.8, 0.85 + Math.random() * 0.3); } catch (e2) {}
            }

            ilk = false;
        }

        return canli;
    };

    var statik = (hareket === HR_SABIT && !takip && !kaybol && !ayak && !duman);

    if (statik)
    {
        goster(h, sureTick, 0, 0, 0);
    }
    else
    {
        var adim = 3;
        var adimSayisi = Math.max(1, Math.ceil(sureTick / adim));

        dongu(c, ad, adim, adimSayisi, function (i, e, hh)
        {
            var t = adimSayisi > 1 ? i / (adimSayisi - 1) : 0;

            return goster(hh, adim + 1, t, (i * adim) / 20, i) > 0;
        });
    }

    return "Gölge çağrıldı → " + ad + skinNot;
}

// ---------------------------------------------------
//  EFEKT: SES
// ---------------------------------------------------
function yap_ses(c, h, p)
{
    var ad = String(h.getName());
    var ozel = kirp(p.ozel);
    var id = ozel !== "" ? ozel : tabloBul(SESLER, p.ses)[1];
    var kalp = (id === "@kalp");
    var tekrar = sinirla(Math.round(say(p.tekrar, 1)), 1, 60);
    var aralik = Math.max(1, Math.round(say(p.aralik, 0.5) * 20));
    var yon = Math.round(say(p.yon, Y_ARKA));
    var hareket = Math.round(say(p.hareket, HR_SABIT));
    var mesafe = kalp ? 0 : say(p.mesafe, 8);
    var seviye = sinirla(say(p.seviye, 1), 0.1, 4);
    var perde = sinirla(say(p.perde, 1), 0.5, 2);
    var n0 = noktaBul(h, yon, mesafe, 0, 0, 1);
    var pos = h.getPosition();
    var dx = n0.x - Number(pos.x), dz = n0.z - Number(pos.z);
    var aci0 = Math.atan2(dz, dx);
    var mes0 = Math.sqrt(dx * dx + dz * dz);
    var dy = n0.y - Number(pos.y);
    var yEk = n0.yer ? 0.2 : 0.6;

    dongu(c, ad, aralik, tekrar, function (i, e, hh)
    {
        var t = tekrar > 1 ? i / (tekrar - 1) : 0;
        var pp = hh.getPosition();

        if (kalp)
        {
            hh.playSound("block.note.basedrum", Number(pp.x), Number(pp.y) + 1, Number(pp.z), seviye, sinirla(0.6 * perde, 0.5, 2));

            sonra(e, 5, function (e2)
            {
                var h2 = oyuncuBul(e2, ad);

                if (h2 === null) return;

                var p2 = h2.getPosition();

                h2.playSound("block.note.basedrum", Number(p2.x), Number(p2.y) + 1, Number(p2.z), seviye * 0.8, sinirla(0.5 * perde, 0.5, 2));
            });

            return true;
        }

        var aci = aci0, mes = mes0;

        if (hareket === HR_YAKLASAN) mes = lerp(mes0, 1.2, t);
        else if (hareket === HR_UZAKLASAN) mes = lerp(mes0, mes0 * 2.5 + 4, t);
        else if (hareket === HR_DONEN) aci = aci0 + t * Math.PI * 2;

        hh.playSound(id, Number(pp.x) + Math.cos(aci) * mes, Number(pp.y) + dy + yEk, Number(pp.z) + Math.sin(aci) * mes, seviye, perde);

        return true;
    });

    return "Ses → " + ad + " (" + kisalt(kalp ? "kalp atışı" : id, 24) + ")";
}

// ---------------------------------------------------
//  EFEKT: SAHTE BLOKLAR
// ---------------------------------------------------
function blokTanim(ad, ozel)
{
    ozel = kirp(ozel);

    if (ozel !== "")
    {
        var parca = ozel.split(":");
        var meta = 0;

        if (parca.length >= 2 && /^\d+$/.test(parca[parca.length - 1]))
        {
            meta = parseInt(parca[parca.length - 1], 10);
            parca.pop();
        }

        var id = parca.join(":").replace(/[^a-zA-Z0-9_:\.]/g, "");

        if (id.indexOf(":") < 0) id = "minecraft:" + id;

        return [id, meta];
    }

    var t = tabloBul(BLOKLAR, ad);

    return [t[1], t[2]];
}

function sekilHucreleri(sekil, gen, yuk, dirx, dirz)
{
    var liste = [];
    var yar = Math.floor(gen / 2);
    var lx = -dirz, lz = dirx;
    var i, j, k, o;

    if (sekil === SK_TEK)
    {
        liste.push([0, 0, 0]);
    }
    else if (sekil === SK_DUVAR)
    {
        for (i = 0; i < gen; i++)
        {
            o = i - yar;

            for (j = 0; j < yuk; j++) liste.push([lx * o, j, lz * o]);
        }
    }
    else if (sekil === SK_ZEMIN)
    {
        for (i = -yar; i <= yar; i++)
        {
            for (k = -yar; k <= yar; k++) liste.push([i, -1, k]);
        }
    }
    else if (sekil === SK_ODA)
    {
        for (i = -yar; i <= yar; i++)
        {
            for (k = -yar; k <= yar; k++)
            {
                for (j = -1; j <= yuk; j++)
                {
                    var kenar = (Math.abs(i) === yar || Math.abs(k) === yar);

                    if (kenar || j === -1 || j === yuk) liste.push([i, j, k]);
                }
            }
        }
    }
    else if (sekil === SK_SUTUN)
    {
        for (j = 0; j < yuk; j++) liste.push([0, j, 0]);
    }
    else
    {
        for (i = -yar; i <= yar; i++)
        {
            for (k = -yar; k <= yar; k++)
            {
                if (Math.abs(i) === yar || Math.abs(k) === yar)
                {
                    for (j = 0; j < yuk; j++) liste.push([i, j, k]);
                }
            }
        }
    }

    return liste;
}

function yap_blok(c, h, p)
{
    var ad = String(h.getName());
    var tanim = blokTanim(p.blok, p.ozel);
    var morf = blokMorf(tanim[0], tanim[1]);

    if (morf === null) return S + "cBlok morph'u oluşturulamadı: " + tanim[0];

    var sekil = Math.round(say(p.sekil, SK_DUVAR));
    var yon = Math.round(say(p.yon, Y_ON));
    var mesafe = Math.round(say(p.mesafe, 3));
    var gen = sinirla(Math.round(say(p.genislik, 5)), 1, 15);
    var yuk = sinirla(Math.round(say(p.yukseklik, 3)), 1, 10);
    var sureTick = Math.max(2, Math.round(say(p.sure, 20) * 20));
    var pos = h.getPosition();
    var f = kardinal(Number(h.getYaw()));
    var r = [-f[1], f[0]];
    var dir = f;

    if (yon === Y_ARKA) dir = [-f[0], -f[1]];
    else if (yon === Y_SOL) dir = [-r[0], -r[1]];
    else if (yon === Y_SAG) dir = r;
    else if (yon === Y_RAST) dir = rastgeleSec([f, [-f[0], -f[1]], r, [-r[0], -r[1]]]);

    var bx = Math.floor(Number(pos.x)) + dir[0] * mesafe;
    var by = Math.floor(Number(pos.y));
    var bz = Math.floor(Number(pos.z)) + dir[1] * mesafe;

    if (yon === Y_UST) { bx = Math.floor(Number(pos.x)); bz = Math.floor(Number(pos.z)); by += mesafe; }
    else if (yon === Y_ALT) { bx = Math.floor(Number(pos.x)); bz = Math.floor(Number(pos.z)); by -= mesafe; }
    else if (yon === Y_BAKIS)
    {
        var look = h.getLook();

        bx = Math.floor(Number(pos.x) + Number(look.x) * mesafe);
        by = Math.floor(Number(pos.y) + Number(h.getEyeHeight()) + Number(look.y) * mesafe);
        bz = Math.floor(Number(pos.z) + Number(look.z) * mesafe);
    }

    var hucreler = sekilHucreleri(sekil, gen, yuk, dir[0], dir[1]);
    var adet = Math.min(hucreler.length, MAKS_BLOK);
    var yEk = (sekil === SK_ZEMIN) ? 0.015 : 0;

    for (var i = 0; i < adet; i++)
    {
        var q = hucreler[i];

        morfGoster(h, morf, sureTick, bx + q[0] + BLOK_OFS_X, by + q[1] + BLOK_OFS_Y + yEk, bz + q[2] + BLOK_OFS_Z, 0, 0);
    }

    if (p.ses !== false)
    {
        try { h.playSound("block.stone.place", bx + 0.5, by + 0.5, bz + 0.5, 1, 0.9); } catch (err) {}
    }

    return "Sahte blok (" + adet + ") → " + ad;
}

// ---------------------------------------------------
//  EFEKT: MESAJ
// ---------------------------------------------------
function bozukla(s)
{
    var k = String(s).split(" ");

    for (var i = 0; i < k.length; i++)
    {
        if (Math.random() < 0.4) k[i] = S + "k" + k[i] + S + "r";
    }

    return k.join(" ");
}

function yap_mesaj(c, h, p)
{
    var ad = String(h.getName());
    var tur = Math.round(say(p.tur, MT_SOHBET));
    var isim = kirp(p.isim) !== "" ? kirp(p.isim) : "Herobrine";
    var metin = String(p.mesaj === undefined ? "" : p.mesaj);
    var alt = String(p.alt === undefined ? "" : p.alt);
    var sure = Math.max(1, Math.round(say(p.sure, 3) * 20));

    if (p.bozuk === true)
    {
        metin = bozukla(metin);
        alt = bozukla(alt);
    }

    // Daktilo: başlık ve action bar harf harf yazılır
    if (p.daktilo === true && (tur === MT_BASLIK || tur === MT_ACTIONBAR) && metin.length > 0)
    {
        var harf = metin.length;

        if (tur === MT_BASLIK)
        {
            h.sendTitleDurations(0, sure + harf * 2 + 20, 20);
            h.sendSubtitle(alt);
        }

        dongu(c, ad, 2, harf + 1, function (i, e, hh)
        {
            var parca = metin.substring(0, Math.max(1, i));

            if (tur === MT_BASLIK) hh.sendTitle(parca);
            else hh.sendActionBar(parca);

            return true;
        });

        return "Mesaj (" + TURLER[tur] + ", daktilo) → " + ad;
    }

    if (tur === MT_SOHBET)
    {
        h.send("<" + isim + "> " + metin);
    }
    else if (tur === MT_FISILTI)
    {
        h.send(S + "7" + S + "o" + isim + T(" sana fısıldıyor: ", " whispers to you: ") + metin);
    }
    else if (tur === MT_GIRDI)
    {
        h.send(S + "e" + isim + " " + T("oyuna katıldı", "joined the game"));
    }
    else if (tur === MT_CIKTI)
    {
        h.send(S + "e" + isim + " " + T("oyundan ayrıldı", "left the game"));
    }
    else if (tur === MT_OLUM)
    {
        var o = OLUMLER[Math.round(sinirla(say(p.olum, 0), 0, OLUMLER.length - 1))];

        h.send(T(o[1], o[2]).replace("{p}", isim));
    }
    else if (tur === MT_SISTEM)
    {
        h.send(S + "d[" + isim + "] " + S + "f" + metin);
    }
    else if (tur === MT_BASLIK)
    {
        h.sendTitleDurations(10, sure, 20);
        h.sendSubtitle(alt);
        h.sendTitle(metin);
    }
    else if (tur === MT_ACTIONBAR)
    {
        h.sendActionBar(metin);
    }
    else
    {
        h.send(S + "c" + S + "l" + metin);
    }

    return "Mesaj (" + TURLER[tur] + ") → " + ad;
}

// ---------------------------------------------------
//  EFEKT: ETKİ (iksir / kilit / sarsıntı / bakış)
//  Etkiler süre boyunca korunur: iksirler yenilenir, kilitler süre
//  bitince (veya DURDUR ile) kalkar.
// ---------------------------------------------------
function iksirVer(h, ad, tick, amp)
{
    try
    {
        var pt = mappet.getPotion(ad);

        if (pt) h.applyPotion(pt, Math.round(tick), Math.round(amp), false);
    }
    catch (err) {}
}

// İksiri verir ve süre boyunca her saniye kontrol edip (süt vb. ile silindiyse) yeniler
function iksirSurdur(c, h, ad, sureTick, amp)
{
    var oyuncuAd = String(h.getName());
    var bitis = simdi() + sureTick * 50;

    iksirVer(h, ad, sureTick, amp);

    var adimlar = Math.floor(sureTick / 20);

    if (adimlar < 1) return;

    dongu(c, oyuncuAd, 20, adimlar + 1, function (i, e, hh)
    {
        if (i === 0) return true;

        var kalan = Math.round((bitis - simdi()) / 50);

        if (kalan <= 0) return false;

        try
        {
            var pt = mappet.getPotion(ad);

            if (pt && !hh.hasPotion(pt)) hh.applyPotion(pt, kalan, Math.round(amp), false);
        }
        catch (err) {}

        return true;
    });
}

function kilitUygula(h, konum, kamera)
{
    h.getStates().setNumber(K_DONMA, 1);

    if (konum)
    {
        var p = h.getPosition();

        h.lockPosition(Number(p.x), Number(p.y), Number(p.z));
    }

    if (kamera)
    {
        var r = h.getRotations();

        h.lockRotation(Number(r.y), Number(r.x), Number(r.z));
    }
}

// Sadece bizim uyguladığımız kilitleri kaldırır
function kilitKaldir(h)
{
    try
    {
        var st = h.getStates();

        if (Number(st.getNumber(K_DONMA)) !== 1) return;

        h.unlockPosition();
        h.unlockRotation();
        st.setNumber(K_DONMA, 0);
    }
    catch (err) {}
}

function yap_etki(c, h, p)
{
    var ad = String(h.getName());
    var e = bulAd(ETKILER, p.etki);
    var sureTick = Math.max(2, Math.round(say(p.sure, 10) * 20));
    var sev = Math.max(1, Math.round(say(p.seviye, 1)));

    if (e.pot)
    {
        iksirSurdur(c, h, e.pot, sureTick, sev - 1);
    }
    else if (e.ozel === "don" || e.ozel === "don_h" || e.ozel === "kamera")
    {
        var kilitTick = Math.min(sureTick, MAKS_KILIT_SN * 20);
        var st = h.getStates();
        var no = Number(st.getNumber("korku_donma_no")) + 1;

        st.setNumber("korku_donma_no", no);
        kilitUygula(h, e.ozel !== "kamera", e.ozel !== "don_h");

        // Süre dolunca kilidi kaldır (DURDUR'dan bağımsız çalışır; takılı kalmayı önler)
        sonra(c, kilitTick, function (ev)
        {
            var hh = oyuncuBul(ev, ad);

            if (hh !== null && Number(hh.getStates().getNumber("korku_donma_no")) === no) kilitKaldir(hh);
        });
    }
    else if (e.ozel === "titre")
    {
        var adimlar = Math.max(1, Math.round(sureTick / 2));

        dongu(c, ad, 2, adimlar, function (i, ev, hh)
        {
            try
            {
                hh.addMotion((Math.random() - 0.5) * 0.06 * sev, 0, (Math.random() - 0.5) * 0.06 * sev);
                hh.setRotations(
                    Number(hh.getPitch()) + (Math.random() - 0.5) * 2.4 * sev,
                    Number(hh.getYaw()) + (Math.random() - 0.5) * 3 * sev,
                    Number(hh.getYawHead()) + (Math.random() - 0.5) * 3 * sev
                );
            }
            catch (err) {}

            return true;
        });
    }
    else if (e.ozel === "cevir")
    {
        h.setRotations(Number(h.getPitch()), Number(h.getYaw()) + 180, Number(h.getYawHead()) + 180);
    }
    else if (e.ozel === "it")
    {
        var l = h.getLook();

        h.addMotion(-Number(l.x) * 0.5 * sev, 0.25, -Number(l.z) * 0.5 * sev);
    }
    else if (e.ozel === "panik")
    {
        iksirSurdur(c, h, "speed", sureTick, sev);
        iksirSurdur(c, h, "nausea", sureTick, 0);
    }

    return "Etki (" + e.ad + ") → " + ad;
}

// ---------------------------------------------------
//  EFEKT: PARÇACIK
// ---------------------------------------------------
function yap_parcacik(c, h, p)
{
    var ad = String(h.getName());
    var t = tabloBul(PARCACIKLAR, p.parcacik);
    var tip = parcacikTipi(t[1]);

    if (tip === null || tip === undefined) return S + "cParçacık bulunamadı: " + t[1];

    var yon = Math.round(say(p.yon, Y_ON));
    var mesafe = say(p.mesafe, 3);
    var yuk = say(p.yuk, 1);
    var adet = sinirla(Math.round(say(p.adet, 30)), 1, 400);
    var yayilim = say(p.yayilim, 0.5);
    var tekrar = sinirla(Math.round(say(p.tekrar, 1)), 1, 40);
    var korku = (t[1] === "mobappearance");

    dongu(c, ad, 10, tekrar, function (i, e, hh)
    {
        var n = noktaBul(hh, yon, mesafe, yuk, 0, 1);
        var dunya = hh.getWorld();

        if (korku)
        {
            var pp = hh.getPosition();

            dunya.spawnParticles(hh, tip, true, Number(pp.x), Number(pp.y) + 1, Number(pp.z), 1, 0, 0, 0, 0);
            hh.playSound("entity.elder_guardian.curse", Number(pp.x), Number(pp.y) + 1, Number(pp.z), 1, 1);
        }
        else
        {
            dunya.spawnParticles(hh, tip, true, n.x, n.y, n.z, adet, yayilim, yayilim, yayilim, t[2]);
        }

        return true;
    });

    return "Parçacık (" + t[0] + ") → " + ad;
}

// ---------------------------------------------------
//  EYLEM YÖNETİMİ
// ---------------------------------------------------
function tamamla(ey)
{
    var d = varsayilanlar(ey.t);
    var p = ey.p || {};

    for (var k in d)
    {
        if (p[k] === undefined) p[k] = d[k];
    }

    return { t: ey.t, p: p };
}

function eylemYurut(c, hedefAd, ey)
{
    var h = oyuncuBul(c, hedefAd);

    if (h === null) return S + "cHedef çevrimdışı: " + hedefAd;

    etkiliKaydet(c, String(h.getName()));

    var t = ey.t, p = ey.p;

    if (t === "golge") return yap_golge(c, h, p);
    if (t === "ses") return yap_ses(c, h, p);
    if (t === "blok") return yap_blok(c, h, p);
    if (t === "mesaj") return yap_mesaj(c, h, p);
    if (t === "ekran") return yap_ekran(c, h, p);
    if (t === "etki") return yap_etki(c, h, p);
    if (t === "parcacik") return yap_parcacik(c, h, p);

    return S + "cBilinmeyen eylem: " + t;
}

// Bir eylemi, belirli tick sonra tüm hedefler için çalıştırır
function zamanla(c, tick, hedefler, ey, sonuclar)
{
    var hemen = (Math.round(tick) <= 0);

    sonra(c, tick, function (e)
    {
        for (var k = 0; k < hedefler.length; k++)
        {
            try
            {
                var r = eylemYurut(e, hedefler[k], ey);

                // Yalnızca hemen çalışan eylemlerin sonucu durum satırına yansıtılabilir
                if (hemen && sonuclar !== undefined) sonuclar.push(String(r));
            }
            catch (err)
            {
                hataBildir(e, "eylem:" + ey.t, err);
            }
        }
    });
}

// Eylem listesini zaman çizelgesi olarak oynatır.
// Her eylemin "gec" değeri, bir önceki eylemden sonraki bekleme süresidir (sn).
// Dönüş: toplam süre (sn)
function listeCalistir(c, hedefler, eylemler, sonuclar)
{
    var t = 0;

    for (var i = 0; i < eylemler.length; i++)
    {
        var ey = tamamla(eylemler[i]);

        t += Math.round(say(ey.p.gec, 0) * 20);
        zamanla(c, t, hedefler, ey, sonuclar);
    }

    return t / 20;
}

// Sonuç listesindeki ilk hata mesajını (kırmızı ile başlayan) döndürür, yoksa null
function ilkHata(sonuclar)
{
    for (var i = 0; i < sonuclar.length; i++)
    {
        if (sonuclar[i].indexOf(S + "c") === 0) return sonuclar[i];
    }

    return null;
}

function ozetle(ey)
{
    var p = ey.p || {};
    var t = ey.t;
    var s = "";

    if (t === "golge") s = "Gölge: " + (kirp(p.host) !== "" ? "giydir " + kirp(p.host) : p.morf) + (kirp(p.skin) !== "" ? " [" + kisalt(kirp(p.skin), 12) + "]" : "");
    else if (t === "ses") s = "Ses: " + (kirp(p.ozel) !== "" ? kirp(p.ozel) : p.ses);
    else if (t === "blok") s = "Blok: " + p.blok + " " + SEKILLER[Math.round(say(p.sekil, 0))];
    else if (t === "mesaj") s = "Mesaj: " + TURLER[Math.round(say(p.tur, 0))] + " " + p.mesaj;
    else if (t === "ekran") s = "Ekran: " + p.sahne;
    else if (t === "etki") s = "Etki: " + p.etki;
    else if (t === "parcacik") s = "Parçacık: " + p.parcacik;
    else s = t;

    return s;
}

// ---------------------------------------------------
//  EKRAN SAHNELERİ (hedefin ekranında açılan sahte arayüzler)
//  Her sahne, kare kare yeniden açılan bir UI olarak çizilir.
//  KAÇIŞ KİLİDİ açıkken UI "kapatılamaz" olarak açılır: ESC ve düğmeler
//  işe yaramaz, sahne tam olarak belirlenen süre sonunda kendiliğinden kapanır.
// ---------------------------------------------------
function rng(tohum)
{
    var s = Math.floor(tohum) % 2147483647;

    if (s <= 0) s += 2147483646;

    return function ()
    {
        s = (s * 16807) % 2147483647;

        return (s - 1) / 2147483646;
    };
}

// Tüm ekranı kaplayan grafik katmanı
function tamGrafik(ui)
{
    var g = ui.graphics();

    g.rx(0).ry(0).rw(1).rh(1);

    return g;
}

function metinSatirlari(metin, varsayilan)
{
    var m = kirp(metin);
    var parcalar = (m === "" ? varsayilan : m).split("|");
    var sonuc = [];

    for (var i = 0; i < parcalar.length; i++)
    {
        var t = uiMetin(kirp(parcalar[i]));

        if (t !== "") sonuc.push(t);
    }

    return sonuc.length > 0 ? sonuc : [uiMetin(varsayilan)];
}

function ortaEtiket(ui, metin, dy, renk, genislik)
{
    var l = ui.label(metin);

    l.rx(0.5).ry(0.5, Math.round(dy)).wh(genislik || 400, 12).anchor(0.5, 0.5);
    l.labelAnchor(0.5, 0.5);
    l.color(renk);

    return l;
}

// Piksel çizim: harf -> renk paleti
function pikselCiz(g, satirlar, pal, ox, oy, s)
{
    for (var r = 0; r < satirlar.length; r++)
    {
        var row = satirlar[r];
        var x = 0;

        while (x < row.length)
        {
            var ch = row.charAt(x);

            if (ch === "." || pal[ch] === undefined)
            {
                x++;
                continue;
            }

            var x2 = x;

            while (x2 < row.length && row.charAt(x2) === ch) x2++;

            g.rect(ox + x * s, oy + r * s, (x2 - x) * s, s, pal[ch]);
            x = x2;
        }
    }
}

// --- Kanlı ekran: kalp atışı gibi nabız tutan kızıl karartı
function sahne_kan(ui, i, n, tohum, metin)
{
    var guc = (i % 2 === 0) ? 1 : 0.55;
    var a = Math.round(0xDD * guc);
    var kirmizi = 0x8B0000;

    tamGrafik(ui).rect(argb(Math.round(0x38 * guc), 0x700000));

    var ust = ui.graphics();
    ust.rx(0).ry(0).rw(1).h(110);
    ust.gradient(argb(a, kirmizi), argb(0, kirmizi));

    var alt = ui.graphics();
    alt.rx(0).ry(1, -110).rw(1).h(110);
    alt.gradient(argb(0, kirmizi), argb(a, kirmizi));

    var sol = ui.graphics();
    sol.rx(0).ry(0).w(110).rh(1);
    sol.gradient(argb(a, kirmizi), argb(0, kirmizi), true);

    var sag = ui.graphics();
    sag.rx(1, -110).ry(0).w(110).rh(1);
    sag.gradient(argb(0, kirmizi), argb(a, kirmizi), true);
}

// --- Glitch: renkli bozulma, tarama çizgileri, bozuk yazılar
function sahne_glitch(ui, i, n, tohum, metin)
{
    var r = rng(tohum + i * 977);
    var renkler = [0x00FFFF, 0xFF00FF, 0xFFFFFF, 0xFF2040, 0x40FF80];
    var k;

    if (r() < 0.55) tamGrafik(ui).rect(argb(Math.round(30 + r() * 50), renkler[Math.floor(r() * 2)]));

    for (k = 0; k < 14; k++)
    {
        var g = ui.graphics();

        g.rx(r()).ry(r()).wh(Math.round(10 + r() * 150), Math.round(2 + r() * 14));
        g.rect(argb(Math.round(90 + r() * 110), renkler[Math.floor(r() * renkler.length)]));
    }

    for (k = 0; k < 5; k++)
    {
        var sc = ui.graphics();

        sc.rx(0).ry(r()).rw(1).h(Math.round(1 + r() * 3));
        sc.rect(argb(Math.round(70 + r() * 90), renkler[Math.floor(r() * renkler.length)]));
    }

    var bozuk = ["#@!%&*?", "01101001", "NULL NULL", "X_X_X_X", "REALITY.EXE", "??????"];

    for (k = 0; k < 4; k++)
    {
        var l = ui.label(S + "k" + bozuk[Math.floor(r() * bozuk.length)] + S + "r " + bozuk[Math.floor(r() * bozuk.length)]);

        l.rx(r()).ry(r()).wh(130, 12);
        l.color(renkler[Math.floor(r() * renkler.length)]);
    }
}

// --- Karanlık fısıltı: ekran kararır, satırlar tek tek belirir
function sahne_karanlik(ui, i, n, tohum, metin)
{
    var satirlar = metinSatirlari(metin, "Gerçek değil...|Hepsi sahte.|Etrafına bak.|Kimse yok.");

    tamGrafik(ui).rect(argb(0xF2, 0x000000));

    for (var j = 0; j < satirlar.length && j <= i; j++)
    {
        var yeni = (j === i);

        ortaEtiket(ui, (yeni ? S + "f" : S + "8") + satirlar[j], (j - (satirlar.length - 1) / 2) * 18, 0xFFFFFF, 420);
    }
}

// --- Gözler: karanlıkta bir bir açılan kızıl gözler
function sahne_gozler(ui, i, n, tohum, metin)
{
    var adet = Math.min(n - 1, i + 1);
    var r = rng(tohum);

    tamGrafik(ui).rect(argb(0xE0, 0x000000));

    for (var k = 0; k < adet; k++)
    {
        var g = ui.graphics();

        g.rx(0.06 + r() * 0.88).ry(0.1 + r() * 0.8).wh(40, 26);
        g.shadow(10, 8, 20, 10, argb(0x77, 0xFF0000), argb(0, 0xFF0000), 6);
        g.rect(13, 11, 5, 3, argb(0xFF, 0xFF3030));
        g.rect(22, 11, 5, 3, argb(0xFF, 0xFF3030));
    }
}

// --- Büyük göz: karanlıkta ekranın ortasında yavaşça açılan, göz kırpan dev göz
function sahne_buyukgoz(ui, i, n, tohum, metin)
{
    var s = 12;
    var cw = 13 * s, ch = 7 * s;
    var ac = Math.min(1, (i + 1) / 6);

    if (i >= 9 && i % 15 === 0) ac = 0.12;      // göz kırpma

    tamGrafik(ui).rect(argb(0xF2, 0x000000));

    var g = ui.graphics();

    g.rx(0.5).ry(0.5).wh(cw + 60, ch + 60).anchor(0.5, 0.5);
    g.shadow(30, 30, cw, ch, argb(0x77, 0xFF0000), argb(0, 0xFF0000), 26);

    pikselCiz(g, [
        "....BBBBB....",
        "..BBWWWWWBB..",
        ".BWWWYYYWWWB.",
        "BWWWYYKYYWWWB",
        ".BWWWYYYWWWB.",
        "..BBWWWWWBB..",
        "....BBBBB...."
    ], { B: argb(0xFF, 0x3A0000), W: argb(0xFF, 0xFFD6D6), Y: argb(0xFF, 0xFF2A2A), K: argb(0xFF, 0x000000) }, 30, 30, s);

    // göz kapakları
    var lid = Math.round((1 - ac) * 3.6 * s);

    if (lid > 0)
    {
        g.rect(30, 30, cw, lid, argb(0xFF, 0x000000));
        g.rect(30, 30 + ch - lid, cw, lid, argb(0xFF, 0x000000));
    }
}

// --- Fener karanlığı: görüş alanı gittikçe daralan titrek bir daire
function sahne_fener(ui, i, n, tohum, metin)
{
    var p = Math.min(1, i / Math.max(1, n * 0.8));
    var r = Math.round(lerp(120, 34, p) + (rng(tohum + i * 31)() - 0.5) * 8);
    var siyah = argb(0xFA, 0x000000);

    var ust = ui.graphics();
    ust.rx(0).ry(0).rw(1).rh(0.5, -r);
    ust.rect(siyah);

    var alt = ui.graphics();
    alt.rx(0).ry(0.5, r).rw(1).rh(0.5, -r);
    alt.rect(siyah);

    var sol = ui.graphics();
    sol.rx(0).ry(0.5, -r).rw(0.5, -r).h(2 * r);
    sol.rect(siyah);

    var sag = ui.graphics();
    sag.rx(0.5, r).ry(0.5, -r).rw(0.5, -r).h(2 * r);
    sag.rect(siyah);

    // dairenin dışında kalan köşeler
    var k = ui.graphics();

    k.rx(0.5, -r).ry(0.5, -r).wh(2 * r, 2 * r);

    for (var y = 0; y < 2 * r; y += 4)
    {
        var dy = y + 2 - r;
        var hw = Math.sqrt(Math.max(0, r * r - dy * dy));
        var kose = Math.round(r - hw);

        if (kose > 0)
        {
            k.rect(0, y, kose, 4, siyah);
            k.rect(2 * r - kose, y, kose, 4, siyah);
        }
    }
}

// --- Çatlak ekran: merkezden yayılan çatlaklar
function sahne_catlak(ui, i, n, tohum, metin)
{
    var r = rng(tohum);
    var ix = 0.3 + r() * 0.4, iy = 0.3 + r() * 0.4;
    var adimlar = Math.min(60, (i + 1) * 9);

    tamGrafik(ui).rect(argb(0x22, 0x000000));

    var g = ui.graphics();

    g.rx(ix).ry(iy).wh(400, 300).anchor(0.5, 0.5);

    for (var arm = 0; arm < 9; arm++)
    {
        var ra = rng(tohum + arm * 131);
        var a = ra() * Math.PI * 2;
        var x = 200, y = 150;

        for (var s = 0; s < adimlar; s++)
        {
            if (ra() < 0.15) a += (ra() - 0.5) * 1.2;

            x += Math.cos(a) * 3;
            y += Math.sin(a) * 3;
            g.rect(Math.round(x), Math.round(y), 2, 2, argb(0xDD, 0xFFFFFF));
        }
    }

    g.rect(195, 145, 10, 10, argb(0xFF, 0xFFFFFF));
    g.rect(192, 148, 16, 4, argb(0xAA, 0xFFFFFF));
}

// --- Beyaz flaş: ani parlama, hızla sönme
function sahne_flas(ui, i, n, tohum, metin)
{
    var alfalar = [0xFF, 0xE0, 0xB0, 0x80, 0x50, 0x28];

    tamGrafik(ui).rect(argb(alfalar[Math.min(i, alfalar.length - 1)], 0xFFFFFF));
}

// --- Düz renkli, metinli sahte sistem ekranları (ban, bağlantı kopması, çökme)
function metinliSahne(ui, arka, baslik, satirlar, dugme)
{
    tamGrafik(ui).gradient(argb(0xFF, arka[0]), argb(0xFF, arka[1]));

    var toplam = satirlar.length * 12 + 56;
    var y0 = -toplam / 2;

    ortaEtiket(ui, baslik, y0, 0xFFFFFF, 420);

    for (var k = 0; k < satirlar.length; k++)
    {
        ortaEtiket(ui, satirlar[k], y0 + 26 + k * 12, 0xDDDDDD, 420);
    }

    if (dugme)
    {
        var b = ui.button(dugme).id("tamam");

        b.rx(0.5).ry(0.5, Math.round(y0 + 36 + satirlar.length * 12 + 12)).wh(200, 20).anchor(0.5, 0.5);
    }
}

function sahne_ban(ui, i, n, tohum, metin)
{
    var sebep = uiMetin(kirp(metin) !== "" ? kirp(metin) : T("Yönetici kararı", "Banned by an operator"));

    metinliSahne(ui, [0x2A1A10, 0x120A06], T("Bağlantı Kesildi", "Connection Lost"), [
        S + "c" + T("Bu sunucudan yasaklandınız!", "You are banned from this server!"),
        S + "7" + T("Sebep: ", "Reason: ") + S + "f" + sebep
    ], T("Sunucu Listesine Dön", "Back to server list"));
}

function sahne_koptu(ui, i, n, tohum, metin)
{
    var satirlar = kirp(metin) !== ""
        ? metinSatirlari(metin, "")
        : ["Internal Exception: java.io.IOException:", "An existing connection was forcibly closed by the remote host"];

    metinliSahne(ui, [0x2A1A10, 0x120A06], T("Bağlantı Kesildi", "Connection Lost"), satirlar, T("Sunucu Listesine Dön", "Back to server list"));
}

function sahne_cokme(ui, i, n, tohum, metin)
{
    var d = new Date();

    metinliSahne(ui, [0x2A0808, 0x100202], "---- Minecraft Crash Report ----", [
        S + "7// Why did you do that?",
        "",
        "Time: " + d.toISOString().replace("T", " ").substring(0, 19),
        "Description: Ticking entity",
        "",
        "java.lang.NullPointerException: Reality is null",
        "    at net.minecraft.world.World.getReality(World.java:1323)",
        "    at korku.Illusion.tick(Illusion.java:7)",
        "",
        S + "7" + T("Bu rapor kaydedildi: crash-reports/crash-reality.txt", "This report was saved to: crash-reports/crash-reality.txt")
    ], T("Kapat", "Close"));
}

// --- Ölüm ekranı: hedef öldüğünü sanır
function sahne_olum(ui, i, n, tohum, metin)
{
    tamGrafik(ui).gradient(argb(0xB4, 0x600000), argb(0xE6, 0x140000));

    ortaEtiket(ui, S + "4" + S + "l" + T("Öldün!", "You died!"), -54, 0xFFFFFF, 300);
    ortaEtiket(ui, S + "7" + (kirp(metin) !== "" ? uiMetin(kirp(metin)) : T("Puan: ", "Score: ") + S + "e0"), -38, 0xFFFFFF, 300);

    var b1 = ui.button(T("Yeniden Doğ", "Respawn")).id("tamam");

    b1.rx(0.5).ry(0.5, -8).wh(200, 20).anchor(0.5, 0.5);

    var b2 = ui.button(T("Başlık Ekranına Dön", "Title Screen")).id("tamam2");

    b2.rx(0.5).ry(0.5, 18).wh(200, 20).anchor(0.5, 0.5);
}

// --- Arazi yükleniyor: çubuk dolar ama bir türlü bitmez (lag yanılsaması)
function sahne_yukleme(ui, i, n, tohum, metin)
{
    var p = Math.min(0.97, (i + 1) / Math.max(2, n * 0.55));

    tamGrafik(ui).gradient(argb(0xFF, 0x4A3524), argb(0xFF, 0x2A1D12));

    ortaEtiket(ui, T("Arazi yükleniyor...", "Loading terrain..."), -14, 0xFFFFFF, 300);

    var g = ui.graphics();

    g.rx(0.5).ry(0.5, 6).wh(204, 8).anchor(0.5, 0.5);
    g.rect(0, 0, 204, 8, argb(0xFF, 0x000000));
    g.rect(1, 1, Math.round(202 * p), 6, argb(0xFF, 0x8BE04A));
}

// --- Sistem uyarısı: ortada küçük sahte pencere
function sahne_uyari(ui, i, n, tohum, metin)
{
    var satirlar = metinSatirlari(metin, "Gerçeklik doğrulaması başarısız oldu.|Algıların artık güvenilir değil.");
    var bw = 300, bh = 66 + satirlar.length * 12 + 26;
    var g;

    tamGrafik(ui).rect(argb(0x88, 0x000000));
    g = ui.graphics();
    g.rx(0.5).ry(0.5).wh(bw + 20, bh + 20).anchor(0.5, 0.5);
    g.shadow(10, 10, bw, bh, argb(0x88, 0xFF2040), argb(0, 0xFF2040), 10);
    g.gradient(10, 10, bw, bh, argb(0xFF, 0x20202A), argb(0xFF, 0x101018));
    g.rect(10, 10, bw, 18, argb(0xFF, 0x8A1020));
    g.text(T("Sistem Uyarısı", "System Warning"), 18, 15, argb(0xFF, 0xFFFFFF));
    g.rect(10, 10, bw, 1, argb(0xFF, 0xFF6070));

    for (var k = 0; k < satirlar.length; k++)
    {
        ortaEtiket(ui, satirlar[k], -bh / 2 + 44 + k * 12, 0xE8E8F0, bw - 20);
    }

    var b = ui.button(T("Tamam", "OK")).id("tamam");

    b.rx(0.5).ry(0.5, Math.round(bh / 2 - 28)).wh(120, 18).anchor(0.5, 0.5);
}

function aralikKare(sureTick, t, alt, ust) { return sinirla(Math.floor(sureTick / t), alt, ust); }

// Ad -> { yap, plan(sureTick, satirSayisi) -> {n: kare sayısı, t: kare aralığı (tick)} }
// n * t, sureTick'i aşmaz; son kare süre dolana kadar ekranda kalır.
var SAHNELER = {
    "Kanlı Ekran": { yap: sahne_kan, plan: function (s) { return { n: aralikKare(s, 6, 2, 600), t: 6 }; } },
    "Glitch": { yap: sahne_glitch, plan: function (s) { return { n: aralikKare(s, GLITCH_ARALIK, 2, 600), t: GLITCH_ARALIK }; } },
    "Karanlık Fısıltı": { yap: sahne_karanlik, plan: function (s, satir) { var n = satir + 1; return { n: n, t: Math.max(4, Math.floor(s / n)) }; } },
    "Gözler": { yap: sahne_gozler, plan: function (s) { return { n: 9, t: Math.max(3, Math.floor(s / 9)) }; } },
    "Büyük Göz": { yap: sahne_buyukgoz, plan: function (s) { return { n: aralikKare(s, 4, 8, 600), t: 4 }; } },
    "Fener Karanlığı": { yap: sahne_fener, plan: function (s) { return { n: aralikKare(s, 4, 6, 600), t: 4 }; } },
    "Çatlak Ekran": { yap: sahne_catlak, plan: function (s) { return { n: 7, t: 2 }; } },
    "Beyaz Flaş": { yap: sahne_flas, plan: function (s) { return { n: 6, t: 2 }; } },
    "Ölüm Ekranı": { yap: sahne_olum, plan: function (s) { return { n: 1, t: 1 }; } },
    "Arazi Yükleniyor": { yap: sahne_yukleme, plan: function (s) { return { n: aralikKare(s, 5, 2, 400), t: 5 }; } },
    "Sahte Ban": { yap: sahne_ban, plan: function (s) { return { n: 1, t: 1 }; } },
    "Bağlantı Koptu": { yap: sahne_koptu, plan: function (s) { return { n: 1, t: 1 }; } },
    "Sistem Uyarısı": { yap: sahne_uyari, plan: function (s) { return { n: 1, t: 1 }; } },
    "Çökme Raporu": { yap: sahne_cokme, plan: function (s) { return { n: 1, t: 1 }; } }
};

function sahneSonlandir(hh)
{
    var st = hh.getStates();

    st.setNumber(K_KILIT, 0);
    st.setNumber(K_SAHNE_ACIK, 0);

    try { hh.closeUI(); } catch (err) {}
}

function yap_ekran(c, h, p)
{
    var ad = String(h.getName());
    var sahne = SAHNELER[p.sahne];

    if (sahne === undefined) sahne = SAHNELER["Glitch"];

    var sn = sinirla(say(p.sure, 4), 1, MAKS_KILIT_SN);
    var sureTick = Math.round(sn * 20);
    var ben = c.getSubject();
    var kendi = (ben !== null && ben !== undefined && kucuk(ben.getName()) === kucuk(ad));
    var kilit = (p.kilit !== false) && !kendi;     // kendi üzerinde test ederken kilit yok
    var metin = String(p.metin === undefined ? "" : p.metin);
    var tohum = rint(1, 1000000);
    var satir = metinSatirlari(metin, "x|x|x|x").length;
    var plan = sahne.plan(sureTick, satir);
    var st = h.getStates();
    var no = Number(st.getNumber(K_SAHNE)) + 1;
    var bitis = simdi() + sn * 1000;

    st.setNumber(K_SAHNE, no);
    st.setNumber(K_SAHNE_ACIK, 1);
    st.setNumber(K_KILIT, kilit ? bitis : 0);

    // Kareleri çiz (süre dolunca veya yeni sahne gelince dur)
    dongu(c, ad, plan.t, plan.n, function (i, e, hh)
    {
        var s2 = hh.getStates();

        if (Number(s2.getNumber(K_SAHNE)) !== no) return false;
        if (simdi() >= bitis) return false;

        var ui = mappet.createUI(e, "ekranHandler").paused(false);

        if (kilit) ui.notClosable();

        sahne.yap(ui, i, plan.n, tohum, metin);
        hh.openUI(ui);

        return true;
    });

    // Süre dolunca sahneyi kapat (DURDUR basıldıysa durdurHepsi zaten kapatmıştır)
    jetonluSonra(c, ad, sureTick, function (e)
    {
        var hh = oyuncuBul(e, ad);

        if (hh === null || Number(hh.getStates().getNumber(K_SAHNE)) !== no) return;

        sahneSonlandir(hh);

        // Gösteriyi kendi üzerinde deneyen sahibi için paneli geri aç
        if (kendi) panelAc(e);
    });

    // Yedek kapatıcı: hiçbir durumda oyuncu ekranda takılı kalmasın
    sonra(c, sureTick + 30, function (e)
    {
        var hh = oyuncuBul(e, ad);

        if (hh === null || Number(hh.getStates().getNumber(K_SAHNE)) !== no) return;

        sahneSonlandir(hh);

        if (kendi) panelAc(e);
    });

    return "Ekran (" + p.sahne + ") → " + ad + (kilit ? " [kilitli " + Math.round(sn) + " sn]" : "");
}

// Sahte ekranlardaki düğmeler (hedef tarafından tıklanır)
function ekranHandler(c)
{
    try
    {
        var p = c.getSubject();
        var ctx = p.getUIContext();

        if (ctx === null || ctx === undefined || ctx.isClosed()) return;

        // Kaçış kilidi açıkken düğmeler hiçbir şey yapmaz
        if (Number(p.getStates().getNumber(K_KILIT)) > simdi()) return;

        var son = String(ctx.getLast());

        if (son === "tamam" || son === "tamam2") sahneSonlandir(p);
    }
    catch (err)
    {
        hataBildir(c, "ekranHandler", err);
    }
}

// ---------------------------------------------------
//  HEDEF ÇÖZÜMLEME ve DURDURMA
// ---------------------------------------------------
function etkiliKaydet(c, ad)
{
    try
    {
        var st = sunucuState(c);
        var l = jsonOku(st, K_ETKILI, []);

        for (var i = 0; i < l.length; i++)
        {
            if (kucuk(l[i]) === kucuk(ad)) return;
        }

        l.push(ad);
        jsonYaz(st, K_ETKILI, l);
    }
    catch (err) {}
}

function hedefKodu(s)
{
    s = String(s);

    if (s.indexOf("»") === 0)
    {
        if (s.indexOf("Baktığım") >= 0) return "@bak";
        if (s.indexOf("Yakındakiler") >= 0) return "@yakin";
        if (s.indexOf("Herkes") >= 0) return "@herkes";
    }

    return s;
}

function hedefEtiketi(kod)
{
    if (kod === "@bak") return "Baktığım kişi";
    if (kod === "@yakin") return "Yakındakiler (" + YAKIN_MESAFE + "m)";
    if (kod === "@herkes") return "Herkes";

    return kod;
}

function hedefListesi(c)
{
    var v = ["» Baktığım Kişi", "» Yakındakiler (" + YAKIN_MESAFE + "m)", "» Herkes"];
    var l = tumOyuncular(c);

    for (var i = 0; i < l.length; i++) v.push(String(l[i].getName()));

    return v;
}

function hedefSecimMetni(kod)
{
    if (kod === "@bak") return "» Baktığım Kişi";
    if (kod === "@yakin") return "» Yakındakiler (" + YAKIN_MESAFE + "m)";
    if (kod === "@herkes") return "» Herkes";

    return kod;
}

// Kod ("@bak", "@yakin", "@herkes" veya oyuncu adı) -> oyuncu adları
function hedefleriBul(c, ben, kod)
{
    var sonuc = [];
    var benAd = kucuk(ben.getName());
    var i;

    if (kod === "@bak")
    {
        var r = ben.rayTrace(BAKIS_MESAFESI);

        if (r.isEntity())
        {
            var en = r.getEntity();

            if (en !== null && en !== undefined && en.isPlayer()) sonuc.push(String(en.getName()));
        }

        return sonuc;
    }

    var l = tumOyuncular(c);

    if (kod === "@yakin")
    {
        for (i = 0; i < l.length; i++)
        {
            if (kucuk(l[i].getName()) !== benAd && ben.isEntityInRadius(l[i], YAKIN_MESAFE)) sonuc.push(String(l[i].getName()));
        }
    }
    else if (kod === "@herkes")
    {
        for (i = 0; i < l.length; i++)
        {
            if (kucuk(l[i].getName()) !== benAd) sonuc.push(String(l[i].getName()));
        }
    }
    else
    {
        var o = oyuncuBul(c, kod);

        if (o !== null) sonuc.push(String(o.getName()));
    }

    return sonuc;
}

var DURDUR_IKSIRLER = ["nausea", "blindness", "levitation", "slowness", "jump_boost", "speed", "night_vision", "weakness", "mining_fatigue"];

// Çalışan tüm döngüleri iptal eder, sesleri keser, iksirleri, kilitleri ve sahte ekranları temizler.
// (Önceden gönderilmiş sahte morphlar kendi süreleri dolunca kendiliğinden kaybolur.)
function durdurHepsi(c, panelGeri)
{
    var ben = c.getSubject();
    var benAd = (ben !== null && ben !== undefined) ? kucuk(ben.getName()) : "";
    var st = sunucuState(c);
    var etkili = jsonOku(st, K_ETKILI, []);
    var l = tumOyuncular(c);
    var benSahne = false;
    var i, j;

    for (i = 0; i < l.length; i++)
    {
        var ad = String(l[i].getName());

        jetonArtir(c, ad);

        var listede = false;

        for (j = 0; j < etkili.length; j++)
        {
            if (kucuk(etkili[j]) === kucuk(ad)) listede = true;
        }

        if (!listede) continue;

        try { l[i].stopAllSounds(); } catch (e1) {}

        for (j = 0; j < DURDUR_IKSIRLER.length; j++)
        {
            try
            {
                var pt = mappet.getPotion(DURDUR_IKSIRLER[j]);

                if (pt) l[i].removePotion(pt);
            }
            catch (e2) {}
        }

        kilitKaldir(l[i]);

        try
        {
            var ps = l[i].getStates();
            var acikti = (Number(ps.getNumber(K_SAHNE_ACIK)) === 1);

            ps.setNumber(K_KILIT, 0);
            ps.setNumber(K_SAHNE_ACIK, 0);
            ps.setNumber(K_SAHNE, Number(ps.getNumber(K_SAHNE)) + 1);

            if (acikti)
            {
                l[i].closeUI();

                if (kucuk(ad) === benAd) benSahne = true;
            }
        }
        catch (e3) {}
    }

    jsonYaz(st, K_ETKILI, []);

    if (benSahne && panelGeri === true) panelAc(c);

    return l.length;
}

// Bağımsız acil durdurma: bir tuşa / komuta bağlanabilir
function durdur(c)
{
    try
    {
        durdurHepsi(c, false);
        c.getSubject().send(S + "a[Korku] " + S + "fTüm halüsinasyonlar durduruldu.");
    }
    catch (err)
    {
        hataBildir(c, "durdur", err);
    }
}

// ---------------------------------------------------
//  HAZIR GÖSTERİLER
//  yap(c, hedefAdi, opt) -> eylem listesi. "gec": bir önceki eylemden sonraki bekleme (sn)
//  opt.skin : Skin sekmesindeki "Gösteri skini"      opt.dost : "Arkadaş adı"
// ---------------------------------------------------
function E(t, p) { return { t: t, p: p }; }

function digerIsim(c, hedefAd)
{
    var l = tumOyuncular(c);
    var adaylar = [];

    for (var i = 0; i < l.length; i++)
    {
        if (kucuk(l[i].getName()) !== kucuk(hedefAd)) adaylar.push(String(l[i].getName()));
    }

    return adaylar.length > 0 ? rastgeleSec(adaylar) : "Herobrine";
}

var SHOWLAR = [
    {
        ad: "Arkandaki Ayak Sesleri",
        acik: "Arkadan yaklaşan ayak sesleri, kalp atışı, hemen arkada beliren gölge ve fısıltı.",
        yap: function (c, h, o)
        {
            return [
                E("ses", { ses: "Ayak Sesi (Taş)", yon: Y_ARKA, hareket: HR_YAKLASAN, mesafe: 14, tekrar: 14, aralik: 0.45, perde: 0.9, gec: 0 }),
                E("ses", { ses: "Kalp Atışı (lub-dub)", tekrar: 8, aralik: 0.9, seviye: 1.3, gec: 2 }),
                E("golge", { morf: "Gölge İnsan", skin: o.skin, yon: Y_ARKA, mesafe: 3.5, sure: 6, bak: true, kaybol: true, gec: 3 }),
                E("ses", { ses: "Fısıltı (Mağara)", yon: Y_ARKA, mesafe: 2, seviye: 1.5, gec: 1 })
            ];
        }
    },
    {
        ad: "Takip Eden Gölge",
        acik: "Uzaktan başlayıp hedefi kovalayan, ayak sesli ve dumanlı bir gölge. Yakalanınca ekran kararır.",
        yap: function (c, h, o)
        {
            return [
                E("ses", { ses: "Fısıltı (Mağara)", yon: Y_RAST, mesafe: 6, seviye: 1.2, gec: 0 }),
                E("golge", { morf: "Gölge İnsan", skin: o.skin, yon: Y_RAST, mesafe: 22, hareket: HR_KOVALAYAN, hiz: 2.4, sure: 26, bak: true, ayak: true, duman: true, gec: 2 }),
                E("ses", { ses: "Kalp Atışı (lub-dub)", tekrar: 20, aralik: 1.0, seviye: 1.2, gec: 3 }),
                E("mesaj", { tur: MT_BASLIK, mesaj: S + "4Seni buldum.", alt: "", sure: 3, gec: 14 }),
                E("ekran", { sahne: "Fener Karanlığı", sure: 6, gec: 1 })
            ];
        }
    },
    {
        ad: "Gözler Seni İzliyor",
        acik: "Çevrede dikilen Endermanlar, bakış sesleri ve karanlıkta açılan kızıl gözler.",
        yap: function (c, h, o)
        {
            return [
                E("golge", { morf: "Enderman", yon: Y_HALKA, mesafe: 16, adet: 8, sure: 22, bak: true, gec: 0 }),
                E("ses", { ses: "Enderman Bakışı", yon: Y_RAST, mesafe: 6, tekrar: 3, aralik: 4, gec: 1 }),
                E("ekran", { sahne: "Gözler", sure: 6, gec: 8 }),
                E("ses", { ses: "Enderman Çığlığı", yon: Y_ON, mesafe: 3, gec: 6 })
            ];
        }
    },
    {
        ad: "Sahte Arkadaş",
        acik: "Bir arkadaşı oyuna girmiş gibi gösterir; klonu belirir, konuşur, bozulur ve kaybolur. Skin: gösteri skini veya arkadaşın kendi skini.",
        yap: function (c, h, o)
        {
            var isim = kirp(o.dost) !== "" ? kirp(o.dost) : digerIsim(c, h);

            return [
                E("mesaj", { tur: MT_GIRDI, isim: isim, gec: 0 }),
                E("golge", { morf: "Oyuncu Klonu", nbt: isim, skin: o.skin, yon: Y_ON, mesafe: 9, sure: 16, bak: true, gec: 2 }),
                E("mesaj", { tur: MT_SOHBET, isim: isim, mesaj: "Hey, buraya gel.", gec: 3 }),
                E("mesaj", { tur: MT_SOHBET, isim: isim, mesaj: "Neden bana öyle bakıyorsun?", gec: 5 }),
                E("mesaj", { tur: MT_SOHBET, isim: isim, mesaj: "Sen gerçek misin?", gec: 4 }),
                E("ekran", { sahne: "Glitch", sure: 2, gec: 3 }),
                E("mesaj", { tur: MT_CIKTI, isim: isim, gec: 2 })
            ];
        }
    },
    {
        ad: "Aynadaki Sen",
        acik: "Hedefin kendi klonu karşısında belirir. 'Sen kimsin?' sorusu ve bozulma.",
        yap: function (c, h, o)
        {
            return [
                E("golge", { morf: "Hedefin Klonu", yon: Y_ON, mesafe: 4, sure: 14, bak: true, gec: 0 }),
                E("ses", { ses: "Kalp Atışı (lub-dub)", tekrar: 8, aralik: 1, gec: 1 }),
                E("mesaj", { tur: MT_BASLIK, mesaj: "Sen kimsin?", alt: S + "7Aynaya bak.", sure: 3, daktilo: true, gec: 2 }),
                E("ekran", { sahne: "Glitch", sure: 2, gec: 6 })
            ];
        }
    },
    {
        ad: "Zemin Lav Oluyor",
        acik: "Hedefin ayaklarının altındaki zemin lava dönüşmüş gibi görünür (gerçekte hiçbir şey değişmez).",
        yap: function (c, h, o)
        {
            return [
                E("blok", { blok: "Magma (Lav Görünümü)", sekil: SK_ZEMIN, mesafe: 0, genislik: 7, sure: 12, ses: false, gec: 0 }),
                E("ses", { ses: "Lav Uğultusu", yon: Y_ON, mesafe: 2, tekrar: 6, aralik: 1.5, gec: 0 }),
                E("parcacik", { parcacik: "Lav Damlaları", yon: Y_ALT, mesafe: 0, yuk: 0.3, adet: 20, tekrar: 10, gec: 0 }),
                E("mesaj", { tur: MT_ACTIONBAR, mesaj: S + "cZemin eriyor!", gec: 1 }),
                E("ses", { ses: "Lav Kabarcığı", yon: Y_ON, mesafe: 3, tekrar: 8, aralik: 0.6, gec: 1 })
            ];
        }
    },
    {
        ad: "Duvarlar Kapanıyor",
        acik: "Hedefin etrafında sahte taş bir oda belirir. Çıkış yok gibi görünür.",
        yap: function (c, h, o)
        {
            return [
                E("blok", { blok: "Taş Tuğla", sekil: SK_ODA, mesafe: 0, genislik: 5, yukseklik: 3, sure: 14, gec: 0 }),
                E("ses", { ses: "Örs Düşüşü", yon: Y_ARKA, mesafe: 3, seviye: 1.2, gec: 0 }),
                E("ses", { ses: "Kalp Atışı (lub-dub)", tekrar: 10, aralik: 0.8, gec: 1 }),
                E("mesaj", { tur: MT_BASLIK, mesaj: S + "7Çıkış yok.", alt: "", sure: 3, gec: 1 })
            ];
        }
    },
    {
        ad: "Kâbus Ziyaretçileri",
        acik: "Zombiler hedefi çevreleyip yaklaşır; creeper tıslar ve (sahte) patlama olur.",
        yap: function (c, h, o)
        {
            return [
                E("golge", { morf: "Zombi", yon: Y_HALKA, mesafe: 8, adet: 6, hareket: HR_YAKLASAN, sure: 12, bak: true, gec: 0 }),
                E("ses", { ses: "Zombi İnlemesi", yon: Y_RAST, mesafe: 6, tekrar: 6, aralik: 1.5, gec: 0 }),
                E("ses", { ses: "Creeper Tıslaması", yon: Y_ARKA, mesafe: 2, gec: 8 }),
                E("parcacik", { parcacik: "Patlama", yon: Y_ARKA, mesafe: 3, yuk: 1, adet: 3, gec: 2 }),
                E("ses", { ses: "Patlama", yon: Y_ARKA, mesafe: 3, seviye: 1.5, gec: 0 })
            ];
        }
    },
    {
        ad: "Hayalet Yüzü (Korku)",
        acik: "Sessizlik, sonra ekrana fırlayan Yaşlı Muhafız hayaleti ve lanet sesi.",
        yap: function (c, h, o)
        {
            return [
                E("ses", { ses: "Fısıltı (Mağara)", yon: Y_ARKA, mesafe: 3, gec: 0 }),
                E("mesaj", { tur: MT_ACTIONBAR, mesaj: S + "8Bir şey var...", gec: 1 }),
                E("parcacik", { parcacik: "Hayalet Yüzü (Korku)", mesafe: 0, gec: 3 })
            ];
        }
    },
    {
        ad: "Sahte Ban",
        acik: "Hedef 'sunucudan yasaklandın' ekranını görür. ESC ve düğme çalışmaz; süre bitince kendiliğinden kapanır.",
        yap: function (c, h, o)
        {
            return [
                E("mesaj", { tur: MT_SISTEM, isim: "Server", mesaj: "Hile tespit edildi.", gec: 0 }),
                E("ekran", { sahne: "Sahte Ban", metin: "Hile kullanımı", sure: 7, gec: 2 })
            ];
        }
    },
    {
        ad: "Sahte Hazine",
        acik: "Uzakta parlak bir elmas bloğu belirir, ardından patlama ve flaş.",
        yap: function (c, h, o)
        {
            return [
                E("blok", { blok: "Elmas Bloğu", sekil: SK_TEK, yon: Y_ON, mesafe: 6, sure: 14, gec: 0 }),
                E("ses", { ses: "Zil (Not)", yon: Y_ON, mesafe: 6, gec: 0.5 }),
                E("mesaj", { tur: MT_ACTIONBAR, mesaj: S + "bParlak bir şey var...", gec: 1 }),
                E("ses", { ses: "Creeper Tıslaması", yon: Y_ARKA, mesafe: 2, gec: 7 }),
                E("ekran", { sahne: "Beyaz Flaş", gec: 2 }),
                E("ses", { ses: "Patlama", yon: Y_ON, mesafe: 3, seviye: 1.5, gec: 0 })
            ];
        }
    },
    {
        ad: "Karanlık Çöküyor",
        acik: "Görüş alanı daralır, kalp atışı hızlanır, fısıltılar başlar ve karanlığın içinde dev bir göz açılır.",
        yap: function (c, h, o)
        {
            return [
                E("ses", { ses: "Kalp Atışı (lub-dub)", tekrar: 14, aralik: 0.9, seviye: 1.4, gec: 0 }),
                E("etki", { etki: "Mide Bulantısı", sure: 14, gec: 0 }),
                E("ekran", { sahne: "Fener Karanlığı", sure: 10, gec: 1 }),
                E("ses", { ses: "Fısıltı (Mağara)", yon: Y_ARKA, mesafe: 2, seviye: 1.6, gec: 3 }),
                E("ekran", { sahne: "Karanlık Fısıltı", metin: "Orada biri var...|Seni izliyor.|Kaçamazsın.", sure: 6, gec: 8 }),
                E("ekran", { sahne: "Büyük Göz", sure: 6, gec: 7 }),
                E("ses", { ses: "Yaşlı Muhafız Laneti", mesafe: 0, gec: 3 })
            ];
        }
    },
    {
        ad: "Yalan Dünya",
        acik: "Arazi yükleniyor gibi takılır, bağlantı kopar, sonra herkes oyuna 'yeniden' girer. Gerçeklik şüpheye düşer.",
        yap: function (c, h, o)
        {
            var isim = kirp(o.dost) !== "" ? kirp(o.dost) : digerIsim(c, h);

            return [
                E("mesaj", { tur: MT_SISTEM, isim: "Server", mesaj: "Sunucu yanıt vermiyor...", gec: 0 }),
                E("ekran", { sahne: "Arazi Yükleniyor", sure: 6, gec: 2 }),
                E("ekran", { sahne: "Bağlantı Koptu", metin: "Timed out|Sunucu ile bağlantı kesildi", sure: 5, gec: 7 }),
                E("mesaj", { tur: MT_GIRDI, isim: String(h), gec: 7 }),
                E("mesaj", { tur: MT_SOHBET, isim: isim, mesaj: "Hey, sen az önce çıkmamış mıydın?", gec: 2 }),
                E("golge", { morf: "Hedefin Klonu", yon: Y_ON, mesafe: 5, sure: 10, bak: true, kaybol: true, gec: 2 })
            ];
        }
    },
    {
        ad: "Hayalet Misafir",
        acik: "Gözün ucunda beliren, bakınca duman olan gölge; kapı sesleri ve yazılan fısıltılar.",
        yap: function (c, h, o)
        {
            return [
                E("ses", { ses: "Kapı Açılıyor", yon: Y_ARKA, mesafe: 7, gec: 0 }),
                E("golge", { morf: "Gölge İnsan", skin: o.skin, yon: Y_SAG, mesafe: 7, sure: 20, bak: true, kaybol: true, duman: true, gec: 3 }),
                E("mesaj", { tur: MT_ACTIONBAR, mesaj: S + "8Biri buradaydı...", daktilo: true, sure: 3, gec: 3 }),
                E("ses", { ses: "Ayak Sesi (Ahşap)", yon: Y_SOL, hareket: HR_YAKLASAN, mesafe: 9, tekrar: 9, aralik: 0.5, gec: 6 }),
                E("mesaj", { tur: MT_FISILTI, isim: "???", mesaj: "Arkana bak.", gec: 5 }),
                E("golge", { morf: "Gölge İnsan", skin: o.skin, yon: Y_ARKA, mesafe: 2.5, sure: 5, bak: true, kaybol: true, gec: 3 })
            ];
        }
    },
    {
        ad: "Gerçeklik Çöküşü (Final)",
        acik: "Büyük final: glitch, sahte oda, bozuk mesajlar, kan, hayalet yüzü ve çatlayan ekran.",
        yap: function (c, h, o)
        {
            return [
                E("ses", { ses: "Portal", seviye: 1.5, mesafe: 0, gec: 0 }),
                E("etki", { etki: "Mide Bulantısı", sure: 12, gec: 0 }),
                E("ekran", { sahne: "Glitch", sure: 4, gec: 1 }),
                E("blok", { blok: "Bedrock", sekil: SK_ODA, mesafe: 0, genislik: 5, yukseklik: 3, sure: 8, gec: 3 }),
                E("mesaj", { tur: MT_SOHBET, isim: "???", mesaj: "Gerçek olan hangisi?", bozuk: true, gec: 1 }),
                E("golge", { morf: "Gölge İnsan", skin: o.skin, yon: Y_HALKA, mesafe: 4, adet: 5, hareket: HR_DONEN, sure: 10, bak: true, gec: 1 }),
                E("ekran", { sahne: "Kanlı Ekran", sure: 4, gec: 3 }),
                E("ses", { ses: "Yaşlı Muhafız Laneti", mesafe: 0, gec: 2 }),
                E("parcacik", { parcacik: "Hayalet Yüzü (Korku)", mesafe: 0, gec: 0 }),
                E("ses", { ses: "Cam Kırılması", mesafe: 0, seviye: 1.5, gec: 2 }),
                E("ekran", { sahne: "Çatlak Ekran", sure: 3, gec: 0 }),
                E("mesaj", { tur: MT_BASLIK, mesaj: S + "4GERÇEKLİK NEYDİ?", alt: S + "7Hiçbir şeye güvenme.", sure: 4, gec: 2 })
            ];
        }
    }
];

function showBul(ad)
{
    for (var i = 0; i < SHOWLAR.length; i++)
    {
        if (SHOWLAR[i].ad === ad) return SHOWLAR[i];
    }

    return SHOWLAR[0];
}

// Gösteri listesini SPEC'e yansıt
SPEC.gosteri.liste.o = adlar(SHOWLAR, "ad");
SPEC.gosteri.liste.v = SHOWLAR[0].ad;

// ---------------------------------------------------
//  TASLAK (panel durumu) ve KUYRUK
// ---------------------------------------------------
function cfgOku(p)
{
    var cfg = jsonOku(p.getStates(), K_CFG, null);

    if (cfg === null || typeof cfg !== "object") cfg = {};

    if (!cfg.hedef) cfg.hedef = "@bak";
    if (!cfg.sekme || !SPEC[cfg.sekme]) cfg.sekme = "golge";
    if (!cfg.d) cfg.d = {};

    for (var tab in SPEC)
    {
        var varsayilan = varsayilanlar(tab);
        var m = cfg.d[tab] || {};

        for (var k in varsayilan)
        {
            if (m[k] === undefined) m[k] = varsayilan[k];
        }

        cfg.d[tab] = m;
    }

    return cfg;
}

function cfgYaz(p, cfg) { jsonYaz(p.getStates(), K_CFG, cfg); }

function kuyrukOku(p) { return jsonOku(p.getStates(), K_KUYRUK, []); }

function kuyrukYaz(p, k) { jsonYaz(p.getStates(), K_KUYRUK, k); }

function kuyrukSatirlari(k)
{
    var v = [];

    for (var i = 0; i < k.length; i++)
    {
        v.push((i + 1) + ". +" + say(k[i].p.gec, 0) + "s " + kisalt(uiMetin(ozetle(k[i])), 24));
    }

    return v.length > 0 ? v : ["(kuyruk boş)"];
}

function eylemOlustur(cfg, tab) { return { t: tab, p: kopya(cfg.d[tab]) }; }

function kontrolBul(sp, k)
{
    for (var i = 0; i < sp.kont.length; i++)
    {
        if (sp.kont[i].k === k) return sp.kont[i];
    }

    return null;
}

function alanBul(sp)
{
    var ax = CX + (sp.lw > 0 ? sp.lw + 6 : 0);

    return { ax: ax, aw: (W - 8) - ax };
}

function kolonGenislik(sp, kt)
{
    var al = alanBul(sp);
    var n = kt.n || 1;

    return Math.floor((al.aw - (n - 1) * 4) / n);
}

function secimMetni(sp, kt, idx)
{
    var maks = Math.max(6, Math.floor(kolonGenislik(sp, kt) / 6) - kt.e.length - 2);

    return kt.e + ": " + kisalt(kt.o[idx], maks);
}

function aciklama(tab, d)
{
    if (tab === "ekran") return uiMetin(SAHNE_ACIK[d.sahne] || "");
    if (tab === "etki") return uiMetin(bulAd(ETKILER, d.etki).acik);
    if (tab === "gosteri") return uiMetin(showBul(d.show).acik);

    return "";
}

function durumSatiri(metin) { return uiMetin(kisalt(metin, 70)).replace(/\u00a7/g, S); }

// ---------------------------------------------------
//  GUI YARDIMCILARI
//  Konumlar panelin sol-üst köşesine göredir; panel ekranın ortasındadır.
// ---------------------------------------------------
function yer(comp, x, y, w, h)
{
    comp.rx(0.5, Math.round(x - W / 2)).ry(0.5, Math.round(y - H / 2)).wh(Math.round(w), Math.round(h));

    return comp;
}

function etiket(ui, id, metin, x, y, w, h, renk, hiza)
{
    var l = ui.label(metin);

    if (id) l.id(id);

    yer(l, x, y, w, h);
    l.color(renk === undefined ? 0xFFFFFF : renk);
    l.labelAnchor(hiza === undefined ? 0 : hiza, 0.5);

    return l;
}

function dugme(ui, id, metin, x, y, w, h, arka)
{
    var b = ui.button(metin).id(id);

    yer(b, x, y, w, h);
    b.background(arka);

    return b;
}

function arkaPlan(ui)
{
    var m = MARJ;
    var g = ui.graphics();

    yer(g, -m, -m, W + 2 * m, H + 2 * m);

    // dış parıltı (mor + camgöbeği)
    g.shadow(m, m, W, H, argb(0x66, 0xA55BFF), argb(0, 0xA55BFF), m);
    g.shadow(m, m, W, H, argb(0x44, 0x38E8FF), argb(0, 0x38E8FF), 6);

    // gövde
    g.gradient(m, m, W, H, argb(0xF2, 0x150B27), argb(0xF2, 0x060211));

    // kenarlık
    var kenar = argb(0xFF, 0x8F4BE0);

    g.rect(m, m, W, 1, kenar);
    g.rect(m, m + H - 1, W, 1, kenar);
    g.rect(m, m, 1, H, kenar);
    g.rect(m + W - 1, m, 1, H, kenar);

    // köşe vurguları
    var cam = argb(0xFF, 0x38E8FF);

    g.rect(m, m, 14, 2, cam);
    g.rect(m, m, 2, 14, cam);
    g.rect(m + W - 14, m, 14, 2, cam);
    g.rect(m + W - 2, m, 2, 14, cam);
    g.rect(m, m + H - 2, 14, 2, cam);
    g.rect(m, m + H - 14, 2, 14, cam);
    g.rect(m + W - 14, m + H - 2, 14, 2, cam);
    g.rect(m + W - 2, m + H - 14, 2, 14, cam);

    // başlık şeridi
    g.gradient(m + 1, m + 1, W - 2, 26, argb(0xFF, 0x2A1450), argb(0xFF, 0x150A2A));
    g.rect(m + 1, m + 27, W - 2, 1, cam);

    // kromatik sapmalı başlık
    var baslik = "REFLECTION OF REALITY";

    g.text(baslik, m + 13, m + 9, argb(0xFF, 0xFF3EC8));
    g.text(baslik, m + 15, m + 9, argb(0xFF, 0x38E8FF));
    g.text(baslik, m + 14, m + 9, argb(0xFF, 0xFFFFFF));
    g.text("L I K H A", m + 146, m + 9, argb(0xFF, 0xA55BFF));
    g.text("v2  •  Gerçekliğin Yansıması", m + W - 12, m + 9, argb(0xFF, 0xB9A7E8), 1, 0);

    // gövde panelleri
    var solW = 114, sagX = CX - 3, sagW = (W - 8) - sagX + 1;

    g.rect(m + 7, m + 53, solW, 168, argb(0x66, 0x000000));
    g.rect(m + sagX, m + 53, sagW, 168, argb(0x55, 0x000000));
    g.rect(m + 7, m + 53, solW, 1, argb(0x99, 0xA55BFF));
    g.rect(m + sagX, m + 53, sagW, 1, argb(0x99, 0xA55BFF));

    // ince tarama çizgileri
    for (var y = 56; y < 220; y += 4) g.rect(m + 7, m + y, W - 14, 1, argb(0x0A, 0xFFFFFF));

    // alt çubuk
    g.rect(m + 1, m + H - 52, W - 2, 51, argb(0x66, 0x000000));
    g.rect(m + 1, m + H - 52, W - 2, 1, argb(0x77, 0xA55BFF));
}

function listeKur(ui, tab, sp, d, x, y, w, h)
{
    var o = sp.liste.o;
    var sec = o.indexOf(d[sp.liste.k]);

    if (sec < 0) sec = 0;

    var l = ui.stringList(o, sec).id("l_" + tab);

    l.background(0x88000000);
    yer(l, x, y, w, h);
}

function yaziKur(ui, yz, d, x, w)
{
    etiket(ui, null, uiMetin(yz.e), x, yz.y, w, 9, 0xA9A0C8);

    var bw = yz.lib ? w - 30 : (yz.picker ? w - 54 : w);
    var tb = ui.textbox(String(d[yz.k] === undefined ? "" : d[yz.k]), 300).id("y_" + yz.k);

    tb.updateDelay(100);
    yer(tb, x, yz.y + 10, bw, CH);

    if (yz.picker)
    {
        // Blockbuster morph secici: tikla / sag tikla -> morph secme ekrani (Blockbuster sekmesi)
        // NOT: ui.morph(null) NullPointerException verir; bos iken yer tutucu morph kullanilir
        try
        {
            var pn = kirp(d.picker);
            var pm = pn !== "" ? morfYap(pn) : null;

            if (pm === null) pm = morfYap(PICKER_BOS_NBT);

            if (pm !== null)
            {
                var mc = ui.morph(pm, true).id("mp_picker");

                yer(mc, x + bw + 2, yz.y + 10, 32, CH);
                mc.tooltip("Tıkla: Blockbuster morph seç. Seçilen morph klon olur.", 0);

                var mt = dugme(ui, "mp_temizle", "x", x + bw + 36, yz.y + 10, 18, CH, 0xFF2B1A47);

                mt.tooltip("Seçilen morph'u sil", 0);
            }
        }
        catch (ep) {}
    }

    if (yz.lib)
    {
        var lb = dugme(ui, "lib_" + yz.k, "▼", x + w - 28, yz.y + 10, 28, CH, 0xFF2B1A47);

        lb.tooltip("Skin kütüphanesinden sıradakini seç (boş, @hedef, @ben, kayıtlılar)", 0);
    }
}

function kontrolKur(ui, tab, sp, kt, d)
{
    var al = alanBul(sp);
    var n = kt.n || 1, s = kt.s || 0;
    var kw = kolonGenislik(sp, kt);
    var kx = al.ax + s * (kw + 4);
    var ky = BY + kt.y * SATIR;
    var id = "c_" + kt.k;
    var v = d[kt.k];

    if (kt.t === "sayi")
    {
        var lw = kt.lw || (n === 1 ? 66 : 48);
        var aralik = kt.max - kt.min;

        etiket(ui, null, kt.e, kx, ky, lw, CH, 0xCFC6EA);

        var tp = ui.trackpad(say(v, kt.v)).id(id);

        if (kt.tam) tp.limit(kt.min, kt.max, true);
        else tp.limit(kt.min, kt.max);

        tp.updateDelay(100);
        tp.amplitudes(Math.max(0.02, aralik / 160));
        tp.increment(kt.tam ? 1 : (aralik <= 5 ? 0.1 : (aralik <= 60 ? 0.5 : 1)));
        yer(tp, kx + lw, ky, kw - lw, CH);
    }
    else if (kt.t === "sec")
    {
        var idx = sinirla(Math.round(say(v, kt.v)), 0, kt.o.length - 1);
        var b = ui.button(secimMetni(sp, kt, idx)).id(id);

        b.background(0xFF2B1A47);
        yer(b, kx, ky, kw, CH);

        if (kt.ip) b.tooltip(kt.ip, 0);
    }
    else if (kt.t === "ack")
    {
        var tg = ui.toggle(kt.e, v === true).id(id);

        yer(tg, kx, ky, kw, CH);

        if (kt.ip) tg.tooltip(kt.ip, 0);
    }
    else
    {
        var lw2 = kt.lw || 62;

        etiket(ui, null, kt.e, kx, ky, lw2, CH, 0xCFC6EA);

        var tb = ui.textbox(String(v === undefined ? "" : v), kt.max || 100).id(id);

        tb.updateDelay(100);
        yer(tb, kx + lw2, ky, kw - lw2, CH);
    }
}

function acikKur(ui, tab, sp, d)
{
    var al = alanBul(sp);
    var t = ui.text(aciklama(tab, d)).id("acik");

    yer(t, al.ax, BY + sp.acik.y * SATIR + 4, al.aw, sp.acik.h);
    t.color(0xA9A0C8, false);
}

// Gösteri sekmesi: hazır gösteri + zaman çizelgesi (kuyruk) ve kayıtlar
function gosteriKur(ui, c, p, cfg, d)
{
    var sp = SPEC.gosteri;
    var al = alanBul(sp);
    var ax = al.ax, aw = al.aw;
    var kuyruk = kuyrukOku(p);
    var satirlar = kuyrukSatirlari(kuyruk);
    var sec = sinirla(Math.round(say(d.ksec, 0)), 0, satirlar.length - 1);

    // sol: hazır gösteri açıklaması ve oynat düğmesi
    var ac = ui.text(aciklama("gosteri", d)).id("acik");

    yer(ac, CX, 152, sp.lw, 36);
    ac.color(0xA9A0C8, false);
    dugme(ui, "g_oynat", "Gösteriyi Oynat", CX, 192, sp.lw, 18, 0xFF1F8F5F);

    // sağ: kuyruk
    etiket(ui, null, "ZAMAN ÇİZELGESİ (" + kuyruk.length + ")", ax, 54, aw, 10, 0xB9A7E8);

    var kl = ui.stringList(satirlar, sec).id("l_kuyruk");

    kl.background(0x88000000);
    yer(kl, ax, 66, aw, 82);

    dugme(ui, "g_k_oynat", "Oynat", ax, 152, 50, 17, 0xFF1F8F5F);
    dugme(ui, "g_sil", "Sil", ax + 52, 152, 50, 17, 0xFF8A3A2A);
    dugme(ui, "g_temizle", "Temizle", ax + 104, 152, 50, 17, 0xFF4A3A5A);

    etiket(ui, null, "Kayıt adı", ax, 172, aw, 9, 0xA9A0C8);

    var tb = ui.textbox(String(d.kayit_ad || ""), 24).id("y_kayit_ad");

    tb.updateDelay(100);
    yer(tb, ax, 182, 62, CH);
    dugme(ui, "g_kaydet", "Kaydet", ax + 64, 182, 44, CH, 0xFF2A5DB0);
    dugme(ui, "g_yukle", "Yükle", ax + 110, 182, 44, CH, 0xFF2A5DB0);

    var kayit = jsonOku(sunucuState(c), K_KAYIT, {});
    var adlari = [];

    for (var kk in kayit) adlari.push(kk);

    etiket(ui, null, uiMetin(kisalt("Kayıtlı: " + (adlari.length > 0 ? adlari.join(", ") : "-"), 30)), ax, 202, aw, 10, 0x8F86B0);
}

// Skin sekmesi: kütüphane, ön izleme, hedeften/kendinden alma, gösteri skini
function skinKur(ui, c, p, cfg, d)
{
    var sp = SPEC.skin;
    var al = alanBul(sp);
    var ax = al.ax, aw = al.aw;
    var adlari = skinAdlari(c);
    var liste = adlari.length > 0 ? adlari : ["(kütüphane boş)"];
    var sec = liste.indexOf(d.skinsec);

    if (sec < 0) sec = 0;

    // sol: kayıtlı skinler
    etiket(ui, null, "SKİN KÜTÜPHANESİ (" + adlari.length + ")", CX, 54, sp.lw, 10, 0xB9A7E8);

    var sl = ui.stringList(liste, sec).id("l_skin");

    sl.background(0x88000000);
    yer(sl, CX, 66, sp.lw, 76);

    dugme(ui, "s_sil", "Seçili Skini Sil", CX, 146, sp.lw, 15, 0xFF8A3A2A);
    dugme(ui, "s_hedef", "Hedefin Skinini Al", CX, 163, sp.lw, 15, 0xFF2A5DB0);
    dugme(ui, "s_ben", "Kendi Skinimi Al", CX, 180, sp.lw, 15, 0xFF2A5DB0);

    var ipucu = ui.text("Skin kutusuna: kütüphane adı, @hedef, @ben, oyuncu adı, PNG adresi veya kaynak yolu yazılır.").id("ipucu");

    yer(ipucu, CX, 198, sp.lw, 22);
    ipucu.color(0x8F86B0, false);

    // sağ: ön izleme
    var zemin = ui.graphics();

    yer(zemin, ax, 56, aw, 72);
    zemin.rect(argb(0x88, 0x000000));

    var onizleme = morfYap(klonNbt(skinCoz(c, null, d.skin_deger)));

    if (onizleme !== null)
    {
        var pv = ui.morph(onizleme);

        pv.position(0, 0.9, 0).rotation(-5, 24).distance(3.4).fov(40);
        yer(pv, ax, 56, aw, 72);
    }

    etiket(ui, null, "Ad", ax, 132, 34, CH, 0xCFC6EA);

    var tba = ui.textbox(String(d.skin_ad || ""), 24).id("y_skin_ad");

    tba.updateDelay(100);
    yer(tba, ax + 34, 132, aw - 34, CH);

    etiket(ui, null, "Değer", ax, 150, 34, CH, 0xCFC6EA);

    var tbd = ui.textbox(String(d.skin_deger || ""), 300).id("y_skin_deger");

    tbd.updateDelay(100);
    yer(tbd, ax + 34, 150, aw - 34, CH);

    dugme(ui, "s_kaydet", "Kütüphaneye Kaydet", ax, 168, aw, 15, 0xFF1F8F5F);

    // gösterilerde kullanılacak skin ve arkadaş adı
    etiket(ui, null, "Gösteri skini", ax, 187, 80, 9, 0xA9A0C8);
    etiket(ui, null, "Arkadaş adı", ax + 84, 187, 78, 9, 0xA9A0C8);

    var tbs = ui.textbox(String(d.show_skin || ""), 300).id("y_show_skin");

    tbs.updateDelay(100);
    yer(tbs, ax, 197, 80, CH);

    var tbk = ui.textbox(String(d.show_dost || ""), 24).id("y_show_dost");

    tbk.updateDelay(100);
    yer(tbk, ax + 84, 197, aw - 84, CH);
}

// ---------------------------------------------------
//  PANEL
// ---------------------------------------------------
function panelAc(c)
{
    var p = c.getSubject();
    var st = p.getStates();
    var cfg = cfgOku(p);
    var tab = cfg.sekme;
    var sp = SPEC[tab];
    var d = cfg.d[tab];
    var al = alanBul(sp);
    var i;

    // Bekleyen durum mesajı (bir kez gösterilir)
    var msg = String(st.getString(K_MESAJ));

    if (msg === "null" || msg === "undefined") msg = "";

    st.setString(K_MESAJ, "");

    var ui = mappet.createUI(c, "panelHandler").background().paused(false);

    arkaPlan(ui);

    // Sekmeler
    var sx = 8;

    for (i = 0; i < SEKMELER.length; i++)
    {
        var aktif = (SEKMELER[i][0] === tab);
        var sb = dugme(ui, "sek_" + SEKMELER[i][0], SEKMELER[i][1], sx, 30, SEKMELER[i][2], 20, aktif ? 0xFF7A2CCB : 0xFF231338);

        sb.tooltip(SEKMELER[i][1], 0);
        sx += SEKMELER[i][2] + 3;
    }

    // Sol sütun: hedef seçimi
    etiket(ui, null, "HEDEF", 12, 55, 100, 10, 0xB9A7E8);

    var hl = hedefListesi(c);
    var hs = hl.indexOf(hedefSecimMetni(cfg.hedef));

    if (hs < 0) hs = 0;

    var hedefListe = ui.stringList(hl, hs).id("hedef_liste");

    hedefListe.background(0x88000000);
    yer(hedefListe, 8, 66, 112, 110);

    dugme(ui, "hedef_yenile", "Listeyi Yenile", 8, 180, 112, 16, 0xFF2B1A47);
    dugme(ui, "hedef_kendim", "Kendime (Test)", 8, 199, 112, 16, 0xFF2B1A47);

    // Sağ alan: sekmeye özel içerik
    if (sp.liste && tab !== "skin")
    {
        var lh = 152;

        if (tab === "gosteri") lh = 92;
        else if (sp.yazilar && sp.yazilar.length > 0) lh = sp.yazilar[0].y - 4 - BY;

        listeKur(ui, tab, sp, d, CX, BY, sp.lw, lh);
    }

    if (sp.yazilar)
    {
        for (i = 0; i < sp.yazilar.length; i++) yaziKur(ui, sp.yazilar[i], d, CX, sp.lw);
    }

    for (i = 0; i < sp.kont.length; i++) kontrolKur(ui, tab, sp, sp.kont[i], d);

    if (sp.acik) acikKur(ui, tab, sp, d);

    if (tab === "gosteri") gosteriKur(ui, c, p, cfg, d);
    else if (tab === "skin") skinKur(ui, c, p, cfg, d);

    // Alt çubuk
    etiket(ui, "hdr_hedef", S + "7Hedef: " + S + "b" + uiMetin(hedefEtiketi(cfg.hedef)), 8, BAR_Y, 150, 12, 0xFFFFFF);
    etiket(ui, "durum", durumSatiri(msg), 162, BAR_Y, 270, 12, 0xFFFFFF);

    dugme(ui, "uygula", "UYGULA", 8, BTN_Y, 126, 20, 0xFF1F8F5F);
    dugme(ui, "kuyruk_ekle", "KUYRUĞA EKLE", 139, BTN_Y, 106, 20, 0xFF2A5DB0);
    dugme(ui, "durdur", "DURDUR", 250, BTN_Y, 96, 20, 0xFFB02A3A);
    dugme(ui, "kapat", "KAPAT", 351, BTN_Y, 80, 20, 0xFF3A3A4A);

    p.openUI(ui, true);
}

// Arayüzdeki güncel değerleri taslağa işler
function topla(cfg, tab, sp, d, data)
{
    var i;

    if (data.has("hedef_liste")) cfg.hedef = hedefKodu(String(data.getString("hedef_liste")));

    if (sp.liste && data.has("l_" + tab)) d[sp.liste.k] = String(data.getString("l_" + tab));

    if (sp.yazilar)
    {
        for (i = 0; i < sp.yazilar.length; i++)
        {
            if (data.has("y_" + sp.yazilar[i].k)) d[sp.yazilar[i].k] = String(data.getString("y_" + sp.yazilar[i].k));
        }
    }

    if (tab === "golge" && data.has("mp_picker"))
    {
        try
        {
            var ms = String(data.getCompound("mp_picker").stringify());

            if (ms.length > 5 && ms.charAt(0) === "{" && !pickerBosMu(ms)) d.picker = ms;
        }
        catch (e5) {}
    }

    for (i = 0; i < sp.kont.length; i++)
    {
        var kt = sp.kont[i];
        var id = "c_" + kt.k;

        if (!data.has(id)) continue;

        if (kt.t === "sayi")
        {
            var v = Number(data.getDouble(id));

            d[kt.k] = kt.tam ? Math.round(v) : Math.round(v * 1000) / 1000;
        }
        else if (kt.t === "ack") d[kt.k] = (data.getBoolean(id) === true);
        else if (kt.t === "yazi") d[kt.k] = String(data.getString(id));
    }

    if (tab === "gosteri")
    {
        if (data.has("y_kayit_ad")) d.kayit_ad = String(data.getString("y_kayit_ad"));

        if (data.has("l_kuyruk"))
        {
            var m = parseInt(String(data.getString("l_kuyruk")), 10);

            if (!isNaN(m)) d.ksec = m - 1;
        }
    }

    if (tab === "skin")
    {
        var alanlar = ["skin_ad", "skin_deger", "show_skin", "show_dost"];

        for (i = 0; i < alanlar.length; i++)
        {
            var kid = "y_" + (alanlar[i] === "skin_ad" ? "skin_ad" : alanlar[i]);

            if (data.has(kid)) d[alanlar[i]] = String(data.getString(kid));
        }
    }
}

// UYGULA düğmesi
function uygula(c, p, cfg)
{
    var hedefler = hedefleriBul(c, p, cfg.hedef);

    if (hedefler.length === 0) return S + "cHedef bulunamadı: " + hedefEtiketi(cfg.hedef);

    var i;
    var sonuclar = [];

    if (cfg.sekme === "gosteri")
    {
        var sh = showBul(cfg.d.gosteri.show);
        var opt = { skin: kirp(cfg.d.skin.show_skin), dost: kirp(cfg.d.skin.show_dost) };
        var toplam = 0;

        for (i = 0; i < hedefler.length; i++) toplam = Math.max(toplam, listeCalistir(c, [hedefler[i]], sh.yap(c, hedefler[i], opt), sonuclar));

        var ilk = ilkHata(sonuclar);

        if (ilk !== null) return ilk;

        return S + "a" + sh.ad + S + "f oynuyor → " + hedefler.length + " kişi, " + Math.round(toplam) + " sn";
    }

    if (cfg.sekme === "skin") return S + "eBu sekmeden uygulanmaz: skinleri Gölge sekmesinde ve gösterilerde kullan.";

    var ey = eylemOlustur(cfg, cfg.sekme);
    var gec = listeCalistir(c, hedefler, [ey], sonuclar);
    var hata = ilkHata(sonuclar);

    if (hata !== null) return hata;

    var ek = "";

    if (sonuclar.length > 0 && sonuclar[0].indexOf("(bu morphta skin yok)") >= 0) ek = S + "e  (bu morphta skin yok)";

    return S + "aUygulandı" + S + "f: " + kisalt(ozetle(ey), 24) + " → " + (hedefler.length > 1 ? hedefler.length + " kişi" : hedefler[0]) + (gec > 0 ? " (" + Math.round(gec) + " sn sonra)" : "") + ek;
}

// Gösteri sekmesine özel düğmeler. Dönüş: { mesaj, yeniden }
function gosteriIslem(c, p, cfg, d, last)
{
    var k = kuyrukOku(p);
    var r = { mesaj: null, yeniden: false };

    if (last === "g_k_oynat")
    {
        var hedefler = hedefleriBul(c, p, cfg.hedef);

        if (hedefler.length === 0) r.mesaj = S + "cHedef bulunamadı: " + hedefEtiketi(cfg.hedef);
        else if (k.length === 0) r.mesaj = S + "cKuyruk boş.";
        else
        {
            var sk = [];
            var sure = Math.round(listeCalistir(c, hedefler, k, sk));

            r.mesaj = ilkHata(sk) !== null ? ilkHata(sk) : S + "aKuyruk oynuyor" + S + "f → " + hedefler.length + " kişi, " + sure + " sn";
        }
    }
    else if (last === "g_sil")
    {
        if (k.length === 0) r.mesaj = S + "cSilinecek bir şey yok.";
        else
        {
            var si = sinirla(Math.round(say(d.ksec, 0)), 0, k.length - 1);

            k.splice(si, 1);
            kuyrukYaz(p, k);
            d.ksec = Math.max(0, si - 1);
            r.mesaj = S + "aSilindi" + S + "f (" + k.length + " eylem kaldı)";
            r.yeniden = true;
        }
    }
    else if (last === "g_temizle")
    {
        kuyrukYaz(p, []);
        d.ksec = 0;
        r.mesaj = S + "aKuyruk temizlendi.";
        r.yeniden = true;
    }
    else if (last === "g_kaydet" || last === "g_yukle")
    {
        var ad = kirp(d.kayit_ad);
        var st = sunucuState(c);
        var kayit = jsonOku(st, K_KAYIT, {});

        if (ad === "") r.mesaj = S + "cBir kayıt adı yaz.";
        else if (last === "g_kaydet")
        {
            if (k.length === 0) r.mesaj = S + "cKuyruk boş, kaydedilecek bir şey yok.";
            else
            {
                kayit[ad] = k;
                jsonYaz(st, K_KAYIT, kayit);
                r.mesaj = S + "aKaydedildi: " + S + "f" + ad + " (" + k.length + " eylem)";
                r.yeniden = true;
            }
        }
        else
        {
            if (kayit[ad] === undefined) r.mesaj = S + "cBu adla kayıt yok: " + ad;
            else
            {
                kuyrukYaz(p, kayit[ad]);
                d.ksec = 0;
                r.mesaj = S + "aYüklendi: " + S + "f" + ad + " (" + kayit[ad].length + " eylem)";
                r.yeniden = true;
            }
        }
    }

    return r;
}

// Skin sekmesine özel düğmeler. Dönüş: { mesaj, yeniden }
function skinIslem(c, p, cfg, d, last)
{
    var r = { mesaj: null, yeniden: true };
    var st = sunucuState(c);

    if (last === "l_skin")
    {
        var kut = skinKutuphanesi(c);
        var secili = String(d.skinsec);

        if (kut[secili] !== undefined)
        {
            d.skin_ad = secili;
            d.skin_deger = kut[secili];
        }
    }
    else if (last === "s_sil")
    {
        var kayit = jsonOku(st, K_SKIN, {});
        var ad = String(d.skinsec);

        if (kayit[ad] !== undefined)
        {
            delete kayit[ad];
            jsonYaz(st, K_SKIN, kayit);
            d.skin_ad = "";
            d.skin_deger = "";
            r.mesaj = S + "aSkin silindi: " + S + "f" + ad;
        }
        else if (skinKutuphanesi(c)[ad] !== undefined) r.mesaj = S + "cHazır ayarlar scriptten silinir (SKIN_ONAYARLARI).";
        else r.mesaj = S + "cSilinecek bir skin seçili değil.";
    }
    else if (last === "s_ben")
    {
        var sb = oyuncuSkin(p);

        if (sb === "") r.mesaj = S + "cSkin alınamadı.";
        else
        {
            d.skin_deger = sb;

            if (kirp(d.skin_ad) === "") d.skin_ad = String(p.getName());

            r.mesaj = S + "aSkin alındı. " + S + "fİstersen adı düzenleyip kaydet.";
        }
    }
    else if (last === "s_hedef")
    {
        var hedefler = hedefleriBul(c, p, cfg.hedef);
        var o = hedefler.length > 0 ? oyuncuBul(c, hedefler[0]) : null;

        if (o === null) r.mesaj = S + "cHedef bulunamadı: " + hedefEtiketi(cfg.hedef);
        else
        {
            var sh = oyuncuSkin(o);

            if (sh === "") r.mesaj = S + "cSkin alınamadı.";
            else
            {
                d.skin_deger = sh;

                if (kirp(d.skin_ad) === "") d.skin_ad = String(o.getName());

                r.mesaj = S + "aSkin alındı: " + S + "f" + o.getName() + S + "a. Kaydetmeyi unutma.";
            }
        }
    }
    else if (last === "s_kaydet")
    {
        var yeniAd = kirp(d.skin_ad).replace(/[|{}"\\]/g, "");
        var deger = kirp(d.skin_deger);

        if (yeniAd === "" || deger === "") r.mesaj = S + "cAd ve değer boş olmamalı.";
        else
        {
            var k2 = jsonOku(st, K_SKIN, {});

            k2[yeniAd.substring(0, 24)] = skinTemizle(deger);
            jsonYaz(st, K_SKIN, k2);
            d.skinsec = yeniAd.substring(0, 24);
            r.mesaj = S + "aKaydedildi: " + S + "f" + yeniAd.substring(0, 24);
        }
    }

    return r;
}

// Gölge sekmesindeki skin kutusunu kütüphane sırasıyla değiştirir
function skinDondur(c, d)
{
    var dizi = ["", "@hedef", "@ben"].concat(skinAdlari(c));
    var simdiki = kucuk(kirp(d.skin));
    var idx = -1;

    for (var i = 0; i < dizi.length; i++)
    {
        if (kucuk(dizi[i]) === simdiki) idx = i;
    }

    d.skin = dizi[(idx + 1) % dizi.length];
}

function panelHandler(c)
{
    try { panelHandler_ic(c); }
    catch (err) { hataBildir(c, "panelHandler", err); }
}

function panelHandler_ic(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed()) return;

    if (!yetkili(p))
    {
        p.closeUI();

        return;
    }

    var last = String(ctx.getLast());
    var data = ctx.getData();
    var cfg = cfgOku(p);
    var tab = cfg.sekme;
    var sp = SPEC[tab];
    var d = cfg.d[tab];
    var yeniden = false;
    var mesaj = null;

    topla(cfg, tab, sp, d, data);

    if (last.indexOf("sek_") === 0)
    {
        var yeniTab = last.substring(4);

        if (SPEC[yeniTab]) cfg.sekme = yeniTab;

        yeniden = true;
    }
    else if (last === "hedef_yenile")
    {
        yeniden = true;
    }
    else if (last === "hedef_kendim")
    {
        cfg.hedef = String(p.getName());
        yeniden = true;
    }
    else if (last === "hedef_liste")
    {
        var hl = ctx.get("hdr_hedef");

        if (hl !== null) hl.label(S + "7Hedef: " + S + "b" + uiMetin(hedefEtiketi(cfg.hedef)));
    }
    else if (last === "lib_skin")
    {
        skinDondur(c, d);
        yeniden = true;
    }
    else if (last === "mp_temizle")
    {
        d.picker = "";
        mesaj = S + "eSeçilen morph silindi, listedeki morph kullanılacak.";
        yeniden = true;
    }
    else if (last === "mp_picker")
    {
        mesaj = kirp(d.picker) !== "" ? S + "aMorph seçildi. Gölge bu morph'la oluşur." : "";
    }
    else if (tab === "skin" && (last === "l_skin" || last.indexOf("s_") === 0))
    {
        var sr = skinIslem(c, p, cfg, d, last);

        mesaj = sr.mesaj;
        yeniden = sr.yeniden;
    }
    else if (last === "l_" + tab)
    {
        var ac = ctx.get("acik");

        if (ac !== null) ac.label(aciklama(tab, d));
    }
    else if (last.indexOf("c_") === 0)
    {
        var kt = kontrolBul(sp, last.substring(2));

        if (kt !== null && kt.t === "sec")
        {
            var idx = (Math.round(say(d[kt.k], kt.v)) + 1) % kt.o.length;

            d[kt.k] = idx;

            if (tab === "mesaj" && kt.k === "hazir")
            {
                d.mesaj = HAZIR_MESAJLAR[idx];
                yeniden = true;
            }
            else
            {
                var cb = ctx.get(last);

                if (cb !== null) cb.label(secimMetni(sp, kt, idx));
            }
        }
    }
    else if (last === "uygula" || last === "g_oynat")
    {
        mesaj = uygula(c, p, cfg);
    }
    else if (last === "kuyruk_ekle")
    {
        if (tab === "gosteri" || tab === "skin") mesaj = S + "cBu sekmeden kuyruğa eylem eklenmez.";
        else
        {
            var k = kuyrukOku(p);

            if (k.length >= 60) mesaj = S + "cKuyruk dolu (en fazla 60 eylem).";
            else
            {
                var ey = eylemOlustur(cfg, tab);

                k.push(ey);
                kuyrukYaz(p, k);
                mesaj = S + "aKuyruğa eklendi " + S + "f(" + k.length + "): " + kisalt(ozetle(ey), 28);
            }
        }
    }
    else if (last === "durdur")
    {
        durdurHepsi(c, true);
        mesaj = S + "eTüm halüsinasyonlar durduruldu.";
    }
    else if (last === "kapat")
    {
        cfgYaz(p, cfg);
        p.closeUI();

        return;
    }
    else if (last.indexOf("g_") === 0)
    {
        var r = gosteriIslem(c, p, cfg, d, last);

        mesaj = r.mesaj;
        yeniden = r.yeniden;
    }

    cfgYaz(p, cfg);

    if (yeniden)
    {
        if (mesaj !== null) p.getStates().setString(K_MESAJ, mesaj);

        panelAc(c);
    }
    else if (mesaj !== null)
    {
        var dl = ctx.get("durum");

        if (dl !== null) dl.label(durumSatiri(mesaj));
    }
}

// ---------------------------------------------------
//  GİRİŞ NOKTASI
// ---------------------------------------------------
function main(c)
{
    try { main_ic(c); }
    catch (err) { hataBildir(c, "main", err); }
}

function main_ic(c)
{
    var p = c.getSubject();

    if (p === null || p === undefined || !p.isPlayer()) return;

    if (!yetkili(p))
    {
        p.send(S + "c[Korku] " + S + "fBu panele erişim yetkin yok.");

        return;
    }

    panelAc(c);
}