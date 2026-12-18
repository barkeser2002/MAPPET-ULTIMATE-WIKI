// ============================================================================
//  DOOM - zirh (Tech) + buyu (Magic) guc seti  |  Mappet 1.12.2, Nashorn ES5
// ----------------------------------------------------------------------------
//  Iki enerji havuzu (Tech / Magic), 11 yetenek, ucus, tussuz yetenek cubugu (hotbar), sol ustte resimli HUD ve ayar paneli.
//  Guncel Mappet (1.3 ve sonrasi) icin: tus atamalari, tus bypass'i (setHotkeyOverride) ve doku kutuphanesi (mp.tex).
//
//  KURULUM  (ayrintisi paketteki KURULUM.txt'de)
//   1) Paketteki "mappet" klasorunu dunyanin klasorune kopyala:
//        mappet/scripts/doom.js + doom.js.json        (doom.js.json icinde Unique = 1b olmali)
//        mappet/huds/doom_hud.json                     resimli HUD
//        mappet/huds/doom_hud_yazi.json                yedek HUD (yalnizca yazi; resimler hazir degilse kullanilir)
//        mappet/huds/doom_secim.json                   yetenek cubugunun secim yazisi (hotbar'in ustu)
//        mappet/textures/doom/*.png                    HUD, panel ve ikon resimleri
//        mappet/sounds/doom/*.ogg                      ozel ses efektleri (Mappet ses sistemi)
//      Sonra sunucu konsolunda: /mp textures refresh
//   2) TUSSUZ KULLANIM (varsayilan, CFG.cubuk = true): modu ac
//        /mp script exec @p doom            ya da    /mp script exec @p doom esya  -> "Doom Cekirdegi" esyasi
//      (Cekirdek: sag tik mod ac / kapa, SHIFT + sag tik ayar paneli.) Mod acilinca hotbar'daki esyalar yedeklenir
//      ve hotbar yetenek menusu olur: 12 ikon (Ucus + 11 guc), secili yetenek hep ortadaki yuvadadir.
//        fare tekerlegi / 1-9     yetenek sec              sag tik          secili yetenegi kullan
//        Q (esyayi at)            secim menusu (12 kart + "Modu kapat")
//        SHIFT + sag tik          Ucus: hiz kademesi, Doombot: geri cagir, Telekinezi: firlat, digerleri: secim menusu
//      Esya sayisi = kalan bekleme (saniye). Hotbar'in ustunde secili yetenek, bedeli ve durumu yazar
//      (mappet/huds/doom_secim.json). Mod kapaninca hotbar geri gelir; mod acikken toplanan esyalar envanterde kalir.
//      Telekinezi acikken tekerlek tutulan nesneyi yaklastirir / uzaklastirir (yetenek degistirmez).
//
//      TUSLA KULLANIM (istege bagli, CFG.otoTus = true; scriptten tus ekleyebilen yeni Mappet gerekir):
//        /mp script exec @p doom kur  tuslari sunucu ayarlarina ekler (tus_main, tus_blink ...; Q, Z, X toggle'li).
//      Istenen tus baska bir scriptte doluysa CFG.tusYedek'teki ilk bos tusu alir; hepsini silmek icin "tusSil".
//   3) Tus yerine baska tetikleyici de kullanilabilir: her yetenek ayri bir fonksiyondur (script = doom):
//        main        mod ac / kapa (SHIFT basiliyken cagrilirsa ayar panelini acar)
//        modAc       yalnizca ac               modKapat    yalnizca kapat
//        panel       ayar paneli
//        ucus        ucus ac / kapa            hiz         ucus hiz kademesi (1, 2, 3, sonra yine 1)
//        blink       Blink                     shock       Shock
//        blast       Blast        [surekli]    kalkan      Force Field  (ac / kapa)
//        doombot     Doombot                   botGeri     botlari geri cagir
//        telekinezi  Telekinesis  (ac / kapa)  firlat      tutulanlari baktigin yone firlat
//        portal      Portal  (A, B, kapat)     bolt        Mystic Bolt  [surekli]
//        lanet       Curse                     isin        Death Ray    [surekli]
//        ulti        Judgment
//      [surekli] yetenekler: ilk cagri baslatir, ikinci cagri bitirir (tetikleyici "down" 1 / 0 yollarsa basili tutma).
//   4) (Onerilir)      player_login + player_respawn -> doom / giris : mod aciksa dongu ve HUD geri gelir,
//                      ucarken cikan oyuncuda kalan ucus izni giriste geri alinir
//      (Istege bagli)  entity_damaged -> doom / hasar                : kalkan vurani geri iter
//   5) Doombot icin panoda "doombot" adli bir NPC sablonu olmali ("default" durumu, yapay zeka acik).
//      Yoksa "illusion" sablonu denenir; o sablonda kendini silen tick scripti varsa botlar erken kaybolur.
//
//  Telekinezide fare tekerlegi (hotbar yuvasi degisimi) tutulanlari yaklastirir / uzaklastirir.
//  SHIFT basiliyken: telekinezi birakirken firlatir, doombot botlari geri cagirir (firlat / botGeri ile ayni).
//
//  Gorunum: mod acilinca oyuncu Doom karakterine (DOOM_MORPH, Blockbuster) burunur, kapaninca eski morph'una doner.
//           Her yetenek karaktere kendi hareketini oynatir (POZ / ANIM tablolari, CFG.morphAnim).
//  3D efektler: parlayan kureler, sok dalgalari, rune cemberleri, simsek sutunlari, portal girdabi, kalkan kabarcigi,
//           roket alevi ve gercek isik (Blockbuster morph'lari, textures/doom/fx_*.png). Kapatmak: CFG.fx3d = false.
//  Sesler: yetenekler world/mappet/sounds/doom/*.ogg dosyalarini calar (playAudio); kalkan, telekinezi, isin ve
//          ucusta oyuncuyu izleyen dongu sesi vardir. Dosya yoksa ya da eski Mappet'te Minecraft sesleri calar.
//  Not: doom.js.json icinde Unique = 1b olmali; oyuncularin anlik enerjisi RT tablosunda tutulur.
//  Not: Tus bypass'i (setHotkeyOverride) mod acikken sunucu ayarlarindaki BUTUN tus tetikleyicilerinin tuslarini
//       bastirir, baska scriptlere ait olanlari da. Istemiyorsan CFG.tusBypass = false yap.
//       Eski Mappet'te bu adim ve resimler sessizce atlanir; HUD yazili haliyle acilir.
//  Not: Death Ray'in kirdigi bloklar isinOnarSn saniye sonra geri gelir. Sunucu o arada kapanirsa kirik kalir;
//       istemiyorsan CFG.isinBlokKir = false yap.
// ============================================================================

var CFG = {
    baslik:          "DOOM",
    onek:            "\u00a72[DOOM] \u00a77",

    // --- YETKI ---
    herkesKullansin: true,       // false: yalnizca "yetkililer" listesindekiler kullanir
    yetkililer:      [],         // ornek: ["Ali", "Veli"]

    // --- ENERJI ---
    techMax:         100,
    magicMax:        100,
    techYenile:      3.0,        // saniyede
    magicYenile:     3.0,        // saniyede
    yenileBekleme:   30,         // harcadiktan kac tick sonra yenilenme baslar

    // --- HUD ---
    hudSahne:        "doom_hud",      // resimli HUD: world/mappet/huds/doom_hud.json ; "" = kullanma
    hudSahneYazi:    "doom_hud_yazi", // yedek HUD (yalnizca yazi): resimler hazir degilse ya da hudGrafik = false
    hudGrafik:       true,            // false: hep yazili HUD
    hudIndex:        0,          // sahnedeki yazi morph'unun sirasi (resimli sahnede 1 plaka, 2 Tech, 3 Magic cubugu)
    hudGenislik:     160,        // yazi alaninin genisligi (piksel)
    hudAralik:       4,          // HUD kac tick'te bir yenilenir
    hudZemin:        0xb0081c12, // yazili HUD zemini (ARGB)
    hudZeminGrafik:  0xc8081610, // resimli HUD'da plakanin altindaki yazi alaninin zemini (ARGB)
    doku:            "doom/",    // resimlerin doku kutuphanesindeki klasoru (world/mappet/textures/doom/)

    // --- TUSLAR ---
    // fonksiyon adi -> tus. Harf (A-Z), rakam (0-9) ya da LWJGL tus kodu (sayi). "" = bu fonksiyona tus yok.
    // Her tus sunucu ayarlarindaki tus tetikleyicisi listesinde de olmali (script = doom, fonksiyon = tus).
    tuslar: {
        main:       "G",    // mod ac / kapa, SHIFT ile ayar paneli
        ucus:       "Y",
        hiz:        "U",
        blink:      "R",
        shock:      "F",
        blast:      "Q",    // toggle
        kalkan:     "E",
        doombot:    "V",    // SHIFT ile botlari geri cagirir
        telekinezi: "C",    // SHIFT basiliyken birakirsan firlatir
        portal:     "B",
        bolt:       "Z",    // toggle
        lanet:      "N",
        isin:       "X",    // toggle
        ulti:       "H"
    },

    // --- OTOMATIK TUS KURULUMU (yeni Mappet: c.getServer().setHotkey) ---
    // Mod acilirken ve giriste eksik Doom tuslari sunucu ayarlarina kendiliginden eklenir.
    // Istenen tus baska bir scriptte doluysa tusYedek'teki ilk bos tus alinir. Hepsini yeniden dizmek: kur
    otoTus:          false,   // yetenek cubugu varken tus gerekmez; tus da istersen true yap
    tusYedek:        ["K", "L", "O", "P", "I", "M", "F7", "F8", "F9"],
    scriptAdi:       "doom",     // bu dosyanin kimligi (mappet/scripts/doom.js). Bulunabilirse c.getScript() kullanilir.

    // --- GORUNUM ---
    // Mod acilinca oyuncu Doom karakterine (Blockbuster morph'u, DOOM_MORPH) burunur, kapaninca eski morph'una doner.
    morphGiy:        true,
    // Her yetenek karaktere kendi hareketini oynatir (kollar, govde, havalanma). Yalnizca Doom morph'u giyiliyken.
    morphAnim:       true,

    // --- YETENEK CUBUGU (tussuz kullanim) ---
    // Mod acikken hotbar yetenek menusu olur: tekerlek secer, sag tik kullanir, Q secim menusunu acar.
    // Hotbar'daki esyalar yedeklenir, mod kapaninca geri gelir. Kapatmak icin false (o zaman tuslar/fonksiyonlar).
    cubuk:           true,

    // --- 3D EFEKTLER ---
    // Blockbuster resim / parcacik morph'lari (parlayan kureler, sok dalgalari, rune cemberleri, simsek sutunlari)
    // ve gercek isik. Resimler: world/mappet/textures/doom/fx_*.png. Kapatmak icin false (parcaciklar kalir).
    fx3d:            true,
    fxIsik:          true,           // patlama / isin / portalda cevreyi gercekten aydinlatan isik
    fxButce:         40,             // oyuncu basina tick'te en fazla bu kadar efekt morph'u gonderilir
    fxMenzil:        64,             // efektleri bu kadar blok uzaktaki oyuncular gorur
    secimSahne:      "doom_secim",   // hotbar'in ustundeki secim yazisi (world/mappet/huds/doom_secim.json)

    // --- OZEL SESLER (Mappet ses sistemi) ---
    // Paketteki ses dosyalari: world/mappet/sounds/doom/*.ogg. Dosya yoksa ya da eski Mappet'te Minecraft sesleri calar.
    ozelSes:         true,
    sesKlasor:       "doom/",
    sesMenzil:       32,         // blok
    sesSiddet:       1.0,        // 0-1, butun ozel seslerin carpani

    // --- GENEL ---
    partikul:        true,
    ses:             true,
    oyuncuyaHasar:   true,       // false: yetenekler oyunculara hasar vermez
    seriVurus:       true,       // seri yeteneklerde (bolt, isin, lanet) vanilla'nin yarim saniyelik hasar bagisikligini sifirla
    menzil:          40,         // isin, mermi ve bakis hedefi icin en uzak mesafe
    tusBypass:       true,       // mod acikken tetikleyici tuslari yalnizca yeteneklere gitsin (Mappet setHotkeyOverride ister)

    // --- UCUS ---
    ucusHiz:         [0.05, 0.11, 0.2],   // kademe 0, 1, 2 ucus hizi (0.05 = normal)
    ucusBedel:       [0.6, 1.4, 2.6],     // saniyede Tech

    // --- BLINK ---
    blinkMenzil:     28,

    // --- SHOCK ---
    sokHasar:        14,
    sokSekme:        4,          // kac hedefe seker
    sokSekmeMenzil:  6,
    sokAzalma:       0.75,       // her sekmede hasar carpani

    // --- BLAST ---
    blastSarj:       40,         // tam sarj icin tick
    blastHasar:      [8, 26],    // en az, en cok (sarja gore)
    blastYaricap:    [2.5, 5.0],
    blastHiz:        1.5,        // blok / tick
    blastBlokKir:    false,      // true: gercek patlama, bloklari kirar

    // --- FORCE FIELD ---
    kalkanBedel:     6.0,        // saniyede Tech
    kalkanYaricap:   2.2,
    kalkanItme:      0.9,
    kalkanKirilma:   100,        // Tech bitince kac tick kullanilamaz

    // --- TELEKINESIS ---
    tkBedel:         2.5,        // saniyede Magic
    tkEnCok:         8,          // ayni anda en cok kac varlik
    tkAci:           20,         // bakis konisi (derece)
    tkMenzil:        26,
    tkAdim:          1.5,        // tekerlek basina mesafe

    // --- DOOMBOT ---
    botSablon:       "doombot",  // yoksa "illusion" denenir
    botDurum:        "default",
    botSayi:         3,
    botSure:         1800,       // tick (90 sn)
    botCan:          60,
    botHasar:        6,
    botHiz:          1.25,

    // --- PORTAL ---
    portalYaricap:   1.25,
    portalUzak:      3.5,        // onune kac blok uzaga acilir
    portalBagisik:   20,         // gecen varlik kac tick tekrar gecemez

    // --- MYSTIC BOLT ---
    boltHasar:       5,
    boltAralik:      3,          // acikken kac tick'te bir atar

    // --- DEATH RAY ---
    isinBedel:       1.0,        // tick basina Tech VE Magic (100 enerji = 5 saniye)
    isinHasar:       7,          // her 5 tick'te
    isinBlokKir:     true,       // isin bloklari parcalar
    isinOnarSn:      12,         // kirilan bloklar kac saniye sonra geri gelir (0 = kalici)
    isinKirma:       ["minecraft:bedrock", "minecraft:obsidian", "minecraft:barrier",
                      "minecraft:end_portal_frame", "minecraft:end_portal", "minecraft:portal",
                      "minecraft:command_block", "minecraft:structure_block"],

    // --- CURSE ---
    lanetYaricap:    5,
    lanetSure:       160,        // tick
    lanetHasar:      2,          // her 10 tick'te
    lanetYavas:      3,          // yavaslik seviyesi (0 = I)

    // --- JUDGMENT ---
    ultiHasar:       80,
    ultiAlan:        7,          // patlama yaricapi
    ultiAlanHasar:   14
};

// fn: yetenegi calistiran fonksiyonun adi | harf: HUD'da gorunecek tus etiketi (bos = gosterme)
// tur: "T" Tech, "M" Magic, "TM" ikisi | bedel: kullanirken dusen enerji | bekleme: tick
// surekli: ilk cagri baslatir, ikinci cagri (ya da tusu birakmak) bitirir | acKapa: bir cagri acar, bir cagri kapatir
var YET = [
    { id: "blink",  fn: "blink",      harf: "", ad: "Blink",       kisa: "Blink",    tur: "M",  bedel: 10, bekleme: 8,
      bilgi: "Baktigin yere aninda isinlanirsin. Portala bakarsan icinden gecersin." },
    { id: "shock",  fn: "shock",      harf: "", ad: "Shock",       kisa: "Shock",    tur: "T",  bedel: 12, bekleme: 16,
      bilgi: "Baktigin hedefe elektrik verir, yakindakilere seker." },
    { id: "blast",  fn: "blast",      harf: "", ad: "Blast",       kisa: "Blast",    tur: "T",  bedel: 20, bekleme: 30, surekli: true,
      bilgi: "Ilk cagri: elinde enerji birikir. Ikinci cagri ya da tusu birakmak: patlayan top firlar." },
    { id: "kalkan", fn: "kalkan",     harf: "", ad: "Force Field", kisa: "F. Field", tur: "T",  bedel: 5,  bekleme: 10, acKapa: true,
      bilgi: "Enerji kalkani: %80 az hasar, yaklasani iter. Tech bitince kirilir." },
    { id: "bot",    fn: "doombot",    harf: "", ad: "Doombot",     kisa: "Doombot",  tur: "T",  bedel: 30, bekleme: 300,
      bilgi: "Seri numarali kopyalarin 90 saniye boyunca senin icin savasir. Geri cagirma: botGeri." },
    { id: "tk",     fn: "telekinezi", harf: "", ad: "Telekinesis", kisa: "Telekin.", tur: "M",  bedel: 6,  bekleme: 10, acKapa: true,
      bilgi: "Baktigin varliklari imlecine hapseder. Fare tekerlegi: yaklastir / uzaklastir. Firlatma: firlat." },
    { id: "portal", fn: "portal",     harf: "", ad: "Portal",      kisa: "Portal",   tur: "M",  bedel: 10, bekleme: 6,
      bilgi: "1. cagri A, 2. cagri B, 3. cagri ikisini kapatir. Mermi ve isin de gecer." },
    { id: "bolt",   fn: "bolt",       harf: "", ad: "Mystic Bolt", kisa: "M. Bolt",  tur: "M",  bedel: 4,  bekleme: 3,  surekli: true,
      bilgi: "Acikken seri buyu mermisi atar. Cok Magic tuketir." },
    { id: "lanet",  fn: "lanet",      harf: "", ad: "Curse",       kisa: "Curse",    tur: "M",  bedel: 20, bekleme: 240,
      bilgi: "Baktigin zemine lanet cemberi cizer: icindekiler yavaslar, hasar alir." },
    { id: "isin",   fn: "isin",       harf: "", ad: "Death Ray",   kisa: "D. Ray",   tur: "TM", bedel: 6,  bekleme: 20, surekli: true,
      bilgi: "Acikken varliklarin icinden gecen, blok parcalayan isin atar." },
    { id: "ulti",   fn: "ulti",       harf: "", ad: "Judgment",    kisa: "Judgment", tur: "TM", bedel: 80, bekleme: 1200,
      bilgi: "Ulti: hedefi zincire vurur, botlar toplanir, hukum iner." }
];

// LWJGL tus kodlari (Mappet tus tetikleyicisi c.getValue("key") ile bunu yollar)
var TUS_KOD = {
    A: 30, B: 48, C: 46, D: 32, E: 18, F: 33, G: 34, H: 35, I: 23, J: 36, K: 37, L: 38, M: 50,
    N: 49, O: 24, P: 25, Q: 16, R: 19, S: 31, T: 20, U: 22, V: 47, W: 17, X: 45, Y: 21, Z: 44,
    "1": 2, "2": 3, "3": 4, "4": 5, "5": 6, "6": 7, "7": 8, "8": 9, "9": 10, "0": 11,
    F1: 59, F2: 60, F3: 61, F4: 62, F5: 63, F6: 64, F7: 65, F8: 66, F9: 67, F10: 68, F11: 87, F12: 88
};

// tus kodu -> etiket (HUD ve mesajlar icin)
var TUS_AD = {};

(function ()
{
    for (var k in TUS_KOD)
    {
        if (TUS_KOD.hasOwnProperty(k)) TUS_AD[TUS_KOD[k]] = k;
    }

    // YET'te elle yazilmis tus etiketi otomatik kurulumda ezilmesin
    for (var i = 0; i < YET.length; i++) YET[i].harfElle = !!YET[i].harf;
})();

// tus kodu -> fonksiyon adi (CFG.tuslar'dan kurulur)
var TUS_FN = {};

(function ()
{
    for (var fn in CFG.tuslar)
    {
        if (!CFG.tuslar.hasOwnProperty(fn)) continue;

        var t = CFG.tuslar[fn];
        var kod = typeof t === "number" ? t : TUS_KOD[String(t).toUpperCase()];

        if (kod === undefined) continue;

        TUS_FN[kod] = fn;

        // HUD ve panelde gorunecek tus etiketi (YET'te elle yazilmissa o kalir)
        for (var i = 0; i < YET.length; i++)
        {
            if (YET[i].fn === fn && !YET[i].harf) YET[i].harf = typeof t === "number" ? "#" + t : String(t).toUpperCase();
        }
    }

    // Yetenek cubugu varken tus kurulmuyorsa HUD'da tus harfi gosterilmez
    if (CFG.cubuk && !CFG.otoTus)
    {
        for (var j = 0; j < YET.length; j++) if (!YET[j].harfElle) YET[j].harf = "";
    }
})();

// Renkler (reddust icin 0-1; kirmizi asla tam 0 olmaz)
var RENK = {
    yesil:   [0.05, 1.0, 0.45],
    acik:    [0.55, 1.0, 0.8],
    turkuaz: [0.01, 0.9, 0.85],
    mavi:    [0.15, 0.6, 1.0],
    beyaz:   [1.0, 1.0, 1.0],
    koyu:    [0.02, 0.4, 0.2],
    gri:     [0.55, 0.6, 0.6]
};

// Anlik durum: uuid -> nesne. Sunucu kapaninca silinir (enerji dolu baslar).
var RT = {};
var PT = {};

// ============================================================================
//  KUCUK YARDIMCILAR
// ============================================================================
function sayi(v, yedek)
{
    var n = Number(v);

    return isNaN(n) ? (yedek === undefined ? 0 : yedek) : n;
}

function sinirla(v, a, b) { return v < a ? a : (v > b ? b : v); }
function rnd(a, b) { return a + Math.random() * (b - a); }
function uz(x, y, z) { return Math.sqrt(x * x + y * y + z * z); }
function ara(a, b, f) { return a + (b - a) * f; }

function nokta(x, y, z) { return { x: x, y: y, z: z }; }
function mesafe(a, b) { return uz(a.x - b.x, a.y - b.y, a.z - b.z); }

function konum(e)
{
    var q = e.getPosition();

    return { x: Number(q.x), y: Number(q.y), z: Number(q.z) };
}

function boy(e)
{
    try { var h = Number(e.getHeight()); return h > 0 ? h : 1.8; } catch (err) { return 1.8; }
}

// Varligin govde ortasi
function govde(e)
{
    var q = konum(e);

    q.y += boy(e) * 0.5;

    return q;
}

function gozKonum(p)
{
    var q = konum(p);
    var h = 1.62;

    try { h = Number(p.getEyeHeight()); } catch (err) {}

    q.y += h;

    return q;
}

function bakis(p)
{
    var l = p.getLook();
    var x = Number(l.x), y = Number(l.y), z = Number(l.z);
    var u = uz(x, y, z);

    if (u < 0.0001) return { x: 0, y: 0, z: 1 };

    return { x: x / u, y: y / u, z: z / u };
}

// Bakisa gore sag vektor (yatay)
function sagVek(l)
{
    var d = Math.sqrt(l.x * l.x + l.z * l.z);

    if (d < 0.001) return { x: 1, y: 0, z: 0 };

    return { x: -l.z / d, y: 0, z: l.x / d };
}

// Sag x bakis = yukari
function ustVek(l, s)
{
    return { x: s.y * l.z - s.z * l.y, y: s.z * l.x - s.x * l.z, z: s.x * l.y - s.y * l.x };
}

// Elin dunya konumu. yan: 1 sag el, -1 sol el, 0 orta
function elKonum(p, yan)
{
    var g = gozKonum(p);
    var l = bakis(p);
    var s = sagVek(l);

    return { x: g.x + l.x * 0.6 + s.x * 0.38 * yan, y: g.y + l.y * 0.6 - 0.3, z: g.z + l.z * 0.6 + s.z * 0.38 * yan };
}

function isimAl(e)
{
    try { return String(e.getName()); } catch (err) { return ""; }
}

function kimlik(e)
{
    try { return String(e.getUniqueId()); } catch (err) { return ""; }
}

function hataYaz(yer, err)
{
    try { mappet.getLogger().error("doom." + yer + ": " + err); } catch (e) {}
}

function bildir(p, metin)
{
    try { p.sendActionBar(metin); } catch (err) {}
}

// ============================================================================
//  PARCACIK ve SES
// ============================================================================
function ptip(isim)
{
    if (PT[isim] === undefined)
    {
        var t = null;

        try { t = mappet.getParticleType(isim); } catch (err) { t = null; }

        PT[isim] = (t === undefined) ? null : t;
    }

    return PT[isim];
}

function par(w, isim, x, y, z, n, dx, dy, dz, hiz)
{
    if (!CFG.partikul) return;

    var t = ptip(isim);

    if (t === null) return;

    try { w.spawnParticles(t, true, x, y, z, n, dx, dy, dz, hiz); } catch (err) {}
}

// Renkli toz: adet 0 iken (dx, dy, dz) renk olur
function toz(w, k, x, y, z)
{
    par(w, "reddust", x, y, z, 0, k[0], k[1], k[2], 1);
}

function ses(w, isim, q, siddet, perde)
{
    if (!CFG.ses) return;

    try { w.playSound(isim, q.x, q.y, q.z, siddet, perde); } catch (err) {}
}

// ----------------------------------------------------------------------------
//  OZEL SESLER  (Mappet ses sistemi: playAudio; dosyalar world/mappet/sounds/doom/<ad>.ogg)
// ----------------------------------------------------------------------------
// ad -> ozel ses calmazsa yerine calan Minecraft sesleri [ses, siddet, perde]
var SES = {
    mod_ac:       [["block.enchantment_table.use", 1.0, 0.7], ["entity.illusion_illager.prepare_mirror", 0.7, 1.3]],
    mod_kapa:     [["block.piston.contract", 0.8, 0.6], ["block.fire.extinguish", 0.5, 0.7]],
    ucus_ac:      [["entity.firework.launch", 0.8, 0.7]],
    ucus_kapa:    [["block.piston.contract", 0.6, 1.5]],
    blink:        [["entity.endermen.teleport", 0.9, 1.4]],
    shock:        [["entity.lightning.impact", 0.7, 1.7]],
    blast_atis:   [["entity.blaze.shoot", 0.9, 0.9]],
    patlama:      [["entity.generic.explode", 1.2, 1.0]],
    kalkan_ac:    [["block.end_portal_frame.fill", 0.9, 0.6], ["item.shield.block", 0.5, 0.6]],
    kalkan_vurus: [["block.glass.hit", 0.7, 1.6]],
    kalkan_kir:   [["block.glass.break", 1.2, 0.7]],
    tk_ac:        [["entity.illusion_illager.cast_spell", 0.9, 1.2]],
    tk_firlat:    [["entity.wither.shoot", 0.7, 1.4]],
    bot_cagir:    [["block.anvil.place", 0.7, 0.6], ["entity.zombie_villager.converted", 0.6, 1.4]],
    lazer:        [["entity.shulker.shoot", 0.5, 1.7]],
    portal_ac:    [["block.end_portal.spawn", 0.35, 1.6], ["block.portal.trigger", 0.4, 1.8]],
    portal_kapa:  [["block.fire.extinguish", 0.6, 1.4]],
    portal_gecis: [["entity.endermen.teleport", 0.5, 1.6]],
    bolt:         [["entity.shulker.shoot", 0.45, 1.7]],
    lanet:        [["entity.evocation_illager.prepare_attack", 1.0, 0.7], ["entity.elder_guardian.curse", 0.5, 1.2]],
    isin_bas:     [["entity.enderdragon.growl", 0.5, 1.7], ["entity.guardian.attack", 1.0, 0.6]],
    ulti_bas:     [["entity.wither.spawn", 0.5, 0.6], ["entity.evocation_illager.prepare_wololo", 0.9, 0.6]],
    ulti_vurus:   [["entity.lightning.thunder", 2.0, 0.7], ["entity.generic.explode", 1.5, 0.6]]
};

// Paketteki butun ses dosyalari (sunucuya bir kez onceden yuklenir)
var SES_DOSYA = ["mod_ac", "mod_kapa", "ucus_ac", "ucus_kapa", "ucus_dongu", "blink", "shock", "blast_sarj", "blast_atis",
    "patlama", "kalkan_ac", "kalkan_dongu", "kalkan_vurus", "kalkan_kir", "tk_ac", "tk_dongu", "tk_firlat", "bot_cagir",
    "lazer", "portal_ac", "portal_kapa", "portal_gecis", "bolt", "lanet", "isin_bas", "isin_dongu", "ulti_bas", "ulti_vurus"];

var SES_DURUM = { yok: false, yuklendi: false };

function sesYukle()
{
    if (SES_DURUM.yuklendi || SES_DURUM.yok || !CFG.ozelSes) return;

    SES_DURUM.yuklendi = true;

    for (var i = 0; i < SES_DOSYA.length; i++)
    {
        try { mappet.loadAudio(CFG.sesKlasor + SES_DOSYA[i]); }
        catch (err) { SES_DURUM.yok = true; return; }
    }
}

// Bir noktada ozel ses calar; calamazsa (dosya yok, eski Mappet) SES tablosundaki Minecraft seslerini calar.
// siddet ve perde istege bagli carpanlardir (1 = dosyadaki gibi). Donus: calma kimligi ya da null.
function efekt(w, ad, q, siddet, perde)
{
    if (!CFG.ses || !w || !q) return null;

    var sd = siddet === undefined ? 1 : siddet;
    var pd = perde === undefined ? 1 : perde;

    if (CFG.ozelSes && !SES_DURUM.yok)
    {
        try
        {
            var h = w.playAudio(CFG.sesKlasor + ad, q.x, q.y, q.z, CFG.sesMenzil, false,
                sinirla(CFG.sesSiddet * sd, 0, 1), sinirla(pd, 0.5, 2));

            if (h) return String(h);
        }
        catch (err) { SES_DURUM.yok = true; }
    }

    var Y = SES[ad] || [];

    for (var i = 0; i < Y.length; i++) ses(w, Y[i][0], q, Y[i][1] * sd, Y[i][2] * pd);

    return null;
}

// Oyuncuyu izleyen ozel ses (dongu = true: durdurulana kadar tekrarlar). Yalnizca ozel ses calabiliyorsa calar.
function dongu(p, r, ad, siddet, tekrar)
{
    if (!CFG.ses || !CFG.ozelSes || SES_DURUM.yok) return false;

    donguDur(p, r, ad, 0);

    try
    {
        var h = p.playAudio(CFG.sesKlasor + ad, CFG.sesMenzil, tekrar !== false,
            sinirla(CFG.sesSiddet * (siddet === undefined ? 1 : siddet), 0, 1), 1);

        if (!h) return false;

        r.sesler[ad] = String(h);

        return true;
    }
    catch (err) { SES_DURUM.yok = true; }

    return false;
}

function donguVar(r, ad)
{
    return !!(r.sesler && r.sesler[ad]);
}

// tick > 0: o kadar tick'te sesi kisarak durdurur
function donguDur(p, r, ad, tick)
{
    if (!r.sesler || !r.sesler[ad]) return;

    var h = r.sesler[ad];

    delete r.sesler[ad];

    try
    {
        var w = p.getWorld();

        if (tick > 0) w.fadeAudio(h, 0, tick);
        else w.stopAudio(h);
    }
    catch (err) {}
}

function donguHepsiDur(p, r)
{
    if (!r.sesler) return;

    for (var ad in r.sesler)
    {
        if (r.sesler.hasOwnProperty(ad)) donguDur(p, r, ad, 4);
    }

    r.sesler = {};
}

// a ile b arasina "adet" parcali cizgi
function cizgiN(w, k, a, b, adet)
{
    if (adet < 1) adet = 1;

    for (var i = 0; i <= adet; i++)
    {
        var f = i / adet;

        toz(w, k, ara(a.x, b.x, f), ara(a.y, b.y, f), ara(a.z, b.z, f));
    }
}

// a ile b arasina "aralik" blokta bir nokta (en cok "maks" nokta)
function cizgi(w, k, a, b, aralik, maks)
{
    var n = Math.ceil(mesafe(a, b) / aralik);

    if (n > maks) n = maks;

    cizgiN(w, k, a, b, n);
}

// u ve v birim vektorlerinin gerdigi duzlemde cember
function cember(w, k, c0, u, v, yr, n, a0)
{
    for (var i = 0; i < n; i++)
    {
        var a = a0 + i * 6.2832 / n;
        var ca = Math.cos(a) * yr, sa = Math.sin(a) * yr;

        toz(w, k, c0.x + u.x * ca + v.x * sa, c0.y + u.y * ca + v.y * sa, c0.z + u.z * ca + v.z * sa);
    }
}

// Yildiz cokgeni: kose i, kose i + atla ile birlesir (6/2 = heksagram, 5/2 = pentagram)
function yildiz(w, k, c0, u, v, yr, kose, atla, a0, adet)
{
    for (var i = 0; i < kose; i++)
    {
        var a1 = a0 + i * 6.2832 / kose;
        var a2 = a0 + (i + atla) * 6.2832 / kose;
        var p1 = nokta(c0.x + (u.x * Math.cos(a1) + v.x * Math.sin(a1)) * yr,
                       c0.y + (u.y * Math.cos(a1) + v.y * Math.sin(a1)) * yr,
                       c0.z + (u.z * Math.cos(a1) + v.z * Math.sin(a1)) * yr);
        var p2 = nokta(c0.x + (u.x * Math.cos(a2) + v.x * Math.sin(a2)) * yr,
                       c0.y + (u.y * Math.cos(a2) + v.y * Math.sin(a2)) * yr,
                       c0.z + (u.z * Math.cos(a2) + v.z * Math.sin(a2)) * yr);

        cizgiN(w, k, p1, p2, adet);
    }
}

// Buyu cemberi: dis halka + ic halka + heksagram
function buyuCemberi(w, c0, u, v, yr, a0, yogun)
{
    var n = Math.round((10 + yr * 9) * yogun);

    cember(w, RENK.yesil, c0, u, v, yr, n, a0);
    cember(w, RENK.turkuaz, c0, u, v, yr * 0.74, Math.round(n * 0.7), -a0);
    yildiz(w, RENK.acik, c0, u, v, yr * 0.74, 6, 2, a0, Math.max(2, Math.round(yr * 3 * yogun)));
}

// Yere yatik duzlem
var YATAY_U = { x: 1, y: 0, z: 0 };
var YATAY_V = { x: 0, y: 0, z: 1 };
var YUKARI  = { x: 0, y: 1, z: 0 };

// Kure yuzeyine rastgele noktalar
function kure(w, k, c0, yr, n)
{
    for (var i = 0; i < n; i++)
    {
        var u = rnd(-1, 1), a = rnd(0, 6.2832), s = Math.sqrt(1 - u * u);

        toz(w, k, c0.x + yr * s * Math.cos(a), c0.y + yr * u, c0.z + yr * s * Math.sin(a));
    }
}

// Renkli patlama: disa sacilan toz + kivilcim
function patlamaFx(w, q, yr, k)
{
    kure(w, k, q, yr * 0.5, 14);
    kure(w, RENK.beyaz, q, yr, 18);
    par(w, "fireworksSpark", q.x, q.y, q.z, 24, 0.2, 0.2, 0.2, 0.18);
    par(w, "explode", q.x, q.y, q.z, 8, yr * 0.3, yr * 0.3, yr * 0.3, 0.02);
}

// ============================================================================
//  YETKI, DURUM, ENERJI
// ============================================================================
function yetkili(p)
{
    if (CFG.herkesKullansin) return true;

    var isim = isimAl(p).toLowerCase();

    for (var i = 0; i < CFG.yetkililer.length; i++)
    {
        if (String(CFG.yetkililer[i]).toLowerCase() === isim) return true;
    }

    return false;
}

function yetBul(id)
{
    for (var i = 0; i < YET.length; i++) if (YET[i].id === id) return YET[i];

    return null;
}

function rtAl(p)
{
    var id = kimlik(p);
    var r = RT[id];

    if (!r)
    {
        r = {
            id: id, ad: isimAl(p), jeton: 0, t: 0, nabiz: 0, hata: 0,
            tech: CFG.techMax, magic: CFG.magicMax, sonT: -999, sonM: -999,
            cd: {},
            hudAcik: false, hudSon: "", hudDeneme: false, cubukT: 0,
            ucus: false, ucusKademe: 0, dusme: 0,
            kalkan: false, kalkanT: 0,
            tk: null,
            blast: null,
            bolt: false, boltT: 0, boltEl: 1,
            isin: false, isinT: 0, kirik: [],
            mermiler: [],
            lanetler: [],
            portalA: null, portalB: null, bagisik: {},
            botlar: [],
            ulti: null,
            sonHedef: null,
            sesler: {},
            secili: 0, panel: false, olu: false,
            anim: null, animDurus: "", pozAd: "",
            cubukSec: 0, cubukAcik: false, cubukImza: [], cubukSon: -1, cubukSupur: 0, oluYer: null,
            secimAcik: false, secimSon: "", fx: []
        };

        RT[id] = r;
    }

    return r;
}

function modAcik(p)
{
    try { return Number(p.getStates().getNumber("doom_acik")) === 1; } catch (err) { return false; }
}

// Dongu yasiyor mu? (sunucu yeniden baslayinca state 1 kalir ama dongu olmustur)
function donguCanli(r)
{
    return !!r && r.jeton !== 0 && (Date.now() - r.nabiz) < 3000;
}

function hudIstek(p)
{
    try
    {
        var s = p.getStates();

        return !s.has("doom_hud") || Number(s.getNumber("doom_hud")) === 1;
    }
    catch (err) { return true; }
}

function yeter(r, tur, miktar)
{
    if (tur === "T") return r.tech >= miktar;
    if (tur === "M") return r.magic >= miktar;

    return r.tech >= miktar && r.magic >= miktar;
}

function harca(r, tur, miktar)
{
    if (tur === "T" || tur === "TM")
    {
        r.tech = Math.max(0, r.tech - miktar);
        r.sonT = r.t;
    }

    if (tur === "M" || tur === "TM")
    {
        r.magic = Math.max(0, r.magic - miktar);
        r.sonM = r.t;
    }
}

function bekle(r, y, tick)
{
    r.cd[y.id] = r.t + (tick === undefined ? y.bekleme : tick);
}

function kalanBekleme(r, y)
{
    var k = sayi(r.cd[y.id], 0) - r.t;

    return k > 0 ? k : 0;
}

function turAdi(tur)
{
    return tur === "T" ? "Tech" : (tur === "M" ? "Magic" : "Tech + Magic");
}

function turRenk(tur)
{
    return tur === "T" ? "\u00a7b" : (tur === "M" ? "\u00a7a" : "\u00a76");
}

// Yetenek su an "acik" mi (HUD'da parlar)
function yetAktif(r, id)
{
    if (id === "kalkan") return r.kalkan;
    if (id === "tk") return r.tk !== null;
    if (id === "blast") return r.blast !== null;
    if (id === "bolt") return r.bolt;
    if (id === "isin") return r.isin;
    if (id === "ulti") return r.ulti !== null;
    if (id === "bot") return r.botlar.length > 0;
    if (id === "portal") return r.portalA !== null;

    return false;
}

// ============================================================================
//  HUD
// ============================================================================
// Minecraft varsayilan yazi tipinde dar harfler (digerleri 6 piksel ilerler)
var DAR = { "i": 2, "l": 3, "t": 4, "I": 4, "f": 5, "k": 5, " ": 4, ".": 2, ",": 2, ":": 2, "!": 2, "|": 2,
            "'": 3, "(": 5, ")": 5, "<": 5, ">": 5, "*": 5 };

// Renk kodlarini saymadan metnin piksel genisligi
function genislik(metin)
{
    var g = 0, kalin = false;

    for (var i = 0; i < metin.length; i++)
    {
        var h = metin.charAt(i);

        if (h === "\u00a7")
        {
            var kod = metin.charAt(i + 1);

            kalin = (kod === "l") ? true : ((kod === "n" || kod === "o" || kod === "m" || kod === "k") ? kalin : false);
            i++;

            continue;
        }

        g += (DAR[h] === undefined ? 6 : DAR[h]) + (kalin ? 1 : 0);
    }

    return g;
}

function tekrar(h, n)
{
    var s = "";

    for (var i = 0; i < n; i++) s += h;

    return s;
}

// Tam "px" piksellik bosluk: normal bosluk 4, kalin bosluk 5 piksel
function bosluk(px)
{
    if (px < 4) return "";

    var b = px % 4;
    var a = (px - 5 * b) / 4;

    if (a < 0) { a = Math.floor(px / 4); b = 0; }

    return (b > 0 ? "\u00a7l" + tekrar(" ", b) + "\u00a7r" : "") + tekrar(" ", a);
}

function cubuk(oran, renk, w)
{
    var n = Math.floor(w / 2);
    var dolu = Math.round(n * sinirla(oran, 0, 1));

    return renk + tekrar("|", dolu) + "\u00a78" + tekrar("|", n - dolu);
}

function sureYaz(tick)
{
    var sn = tick / 20;

    return sn >= 10 ? String(Math.ceil(sn)) + "s" : sn.toFixed(1) + "s";
}

// HUD'da tek yetenek hucresi. Tus etiketi (harf) bossa hazir yetenek enerji renginde, alti cizili yazilir.
function hucre(r, y)
{
    var kalan = kalanBekleme(r, y);
    var on = y.harf ? y.harf + " " : "";

    if (yetAktif(r, y.id))
    {
        var ek = " \u00a7e<";

        if (y.id === "portal") ek = r.portalB ? " \u00a772/2" : " \u00a771/2";
        else if (y.id === "bot") ek = " \u00a77x" + r.botlar.length;

        return "\u00a7e" + on + y.kisa + ek;
    }

    if (kalan > 0) return "\u00a78" + on + y.kisa + " \u00a77" + sureYaz(kalan);
    if (!yeter(r, y.tur, y.bedel)) return "\u00a78" + on + y.ad;
    if (y.harf) return turRenk(y.tur) + y.harf + " \u00a7f" + y.ad;

    return turRenk(y.tur) + "\u00a7n" + y.ad + "\u00a7r";
}

function hudMetin(r)
{
    var W = CFG.hudGenislik;
    var s = [];
    var bas = "\u00a72\u00a7l" + CFG.baslik + "\u00a7r";

    if (r.ucus) bas += "  \u00a77Ucus \u00a7b" + (r.ucusKademe + 1) + "/3";

    s.push(bas);

    var t1 = "\u00a7bTech", t2 = "\u00a7f" + Math.floor(r.tech) + " \u00a77/ " + CFG.techMax;
    var m1 = "\u00a7aMagic", m2 = "\u00a7f" + Math.floor(r.magic) + " \u00a77/ " + CFG.magicMax;

    s.push(t1 + bosluk(W - genislik(t1) - genislik(t2)) + t2);
    s.push(cubuk(r.tech / CFG.techMax, "\u00a7b", W));
    s.push(m1 + bosluk(W - genislik(m1) - genislik(m2)) + m2);
    s.push(cubuk(r.magic / CFG.magicMax, "\u00a7a", W));

    return s.concat(yetenekSatirlari(r)).join("\n");
}

// Resimli HUD'da yazi alani: baslik ve cubuklar plakada, burada sayilar, ucus ve yetenekler
function hudMetinGrafik(r)
{
    var bas = "\u00a7bTech \u00a7f" + Math.floor(r.tech) + "  \u00a7aMagic \u00a7f" + Math.floor(r.magic);

    if (r.ucus) bas += "  \u00a77Ucus \u00a7b" + (r.ucusKademe + 1) + "/3";

    return [bas].concat(yetenekSatirlari(r)).join("\n");
}

function yetenekSatirlari(r)
{
    var yari = Math.floor(CFG.hudGenislik / 2);
    var s = [];

    for (var i = 0; i < YET.length; i += 2)
    {
        var sol = hucre(r, YET[i]);

        if (i + 1 < YET.length) sol += bosluk(yari - genislik(sol)) + hucre(r, YET[i + 1]);

        s.push(sol);
    }

    return s;
}

function hudNbt(metin, grafik)
{
    var t = mappet.createCompound();

    t.setString("Name", "label");
    t.setString("Label", metin);
    t.setInt("Max", CFG.hudGenislik);
    t.setFloat("AnchorX", 0);
    t.setFloat("AnchorY", 0);
    t.setInt("Color", 0xffffff);
    t.setBoolean("Shadow", true);
    t.setFloat("ShadowX", 1);
    t.setFloat("ShadowY", 1);
    t.setInt("ShadowColor", 0);
    t.setBoolean("Lighting", false);
    t.setInt("Background", (grafik ? CFG.hudZeminGrafik : CFG.hudZemin) | 0);
    t.setFloat("Offset", 4);

    return t;
}

// Doku kutuphanesindeki adres (mp.tex:doom/...). Eski Mappet'te mappet.texture yoktur.
function doku(ad)
{
    var id = CFG.doku + ad;

    try { return String(mappet.texture(id)); } catch (err) { return "mp.tex:" + id; }
}

// Resimler sunucunun doku kutuphanesinde hazir mi (eski Mappet'te hep false)
function dokuHazir()
{
    try { return !!mappet.isTextureReady(CFG.doku + "hud_plaka.png"); } catch (err) { return false; }
}

function hudAc(p, r)
{
    r.hudAcik = false;
    r.hudSon = "";
    r.hudSahne = "";
    r.hudGrafik = false;
    r.hudCubuk = [-1, -1];

    if (!hudIstek(p)) return;

    var adaylar = [];

    if (CFG.hudGrafik && CFG.hudSahne && dokuHazir()) adaylar.push([CFG.hudSahne, true]);
    if (CFG.hudSahneYazi) adaylar.push([CFG.hudSahneYazi, false]);

    for (var i = 0; i < adaylar.length && !r.hudAcik; i++)
    {
        try { r.hudAcik = p.setupHUD(adaylar[i][0]) !== false; } catch (err) { r.hudAcik = false; }

        if (r.hudAcik)
        {
            r.hudSahne = adaylar[i][0];
            r.hudGrafik = adaylar[i][1];
        }
    }

    if (!r.hudAcik && adaylar.length && !r.hudDeneme)
    {
        r.hudDeneme = true;
        p.send(CFG.onek + "HUD sahnesi bulunamadi (world/mappet/huds/); enerji aksiyon cubugunda gosterilecek.");
    }
}

function hudKapat(p, r)
{
    if (r.hudAcik && r.hudSahne)
    {
        try { p.closeHUD(r.hudSahne); } catch (err) {}
    }

    r.hudAcik = false;
    r.hudSon = "";
}

// Resimli HUD'daki enerji cubugu: resim soldan sabit kalir, Pose ile yatayda daraltilir.
// i: 0 Tech (sahnede 2. sira), 1 Magic (3. sira). Yalnizca yuzde degisince gonderilir.
function hudCubuk(p, r, i, oran)
{
    var q = Math.round(sinirla(oran, 0, 1) * 100);

    if (r.hudCubuk[i] === q) return;

    r.hudCubuk[i] = q;

    var f = q / 100;
    var snbt = '{Name:"blockbuster.image",Texture:"' + doku(i === 0 ? "cubuk_tech.png" : "cubuk_magic.png") + '",Shaded:0b,Lighting:0b';

    if (q < 100) snbt += ",Pose:{P:[" + (-(1 - f) / 2).toFixed(4) + "f,0.0f,0.0f],S:[" + f.toFixed(4) + "f,1.0f,1.0f]}";

    p.changeHUDMorph(r.hudSahne, CFG.hudIndex + 2 + i, mappet.createCompound(snbt + "}"));
}

function hudGuncelle(p, r)
{
    if (r.hudAcik)
    {
        try
        {
            if (r.hudGrafik)
            {
                hudCubuk(p, r, 0, r.tech / CFG.techMax);
                hudCubuk(p, r, 1, r.magic / CFG.magicMax);
            }

            var metin = r.hudGrafik ? hudMetinGrafik(r) : hudMetin(r);

            if (metin === r.hudSon) return;

            r.hudSon = metin;
            p.changeHUDMorph(r.hudSahne, CFG.hudIndex, hudNbt(metin, r.hudGrafik));
        }
        catch (err) { hataYaz("hud", err); r.hudAcik = false; }

        return;
    }

    // Yedek: aksiyon cubugu (3 saniyede soner, saniyede bir yenilenir)
    if (r.t < r.cubukT) return;

    r.cubukT = r.t + 20;

    var acik = [];

    for (var i = 0; i < YET.length; i++) if (yetAktif(r, YET[i].id)) acik.push(YET[i].kisa);

    bildir(p, "\u00a7bTech \u00a7f" + Math.floor(r.tech) + " \u00a78| \u00a7aMagic \u00a7f" + Math.floor(r.magic)
        + (acik.length ? " \u00a78| \u00a7e" + acik.join(", ") : ""));
}

// ============================================================================
//  CEKIRDEK DONGU
// ============================================================================
function baslat(c, p)
{
    var r = rtAl(p);

    r.ad = isimAl(p);
    r.jeton = Math.floor(Math.random() * 1000000000) + 1;
    r.nabiz = Date.now();
    r.hata = 0;
    r.olu = false;

    try
    {
        var st = p.getStates();

        st.setNumber("doom_acik", 1);
        st.setNumber("doom_jeton", r.jeton);
    }
    catch (err) {}

    try { ucusArtigi(c, p); } catch (e2) {}

    botSupur(p, r);
    tusBypass(p, true);
    sesYukle();
    morphGiy(p);
    r.pozAd = "";
    r.animDurus = "";
    animOynat(p, r, "giris");
    hudAc(p, r);
    cubukAc(p, r);
    cekirdek(c, p, r.id, r.jeton);

    return r;
}

function durdur(c, p, r)
{
    var ucuyordu = r.ucus;

    herSeyiBirak(p, r, true);
    r.jeton = 0;

    // Havadayken kapandiysa dongu artik korumaz: yere inene kadar dusme hasarini ayri izle
    if (ucuyordu) dusmeKoru(c, p, 100);

    try { p.getStates().setNumber("doom_acik", 0); } catch (err) {}

    tusBypass(p, false);
    morphCikar(p);
    hudKapat(p, r);
    cubukKapat(p, r);
}

// Mappet'in tus bypass'i: acikken sunucu ayarlarindaki tus tetikleyicilerinin tuslari
// yalnizca tetikleyiciye gider (envanter, esya atma vb. calismaz). Eski Mappet'te metot yoktur, sessizce gecilir.
// Kapatma cagrisi CFG.tusBypass false olsa da gider: ayar sonradan kapatilirsa acik kalan bypass temizlenir.
function tusBypass(p, acik)
{
    if (!CFG.tusBypass && acik) return;

    try { p.setHotkeyOverride(acik); } catch (err) {}
}

// Surmekte olan her seyi keser. tam = true ise portal, lanet ve botlar da gider.
function herSeyiBirak(p, r, tam)
{
    var w = null;

    try { w = p.getWorld(); } catch (err) {}

    try { if (r.tk) tkBirak(p, r, w, false); } catch (e1) { r.tk = null; }
    try { if (r.kalkan) kalkanKapat(p, r); } catch (e2) { r.kalkan = false; }
    try { if (r.ucus) ucusKapat(p, r); } catch (e3) { r.ucus = false; }
    try { if (r.ulti) ultiBitir(r); } catch (e4) { r.ulti = null; }

    r.blast = null;
    r.bolt = false;
    r.isin = false;
    r.mermiler = [];
    r.anim = null;
    r.fx = [];
    donguHepsiDur(p, r);
    if (!tam) return;

    try { onarHepsi(r); } catch (e5) { r.kirik = []; }

    r.lanetler = [];
    r.portalA = null;
    r.portalB = null;
    r.bagisik = {};

    for (var i = 0; i < r.botlar.length; i++) botSil(w, r.botlar[i], true);

    r.botlar = [];
}

function cekirdek(c, p, id, jeton)
{
    var r = RT[id];

    if (!r || r.jeton !== jeton) return;

    // Oyuncu nesnesini tazele: olup dogunca ya da cikinca eski nesne gecersizdir
    if (r.t % 10 === 0)
    {
        var yeni = null;

        try { yeni = c.getServer().getPlayer(r.ad); } catch (err) { yeni = null; }

        if (!yeni)
        {
            herSeyiBirak(p, r, true);
            r.jeton = 0;        // state 1 kalir: "giris" baglanmissa girince surer

            return;
        }

        p = yeni;

        if (!modAcik(p))
        {
            herSeyiBirak(p, r, true);
            r.jeton = 0;
            tusBypass(p, false);
            morphCikar(p);
            hudKapat(p, r);
            cubukKapat(p, r);

            return;
        }

        // Baska bir kopya yeni dongu baslattiysa (ornegin Unique kapaliysa) bu dongu cekilir
        var sj = jeton;

        try { sj = Number(p.getStates().getNumber("doom_jeton")); } catch (e0) { sj = jeton; }

        if (sj !== jeton)
        {
            herSeyiBirak(p, r, true);
            r.jeton = 0;

            return;
        }
    }

    try
    {
        adim(c, p, r);
        r.hata = 0;
    }
    catch (err2)
    {
        r.hata++;
        hataYaz("dongu", err2);

        if (r.hata > 40)
        {
            try { p.send(CFG.onek + "\u00a7cDongu hata verdi ve durduruldu. Log'a bak."); } catch (e3) {}

            try { durdur(c, p, r); } catch (e4) { r.jeton = 0; }

            return;
        }
    }

    c.scheduleScript(1, function (ctx) { cekirdek(ctx, p, id, jeton); });
}

function calis(yer, f, c, p, r, w)
{
    try { f(c, p, r, w); } catch (err) { hataYaz(yer, err); }
}

function adim(c, p, r)
{
    r.t++;
    r.nabiz = Date.now();
    FX.kalan = CFG.fxButce;
    var w = p.getWorld();

    // Kirilan bloklarin onarimi oyuncu oluyken de surer
    calis("onar", onarAdim, c, p, r, w);

    calis("cubukSupur", cubukSupurAdim, c, p, r, w);
    calis("fx", fxAdim, c, p, r, w);
    // Olu oyuncu: her seyi birak, dogunca kaldigin yerden devam
    if (Number(p.getHp()) <= 0)
    {
        if (!r.olu)
        {
            r.olu = true;
            herSeyiBirak(p, r, false);

            // Olumde dusen yetenek esyalari 3 saniye boyunca toplanir
            r.oluYer = konum(p);
            r.cubukSupur = 60;
        }

        return;
    }

    if (r.olu)
    {
        r.olu = false;
        hudAc(p, r);
        r.pozAd = "?";      // dogunca poz yeniden gonderilir

        if (r.cubukAcik)
        {
            try { p.setHotbarIndex(CUBUK_ORTA); cubukKur(p, r, true); } catch (e5) { hataYaz("cubuk", e5); }

            secimHudAc(p, r);
        }
    }

    // Enerji yenilenmesi
    if (r.t - r.sonT > CFG.yenileBekleme && r.tech < CFG.techMax) r.tech = Math.min(CFG.techMax, r.tech + CFG.techYenile / 20);
    if (r.t - r.sonM > CFG.yenileBekleme && r.magic < CFG.magicMax) r.magic = Math.min(CFG.magicMax, r.magic + CFG.magicYenile / 20);

    calis("ucus", ucusAdim, c, p, r, w);
    calis("kalkan", kalkanAdim, c, p, r, w);
    calis("tk", tkAdim, c, p, r, w);
    calis("blast", blastAdim, c, p, r, w);
    calis("mermi", mermiAdim, c, p, r, w);
    calis("bolt", boltAdim, c, p, r, w);
    calis("isin", isinAdim, c, p, r, w);
    calis("portal", portalAdim, c, p, r, w);
    calis("lanet", lanetAdim, c, p, r, w);
    calis("ulti", ultiAdim, c, p, r, w);
    calis("anim", animAdim, c, p, r, w);
    calis("cubuk", cubukAdim, c, p, r, w);

    if (r.t % 10 === 0) calis("bot", botAdim, c, p, r, w);
    if (r.panel && r.t % 10 === 5) calis("panel", panelAdim, c, p, r, w);
    if (r.t % CFG.hudAralik === 0) hudGuncelle(p, r);
}

// ============================================================================
//  DOOM GORUNUMU  (Blockbuster morph'u)
// ============================================================================
// Doom karakteri (Blockbuster "fred" morph'u, govde parcalari EzoicDarkHood, EzoicGauntletB ve cape).
// Degistirmek icin Morph menusunden morph'un NBT'sini kopyalayip buraya tek tirnak icinde yapistir (satirlara bolmek
// gerekmez). "" = morph giydirme.
var DOOM_MORPH =
    '{Hitbox:{Eye:0.9f,Sneak:1.89f,Enabled:1b,Height:1.8f},Keybind:200,Animation:{Interp:21,Animates:1b,Duration:30},Skin:"https://mutluresim.com/images/20' +
    '26/12/06/epBJlX.png",CustomPose:{Size:[0.6f,1.8f,0.6f],Poses:{right_arm:{P:[-6.0f,-2.0f,0.0f]},left_leg:{P:[2.0f,-12.0f,0.0f]},right_armwear:{P:[0.0f,' +
    '-4.0f,0.0f],C:16777215},outer:{P:[0.0f,4.0f,0.0f]},left_legwear:{P:[0.0f,-6.0f,0.0f]},body:{P:[0.0f,8.0f,0.0f]},bodywear:{P:[0.0f,-6.0f,0.0f]},head:{P' +
    ':[0.0f,8.0f,0.0f]},left_arm:{P:[6.0f,-2.0f,0.0f]},right_leg:{P:[-2.0f,-12.0f,0.0f]},right_legwear:{P:[0.0f,-6.0f,0.0f]},anchor:{P:[0.0f,16.0f,0.0f],C:' +
    '16777215},left_armwear:{P:[0.0f,-4.0f,0.0f]}}},BodyParts:[{S:[0.75f,0.75f,0.75f],T:[0.0f,1.648438f,0.0f],Limb:"body",Morph:{Skin:"https://mutluresim.c' +
    'om/images/2026/11/27/eR9PtQ.png",CustomPose:{Size:[1.0f,1.0f,1.0f],Poses:{cloak_gem:{G:1.0f},rtail2_cube:{S:[0.0f,0.0f,0.0f]},cape_top:{S:[0.0f,0.0f,0' +
    '.0f]},hood_cover:{S:[0.0f,0.0f,0.0f]},hat_base:{S:[0.0f,0.0f,0.0f]},right_arm_base:{S:[0.0f,0.0f,0.0f]},left_arm_base:{S:[0.0f,0.0f,0.0f]},body_base:{' +
    'S:[0.0f,0.0f,0.0f]},ltail1_cube:{S:[0.0f,0.0f,0.0f]},cape_tail:{S:[0.0f,0.0f,0.0f]},left_leg_base:{},rtail1_cube:{S:[0.0f,0.0f,0.0f]},right_leg_base:{' +
    '},ltail2_cube:{S:[0.0f,0.0f,0.0f]},hood_rim:{S:[0.0f,0.0f,0.0f]},head_base:{S:[0.0f,0.0f,0.0f]},cape_cloth:{S:[0.0f,0.0f,0.0f]}}},Name:"blockbuster.Ez' +
    'oicDarkHood",ForcedSettings:0b}},{S:[0.75f,0.75f,0.75f],T:[0.195313f,1.125001f,0.0f],Limb:"body",Morph:{Skin:"https://mutluresim.com/images/2026/11/27' +
    '/eR9PtQ.png",CustomPose:{Size:[1.0f,1.0f,1.0f],Poses:{cloak_gem:{G:1.0f},rtail2_cube:{S:[0.0f,0.0f,0.0f]},cape_top:{S:[0.0f,0.0f,0.0f]},hood_cover:{S:' +
    '[0.0f,0.0f,0.0f]},hat_base:{S:[0.0f,0.0f,0.0f]},right_arm_base:{S:[0.0f,0.0f,0.0f]},left_arm_base:{S:[0.0f,0.0f,0.0f]},body_base:{S:[0.0f,0.0f,0.0f]},' +
    'ltail1_cube:{S:[0.0f,0.0f,0.0f]},cape_tail:{S:[0.0f,0.0f,0.0f]},left_leg_base:{},rtail1_cube:{S:[0.0f,0.0f,0.0f]},right_leg_base:{},ltail2_cube:{S:[0.' +
    '0f,0.0f,0.0f]},hood_rim:{S:[0.0f,0.0f,0.0f]},head_base:{S:[0.0f,0.0f,0.0f]},cape_cloth:{S:[0.0f,0.0f,0.0f]}}},Name:"blockbuster.EzoicDarkHood",ForcedS' +
    'ettings:0b}},{S:[0.75f,0.75f,0.75f],T:[-0.195313f,1.125001f,0.0f],Limb:"body",Morph:{Skin:"https://mutluresim.com/images/2026/11/27/eR9PtQ.png",Custom' +
    'Pose:{Size:[1.0f,1.0f,1.0f],Poses:{cloak_gem:{G:1.0f},rtail2_cube:{S:[0.0f,0.0f,0.0f]},cape_top:{S:[0.0f,0.0f,0.0f]},hood_cover:{S:[0.0f,0.0f,0.0f]},h' +
    'at_base:{S:[0.0f,0.0f,0.0f]},right_arm_base:{S:[0.0f,0.0f,0.0f]},left_arm_base:{S:[0.0f,0.0f,0.0f]},body_base:{S:[0.0f,0.0f,0.0f]},ltail1_cube:{S:[0.0' +
    'f,0.0f,0.0f]},cape_tail:{S:[0.0f,0.0f,0.0f]},left_leg_base:{},rtail1_cube:{S:[0.0f,0.0f,0.0f]},right_leg_base:{},ltail2_cube:{S:[0.0f,0.0f,0.0f]},hood' +
    '_rim:{S:[0.0f,0.0f,0.0f]},head_base:{S:[0.0f,0.0f,0.0f]},cape_cloth:{S:[0.0f,0.0f,0.0f]}}},Name:"blockbuster.EzoicDarkHood",ForcedSettings:0b}},{T:[0.' +
    '0f,1.5f,0.0f],Limb:"head",Morph:{Skin:"https://mutluresim.com/images/2026/11/27/eR9s69.png",CustomPose:{Size:[1.0f,1.0f,1.0f],Poses:{cloak_gem:{S:[0.0' +
    'f,0.0f,0.0f]},rtail2_cube:{S:[0.0f,0.0f,0.0f]},cape_top:{S:[0.0f,0.0f,0.0f]},hood_cover:{S:[0.0f,0.0f,0.0f]},hat_base:{S:[0.0f,0.0f,0.0f]},right_arm_b' +
    'ase:{S:[0.0f,0.0f,0.0f]},left_arm_base:{S:[0.0f,0.0f,0.0f]},body_base:{S:[0.0f,0.0f,0.0f]},ltail1_cube:{S:[0.0f,0.0f,0.0f]},cape_tail:{S:[0.0f,0.0f,0.' +
    '0f]},left_leg_base:{},rtail1_cube:{S:[0.0f,0.0f,0.0f]},right_leg_base:{},ltail2_cube:{S:[0.0f,0.0f,0.0f]},hood_rim:{P:[0.0f,6.78125f,0.4375f],S:[0.75f' +
    ',0.75f,0.75f],C:-16744448,G:1.0f},head_base:{S:[0.0f,0.0f,0.0f]},cape_cloth:{S:[0.0f,0.0f,0.0f]}}},Name:"blockbuster.EzoicDarkHood",ForcedSettings:0b}' +
    '},{T:[0.0f,1.5f,0.0f],Limb:"body",Morph:{Skin:"https://mutluresim.com/images/2026/11/27/eR9s69.png",CustomPose:{Size:[1.0f,1.0f,1.0f],Poses:{cloak_gem' +
    ':{S:[0.0f,0.0f,0.0f]},rtail2_cube:{S:[0.0f,0.0f,0.0f]},cape_top:{S:[0.0f,0.0f,0.0f]},hood_cover:{S:[0.0f,0.0f,0.0f]},hat_base:{S:[0.0f,0.0f,0.0f]},rig' +
    'ht_arm_base:{S:[0.0f,0.0f,0.0f]},left_arm_base:{S:[0.0f,0.0f,0.0f]},body_base:{C:-16744448,G:1.0f},ltail1_cube:{S:[0.0f,0.0f,0.0f]},cape_tail:{S:[0.0f' +
    ',0.0f,0.0f]},left_leg_base:{},rtail1_cube:{S:[0.0f,0.0f,0.0f]},right_leg_base:{},ltail2_cube:{S:[0.0f,0.0f,0.0f]},hood_rim:{P:[0.0f,6.78125f,0.4375f],' +
    'S:[0.0f,0.0f,0.0f]},head_base:{S:[0.0f,0.0f,0.0f]},cape_cloth:{S:[0.0f,0.0f,0.0f]}}},Name:"blockbuster.EzoicDarkHood",ForcedSettings:0b}},{R:[185.0f,0' +
    '.0f,0.0f],Target:1b,Limb:"body",Morph:{Skin:"https://mutluresim.com/images/2026/11/27/eRTnqM.png",CustomPose:{Size:[0.6f,0.9f,0.6f],Poses:{head:{P:[0.' +
    '0f,0.0f,-2.0f],R:[-15.0f,180.0f,0.0f],S:[1.0f,1.5f,0.5f],C:-16744448,G:1.0f}}},Name:"blockbuster.cape",ForcedSettings:0b}},{R:[185.0f,15.0f,-30.0f],Ta' +
    'rget:1b,Limb:"body",Morph:{Skin:"https://mutluresim.com/images/2026/11/27/eRTnqM.png",CustomPose:{Size:[0.6f,0.9f,0.6f],Poses:{head:{P:[0.0f,0.0f,-2.0' +
    'f],R:[-15.0f,180.0f,0.0f],S:[1.0f,1.5f,0.5f],C:-16744448,G:1.0f}}},Name:"blockbuster.cape",ForcedSettings:0b}},{R:[185.0f,15.0f,-15.0f],Target:1b,Limb' +
    ':"body",Morph:{Skin:"https://mutluresim.com/images/2026/11/27/eRTnqM.png",CustomPose:{Size:[0.6f,0.9f,0.6f],Poses:{head:{P:[0.0f,0.0f,-2.0f],R:[-15.0f' +
    ',180.0f,0.0f],S:[1.0f,1.5f,0.5f],C:-16744448,G:1.0f}}},Name:"blockbuster.cape",ForcedSettings:0b}},{R:[185.0f,-15.0f,15.0f],Target:1b,Limb:"body",Morp' +
    'h:{Skin:"https://mutluresim.com/images/2026/11/27/eRTnqM.png",CustomPose:{Size:[0.6f,0.9f,0.6f],Poses:{head:{P:[0.0f,0.0f,-2.0f],R:[-15.0f,180.0f,0.0f' +
    '],S:[1.0f,1.5f,0.5f],C:-16744448,G:1.0f}}},Name:"blockbuster.cape",ForcedSettings:0b}},{R:[185.0f,-15.0f,30.0f],Target:1b,Limb:"body",Morph:{Skin:"htt' +
    'ps://mutluresim.com/images/2026/11/27/eRTnqM.png",CustomPose:{Size:[0.6f,0.9f,0.6f],Poses:{head:{P:[0.0f,0.0f,-2.0f],R:[-15.0f,180.0f,0.0f],S:[1.0f,1.' +
    '5f,0.5f],C:-16744448,G:1.0f}}},Name:"blockbuster.cape",ForcedSettings:0b}},{R:[270.0f,0.0f,0.0f],S:[0.5f,0.5f,0.5f],T:[0.0f,0.21875f,0.15625f],Limb:"r' +
    'ight_arm",Morph:{Skin:"https://mutluresim.com/images/2026/11/27/eRTgUS.png",CustomPose:{Size:[1.0f,1.0f,1.0f],Poses:{fist_guard_0:{C:-16744448,G:1.0f}' +
    ',void_spike4_0:{C:-16744448,G:1.0f},gauntlet_shoulder_0:{C:-16744448,G:1.0f},gauntlet_shoulder_1:{C:-16744448,G:1.0f},fist_guard_1:{C:-16744448,G:1.0f' +
    '},void_spike2_0:{C:-16744448,G:1.0f},void_spike3_0:{C:-16744448,G:1.0f},gauntlet_shoulder_4:{C:-16744448,G:1.0f},arm_pad_5:{C:-16744448,G:1.0f},gauntl' +
    'et_shoulder_2:{C:-16744448,G:1.0f},arm_pad_4:{C:-16744448,G:1.0f},gauntlet_shoulder_3:{C:-16744448,G:1.0f},arm_pad_3:{C:-16744448,G:1.0f},arm_pad_2:{C' +
    ':-16744448,G:1.0f},arm_pad_1:{C:-16744448,G:1.0f},arm_pad_0:{C:-16744448,G:1.0f},gauntlet_arm2_1:{C:-16744448,G:1.0f},gauntlet_arm2_0:{C:-16744448,G:1' +
    '.0f},big_void_stone_1:{C:-16744448,G:1.0f},big_void_stone_0:{C:-16744448,G:1.0f},thumb_1:{C:-16744448,G:1.0f},gauntlet_arm_0:{C:-16744448,G:1.0f},void' +
    '_stone_knuckle_0:{C:-16744448,G:1.0f},thumb_0:{C:-16744448,G:1.0f},cube_r2_0:{C:-16744448,G:1.0f},cube_r1_0:{C:-16744448,G:1.0f},gauntlet_fist_0:{C:-1' +
    '6744448,G:1.0f},void_spike_0:{C:-16744448,G:1.0f}}},Name:"blockbuster.EzoicGauntletB",ForcedSettings:0b}}],Settings:{Hands:0b,Speed:0.1f,Action:"null"' +
    ',ShadowOption:0,Abilities:[],Updates:1b,HP:2000,Attack:"null",Hostile:1b},Name:"blockbuster.fred",ForcedSettings:1b}';

// Mod acilinca: oyuncunun o anki morph'unu kaydeder ve Doom'a burundurur (Doombot'lar da bu gorunumu kopyalar)
function morphGiy(p)
{
    if (!CFG.morphGiy || !DOOM_MORPH) return;

    try
    {
        var st = p.getStates();

        // Zaten Doom'daysa (ornegin yeniden giris) eski morph'un uzerine yazma
        if (sayi(st.getNumber("doom_morph"), 0) !== 1)
        {
            var eski = "";

            try
            {
                var m = p.getMorph();

                if (m) eski = String(m.toNBT());
            }
            catch (e1) { eski = ""; }

            st.setString("doom_eski_morph", eski);
        }

        var dm = mappet.createMorph(DOOM_MORPH);

        if (dm && p.setMorph(dm)) st.setNumber("doom_morph", 1);
    }
    catch (err) { hataYaz("morphGiy", err); }
}

// Mod kapaninca: oyuncu Doom morph'u giydirildiyse eski morph'una (yoksa kendi haline) doner
function morphCikar(p)
{
    try
    {
        var st = p.getStates();

        if (sayi(st.getNumber("doom_morph"), 0) !== 1) return;

        var eski = "";

        try { eski = String(st.getString("doom_eski_morph") || ""); } catch (e1) { eski = ""; }

        var m = null;

        if (eski) { try { m = mappet.createMorph(eski); } catch (e2) { m = null; } }

        p.setMorph(m);
        st.setNumber("doom_morph", 0);
        st.setString("doom_eski_morph", "");
    }
    catch (err) { hataYaz("morphCikar", err); }
}

// ============================================================================
//  3D EFEKTLER  (Blockbuster resim / parcacik / isik morph'lari, Mappet displayMorph)
// ============================================================================
// Parlayan kureler, genisleyen sok dalgalari, yerde donen rune cemberleri, simsek sutunlari, girdaplar, kalkan
// kabarcigi, roket alevi ve gercek (dinamik) isik. Resimler: world/mappet/textures/doom/fx_*.png (beyaz, renk morph'ta).
// Herkes 64 blok uzaktan gorur. Ag yukunu sinirlamak icin oyuncu basina tick'te en fazla CFG.fxButce morph gider.
// Kapatmak icin CFG.fx3d = false (eski parcacik efektleri her durumda calisir).
var FX = { kalan: 0, onbellek: {}, boyut: 0 };

// Renkler (ARGB): yesil Doom buyusu, turkuaz Tech, beyaz cekirdek, mor lanet, kizil, altin
var FXR = { yesil: 0xff3dff8a, turkuaz: 0xff3fe8ff, mavi: 0xff4d8dff, beyaz: 0xffffffff, mor: 0xffb04dff,
    koyu: 0xff1d7a3e, kizil: 0xffff4a3a, altin: 0xffffd24a, turuncu: 0xffff9a3a, duman: 0xaa707070 };

function fxSayi(v) { var n = Math.round(Number(v) * 1000) / 1000; return (n === Math.floor(n) ? n + ".0" : String(n)) + "f"; }

function fxRenk(argb) { return argb | 0; }

// Resim morph'u. o: { bb: billboard, r: [x,y,z] derece (Pose), don: resmin kendi duzleminde donmesi, s: olcek, alfa: 0-1 }
// Blockbuster sirasi: resim once kendi duzleminde doner (Rotation), sonra Pose R uygulanir: once X, sonra Y, sonra Z.
// Yere yatik: r [90, 0, 0]. Bir yone bakan dik resim: r [0, -yaw, 0] (displayMorph'un yaw'i resimlere islemez).
function fxResim(dosya, renk, o)
{
    o = o || {};

    var s = o.s === undefined ? 1 : o.s;
    var rk = renk === undefined ? FXR.beyaz : renk;

    if (o.alfa !== undefined) rk = ((Math.round(sinirla(o.alfa, 0, 1) * 255) << 24) | (rk & 0xffffff));

    var poz = "S:[" + fxSayi(s) + "," + fxSayi(s) + "," + fxSayi(s) + "]";

    if (o.r) poz += ",R:[" + fxSayi(o.r[0]) + "," + fxSayi(o.r[1]) + "," + fxSayi(o.r[2]) + "]";
    if (o.p) poz += ",P:[" + fxSayi(o.p[0]) + "," + fxSayi(o.p[1]) + "," + fxSayi(o.p[2]) + "]";

    return '{Name:"blockbuster.image",Texture:"' + doku(dosya) + '",Shaded:0b,Lighting:0b,Billboard:' + (o.bb === false ? "0b" : "1b") +
        ",Color:" + fxRenk(rk) + (o.don ? ",Rotation:" + fxSayi(Math.round(o.don) % 360) : "") + ",Pose:{" + poz + "}}";
}

// Parcacik morph'u: resim morph'lari merkezden disari (out), iceri (in) ya da asagi (drop) savrulur
function fxParcacikNbt(resim, o)
{
    return '{Name:"particle",Mode:"morph",Frequency:' + (o.siklik || 1) + ",Duration:" + (o.sure || 2) + ",Delay:0,Cap:" + (o.tavan || 200) +
        ",Count:" + (o.adet || 8) + ",DX:" + fxSayi(o.dx === undefined ? 1 : o.dx).replace("f", "d") + ",DY:" + fxSayi(o.dy === undefined ? 1 : o.dy).replace("f", "d") +
        ",DZ:" + fxSayi(o.dz === undefined ? 1 : o.dz).replace("f", "d") + ",Speed:0.0d,Movement:" + snbtYazi(o.hareket || "out") +
        ",Life:" + (o.omur || 12) + ",Fade:" + (o.solma || 6) + ",Random:1b,Yaw:1b,Pitch:1b,Morph:" + resim + "}";
}

function fxMorph(nbt)
{
    var m = FX.onbellek[nbt];

    if (m) return m;

    // Onbellek sinirsiz buyumesin (donen cemberlerin her acisi ayri bir metin)
    if (FX.boyut > 400) { FX.onbellek = {}; FX.boyut = 0; }

    m = mappet.createMorph(nbt);
    FX.onbellek[nbt] = m;
    FX.boyut++;

    return m;
}

function fxHazir() { return CFG.fx3d && FX.kalan > 0; }

// Dunyada bir noktada gosterir (sure tick)
function fxYer(w, nbt, sure, q, yaw, pitch)
{
    if (!fxHazir() || !q) return;

    FX.kalan--;

    try { w.displayMorph(fxMorph(nbt), Math.max(1, Math.round(sure)), q.x, q.y, q.z, yaw || 0, pitch || 0, CFG.fxMenzil); }
    catch (err) { hataYaz("fx", err); FX.kalan = 0; }
}

// Varliga bagli gosterir (varlikla birlikte hareket eder)
function fxVarlik(e, nbt, sure, dx, dy, dz, don)
{
    if (!fxHazir() || !e) return;

    FX.kalan--;

    try { e.displayMorph(fxMorph(nbt), Math.max(1, Math.round(sure)), dx || 0, dy || 0, dz || 0, 0, 0, !!don); }
    catch (err) { hataYaz("fx", err); FX.kalan = 0; }
}

function fxParcacik(w, q, resim, o)
{
    fxYer(w, fxParcacikNbt(resim, o), (o.sure || 2) + (o.omur || 12) + 2, q);
}

// Gercek isik (Blockbuster "light" morph'u): cevresini aydinlatir
function fxIsik(w, q, seviye, sure)
{
    if (!CFG.fxIsik) return;

    fxYer(w, '{Name:"light",LightValue:' + sinirla(Math.round(seviye), 1, 15) + "}", sure, q);
}

// Zamanlanmis efekt kuyrugu (genisleyen halkalar vb.): her oyuncunun dongusunde calisir
function fxSira(r, gecikme, f)
{
    if (!CFG.fx3d) return;

    if (!r.fx) r.fx = [];

    if (r.fx.length < 300) r.fx.push({ t: r.t + gecikme, f: f });
}

function fxAdim(c, p, r, w)
{
    FX.kalan = CFG.fxButce;

    if (!r.fx || r.fx.length === 0) return;

    var kalan = [];

    for (var i = 0; i < r.fx.length; i++)
    {
        var x = r.fx[i];

        if (x.t <= r.t) { try { x.f(w); } catch (err) { hataYaz("fx", err); } }
        else kalan.push(x);
    }

    r.fx = kalan;
}

// Genisleyen halka / sok dalgasi. duz: yere paralel (yoksa baktigi yone dik)
function fxDalga(r, w, q, dosya, renk, r0, r1, adim, duz, yaw)
{
    for (var i = 0; i <= adim; i++)
    {
        (function (i)
        {
            fxSira(r, i, function (ww)
            {
                var f = i / adim;
                var nbt = fxResim(dosya, renk, { bb: false, s: ara(r0, r1, f) * 2, r: duz ? [90, 0, 0] : [0, -Math.round(yaw || 0), 0], alfa: 1 - f * 0.85 });

                fxYer(ww || w, nbt, 2, q);
            });
        })(i);
    }
}

// Patlama: beyaz flas, iki sok dalgasi, kivilcim, duman, isik
function fxPatlama(r, w, q, yr, renk)
{
    renk = renk || FXR.turkuaz;
    fxYer(w, fxResim("fx_kure.png", FXR.beyaz, { s: yr * 1.6 }), 3, q);
    fxYer(w, fxResim("fx_kure.png", renk, { s: yr * 2.6, alfa: 0.8 }), 5, q);
    fxDalga(r, w, nokta(q.x, q.y - 0.3, q.z), "fx_sok.png", renk, 0.4, yr * 1.5, 6, true);
    fxDalga(r, w, q, "fx_halka.png", FXR.beyaz, 0.3, yr * 1.1, 4, false);
    fxParcacik(w, q, fxResim("fx_kivilcim.png", renk, { s: 0.35 }), { adet: 14, dx: yr * 1.4, dy: yr, dz: yr * 1.4, omur: 10, solma: 6 });
    fxParcacik(w, q, fxResim("fx_duman.png", FXR.duman, { s: 1.3 }), { adet: 6, dx: yr, dy: yr * 0.8, dz: yr, omur: 26, solma: 18, hareket: "out" });
    fxIsik(w, q, 15, 6);
}

// Iki nokta arasi parlayan isin: yogun kure zinciri + beyaz cekirdek
function fxCizgi(w, a, b, renk, kalin, sure, aralik)
{
    var u = mesafe(a, b), n = Math.max(1, Math.min(14, Math.round(u / (aralik || 1.2))));

    for (var i = 0; i <= n; i++)
    {
        var f = i / n;
        var q = nokta(ara(a.x, b.x, f), ara(a.y, b.y, f), ara(a.z, b.z, f));

        fxYer(w, fxResim("fx_kure.png", renk, { s: kalin }), sure, q);
    }
}

// Yerde donen buyu cemberi (aci her cagride ilerler, boylece doner)
function fxCember(w, q, yr, renk, aci, sure, dosya)
{
    fxYer(w, fxResim(dosya || "fx_rune.png", renk, { bb: false, s: yr * 2, r: [90, 0, 0], don: aci }), sure, q);
}

// --- Yeteneklere ozel sahneler ---
function fxModAc(p, r, w)
{
    var q = konum(p);

    fxCember(w, nokta(q.x, q.y + 0.05, q.z), 2.2, FXR.yesil, 0, 30);
    fxDalga(r, w, nokta(q.x, q.y + 0.1, q.z), "fx_sok.png", FXR.yesil, 0.5, 4, 8, true);
    fxParcacik(w, nokta(q.x, q.y + 1, q.z), fxResim("fx_kure.png", FXR.yesil, { s: 0.25 }), { adet: 6, sure: 10, siklik: 2, dx: 1.5, dy: 2.5, dz: 1.5, omur: 16, hareket: "in" });
    fxIsik(w, nokta(q.x, q.y + 1, q.z), 12, 20);
}

function fxBlink(p, r, w, eski, yeni)
{
    // Cikis: iceri cokme; varis: flas + dik halka + kivilcim
    fxParcacik(w, eski, fxResim("fx_kure.png", FXR.yesil, { s: 0.3 }), { adet: 16, dx: 1.6, dy: 1.6, dz: 1.6, omur: 8, solma: 4, hareket: "in" });
    fxYer(w, fxResim("fx_kure.png", FXR.yesil, { s: 2.2, alfa: 0.7 }), 3, eski);
    fxCizgi(w, eski, yeni, FXR.turkuaz, 0.35, 4, 1.5);
    fxYer(w, fxResim("fx_kure.png", FXR.beyaz, { s: 1.8 }), 3, yeni);
    fxDalga(r, w, yeni, "fx_halka.png", FXR.yesil, 0.3, 2.2, 5, false, Number(p.getYaw()));
    fxDalga(r, w, nokta(yeni.x, yeni.y - 0.85, yeni.z), "fx_sok.png", FXR.turkuaz, 0.3, 2, 5, true);
    fxParcacik(w, yeni, fxResim("fx_kivilcim.png", FXR.turkuaz, { s: 0.3 }), { adet: 12, dx: 1.5, dy: 1.5, dz: 1.5, omur: 8 });
    fxIsik(w, yeni, 12, 6);
}

function fxSok(w, a, b, ilk)
{
    // Elektrik arki: parlak dugumler + uc noktada flas
    fxCizgi(w, a, b, FXR.mavi, 0.28, 3, 0.9);
    fxYer(w, fxResim("fx_kivilcim.png", FXR.beyaz, { s: 1.4 }), 3, b);
    fxYer(w, fxResim("fx_kure.png", FXR.mavi, { s: 1.6, alfa: 0.8 }), 4, b);
    fxParcacik(w, b, fxResim("fx_kivilcim.png", FXR.turkuaz, { s: 0.25 }), { adet: 8, dx: 1, dy: 1, dz: 1, omur: 6, solma: 4 });

    if (ilk) fxIsik(w, b, 11, 4);
}

function fxSarj(p, r, w, el, guc)
{
    fxYer(w, fxResim("fx_kure.png", guc >= 1 ? FXR.beyaz : FXR.turkuaz, { s: 0.35 + guc * 0.9 }), 3, el);

    if (r.t % 4 === 0) fxYer(w, fxResim("fx_halka.png", FXR.turkuaz, { s: 0.5 + guc * 0.8, don: r.t * 25 }), 4, el);
    if (r.t % 6 === 0) fxParcacik(w, el, fxResim("fx_kure.png", FXR.turkuaz, { s: 0.12 }), { adet: 4, dx: 1.2, dy: 1.2, dz: 1.2, omur: 8, hareket: "in" });
}

function fxMermi(w, q, guc)
{
    fxYer(w, fxResim("fx_kure.png", FXR.beyaz, { s: 0.5 + guc * 0.6 }), 2, q);
    fxYer(w, fxResim("fx_kure.png", FXR.turkuaz, { s: 1.0 + guc * 1.2, alfa: 0.75 }), 3, q);
}

function fxKalkan(p, r, w, yr)
{
    // Oyuncuya bagli altigen kabarcik (billboard: her acidan kure gibi gorunur) + ayakta halka
    fxVarlik(p, fxResim("fx_kalkan.png", FXR.yesil, { s: yr * 2.1, alfa: 0.55 }), 12, 0, 0.95, 0, false);
    fxVarlik(p, fxResim("fx_halka.png", FXR.turkuaz, { bb: false, s: yr * 2, r: [90, 0, 0], don: r.t * 6 }), 12, 0, 0.05, 0, false);
}

function fxKalkanVurus(r, w, q)
{
    fxYer(w, fxResim("fx_kalkan.png", FXR.beyaz, { s: 1.4, alfa: 0.9 }), 3, q);
    fxParcacik(w, q, fxResim("fx_kivilcim.png", FXR.yesil, { s: 0.25 }), { adet: 6, dx: 0.8, dy: 0.8, dz: 0.8, omur: 6 });
}

function fxKalkanKir(r, w, q, yr)
{
    fxPatlama(r, w, q, yr, FXR.yesil);
    fxParcacik(w, q, fxResim("fx_kalkan.png", FXR.yesil, { s: 0.5, alfa: 0.8 }), { adet: 10, dx: yr * 1.5, dy: yr, dz: yr * 1.5, omur: 14, hareket: "drop" });
}

function fxBotCagir(r, w, yer)
{
    var q = nokta(yer.x, yer.y + 0.05, yer.z);

    fxCember(w, q, 1.4, FXR.yesil, 0, 40);
    fxYer(w, fxResim("fx_simsek.png", FXR.yesil, { s: 4, p: [0, 1.6, 0] }), 6, q);
    fxDalga(r, w, q, "fx_sok.png", FXR.turkuaz, 0.3, 2.5, 6, true);
    fxParcacik(w, nokta(q.x, q.y + 1, q.z), fxResim("fx_kivilcim.png", FXR.yesil, { s: 0.3 }), { adet: 12, dx: 1.2, dy: 2.2, dz: 1.2, omur: 12 });
    fxIsik(w, nokta(q.x, q.y + 1, q.z), 13, 12);
}

function fxTk(r, w, q)
{
    fxYer(w, fxResim("fx_kure.png", FXR.yesil, { s: 1.4, alfa: 0.45 }), 6, q);
    fxYer(w, fxResim("fx_halka.png", FXR.yesil, { s: 1.1, don: r.t * 20 }), 6, q);
}

function fxPortal(r, w, pt, cift, renk)
{
    var yaw = Math.round(yawAl(pt.nx, pt.nz));
    var s = CFG.portalYaricap * 2.3;

    fxYer(w, fxResim("fx_girdap.png", renk, { bb: false, s: s, r: [0, -yaw, 0], don: r.t * 18, alfa: cift ? 0.95 : 0.4 }), 5, pt);
    fxYer(w, fxResim("fx_halka.png", FXR.beyaz, { bb: false, s: s * 1.05, r: [0, -yaw, 0], alfa: cift ? 0.9 : 0.4 }), 5, pt);

    if (cift && r.t % 8 === 0) fxIsik(w, pt, 10, 10);
}

function fxBolt(w, el, son, vurdu)
{
    fxYer(w, fxResim("fx_rune.png", FXR.yesil, { s: 0.7 }), 3, el);
    fxCizgi(w, el, son, FXR.yesil, 0.3, 3, 1.4);

    if (vurdu)
    {
        fxYer(w, fxResim("fx_kure.png", FXR.beyaz, { s: 1.2 }), 3, son);
        fxParcacik(w, son, fxResim("fx_kivilcim.png", FXR.yesil, { s: 0.22 }), { adet: 6, dx: 0.8, dy: 0.8, dz: 0.8, omur: 6 });
    }
}

function fxLanet(r, w, L, yr, gecen)
{
    var q = nokta(L.x, L.y + 0.06, L.z);

    fxCember(w, q, yr, FXR.mor, gecen * 4, 10, "fx_lanet.png");
    fxCember(w, nokta(q.x, q.y + 0.02, q.z), yr * 1.08, FXR.koyu, -gecen * 3, 10, "fx_halka.png");

    if (gecen % 20 === 0) fxParcacik(w, nokta(q.x, q.y + 0.4, q.z), fxResim("fx_duman.png", 0xaa3a1a55, { s: 0.9 }), { adet: 5, dx: yr, dy: 1.6, dz: yr, omur: 24, solma: 14 });
}

function fxIsin(p, r, w, bas, son, parcalar, gecen)
{
    for (var i = 0; i < parcalar.length; i++)
    {
        fxCizgi(w, parcalar[i][0], parcalar[i][1], FXR.yesil, 0.55, 3, 1.1);
        fxCizgi(w, parcalar[i][0], parcalar[i][1], FXR.beyaz, 0.22, 3, 1.6);
    }

    fxYer(w, fxResim("fx_kure.png", FXR.beyaz, { s: 0.9 }), 3, bas);
    fxYer(w, fxResim("fx_kivilcim.png", FXR.yesil, { s: 1.3, don: gecen * 30 }), 3, son);

    if (gecen % 4 === 0) fxParcacik(w, son, fxResim("fx_kivilcim.png", FXR.yesil, { s: 0.2 }), { adet: 5, dx: 0.9, dy: 0.9, dz: 0.9, omur: 6 });
    if (gecen % 6 === 0) fxIsik(w, son, 12, 7);
}

// Judgment: hedefin ustunde dort buyu cemberi ve zincirler, yerde buyuyen dev cember, oyuncuda aura
function fxUlti(p, r, w, k, m, gecen)
{
    if (gecen % 4 === 0)
    {
        var acik = Math.min(1, gecen / 20);

        for (var i = 0; i < 4; i++)
        {
            var a = i * 1.5708 + 0.7854;
            var c0 = nokta(k.x + Math.cos(a) * 4, k.y + 3.2, k.z + Math.sin(a) * 4);

            fxYer(w, fxResim("fx_rune.png", FXR.yesil, { s: 2.2, don: gecen * 6 }), 5, c0);

            if (gecen % 8 === 0) fxCizgi(w, c0, nokta(ara(c0.x, m.x, acik), ara(c0.y, m.y, acik), ara(c0.z, m.z, acik)), FXR.turkuaz, 0.22, 9, 0.9);
        }

        fxVarlik(p, fxResim("fx_kure.png", FXR.yesil, { s: 2.6, alfa: 0.35 }), 5, 0, 1, 0, false);
    }

    if (gecen >= 40 && gecen % 4 === 0)
    {
        var yr = Math.max(0.5, CFG.ultiAlan * Math.min(1, (gecen - 40) / 40));

        fxCember(w, nokta(k.x, k.y + 0.08, k.z), yr, FXR.yesil, gecen * 3, 5);
        fxCember(w, nokta(k.x, k.y + 0.1, k.z), yr * 1.1, FXR.koyu, -gecen * 2, 5, "fx_halka.png");
    }

    if (gecen % 10 === 0) fxIsik(w, m, 14, 11);
}

// Hukum iner: gokten dev simsek sutunu, cift patlama, yayilan sok dalgalari
function fxUltiVurus(r, w, k, m)
{
    for (var h = 0; h < 4; h++)
    {
        var q = nokta(k.x, k.y + 2 + h * 3.6, k.z);

        fxYer(w, fxResim("fx_simsek.png", FXR.beyaz, { s: 4 }), 5, q);
        fxYer(w, fxResim("fx_simsek.png", FXR.yesil, { s: 5.2, alfa: 0.8 }), 8, q);
    }

    fxPatlama(r, w, m, CFG.ultiAlan * 0.6, FXR.yesil);
    fxDalga(r, w, nokta(k.x, k.y + 0.15, k.z), "fx_sok.png", FXR.beyaz, 1, CFG.ultiAlan * 1.6, 10, true);
    fxSira(r, 4, function (ww) { fxPatlama(r, ww, nokta(k.x, k.y + 0.5, k.z), CFG.ultiAlan * 0.4, FXR.turkuaz); });
}

function fxUcus(p, r, w)
{
    // Ayaklarin altinda iki roket alevi (oyuncuya bagli) + ara sira duman
    var a = r.ucusKademe > 0 ? 0.75 : 0.55;

    fxVarlik(p, fxResim("fx_alev.png", FXR.turkuaz, { s: 0.7 + r.ucusKademe * 0.15, alfa: a }), 4, 0.15, -0.25, 0, false);
    fxVarlik(p, fxResim("fx_alev.png", FXR.turkuaz, { s: 0.7 + r.ucusKademe * 0.15, alfa: a }), 4, -0.15, -0.25, 0, false);
    fxVarlik(p, fxResim("fx_kure.png", FXR.beyaz, { s: 0.35 }), 4, 0, -0.05, 0, false);
}

// ============================================================================
//  KARAKTER ANIMASYONLARI  (Doom morph'unun kemik pozlari)
// ============================================================================
// Her yetenek Doom morph'una kendi hareketini oynatir: kollar, govde, bas, bacaklar ve "anchor" (tum govde).
// Blockbuster ayni morph'un yeni pozunu alinca eski pozdan yenisine yumusak gecer (morph'taki Animation).
// Poz birimleri: R = derece [x, y, z]; x eksi = kol one/yukari, kol z: sag kol eksi / sol kol arti = yana acilir,
// govde x arti = one egilir. P = morph'taki yerine eklenen kayma (piksel), anchor P y arti = havalanir.
// Tek seferlik animasyon: kareler [tick, poz, gecis tick'i, egri]. Surekli durumlar (ucus, kalkan, isin ...)
// bitene kadar kendi pozunda kalir; bitince ANIM["<ad>_bit"] varsa onu oynatir.
// Egri numaralari (mclib Interpolation): 5 CUBIC_OUT, 8 EXP_OUT, 11 BACK_OUT, 14 ELASTIC_OUT, 21 SINE_INOUT.
var POZ = {
    giris1:   { right_arm: { R: [0, 0, -75] }, left_arm: { R: [0, 0, 75] }, head: { R: [-25, 0, 0] }, body: { R: [-8, 0, 0] } },
    giris2:   { right_arm: { R: [-15, 0, -20] }, left_arm: { R: [-15, 0, 20] }, head: { R: [5, 0, 0] } },
    hazir:    { right_arm: { R: [-20, 0, -12] }, left_arm: { R: [-20, 0, 12] }, body: { R: [6, 0, 0] }, head: { R: [-4, 0, 0] },
                right_leg: { R: [8, 0, 4] }, left_leg: { R: [-8, 0, -4] } },
    cokme:    { right_arm: { R: [45, 0, -25] }, left_arm: { R: [45, 0, 25] }, body: { R: [24, 0, 0] }, head: { R: [-18, 0, 0] },
                right_leg: { R: [-30, 0, 0] }, left_leg: { R: [-30, 0, 0] }, anchor: { P: [0, -2, 0] } },
    blinkCik: { right_arm: { R: [-75, 0, -45] }, left_arm: { R: [-75, 0, 45] }, body: { R: [-10, 0, 0] }, head: { R: [-10, 0, 0] } },
    kurma:    { right_arm: { R: [35, 0, -15] }, left_arm: { R: [35, 0, 15] }, body: { R: [-12, 0, 0] }, head: { R: [-8, 0, 0] },
                left_leg: { R: [-20, 0, 0] } },
    itme:     { right_arm: { R: [-95, 0, 8] }, left_arm: { R: [-95, 0, -8] }, body: { R: [18, 0, 0] }, head: { R: [4, 0, 0] },
                right_leg: { R: [20, 0, 0] }, left_leg: { R: [-28, 0, 0] } },
    sarj:     { right_arm: { R: [-70, 0, 18] }, left_arm: { R: [-70, 0, -18] }, body: { R: [10, 0, 0] }, head: { R: [6, 0, 0] },
                right_leg: { R: [18, 0, 6] }, left_leg: { R: [-22, 0, -6] }, anchor: { P: [0, -1, 0] } },
    atis:     { right_arm: { R: [-100, 0, 4] }, left_arm: { R: [-100, 0, -4] }, body: { R: [-8, 0, 0] }, head: { R: [-6, 0, 0] },
                right_leg: { R: [24, 0, 0] }, left_leg: { R: [-24, 0, 0] } },
    kalkan:   { right_arm: { R: [-40, 0, -55] }, left_arm: { R: [-40, 0, 55] }, body: { R: [-4, 0, 0] }, head: { R: [-12, 0, 0] },
                right_leg: { R: [0, 0, 10] }, left_leg: { R: [0, 0, -10] } },
    kalkanAc: { right_arm: { R: [-150, 0, -30] }, left_arm: { R: [-150, 0, 30] }, head: { R: [-30, 0, 0] }, body: { R: [-10, 0, 0] } },
    cagir1:   { right_arm: { R: [-170, 0, -10] }, left_arm: { R: [-20, 0, 25] }, head: { R: [-30, 0, 0] }, body: { R: [-8, 0, 0] } },
    cagir2:   { right_arm: { R: [-55, 0, -20] }, left_arm: { R: [-10, 0, 20] }, body: { R: [14, 0, 0] }, head: { R: [8, 0, 0] },
                right_leg: { R: [12, 0, 0] }, left_leg: { R: [-12, 0, 0] } },
    geriCagir:{ right_arm: { R: [-120, 0, -40] }, left_arm: { R: [-15, 0, 15] }, head: { R: [-10, 0, 0] } },
    tk:       { right_arm: { R: [-115, 0, -8] }, left_arm: { R: [-35, 0, 35] }, body: { R: [-6, 0, 0] }, head: { R: [-12, 0, 0] },
                right_leg: { R: [10, 0, 6] }, left_leg: { R: [-10, 0, -6] } },
    savurma:  { right_arm: { R: [30, 0, -20] }, left_arm: { R: [-50, 0, 30] }, body: { R: [-14, 0, 0] }, head: { R: [-6, 0, 0] } },
    firlat:   { right_arm: { R: [-135, 0, 6] }, left_arm: { R: [10, 0, 25] }, body: { R: [22, 0, 0] }, head: { R: [6, 0, 0] },
                right_leg: { R: [22, 0, 0] }, left_leg: { R: [-26, 0, 0] } },
    portal1:  { right_arm: { R: [-90, 0, 6] }, left_arm: { R: [-90, 0, -6] }, head: { R: [-4, 0, 0] } },
    portal2:  { right_arm: { R: [-90, 0, -70] }, left_arm: { R: [-90, 0, 70] }, body: { R: [-6, 0, 0] }, head: { R: [-10, 0, 0] } },
    gokCagir: { right_arm: { R: [-178, 0, -6] }, left_arm: { R: [-10, 0, 30] }, head: { R: [-40, 0, 0] }, body: { R: [-10, 0, 0] },
                anchor: { P: [0, 1, 0] } },
    isaret:   { right_arm: { R: [-92, 0, 0] }, left_arm: { R: [15, 0, 20] }, body: { R: [10, 0, 0] }, head: { R: [2, 0, 0] },
                right_leg: { R: [14, 0, 0] }, left_leg: { R: [-16, 0, 0] } },
    pence:    { left_arm: { R: [-100, 0, 14] }, right_arm: { R: [25, 0, -30] }, body: { R: [16, 0, 0] }, head: { R: [12, 0, 0] },
                left_leg: { R: [-20, 0, 0] }, right_leg: { R: [14, 0, 0] } },
    lanet:    { left_arm: { R: [-85, 0, -10] }, right_arm: { R: [-60, 0, -40] }, body: { R: [4, 0, 0] }, head: { R: [-6, 0, 0] } },
    isin:     { right_arm: { R: [-92, 0, 10] }, left_arm: { R: [-92, 0, -10] }, body: { R: [-6, 0, 0] }, head: { R: [-2, 0, 0] },
                right_leg: { R: [18, 0, 8] }, left_leg: { R: [-24, 0, -8] }, anchor: { P: [0, -1, 0] } },
    geriTep:  { right_arm: { R: [-70, 0, -20] }, left_arm: { R: [-70, 0, 20] }, body: { R: [-18, 0, 0] }, head: { R: [-14, 0, 0] } },
    ultiYuk:  { right_arm: { R: [0, 0, -120] }, left_arm: { R: [0, 0, 120] }, head: { R: [-35, 0, 0] }, body: { R: [-6, 0, 0] },
                right_leg: { R: [8, 0, 10] }, left_leg: { R: [8, 0, -10] }, anchor: { P: [0, 5, 0] } },
    ulti:     { right_arm: { R: [-20, 0, -105] }, left_arm: { R: [-20, 0, 105] }, head: { R: [-20, 0, 0] }, body: { R: [-4, 0, 0] },
                right_leg: { R: [14, 0, 8] }, left_leg: { R: [4, 0, -8] }, anchor: { P: [0, 4, 0] } },
    ultiDus:  { right_arm: { R: [-60, 0, -30] }, left_arm: { R: [-60, 0, 30] }, body: { R: [30, 0, 0] }, head: { R: [-20, 0, 0] },
                right_leg: { R: [-40, 0, 0] }, left_leg: { R: [-40, 0, 0] }, anchor: { P: [0, -3, 0] } },
    ucus:     { right_arm: { R: [22, 0, -14] }, left_arm: { R: [22, 0, 14] }, body: { R: [18, 0, 0] }, head: { R: [-16, 0, 0] },
                right_leg: { R: [16, 0, 4] }, left_leg: { R: [24, 0, -4] } },
    hizlan:   { right_arm: { R: [40, 0, -8] }, left_arm: { R: [40, 0, 8] }, body: { R: [30, 0, 0] }, head: { R: [-28, 0, 0] },
                right_leg: { R: [24, 0, 2] }, left_leg: { R: [24, 0, -2] } }
};

// Tek seferlik animasyonlar: [baslangic tick'i, poz adi ("" = normal durus), gecis suresi, egri]
var ANIM = {
    giris:     [[2, "giris1", 8, 11], [14, "giris2", 10, 21], [26, "", 8, 21]],
    blink:     [[0, "cokme", 3, 5], [4, "blinkCik", 3, 8], [10, "", 7, 21]],
    shock:     [[0, "kurma", 4, 5], [4, "itme", 2, 8], [16, "", 8, 21]],
    blast_bit: [[0, "atis", 2, 8], [6, "geriTep", 4, 11], [14, "", 8, 21]],
    kalkan:    [[0, "kalkanAc", 4, 11]],
    bot:       [[0, "cagir1", 5, 5], [7, "cagir2", 3, 8], [18, "", 8, 21]],
    botGeri:   [[0, "geriCagir", 4, 11], [12, "", 8, 21]],
    tk:        [[0, "hazir", 3, 5]],
    tk_bit:    [[0, "savurma", 3, 5], [4, "firlat", 2, 8], [14, "", 8, 21]],
    portal:    [[0, "portal1", 4, 5], [5, "portal2", 5, 11], [18, "", 8, 21]],
    bolt:      [[0, "gokCagir", 4, 5], [6, "isaret", 2, 8], [16, "", 8, 21]],
    lanet:     [[0, "pence", 4, 5], [8, "lanet", 6, 14], [22, "", 8, 21]],
    isin:      [[0, "sarj", 6, 5]],
    isin_bit:  [[0, "geriTep", 3, 11], [10, "", 8, 21]],
    ulti:      [[0, "cokme", 4, 5], [5, "ultiYuk", 10, 11]],
    ulti_bit:  [[0, "ultiDus", 4, 8], [10, "hazir", 6, 21], [20, "", 8, 21]],
    ucus:      [[0, "cokme", 2, 5], [3, "ucus", 6, 11]],
    ucus_bit:  [[0, "hazir", 6, 17], [10, "", 8, 21]]
};

// Surekli durumlar (ust siradaki baskindir) ve tuttuklari poz
function animDurus(r)
{
    if (r.ulti) return "ulti";
    if (r.isin) return "isin";
    if (r.blast) return "blast";
    if (r.tk) return "tk";
    if (r.kalkan) return "kalkan";
    if (r.ucus) return r.ucusKademe > 0 ? "hizlan" : "ucus";

    return "";
}

var DURUS_POZ = { ulti: "ulti", isin: "isin", blast: "sarj", tk: "tk", kalkan: "kalkan", ucus: "ucus", hizlan: "hizlan" };

var ANIM_PARCA = null;      // DOOM_MORPH'un poz oncesi / sonrasi parcalari ve temel P'ler

function animHazirla()
{
    if (ANIM_PARCA !== null) return ANIM_PARCA;

    ANIM_PARCA = false;

    try
    {
        var s = String(DOOM_MORPH);
        var a = s.indexOf("CustomPose:{");
        var b = a < 0 ? -1 : s.indexOf("Poses:{", a);

        if (b < 0) return ANIM_PARCA;

        // Poses:{...} kapanisini parantez sayarak bul
        var bas = b + 6, derin = 0, son = -1;

        for (var i = bas; i < s.length; i++)
        {
            var ch = s.charAt(i);

            if (ch === "{") derin++;
            else if (ch === "}") { derin--; if (derin === 0) { son = i; break; } }
        }

        if (son < 0) return ANIM_PARCA;

        // Temel kemikler: ad -> ic metin (P, C ... aynen kalir)
        var ic = s.substring(bas + 1, son), kemik = {}, sira = [], j = 0;

        while (j < ic.length)
        {
            var k = ic.indexOf(":{", j);

            if (k < 0) break;

            var ad = ic.substring(j, k).replace(/^,/, "");
            var d = 0, e = -1;

            for (var m = k + 1; m < ic.length; m++)
            {
                if (ic.charAt(m) === "{") d++;
                else if (ic.charAt(m) === "}") { d--; if (d === 0) { e = m; break; } }
            }

            if (e < 0) break;

            kemik[ad] = ic.substring(k + 2, e);
            sira.push(ad);
            j = e + 1;
        }

        var on = s.substring(0, b), arka = s.substring(son + 1);
        var anim = /,?Animation:\{[^}]*\}/;

        if (!anim.test(on) && !anim.test(arka)) return ANIM_PARCA;

        ANIM_PARCA = { on: on, arka: arka, kemik: kemik, sira: sira, anim: anim };
    }
    catch (err) { hataYaz("animHazirla", err); ANIM_PARCA = false; }

    return ANIM_PARCA;
}

function sayiP(v) { var n = Math.round(Number(v) * 1000) / 1000; return (n === Math.floor(n) ? n + ".0" : String(n)) + "f"; }

function listeYaz(a) { return "[" + sayiP(a[0]) + "," + sayiP(a[1]) + "," + sayiP(a[2]) + "]"; }

// Temel "P:[x,y,z]" degerini okur
function temelP(metin)
{
    var m = /P:\[([-0-9.]+)f?,([-0-9.]+)f?,([-0-9.]+)f?\]/.exec(metin || "");

    return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : [0, 0, 0];
}

// Pozu morph NBT metnine cevirir (pozAd "" = morph'un kendi durusu)
function pozNbt(pozAd, gecis, egri)
{
    var pr = animHazirla();

    if (!pr) return null;

    var poz = POZ[pozAd] || {}, parca = [];

    for (var i = 0; i < pr.sira.length; i++)
    {
        var ad = pr.sira[i], esas = pr.kemik[ad], ek = poz[ad];

        if (!ek) { parca.push(ad + ":{" + esas + "}"); continue; }

        // Kemigin P disindaki alanlari (C, G, S ...) korunur; P ve R pozdan gelir
        var digeri = esas.replace(/,?P:\[[^\]]*\]/, "").replace(/,?R:\[[^\]]*\]/, "").replace(/^,/, "");
        var p0 = temelP(esas), dp = ek.P || [0, 0, 0];
        var alan = ["P:" + listeYaz([p0[0] + dp[0], p0[1] + dp[1], p0[2] + dp[2]])];

        if (ek.R) alan.push("R:" + listeYaz(ek.R));
        if (digeri) alan.push(digeri);

        parca.push(ad + ":{" + alan.join(",") + "}");
    }

    var on = pr.on.replace(pr.anim, ""), arka = pr.arka.replace(pr.anim, "");
    var anim = "Animation:{Interp:" + (egri || 21) + ",Animates:1b,Duration:" + Math.max(1, gecis || 6) + "}";
    var metin = on + "Poses:{" + parca.join(",") + "}" + arka;

    // Animation alani kok morph'ta en basa yazilir (morph "{" ile baslar)
    metin = metin.replace(/^\{,/, "{");

    return "{" + anim + (metin === "{}" ? "" : ",") + metin.substring(1);
}

// Pozu uygular; Doom morph'u giyili degilse hicbir sey yapmaz
function pozUygula(p, r, pozAd, gecis, egri)
{
    if (!CFG.morphAnim || !CFG.morphGiy || !DOOM_MORPH) return false;

    try
    {
        if (sayi(p.getStates().getNumber("doom_morph"), 0) !== 1) return false;

        var nbt = pozNbt(pozAd, gecis, egri);

        if (!nbt) return false;

        var m = mappet.createMorph(nbt);

        if (!m) return false;

        p.setMorph(m);
        r.pozAd = pozAd;

        return true;
    }
    catch (err) { hataYaz("pozUygula", err); return false; }
}

// Tek seferlik animasyonu baslatir (ayni anda bir tane; yenisi eskisini keser)
function animOynat(p, r, ad)
{
    if (!CFG.morphAnim || !ANIM[ad]) return;

    r.anim = { ad: ad, t0: r.t, i: 0 };
}

// Her tick: kareleri sirayla uygular; animasyon yoksa surekli duruma gore pozu tutar
function animAdim(c, p, r, w)
{
    if (!CFG.morphAnim) return;

    var durus = animDurus(r);

    if (durus !== r.animDurus)
    {
        var eski = r.animDurus;

        r.animDurus = durus;

        var bas = durus === "hizlan" ? "ucus" : durus, bit = (eski === "hizlan" ? "ucus" : eski) + "_bit";

        // Bos durustan bir duruma geciste baslangic, durum bitince "_bit" animasyonu; durumdan duruma dogrudan gecilir
        if (bas && !eski && ANIM[bas]) animOynat(p, r, bas);
        else if (!durus && eski && ANIM[bit]) animOynat(p, r, bit);
    }

    var hedef = durus ? DURUS_POZ[durus] : "";

    if (r.anim)
    {
        var kare = ANIM[r.anim.ad];

        while (r.anim && r.anim.i < kare.length && r.t - r.anim.t0 >= kare[r.anim.i][0])
        {
            var k = kare[r.anim.i];

            // Son kare "normal durus" ise ve bir surekli durum varsa onun pozuna don
            var poz = (k[1] === "" && hedef) ? hedef : k[1];

            pozUygula(p, r, poz, k[2], k[3]);
            r.anim.i++;
        }

        if (r.anim.i >= kare.length)
        {
            var sonKare = kare[kare.length - 1];

            // Son karenin gecisi bitince animasyon biter
            if (r.t - r.anim.t0 >= sonKare[0] + sonKare[2]) r.anim = null;
        }

        return;
    }

    if (r.pozAd !== hedef && r.t % 2 === 0) pozUygula(p, r, hedef, 6, 21);
}

// Yetenek kullanimi bir sey degistirdiyse (bekleme basladi ya da acilip kapandi) animasyonunu oynatir
function animYetenek(p, r, id, cdOnce, aktifOnce)
{
    if (!CFG.morphAnim) return;

    var cd = r.cd[id], aktif = yetAktif(r, id);

    if (cd === cdOnce && aktif === aktifOnce) return;

    // Acilip kapanan yetenekler animDurus uzerinden oynar; kapanirken "_bit" animasyonu gelir
    if (aktif && !aktifOnce && animDurus(r)) return;
    if (!aktif && aktifOnce) return;

    if (ANIM[id]) animOynat(p, r, id);
}

// ============================================================================
//  YETENEK CUBUGU  (tussuz kullanim: hotbar = yetenek menusu, tekerlek = secim)
// ============================================================================
// Mod acilinca hotbar'daki esyalar yedeklenir (oyuncu verisine, state doom_hotbar) ve 9 yuvaya yetenek
// ikonlu esyalar konur. Orta yuva (5. yuva) secili yetenektir; fare tekerlegi ya da 1-9 tuslari cubugu
// dondurur, secili yetenek hep ortada kalir. 12 yetenek: Ucus + 11 guc.
//   sag tik             secili yetenegi kullanir
//   SHIFT + sag tik     Ucus: hiz kademesi, Doombot: geri cagir, Telekinezi: firlat, digerleri: secim menusu
//   Q (esyayi at)       secim menusu (esya dusmez)
// Esya sayisi kalan bekleme suresidir (saniye); 1 = hazir. Mod kapaninca yedek geri konur, yetenek esyalari silinir.
// Modu tussuz acmak: /mp script exec @p doom esya  ->  "Doom Cekirdegi" (sag tik: mod ac / kapa, SHIFT: panel).
var CUBUK = ["ucus", "blink", "shock", "blast", "kalkan", "bot", "tk", "portal", "bolt", "lanet", "isin", "ulti"];
var CUBUK_ORTA = 4;
var UCUS_BILGI = { id: "ucus", fn: "ucus", harf: "", ad: "Ucus", kisa: "Ucus", tur: "T", bedel: 3, bekleme: 0, acKapa: true,
    bilgi: "Ucmayi acar / kapar, ucarken Tech harcar. SHIFT + sag tik: hiz kademesi (1, 2, 3)." };

function cubukBilgi(id) { return id === "ucus" ? UCUS_BILGI : yetBul(id); }

function cubukSira(i) { return ((i % CUBUK.length) + CUBUK.length) % CUBUK.length; }

function snbtYazi(s) { return '"' + String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '"'; }

function tetikNbt(fn, veri)
{
    var ic = veri ? ",CustomData:" + snbtYazi(veri) : "";

    return '{Blocks:[{Type:"script",Script:' + snbtYazi(CFG.scriptAdi || "doom") + ",Function:" + snbtYazi(fn) + ic + ",Frequency:1}]}";
}

function ikonMorph(dosya)
{
    return '{Name:"blockbuster.image",Texture:' + snbtYazi(doku(dosya)) + ',Shaded:0b,Lighting:0b,Pose:{S:[0.6f,0.6f,0.6f]}}';
}

// Yetenek esyasi (mappet:custom_item, ikon = doku kutuphanesindeki resim)
function yetEsyaNbt(id, adet, kalanTick)
{
    var y = cubukBilgi(id);
    var veri = "{yet:" + snbtYazi(id) + "}";
    var ad = turRenk(y.tur) + "\u00a7l" + y.ad + (kalanTick > 0 ? " \u00a7c" + sureYaz(kalanTick) : "");
    var lore = [turRenk(y.tur) + y.bedel + " " + turAdi(y.tur) + (y.bekleme ? " \u00a78| \u00a77bekleme " + sureYaz(y.bekleme) : "")];
    var satir = sar(y.bilgi, 180);

    for (var i = 0; i < satir.length && i < 3; i++) lore.push("\u00a77" + satir[i]);

    lore.push("\u00a78Sag tik: kullan  |  Q: secim menusu");

    if (id === "ucus" || id === "bot" || id === "tk") lore.push("\u00a78SHIFT + sag tik: " + (id === "ucus" ? "hiz kademesi" : (id === "bot" ? "botlari geri cagir" : "firlat")));
    else lore.push("\u00a78SHIFT + sag tik: secim menusu");

    var l = [];

    for (var j = 0; j < lore.length; j++) l.push(snbtYazi(lore[j]));

    var tetik = tetikNbt("cubukKullan", veri), at = tetikNbt("cubukAt", veri), m = ikonMorph("ikon_" + id + ".png");

    return '{id:"mappet:custom_item",Count:' + sinirla(adet, 1, 64) + 'b,Damage:0s,tag:{DoomYetenek:' + snbtYazi(id) +
        ",HideFlags:63,display:{Name:" + snbtYazi(ad) + ",Lore:[" + l.join(",") + "]}" +
        ",ScriptedItem:{DisplayMorph:" + m + ",InventoryMorph:" + m + ",UseInventoryMorph:1b" +
        ",InteractWithAir:" + tetik + ",InteractWithBlock:" + tetik + ",InteractWithEntity:" + tetik + ",Toss:" + at + "}}}";
}

// Esya doom yetenek esyasiysa id'sini, degilse "" dondurur
function esyaYet(st)
{
    try
    {
        if (!st || st.isEmpty()) return "";

        var d = st.getData();

        if (d && d.has("DoomYetenek")) return String(d.getString("DoomYetenek"));
        if (d && d.has("DoomCekirdek")) return "#cekirdek";
    }
    catch (err) {}

    return "";
}

function cubukKalan(r, id)
{
    if (id === "ucus") return 0;

    var y = yetBul(id);

    return y ? Math.max(0, kalanBekleme(r, y)) : 0;
}

// Hotbar'i yedekler (zaten yedek varsa, ornegin cokme sonrasi, eskisine dokunmaz)
function cubukYedekle(p)
{
    var st = p.getStates(), inv = p.getInventory();
    var eski = "";

    try { eski = String(st.getString("doom_hotbar") || ""); } catch (e0) { eski = ""; }

    if (eski) return;

    var liste = [];

    for (var s = 0; s < 9; s++)
    {
        var x = inv.getStack(s), metin = "";

        if (x && !x.isEmpty() && !esyaYet(x)) metin = String(x.serialize().stringify());

        liste.push(metin);
    }

    var idx = 0;

    try { idx = Number(p.getHotbarIndex()); } catch (e1) { idx = 0; }

    st.setString("doom_hotbar", JSON.stringify({ e: liste, i: idx }));

    for (var k = 0; k < 9; k++) inv.removeStack(k);
}

// Envanterdeki tum yetenek esyalarini siler (hotbar, ana envanter, sol el)
function cubukTemizle(p)
{
    var inv = p.getInventory();
    var n = 41;

    try { n = Math.min(41, inv.size()); } catch (err) { n = 41; }

    for (var s = 0; s < n; s++)
    {
        var x = inv.getStack(s), id = esyaYet(x);

        if (id && id !== "#cekirdek") inv.removeStack(s);
    }
}

// Yedegi geri koyar; yuva doluysa esya envantere verilir (yer yoksa ayaga duser)
function cubukGeriYukle(p)
{
    var st = p.getStates(), inv = p.getInventory(), ham = "";

    try { ham = String(st.getString("doom_hotbar") || ""); } catch (e0) { ham = ""; }

    cubukTemizle(p);

    if (!ham) return false;

    var yedek = null;

    try { yedek = JSON.parse(ham); } catch (e1) { yedek = null; }

    if (yedek && yedek.e)
    {
        for (var s = 0; s < 9 && s < yedek.e.length; s++)
        {
            if (!yedek.e[s]) continue;

            var x = null;

            try { x = mappet.createItemNBT(yedek.e[s]); } catch (e2) { x = null; }

            if (!x || x.isEmpty()) continue;

            var simdiki = inv.getStack(s);

            if (!simdiki || simdiki.isEmpty()) inv.setStack(s, x);
            else p.giveItem(x, false, true);
        }

        try { p.setHotbarIndex(sinirla(sayi(yedek.i, 0), 0, 8)); } catch (e3) {}
    }

    st.setString("doom_hotbar", "");

    return true;
}

// Cubugu (yeniden) dizer: yalnizca degisen yuvalar gonderilir
function cubukKur(p, r, zorla)
{
    var inv = p.getInventory();

    if (!r.cubukImza || zorla) r.cubukImza = [];

    for (var s = 0; s < 9; s++)
    {
        var id = CUBUK[cubukSira(r.cubukSec + s - CUBUK_ORTA)];
        var kalan = cubukKalan(r, id);
        var adet = kalan > 0 ? Math.ceil(kalan / 20) : 1;
        var imza = id + ":" + adet + ":" + (s === CUBUK_ORTA ? 1 : 0);

        if (r.cubukImza[s] === imza) continue;

        var x = inv.getStack(s);

        // Oyuncu yuvaya kendi esyasini koyduysa kaybolmasin: envantere geri ver
        if (x && !x.isEmpty() && !esyaYet(x)) p.giveItem(x.copy(), false, true);

        inv.setStack(s, mappet.createItemNBT(yetEsyaNbt(id, adet, kalan)));
        r.cubukImza[s] = imza;
    }
}

// Cubuk butunlugu: yetenek esyasi yerinden oynadiysa (envantere tasindi, birakildi) duzeltir
function cubukDenetle(p, r)
{
    var inv = p.getInventory(), bozuk = false;

    for (var s = 0; s < 9; s++)
    {
        var beklenen = CUBUK[cubukSira(r.cubukSec + s - CUBUK_ORTA)];

        if (esyaYet(inv.getStack(s)) !== beklenen) { bozuk = true; break; }
    }

    for (var k = 9; k < 41; k++)
    {
        var x = null;

        try { x = inv.getStack(k); } catch (err) { break; }

        var id = esyaYet(x);

        if (id && id !== "#cekirdek") inv.removeStack(k);
    }

    if (bozuk) cubukKur(p, r, true);
}

// Yere dusmus yetenek esyalarini siler (olum, Q)
function cubukSupur(w, q, yaricap)
{
    var L = null;

    try { L = w.getEntities(q.x - yaricap, q.y - yaricap, q.z - yaricap, q.x + yaricap, q.y + yaricap, q.z + yaricap); }
    catch (err) { return; }

    for (var i = 0; i < L.size(); i++)
    {
        var e = L.get(i);

        try
        {
            if (!e.isItem()) continue;

            var id = esyaYet(e.getItem());

            if (id && id !== "#cekirdek") e.remove();
        }
        catch (e2) {}
    }
}

function cubukAc(p, r)
{
    if (!CFG.cubuk) return;

    r.cubukAcik = true;
    r.cubukImza = [];

    if (typeof r.cubukSec !== "number") r.cubukSec = 0;

    try
    {
        cubukYedekle(p);
        p.setHotbarIndex(CUBUK_ORTA);
        cubukKur(p, r, true);
    }
    catch (err) { hataYaz("cubukAc", err); }

    secimHudAc(p, r);
}

function cubukKapat(p, r)
{
    if (r) { r.cubukAcik = false; r.cubukImza = []; }

    try { cubukGeriYukle(p); } catch (err) { hataYaz("cubukKapat", err); }

    secimHudKapat(p, r);
}

// Her tick: tekerlek / 1-9 ile secim, saniyede bir bekleme sayilari, yarim saniyede bir denetim
function cubukAdim(c, p, r, w)
{
    if (!CFG.cubuk || !r.cubukAcik) return;

    // Telekinezi acikken tekerlek tutulan nesnenin mesafesini ayarlar (tkAdim)
    if (!r.tk)
    {
        var idx = CUBUK_ORTA;

        try { idx = Number(p.getHotbarIndex()); } catch (err) { idx = CUBUK_ORTA; }

        if (idx !== CUBUK_ORTA && idx >= 0 && idx < 9)
        {
            r.cubukSec = cubukSira(r.cubukSec + idx - CUBUK_ORTA);

            try { p.setHotbarIndex(CUBUK_ORTA); } catch (e2) {}

            cubukKur(p, r, false);
            ses(w, "ui.button.click", konum(p), 0.25, 1.8);
            secimHudGuncelle(p, r, true);
        }
    }

    if (r.t % 20 === 0) cubukKur(p, r, false);
    if (r.t % 10 === 3) cubukDenetle(p, r);
    if (r.t % 5 === 0) secimHudGuncelle(p, r, false);
}

// Olumde dusen yetenek esyalarini birkac saniye boyunca toplar (oyuncu oluyken de calisir)
function cubukSupurAdim(c, p, r, w)
{
    if (r.cubukSupur <= 0) return;

    r.cubukSupur--;

    if (r.cubukSupur % 5 === 0) cubukSupur(w, r.oluYer || konum(p), 10);
}

// --- Secim HUD'u (hotbar'in ustunde: onceki / SECILI / sonraki, bedel ve durum) ---
function secimMetin(p, r)
{
    var on = cubukBilgi(CUBUK[cubukSira(r.cubukSec - 1)]), y = cubukBilgi(CUBUK[r.cubukSec]), son = cubukBilgi(CUBUK[cubukSira(r.cubukSec + 1)]);
    var kalan = cubukKalan(r, y.id), durum;

    if (y.id === "ucus") durum = r.ucus ? "\u00a7aacik \u00a77hiz " + (r.ucusKademe + 1) + "/3" : "\u00a77kapali";
    else if (yetAktif(r, y.id) && (y.acKapa || y.surekli)) durum = "\u00a7aaktif";
    else if (kalan > 0) durum = "\u00a7c" + sureYaz(kalan);
    else durum = yeter(r, y.tur, y.bedel) ? "\u00a7ahazir" : "\u00a7cenerji yetersiz";

    return "\u00a78" + on.kisa + "   " + turRenk(y.tur) + "\u00a7l" + y.ad + "\u00a7r   \u00a78" + son.kisa + "\n" +
        turRenk(y.tur) + y.bedel + " " + turAdi(y.tur) + "  \u00a78|  " + durum;
}

function secimHudAc(p, r)
{
    r.secimAcik = false;
    r.secimSon = "";

    if (!CFG.cubuk || !CFG.secimSahne || !hudIstek(p)) return;

    try { r.secimAcik = p.setupHUD(CFG.secimSahne) !== false; } catch (err) { r.secimAcik = false; }

    secimHudGuncelle(p, r, true);
}

function secimHudKapat(p, r)
{
    if (r && r.secimAcik)
    {
        try { p.closeHUD(CFG.secimSahne); } catch (err) {}
    }

    if (r) { r.secimAcik = false; r.secimSon = ""; }
}

function secimHudGuncelle(p, r, zorla)
{
    if (!r.secimAcik) return;

    var metin = secimMetin(p, r);

    if (!zorla && metin === r.secimSon) return;

    r.secimSon = metin;

    var snbt = '{Name:"label",Label:' + snbtYazi(metin) + ',Max:220,AnchorX:0.5f,AnchorY:0.0f,Color:16777215,Shadow:1b,ShadowX:1.0f,' +
        'ShadowY:1.0f,ShadowColor:0,Lighting:0b,Background:-1341645806,Offset:3.0f}';

    try { p.changeHUDMorph(CFG.secimSahne, 0, mappet.createCompound(snbt)); } catch (err) { r.secimAcik = false; }
}

// --- Esyalarin tetikleyicileri ---
// Sag tik (havaya, bloga ya da varliga)
function cubukKullan(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var r = hazirla(c, p, true);

    if (!r || !r.cubukAcik) return;

    // Ayni tikte blok + hava olaylari ikisi birden gelirse tek sayilir
    if (r.cubukSon === r.t) return;

    r.cubukSon = r.t;

    var id = "";

    try { id = String(c.getValue("yet") || ""); } catch (err) { id = ""; }

    if (!id) id = CUBUK[r.cubukSec];

    // Elde tutulan hep ortadaki esyadir; baska yuvadan geldiyse once onu sec
    if (id !== CUBUK[r.cubukSec])
    {
        var i = CUBUK.indexOf(id);

        if (i >= 0) { r.cubukSec = i; cubukKur(p, r, false); }
    }

    try
    {
        var shift = shiftBasili(p);

        if (id === "ucus")
        {
            if (shift) { if (r.ucus) hizTus(p, r); else ucusTus(p, r); }
            else ucusTus(p, r);
        }
        else if (shift && id === "bot") { botGeriCagir(p, r); animOynat(p, r, "botGeri"); }
        else if (shift && id === "tk" && r.tk) { tkBirak(p, r, p.getWorld(), true); bekle(r, yetBul("tk")); }
        else if (shift) panelAc(c, p);
        else kullan(c, p, yetBul(id), true);
    }
    catch (e2) { hataYaz("cubukKullan", e2); }

    cubukKur(p, r, false);
    secimHudGuncelle(p, r, true);
}

// Q ile atilan yetenek esyasi: yere dusmez, secim menusu acilir
function cubukAt(c)
{
    var p = c.getSubject();

    try { var ei = c.getValue("entityItem"); if (ei) ei.remove(); } catch (err) {}

    if (!p || !p.isPlayer()) return;

    var r = rtAl(p);

    r.cubukImza = [];

    try { cubukKur(p, r, true); } catch (e1) {}

    try { panelAc(c, p); } catch (e2) { hataYaz("cubukAt", e2); }
}

// --- Doom Cekirdegi: tus olmadan mod ac / kapa ---
function cekirdekNbt()
{
    var m = ikonMorph("amblem.png");
    var t = tetikNbt("cekirdekEsya", "");

    return '{id:"mappet:custom_item",Count:1b,Damage:0s,tag:{DoomCekirdek:1b,HideFlags:63,display:{Name:' +
        snbtYazi("\u00a72\u00a7lDoom Cekirdegi") + ",Lore:[" + snbtYazi("\u00a77Sag tik: Doom modunu ac / kapa") + "," +
        snbtYazi("\u00a77SHIFT + sag tik: ayar paneli") + "]},ScriptedItem:{DisplayMorph:" + m + ",InventoryMorph:" + m +
        ",UseInventoryMorph:1b,InteractWithAir:" + t + ",InteractWithBlock:" + t + "}}}";
}

// /mp script exec @p doom esya  ->  oyuncuya Doom Cekirdegi verir
function esya(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    if (!yetkili(p))
    {
        p.send(CFG.onek + "\u00a7cBu gucu kullanma yetkin yok.");

        return;
    }

    try
    {
        p.giveItem(mappet.createItemNBT(cekirdekNbt()), true, true);
        p.send(CFG.onek + "Doom Cekirdegi verildi: sag tik ile modu ac.");
    }
    catch (err) { hataYaz("esya", err); }
}

function cekirdekEsya(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var r = rtAl(p);

    if (r.cekirdekSon && Date.now() - r.cekirdekSon < 250) return;

    r.cekirdekSon = Date.now();

    if (!yetkili(p))
    {
        p.send(CFG.onek + "\u00a7cBu gucu kullanma yetkin yok.");

        return;
    }

    try
    {
        if (shiftBasili(p)) panelAc(c, p);
        else modDegistir(c, p);
    }
    catch (err) { hataYaz("cekirdekEsya", err); }
}

// ============================================================================
//  OTOMATIK TUS KURULUMU  (yeni Mappet: getHotkeys / setHotkey / removeHotkey)
// ============================================================================
// Her yetenek tusu kendi fonksiyonuna baglanir: tus_blink, tus_main ... (script = doom).
// Boylece hangi tusun hangi yetenek oldugu sunucu ayarlarinda durur; tus panelden baska bir tusa
// tasinsa bile calisir ve HUD'daki harf ona gore guncellenir. Eski "tus" kayitlari da calismaya devam eder.
var TUS_ON = "tus_";
var TUS_SON = { t: 0 };          // otomatik denetimin son zamani (ms)

function tusKodu(t)
{
    if (typeof t === "number") return t;

    var k = TUS_KOD[String(t).toUpperCase()];

    return k === undefined ? -1 : k;
}

function tusEtiket(kod)
{
    return TUS_AD[kod] !== undefined ? String(TUS_AD[kod]) : "#" + kod;
}

function scriptKimlik(c)
{
    try
    {
        var id = c.getScript();

        if (id) return String(id);
    }
    catch (err) {}

    return CFG.scriptAdi;
}

// Basili tutulan (surekli) yeteneklerin tusu birakilinca da cagrilmali: toggle
function tusToggle(fn)
{
    for (var i = 0; i < YET.length; i++)
    {
        if (YET[i].fn === fn) return !!YET[i].surekli;
    }

    return false;
}

// Sunucu ayarlarindaki tus tetikleyicilerini okur.
// bizim: fonksiyon -> tus (tus_* kayitlari), eski: tus -> true (elle kurulmus "tus" kayitlari),
// dolu: tus -> "script (fonksiyon)" (baska bir seyin tusu). Yalnizca bir tusun ilk kaydi calistigi icin o sayilir.
function tusOku(s, id)
{
    var d = { bizim: {}, eski: {}, dolu: {} };
    var L = s.getHotkeys();
    var gorulen = {};

    for (var i = 0; i < L.size(); i++)
    {
        var kod = sayi(L.get(i), -1);

        if (kod < 0 || gorulen[kod]) continue;

        gorulen[kod] = true;

        var sc = String(s.getHotkeyScript(kod) || "");
        var f = String(s.getHotkeyFunction(kod) || "");
        var fn = f.indexOf(TUS_ON) === 0 ? f.substring(TUS_ON.length) : "";

        if (sc === id && fn && TUS_ISLEV.hasOwnProperty(fn))
        {
            if (d.bizim[fn] === undefined) d.bizim[fn] = kod;
            else d.dolu[kod] = sc + " (" + f + ")";
        }
        else if (sc === id && f === "tus") d.eski[kod] = true;
        else d.dolu[kod] = sc ? sc + " (" + f + ")" : "baska bir tetikleyici";
    }

    return d;
}

// Doom tuslarini sunucu ayarlarina kurar.
// tam = false (mod acilirken / giriste): yalnizca eksik tuslari ekler, kurulu olana dokunmaz.
// tam = true  (kur): CFG.tuslar'a gore yeniden dizer: istenen tus bossa oraya tasir, "" olanlari siler,
//                   artik kullanilmayan eski "tus" kayitlarini temizler.
// Donus: rapor ya da null (bu Mappet scriptten tus ekleyemiyor).
function tusKur(c, tam)
{
    var s = c.getServer();
    var id = scriptKimlik(c);
    var d;

    try { d = tusOku(s, id); } catch (err) { return null; }

    var rapor = { plan: {}, eklendi: [], tasindi: [], yedek: [], atanamadi: [], silindi: [] };
    var plan = rapor.plan;
    var alinan = {};             // tus -> fonksiyon
    var fnler = [], fn, i, kod;

    for (fn in CFG.tuslar)
    {
        if (CFG.tuslar.hasOwnProperty(fn) && TUS_ISLEV.hasOwnProperty(fn)) fnler.push(fn);
    }

    function bos(k)
    {
        return k > 0 && !d.dolu[k] && alinan[k] === undefined;
    }

    function al(f, k)
    {
        plan[f] = k;
        alinan[k] = f;
    }

    // 1) Kurulu olanlar yerinde kalir (tam'da yalnizca zaten istenen tustaysa)
    for (i = 0; i < fnler.length; i++)
    {
        fn = fnler[i];

        if (CFG.tuslar[fn] === "" || d.bizim[fn] === undefined) continue;
        if (!tam || d.bizim[fn] === tusKodu(CFG.tuslar[fn])) al(fn, d.bizim[fn]);
    }

    // 2) Eksikler istedikleri tusu alir (bos ya da eski "tus" kaydiysa)
    for (i = 0; i < fnler.length; i++)
    {
        fn = fnler[i];

        if (CFG.tuslar[fn] === "" || plan[fn] !== undefined) continue;

        kod = tusKodu(CFG.tuslar[fn]);

        if (bos(kod)) al(fn, kod);
    }

    // 3) Kalanlar: once eski yerleri, sonra yedek tuslar
    for (i = 0; i < fnler.length; i++)
    {
        fn = fnler[i];

        if (CFG.tuslar[fn] === "" || plan[fn] !== undefined) continue;

        if (d.bizim[fn] !== undefined && bos(d.bizim[fn]))
        {
            al(fn, d.bizim[fn]);

            continue;
        }

        for (var j = 0; j < CFG.tusYedek.length && plan[fn] === undefined; j++)
        {
            kod = tusKodu(CFG.tusYedek[j]);

            if (bos(kod))
            {
                al(fn, kod);
                rapor.yedek.push({ fn: fn, istek: tusKodu(CFG.tuslar[fn]), kod: kod, kimde: d.dolu[tusKodu(CFG.tuslar[fn])] || "" });
            }
        }

        if (plan[fn] === undefined) rapor.atanamadi.push(fn);
    }

    // 4) Uygula: degisen tuslari yaz, bosalan Doom kayitlarini sil
    for (i = 0; i < fnler.length; i++)
    {
        fn = fnler[i];

        var eskiKod = d.bizim[fn];
        var yeniKod = plan[fn];

        if (yeniKod !== undefined && yeniKod !== eskiKod)
        {
            if (!s.setHotkey(yeniKod, id, TUS_ON + fn, tusToggle(fn))) continue;

            if (eskiKod === undefined) rapor.eklendi.push(fn);
            else rapor.tasindi.push(fn);
        }

        if (eskiKod !== undefined && eskiKod !== yeniKod && alinan[eskiKod] === undefined)
        {
            s.removeHotkey(eskiKod);

            if (yeniKod === undefined) rapor.silindi.push(fn);
        }
    }

    if (tam)
    {
        for (kod in d.eski)
        {
            if (d.eski.hasOwnProperty(kod) && alinan[kod] === undefined) s.removeHotkey(Number(kod));
        }
    }

    etiketYenile(plan);

    return rapor;
}

// HUD ve paneldeki tus harflerini gercek tuslara gore gunceller (elle yazilan harflere dokunmaz)
function etiketYenile(plan)
{
    for (var i = 0; i < YET.length; i++)
    {
        if (YET[i].harfElle) continue;

        var kod = plan[YET[i].fn];

        YET[i].harf = kod === undefined ? "" : tusEtiket(kod);
    }
}

function fnAdi(fn)
{
    var A = { main: "Mod (SHIFT: panel)", modAc: "Mod ac", modKapat: "Mod kapat", panel: "Panel", ucus: "Ucus", hiz: "Ucus hizi",
        botGeri: "Botlari geri cagir", firlat: "Firlat" };

    if (A[fn]) return A[fn];

    for (var i = 0; i < YET.length; i++)
    {
        if (YET[i].fn === fn) return YET[i].ad;
    }

    return fn;
}

// Raporu oyuncuya (yoksa sunucu loguna) yazar. tablo = true: butun tuslari listeler.
function tusRapor(c, rapor, tablo)
{
    var p = null;

    try { p = c.getSubject(); if (p && !p.isPlayer()) p = null; } catch (err) { p = null; }

    var satir = [];
    var i;

    function yaz(m)
    {
        satir.push(m);
    }

    if (rapor.eklendi.length) yaz("\u00a7a" + rapor.eklendi.length + " tus kuruldu.");
    if (rapor.tasindi.length) yaz("\u00a7e" + rapor.tasindi.length + " tus yeni yerine tasindi.");

    for (i = 0; i < rapor.yedek.length; i++)
    {
        var y = rapor.yedek[i];

        yaz("\u00a7e" + fnAdi(y.fn) + ": \u00a7f" + tusEtiket(y.istek) + " \u00a77dolu" + (y.kimde ? " (" + y.kimde + ")" : "") +
            ", yerine \u00a7f" + tusEtiket(y.kod));
    }

    for (i = 0; i < rapor.atanamadi.length; i++) yaz("\u00a7c" + fnAdi(rapor.atanamadi[i]) + ": bos tus kalmadi (CFG.tusYedek'e tus ekle)");
    for (i = 0; i < rapor.silindi.length; i++) yaz("\u00a77" + fnAdi(rapor.silindi[i]) + " tusu kaldirildi");

    if (tablo)
    {
        var parca = [];

        for (var fn in CFG.tuslar)
        {
            if (rapor.plan.hasOwnProperty(fn)) parca.push("\u00a7f" + tusEtiket(rapor.plan[fn]) + " \u00a77" + fnAdi(fn));
        }

        yaz("\u00a77Tuslar: " + (parca.length ? parca.join("\u00a78, ") : "\u00a7cyok"));
    }

    if (!satir.length) return;

    for (i = 0; i < satir.length; i++)
    {
        if (p) p.send(CFG.onek + satir[i]);
        else print("[DOOM] " + satir[i].replace(/\u00a7./g, ""));
    }
}

// Mod acilirken / giriste: eksik tus varsa ekler (en cok 10 saniyede bir bakar)
function otoTus(c)
{
    if (!CFG.otoTus) return;

    var simdi = Date.now();

    if (simdi - TUS_SON.t < 10000) return;

    TUS_SON.t = simdi;

    try
    {
        var rapor = tusKur(c, false);

        if (rapor) tusRapor(c, rapor, rapor.eklendi.length > 0);
    }
    catch (err) { hataYaz("otoTus", err); }
}

// Tuslari CFG.tuslar'a gore yeniden kurar ve tabloyu yazar.
//   /mp script exec @p doom kur     (oyuncu olarak)      /mp script exec ~ doom kur     (konsoldan)
function kur(c)
{
    var rapor = null;

    try { rapor = tusKur(c, true); } catch (err) { hataYaz("kur", err); }

    TUS_SON.t = Date.now();

    if (rapor)
    {
        tusRapor(c, rapor, true);

        return;
    }

    var m = "Bu Mappet surumu scriptten tus ekleyemiyor. Tuslari doom_tuslar.json ile elle kur (KURULUM.txt).";

    try { c.getSubject().send(CFG.onek + "\u00a7c" + m); } catch (e2) { print("[DOOM] " + m); }
}

// Doom'un kurdugu butun tuslari sunucu ayarlarindan siler:  /mp script exec ~ doom tusSil
function tusSil(c)
{
    var s = c.getServer();
    var id = scriptKimlik(c);
    var n = 0;

    try
    {
        var d = tusOku(s, id);
        var kod;

        for (var fn in d.bizim)
        {
            if (d.bizim.hasOwnProperty(fn) && s.removeHotkey(d.bizim[fn])) n++;
        }

        for (kod in d.eski)
        {
            if (d.eski.hasOwnProperty(kod) && s.removeHotkey(Number(kod))) n++;
        }
    }
    catch (err) { hataYaz("tusSil", err); }

    var m = n + " Doom tusu kaldirildi.";

    try { c.getSubject().send(CFG.onek + m); } catch (e2) { print("[DOOM] " + m); }
}

// ============================================================================
//  GIRIS NOKTALARI
// ============================================================================
function shiftBasili(p)
{
    try { return !!p.isSneaking(); } catch (err) { return false; }
}

// Tus tetikleyicisi "down" degerini yollar (1 basildi, 0 birakildi); baska tetikleyicilerde hep basildi sayilir
function basildi(c)
{
    var ham = null;

    try { ham = c.getValue("down"); } catch (err) { ham = null; }

    return (ham === null || ham === undefined) ? true : sayi(ham, 1) !== 0;
}

// Elle kurulmus eski tus kayitlari (script = doom, fonksiyon = tus): hangi tusun hangi yetenek oldugu CFG.tuslar'dadir.
// Otomatik kurulumda her tus kendi tus_* fonksiyonunu cagirir (asagida). Mod kapaliyken G disindaki tuslar Minecraft'a aittir.
function tus(c)
{
    var kod = -1;

    try { kod = sayi(c.getValue("key"), -1); } catch (err) { kod = -1; }

    var fn = TUS_FN[kod];

    if (fn) tusIle(c, fn);
}

// Tusun yetenegini calistirir. Mod kapaliyken yalnizca modu acan tuslar calisir, digerleri sessizce gecer.
function tusIle(c, fn)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (fn !== "main" && fn !== "modAc" && fn !== "panel" && !modAcik(p)) return;

    var f = TUS_ISLEV[fn];

    if (f) f(c);
}

// Otomatik kurulan tuslarin fonksiyonlari (sunucu ayarlarinda script = doom, fonksiyon = tus_<ad>)
function tus_main(c)       { tusIle(c, "main"); }
function tus_modAc(c)      { tusIle(c, "modAc"); }
function tus_modKapat(c)   { tusIle(c, "modKapat"); }
function tus_panel(c)      { tusIle(c, "panel"); }
function tus_ucus(c)       { tusIle(c, "ucus"); }
function tus_hiz(c)        { tusIle(c, "hiz"); }
function tus_blink(c)      { tusIle(c, "blink"); }
function tus_shock(c)      { tusIle(c, "shock"); }
function tus_blast(c)      { tusIle(c, "blast"); }
function tus_kalkan(c)     { tusIle(c, "kalkan"); }
function tus_doombot(c)    { tusIle(c, "doombot"); }
function tus_botGeri(c)    { tusIle(c, "botGeri"); }
function tus_telekinezi(c) { tusIle(c, "telekinezi"); }
function tus_firlat(c)     { tusIle(c, "firlat"); }
function tus_portal(c)     { tusIle(c, "portal"); }
function tus_bolt(c)       { tusIle(c, "bolt"); }
function tus_lanet(c)      { tusIle(c, "lanet"); }
function tus_isin(c)       { tusIle(c, "isin"); }
function tus_ulti(c)       { tusIle(c, "ulti"); }

// Tusa baglanabilen fonksiyonlar
var TUS_ISLEV = {
    main: main, modAc: modAc, modKapat: modKapat, panel: panel, ucus: ucus, hiz: hiz,
    blink: blink, shock: shock, blast: blast, kalkan: kalkan, doombot: doombot, botGeri: botGeri,
    telekinezi: telekinezi, firlat: firlat, portal: portal, bolt: bolt, lanet: lanet, isin: isin, ulti: ulti
};

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || !basildi(c)) return;

    if (!yetkili(p))
    {
        p.send(CFG.onek + "\u00a7cBu gucu kullanma yetkin yok.");

        return;
    }

    otoTus(c);

    try
    {
        if (shiftBasili(p)) panelAc(c, p);
        else modDegistir(c, p);
    }
    catch (err)
    {
        hataYaz("main", err);
    }
}

function modDegistir(c, p)
{
    var r = rtAl(p);
    var w = p.getWorld();
    var q = govde(p);

    if (modAcik(p) && donguCanli(r))
    {
        durdur(c, p, r);
        efekt(w, "mod_kapa", q);
        p.send(CFG.onek + "Mod \u00a7ckapandi\u00a77.");

        return false;
    }

    var r2 = baslat(c, p);

    try { FX.kalan = CFG.fxButce; fxModAc(p, r2, w); } catch (e1) { hataYaz("fx", e1); }

    cember(w, RENK.yesil, nokta(q.x, q.y - 0.8, q.z), YATAY_U, YATAY_V, 1.4, 24, 0);
    kure(w, RENK.turkuaz, q, 1.2, 20);
    efekt(w, "mod_ac", q);
    p.send(CFG.onek + "Mod \u00a7aacildi\u00a77.");

    return true;
}

// Mod acik mi, dongu yasiyor mu, oyuncu canli mi: yetenek oncesi ortak denetim
function hazirla(c, p, bildirim)
{
    if (!yetkili(p)) return null;

    if (!modAcik(p))
    {
        if (bildirim) bildir(p, "\u00a77Once modu ac");

        return null;
    }

    var r = rtAl(p);

    if (!donguCanli(r)) r = baslat(c, p);
    if (r.olu) return null;

    return r;
}

function kullan(c, p, y, asagi)
{
    var r = hazirla(c, p, asagi);

    if (!r) return;

    var cdOnce = r.cd[y.id], aktifOnce = yetAktif(r, y.id);

    try { YF[y.id](c, p, r, y, asagi); }
    catch (err) { hataYaz(y.id, err); }

    try { animYetenek(p, r, y.id, cdOnce, aktifOnce); } catch (e2) { hataYaz("animYetenek", e2); }
}

function ozel(c, p, ne)
{
    var r = hazirla(c, p, true);

    if (!r) return;

    try
    {
        if (ne === "ucus") ucusTus(p, r);
        else hizTus(p, r);
    }
    catch (err) { hataYaz(ne, err); }
}

// ---------------------------------------------------------------------------
//  TETIKLEYICILERE BAGLANAN FONKSIYONLAR  (script = doom, fonksiyon = asagidaki adlar)
// ---------------------------------------------------------------------------
function tek(c, id)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    kullan(c, p, yetBul(id), basildi(c));
}

function blink(c)      { tek(c, "blink"); }
function shock(c)      { tek(c, "shock"); }
function blast(c)      { tek(c, "blast"); }
function kalkan(c)     { tek(c, "kalkan"); }
function doombot(c)    { tek(c, "bot"); }
function telekinezi(c) { tek(c, "tk"); }
function portal(c)     { tek(c, "portal"); }
function bolt(c)       { tek(c, "bolt"); }
function lanet(c)      { tek(c, "lanet"); }
function isin(c)       { tek(c, "isin"); }
function ulti(c)       { tek(c, "ulti"); }

function ucus(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer() && basildi(c)) ozel(c, p, "ucus");
}

function hiz(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer() && basildi(c)) ozel(c, p, "hiz");
}

// Ayar panelini dogrudan acar
function panel(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || !basildi(c) || !yetkili(p)) return;

    try { panelAc(c, p); } catch (err) { hataYaz("panel", err); }
}

// Modu yalnizca acar (zaten aciksa dokunmaz)
function modAc(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || !basildi(c) || !yetkili(p)) return;

    try
    {
        if (!(modAcik(p) && donguCanli(rtAl(p)))) modDegistir(c, p);
    }
    catch (err) { hataYaz("modAc", err); }
}

// Modu yalnizca kapatir (zaten kapaliysa dokunmaz)
function modKapat(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || !basildi(c) || !modAcik(p)) return;

    try
    {
        var r = rtAl(p);

        if (donguCanli(r)) modDegistir(c, p);
        else durdur(c, p, r);
    }
    catch (err) { hataYaz("modKapat", err); }
}

// Telekineziyle tutulanlari baktigin yone firlatir
function firlat(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || !basildi(c)) return;

    var r = hazirla(c, p, true);

    if (!r) return;

    try
    {
        if (!r.tk)
        {
            bildir(p, "\u00a77Tutulan bir sey yok");

            return;
        }

        tkBirak(p, r, p.getWorld(), true);
        bekle(r, yetBul("tk"));
    }
    catch (err) { hataYaz("firlat", err); }
}

// Sahadaki Doombot'lari geri cagirir
function botGeri(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || !basildi(c)) return;

    var r = hazirla(c, p, true);

    if (!r) return;

    try { botGeriCagir(p, r); animOynat(p, r, "botGeri"); } catch (err) { hataYaz("botGeri", err); }
}

// player_login / player_respawn: kalan ucus iznini geri alir; mod aciksa donguyu ve HUD'i geri getirir
function giris(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    try
    {
        ucusArtigi(c, p);
        otoTus(c);

        if (!modAcik(p) || !yetkili(p))
        {
            tusBypass(p, false);
            morphCikar(p);

            // Mod acikken sunucu kapandiysa yedekte kalan hotbar geri gelir
            try { cubukGeriYukle(p); } catch (e1) { hataYaz("giris", e1); }

            return;
        }

        var r = rtAl(p);

        if (!donguCanli(r)) baslat(c, p);
        else
        {
            tusBypass(p, true);
            hudAc(p, r);
            secimHudAc(p, r);
        }
    }
    catch (err) { hataYaz("giris", err); }
}

// entity_damaged: kalkan acikken vurani geri iter (hasar azaltma direnc iksiriyle yapilir)
function hasar(c)
{
    var k = c.getSubject();

    if (!k || !k.isPlayer()) return;

    var r = RT[kimlik(k)];

    if (!r || !r.kalkan) return;

    try
    {
        var s = c.getValue("attacker");

        if (!s || s.isSame(k)) return;

        var a = govde(k), b = govde(s);
        var dx = b.x - a.x, dz = b.z - a.z;
        var u = Math.sqrt(dx * dx + dz * dz);

        if (u < 0.01 || u > 8) return;

        s.addMotion(dx / u * CFG.kalkanItme, 0.3, dz / u * CFG.kalkanItme);

        var w = k.getWorld();
        var yr = CFG.kalkanYaricap;

        kure(w, RENK.beyaz, nokta(a.x + dx / u * yr, a.y, a.z + dz / u * yr), 0.5, 10);
        efekt(w, "kalkan_vurus", a, 0.8, 1.1);
    }
    catch (err) { hataYaz("hasar", err); }
}

// Bekleme suresi ve enerji denetimi; olmazsa oyuncuya soyler
function hazir(p, r, y, bedel)
{
    var k = kalanBekleme(r, y);

    if (k > 0)
    {
        bildir(p, "\u00a77" + y.ad + ": \u00a7f" + sureYaz(k));

        return false;
    }

    if (!yeter(r, y.tur, bedel === undefined ? y.bedel : bedel))
    {
        bildir(p, "\u00a7c" + turAdi(y.tur) + " yetersiz \u00a77(" + y.ad + ")");

        try { p.playStaticSound("block.note.bass", 0.6, 0.6); } catch (err) {}

        return false;
    }

    return true;
}

// ============================================================================
//  HEDEF BULMA ve YOL IZLEME
// ============================================================================
function botMu(r, e)
{
    var k = kimlik(e);

    for (var i = 0; i < r.botlar.length; i++) if (r.botlar[i].id === k) return true;

    return false;
}

// Bu varliga hasar verilebilir mi
function hedefMi(p, r, e)
{
    try
    {
        if (!e || !e.isLivingBase() || e.isSame(p)) return false;
        if (Number(e.getHp()) <= 0) return false;
        if (botMu(r, e)) return false;

        if (e.isPlayer())
        {
            if (!CFG.oyuncuyaHasar) return false;

            var gm = Number(e.getGameMode());

            if (gm === 1 || gm === 3) return false;
        }

        return true;
    }
    catch (err) { return false; }
}

// hizli = true: seri vuruslar icin hedefin hasar bagisikligi (hurtResistantTime) once sifirlanir
function vur(p, r, e, miktar, hizli)
{
    try
    {
        if (hizli && CFG.seriVurus)
        {
            try { e.getMinecraftEntity().field_70172_ad = 0; } catch (e1) {}
        }

        e.damageAs(p, miktar);
        r.sonHedef = e;
    }
    catch (err) {}
}

function dolu(w, x, y, z)
{
    try
    {
        var bx = Math.floor(x), by = Math.floor(y), bz = Math.floor(z);
        var b = w.getBlock(bx, by, bz);

        if (b.isAir()) return false;

        return !!b.hasCollision(w, bx, by, bz);
    }
    catch (err) { return false; }
}

// Ayak konumunu, ayak ve bas hizasi bos olana kadar yukari iter
function yerAyarla(w, q)
{
    for (var i = 0; i < 4; i++)
    {
        if (!dolu(w, q.x, q.y, q.z) && !dolu(w, q.x, q.y + 1, q.z)) return q;

        q.y = Math.floor(q.y) + 1;
    }

    return q;
}

// s noktasindan d yonunde "uzun" blok icinde ilk blok: { t, nokta, blok } ya da null
function blokIz(w, s, d, uzun)
{
    try
    {
        var rt = w.rayTraceBlock(s.x, s.y, s.z, s.x + d.x * uzun, s.y + d.y * uzun, s.z + d.z * uzun);

        if (!rt || !rt.isBlock()) return null;

        var h = rt.getHitPosition();
        var b = rt.getBlock();
        var q = nokta(Number(h.x), Number(h.y), Number(h.z));

        return { t: mesafe(s, q), nokta: q, blok: nokta(Math.floor(Number(b.x)), Math.floor(Number(b.y)), Math.floor(Number(b.z))) };
    }
    catch (err) { return null; }
}

// Dogru boyunca vurulabilir varliklar, yakindan uzaga
function varlikIz(p, r, w, s, d, uzun, kalin)
{
    var sonuc = [];
    var L = null;

    try { L = w.getEntities(s.x + d.x * uzun / 2, s.y + d.y * uzun / 2, s.z + d.z * uzun / 2, Math.min(48, uzun / 2 + 3)); }
    catch (err) { return sonuc; }

    for (var i = 0; i < L.size(); i++)
    {
        var e = L.get(i);

        if (!hedefMi(p, r, e)) continue;

        var q = govde(e);
        var vx = q.x - s.x, vy = q.y - s.y, vz = q.z - s.z;
        var t = vx * d.x + vy * d.y + vz * d.z;

        if (t < 0 || t > uzun) continue;

        var sapma = uz(vx - d.x * t, vy - d.y * t, vz - d.z * t);
        var en = 0.3;

        try { en = Math.max(Number(e.getWidth()) * 0.5, boy(e) * 0.4); } catch (e2) {}

        if (sapma > kalin + en) continue;

        sonuc.push({ e: e, t: t });
    }

    sonuc.sort(function (a, b) { return a.t - b.t; });

    return sonuc;
}

// Isin s'den d yonunde portal diskini keser mi: mesafe ya da -1
function diskKesis(pt, s, d, maks)
{
    var payda = d.x * pt.nx + d.z * pt.nz;

    if (Math.abs(payda) < 0.0001) return -1;

    var t = ((pt.x - s.x) * pt.nx + (pt.z - s.z) * pt.nz) / payda;

    if (t < 0.25 || t > maks) return -1;

    var qx = s.x + d.x * t - pt.x, qy = s.y + d.y * t - pt.y, qz = s.z + d.z * t - pt.z;

    if (qx * qx + qy * qy + qz * qz > CFG.portalYaricap * CFG.portalYaricap) return -1;

    return t;
}

// Isin acik portal ciftinden gecer mi: { t, giris, cikis, cikisNokta, cikisYon } ya da null
function portalGecis(r, s, d, maks)
{
    if (!r.portalA || !r.portalB) return null;

    var a = diskKesis(r.portalA, s, d, maks);
    var b = diskKesis(r.portalB, s, d, maks);
    var g, c, t;

    if (a >= 0 && (b < 0 || a <= b)) { g = r.portalA; c = r.portalB; t = a; }
    else if (b >= 0) { g = r.portalB; c = r.portalA; t = b; }
    else return null;

    var px = s.x + d.x * t - g.x, py = s.y + d.y * t - g.y, pz = s.z + d.z * t - g.z;
    var yan = px * g.rx + pz * g.rz;
    var dn = d.x * g.nx + d.z * g.nz, dr = d.x * g.rx + d.z * g.rz;
    var cy = { x: -dn * c.nx - dr * c.rx, y: d.y, z: -dn * c.nz - dr * c.rz };
    var cn = { x: c.x - yan * c.rx + cy.x * 0.35, y: c.y + py + cy.y * 0.35, z: c.z - yan * c.rz + cy.z * 0.35 };

    return { t: t, giris: g, cikis: c, cikisNokta: cn, cikisYon: cy };
}

// Isin ya da mermi yolu: blok, varlik ve portallari hesaba katar.
// delici = true ise varliklarin icinden gecer. neden: "menzil" | "blok" | "varlik"
function izSur(p, r, w, bas, yon, menzil, delici, kalin)
{
    var sonuc = { parcalar: [], vurulan: [], son: bas, blok: null, neden: "menzil", yon: yon };
    var s = bas, d = yon, kalan = menzil;

    for (var tur = 0; tur < 4 && kalan > 0.05; tur++)
    {
        var uzun = kalan, neden = "menzil", blok = null;
        var pg = portalGecis(r, s, d, kalan);

        if (pg) { uzun = pg.t; neden = "portal"; }

        var bt = blokIz(w, s, d, uzun);

        if (bt) { uzun = bt.t; neden = "blok"; blok = bt.blok; }

        var isabet = varlikIz(p, r, w, s, d, uzun, kalin);

        if (isabet.length > 0 && !delici)
        {
            uzun = isabet[0].t;
            neden = "varlik";
            blok = null;
            sonuc.vurulan.push(isabet[0].e);
        }
        else
        {
            for (var i = 0; i < isabet.length; i++) sonuc.vurulan.push(isabet[i].e);
        }

        var bitis = nokta(s.x + d.x * uzun, s.y + d.y * uzun, s.z + d.z * uzun);

        sonuc.parcalar.push([s, bitis]);
        sonuc.son = bitis;
        sonuc.yon = d;
        sonuc.blok = blok;

        if (neden !== "portal")
        {
            sonuc.neden = neden;

            break;
        }

        kalan -= uzun;
        s = pg.cikisNokta;
        d = pg.cikisYon;
        sonuc.son = s;
        sonuc.yon = d;
    }

    return sonuc;
}

// Bakilan vurulabilir varlik: once tam isabet, sonra bakis dogrusuna en yakin olan
function bakilan(p, r, menzil)
{
    try
    {
        var rt = p.rayTrace(menzil);

        if (rt && rt.isEntity())
        {
            var tam = rt.getEntity();

            if (tam && hedefMi(p, r, tam)) return tam;
        }
    }
    catch (err) {}

    var g = gozKonum(p), l = bakis(p), w = p.getWorld();
    var bt = blokIz(w, g, l, menzil);
    var liste = varlikIz(p, r, w, g, l, bt ? bt.t : menzil, 0.9);

    return liste.length > 0 ? liste[0].e : null;
}

// ============================================================================
//  YETENEKLERIN ORTAK YARDIMCILARI
// ============================================================================
var IKSIR = {};

function iksir(isim)
{
    if (IKSIR[isim] === undefined)
    {
        var t = null;

        try { t = mappet.getPotion(isim); } catch (err) { t = null; }

        IKSIR[isim] = (t === undefined) ? null : t;
    }

    return IKSIR[isim];
}

function iksirVer(e, isim, tick, seviye)
{
    var t = iksir(isim);

    if (t === null) return;

    try { e.applyPotion(t, tick, seviye, false); } catch (err) {}
}

// q noktasinin "yaricap" cevresindeki vurulabilir varliklar: [{ e, u (uzaklik) }]
function cevre(p, r, w, q, yaricap)
{
    var sonuc = [];
    var L = null;

    try { L = w.getEntities(q.x, q.y, q.z, yaricap); } catch (err) { return sonuc; }

    for (var i = 0; i < L.size(); i++)
    {
        var e = L.get(i);

        if (!hedefMi(p, r, e)) continue;

        var u = mesafe(q, govde(e));

        if (u <= yaricap) sonuc.push({ e: e, u: u });
    }

    return sonuc;
}

function listede(liste, e)
{
    for (var i = 0; i < liste.length; i++)
    {
        try { if (liste[i].isSame(e)) return true; } catch (err) {}
    }

    return false;
}

function enYakin(p, r, w, q, yaricap, haric)
{
    var L = cevre(p, r, w, q, yaricap);
    var en = null, enU = yaricap + 1;

    for (var i = 0; i < L.length; i++)
    {
        if (L[i].u >= enU || listede(haric, L[i].e)) continue;

        en = L[i].e;
        enU = L[i].u;
    }

    return en;
}

// Varligi m noktasindan disari iter
function it(e, m, guc, yukari)
{
    try
    {
        var q = govde(e);
        var dx = q.x - m.x, dz = q.z - m.z;
        var u = Math.sqrt(dx * dx + dz * dz);

        if (u < 0.05)
        {
            var a = rnd(0, 6.2832);

            dx = Math.cos(a); dz = Math.sin(a); u = 1;
        }

        e.addMotion(dx / u * guc, yukari, dz / u * guc);
    }
    catch (err) {}
}

// a ile b arasinda blok var mi
function gorusVar(w, a, b)
{
    var u = mesafe(a, b);

    if (u < 0.2) return true;

    return blokIz(w, a, { x: (b.x - a.x) / u, y: (b.y - a.y) / u, z: (b.z - a.z) / u }, u) === null;
}

// Elden cikan seyin yonu: imlecin gosterdigi noktaya dogru (portala bakiyorsan portala dogru)
function nisanYon(p, r, w, bas)
{
    var g = gozKonum(p), l = bakis(p);
    var iz = izSur(p, r, w, g, l, CFG.menzil, false, 0.3);

    if (iz.parcalar.length === 0) return l;

    var h = iz.parcalar[0][1];
    var dx = h.x - bas.x, dy = h.y - bas.y, dz = h.z - bas.z;
    var u = uz(dx, dy, dz);

    if (u < 1.5) return l;

    return { x: dx / u, y: dy / u, z: dz / u };
}

// Kirik cizgili simsek
function simsek(w, a, b, k)
{
    var n = Math.max(2, Math.min(9, Math.round(mesafe(a, b) / 1.6)));
    var once = a;

    for (var i = 1; i <= n; i++)
    {
        var f = i / n;
        var q = nokta(ara(a.x, b.x, f), ara(a.y, b.y, f), ara(a.z, b.z, f));

        if (i < n)
        {
            q.x += rnd(-0.35, 0.35);
            q.y += rnd(-0.35, 0.35);
            q.z += rnd(-0.35, 0.35);
        }

        cizgi(w, k, once, q, 0.3, 8);
        once = q;
    }

    par(w, "fireworksSpark", b.x, b.y, b.z, 6, 0.1, 0.1, 0.1, 0.08);
}

// Yatay yon vektorunden Minecraft yaw acisi (derece)
function yawAl(x, z)
{
    return Math.atan2(-x, z) * 180 / Math.PI;
}

// ============================================================================
//  UCUS  (fonksiyonlar: ucus, hiz)
// ============================================================================
// Vanilla "ucuyor" bayragi. Sunucuda alan adlari karistirilmis (SRG) oldugundan once onlar denenir.
function ucusBayrak(p, deger)
{
    try
    {
        var mp = p.getMinecraftPlayer();
        var oldu = false;

        try
        {
            mp.field_71075_bZ.field_75100_b = deger;    // capabilities.isFlying
            mp.func_71016_p();                          // sendPlayerAbilities()
            oldu = true;
        }
        catch (e1) { oldu = false; }

        if (!oldu)
        {
            mp.capabilities.isFlying = deger;
            mp.sendPlayerAbilities();
        }
    }
    catch (err) {}
}

// Dongu disinda dusme korumasi: yere inene kadar (en cok "kalan" tick) dusme mesafesini sifirlar
function dusmeKoru(c, p, kalan)
{
    try
    {
        p.setFallDistance(0);

        if (kalan <= 0 || p.isOnGround() || Number(p.getHp()) <= 0) return;
    }
    catch (err) { return; }

    c.scheduleScript(1, function (ctx) { dusmeKoru(ctx, p, kalan - 1); });
}

// Ucus acikken cikan oyuncuda kayitli kalan vanilla ucus iznini geri alir (giriste ve mod acilirken)
function ucusArtigi(c, p)
{
    var s = p.getStates();

    if (Number(s.getNumber("doom_ucus")) !== 1) return;

    s.setNumber("doom_ucus", 0);

    var gm = Number(p.getGameMode());

    if (gm === 1 || gm === 3) return;

    ucusBayrak(p, false);
    p.setFlyingEnabled(false);
    p.resetFlySpeed();
    dusmeKoru(c, p, 100);
}

function ucusTus(p, r)
{
    var w = p.getWorld();
    var q = konum(p);

    if (r.ucus)
    {
        ucusKapat(p, r);
        efekt(w, "ucus_kapa", q);
        bildir(p, "\u00a77Ucus \u00a7ckapandi");

        return;
    }

    if (r.tech < 3)
    {
        bildir(p, "\u00a7cTech yetersiz \u00a77(Ucus)");

        return;
    }

    r.ucus = true;
    r.ucusKademe = 0;
    r.dusme = 0;

    p.setFlyingEnabled(true);
    p.setFlySpeed(CFG.ucusHiz[0]);
    ucusBayrak(p, true);

    // Ucus izni oyuncu verisine kaydolur: ucarken cikarsa giriste geri alinabilsin diye isaret birak
    try { p.getStates().setNumber("doom_ucus", 1); } catch (e0) {}

    try { if (p.isOnGround()) p.addMotion(0, 0.45, 0); } catch (err) {}

    par(w, "cloud", q.x, q.y, q.z, 12, 0.3, 0.05, 0.3, 0.03);
    par(w, "flame", q.x, q.y, q.z, 10, 0.15, 0.05, 0.15, 0.02);
    efekt(w, "ucus_ac", q);
    dongu(p, r, "ucus_dongu", 0.55);
    bildir(p, "\u00a77Ucus \u00a7aacildi");
}

function hizTus(p, r)
{
    if (!r.ucus)
    {
        bildir(p, "\u00a77Once ucusu ac");

        return;
    }

    r.ucusKademe = (r.ucusKademe + 1) % CFG.ucusHiz.length;
    p.setFlySpeed(CFG.ucusHiz[r.ucusKademe]);

    ses(p.getWorld(), "entity.firework.launch", konum(p), 0.5, 0.9 + r.ucusKademe * 0.35);
    bildir(p, "\u00a77Ucus hizi \u00a7b" + (r.ucusKademe + 1) + "\u00a77/" + CFG.ucusHiz.length);
}

function ucusKapat(p, r)
{
    var gm = 0;

    r.ucus = false;
    r.ucusKademe = 0;
    donguDur(p, r, "ucus_dongu", 10);

    try { gm = Number(p.getGameMode()); } catch (err) {}
    try { p.resetFlySpeed(); } catch (e2) {}
    try { p.getStates().setNumber("doom_ucus", 0); } catch (e4) {}

    // Yaratici ve izleyici modda vanilla ucusa dokunma
    if (gm === 1 || gm === 3) return;

    ucusBayrak(p, false);

    try { p.setFlyingEnabled(false); } catch (e3) {}

    r.dusme = 100;      // 5 saniye dusme hasari yok
}

function ucusAdim(c, p, r, w)
{
    // Ucus ya da blink sonrasi dusme korumasi
    if (r.dusme > 0)
    {
        r.dusme--;
        p.setFallDistance(0);

        if (!r.ucus && r.dusme < 90 && p.isOnGround()) r.dusme = 0;
    }

    if (!r.ucus || !p.isFlying()) return;

    var k = r.ucusKademe;

    if (r.t % 3 === 0) fxUcus(p, r, w);
    r.tech = Math.max(0, r.tech - CFG.ucusBedel[k] / 20);
    r.sonT = r.t;

    if (r.tech <= 0)
    {
        ucusKapat(p, r);
        efekt(w, "ucus_kapa", konum(p), 1.0, 0.8);
        bildir(p, "\u00a7cTech bitti: ucus kapandi");

        return;
    }

    if (r.t % 2 !== 0) return;

    // Ayak iticileri
    var q = konum(p);
    var yaw = Number(p.getYaw()) * Math.PI / 180;
    var sx = Math.cos(yaw) * 0.16, sz = Math.sin(yaw) * 0.16;

    for (var i = -1; i <= 1; i += 2)
    {
        var x = q.x + sx * i, z = q.z + sz * i;

        toz(w, RENK.turkuaz, x, q.y - 0.05, z);
        par(w, "flame", x, q.y - 0.1, z, 1 + k, 0.03, 0.08, 0.03, 0.01);

        if (k > 0) par(w, "fireworksSpark", x, q.y - 0.2, z, k, 0.03, 0.1, 0.03, 0.02);
    }
}

// ============================================================================
//  BLINK  (fonksiyon: blink)
// ============================================================================
function yBlink(c, p, r, y, asagi)
{
    if (!asagi || !hazir(p, r, y)) return;

    var w = p.getWorld();
    var g = gozKonum(p), l = bakis(p);
    var eski = govde(p);
    var menzil = CFG.blinkMenzil;
    var pg = portalGecis(r, g, l, menzil);
    var bt = blokIz(w, g, l, pg ? pg.t : menzil);
    var hedef = null;
    var portaldan = false;

    if (pg && !bt)
    {
        // Portala bakiyor: diger portalin onune cik
        var ck = pg.cikis;

        hedef = nokta(ck.x + ck.nx * 1.2, ck.y - 0.9, ck.z + ck.nz * 1.2);
        portaldan = true;
    }
    else
    {
        var t = bt ? Math.max(0, bt.t - 0.7) : menzil;

        hedef = nokta(g.x + l.x * t, g.y + l.y * t, g.z + l.z * t);

        // Nisan noktasi goz hizasi sayilir: altinda yer yoksa ayaklari 1.5 blok asagi al
        for (var i = 0; i < 3; i++)
        {
            if (dolu(w, hedef.x, hedef.y - 0.5, hedef.z)) break;

            hedef.y -= 0.5;
        }
    }

    hedef = yerAyarla(w, hedef);

    harca(r, y.tur, y.bedel);
    bekle(r, y);

    par(w, "portal", eski.x, eski.y, eski.z, 30, 0.3, 0.6, 0.3, 0.4);
    kure(w, RENK.yesil, eski, 0.7, 12);
    efekt(w, "blink", eski, 0.9, 0.9);

    p.setPosition(hedef.x, hedef.y, hedef.z);
    p.setFallDistance(0);
    r.dusme = Math.max(r.dusme, 60);

    if (portaldan)
    {
        r.bagisik[r.id] = r.t + CFG.portalBagisik;

        try { var yw = yawAl(pg.cikis.nx, pg.cikis.nz); p.setRotations(Number(p.getPitch()), yw, yw); } catch (err) {}
    }
    else
    {
        cizgi(w, RENK.turkuaz, eski, nokta(hedef.x, hedef.y + 0.9, hedef.z), 1.2, 24);
    }

    var yeni = nokta(hedef.x, hedef.y + 0.9, hedef.z);

    fxBlink(p, r, w, eski, yeni);
    kure(w, RENK.acik, yeni, 0.8, 14);
    par(w, "portal", yeni.x, yeni.y, yeni.z, 30, 0.3, 0.6, 0.3, 0.4);
    efekt(w, "blink", yeni, 1.0, 1.15);
}

// ============================================================================
//  SHOCK  (fonksiyon: shock)
// ============================================================================
function yShock(c, p, r, y, asagi)
{
    if (!asagi || !hazir(p, r, y)) return;

    var w = p.getWorld();
    var el = elKonum(p, 1);
    var ilk = bakilan(p, r, 24);

    harca(r, y.tur, y.bedel);
    bekle(r, y);
    efekt(w, "shock", el);

    try { p.swingArm(0); } catch (err) {}

    if (!ilk)
    {
        // Hedef yok: baktigin noktaya bosa carpar
        var g = gozKonum(p), l = bakis(p);
        var bt = blokIz(w, g, l, 24);

        var bos = bt ? bt.nokta : nokta(g.x + l.x * 24, g.y + l.y * 24, g.z + l.z * 24);

        simsek(w, el, bos, RENK.mavi);
        fxSok(w, el, bos, true);
        return;
    }

    var vurulan = [ilk];
    var kaynak = el, hedef = ilk, hasar = CFG.sokHasar;

    for (var i = 0; i <= CFG.sokSekme && hedef; i++)
    {
        var q = govde(hedef);

        simsek(w, kaynak, q, i === 0 ? RENK.mavi : RENK.turkuaz);
        fxSok(w, kaynak, q, i === 0);
        vur(p, r, hedef, hasar);
        iksirVer(hedef, "slowness", 30, 2);

        if (i < 3) efekt(w, "shock", q, 0.6, 1.2 + i * 0.15);

        kaynak = q;
        hasar *= CFG.sokAzalma;
        hedef = enYakin(p, r, w, q, CFG.sokSekmeMenzil, vurulan);

        if (hedef) vurulan.push(hedef);
    }

    r.sonHedef = ilk;
}

// ============================================================================
//  BLAST  (fonksiyon: blast; ilk cagri sarj, ikinci cagri ya da tusu birakmak firlatir)
// ============================================================================
function yBlast(c, p, r, y, asagi)
{
    if (!asagi)
    {
        blastBirak(p, r);

        return;
    }

    // Tus birakma bilgisi gelmeyen tetikleyicilerde ikinci cagri firlatir
    if (r.blast)
    {
        blastBirak(p, r);

        return;
    }

    if (!hazir(p, r, y)) return;

    harca(r, y.tur, y.bedel);
    r.blast = { t0: r.t };
    if (!dongu(p, r, "blast_sarj", 0.8, false)) ses(p.getWorld(), "block.portal.trigger", elKonum(p, 1), 0.25, 2.0);
}

function blastAdim(c, p, r, w)
{
    if (!r.blast) return;

    var gecen = r.t - r.blast.t0;
    var guc = sinirla(gecen / CFG.blastSarj, 0, 1);
    var el = elKonum(p, 1);

    if (r.t % 2 === 0)
    {
        kure(w, guc >= 1 ? RENK.beyaz : RENK.turkuaz, el, 0.1 + guc * 0.28, 4 + Math.round(guc * 8));
        fxSarj(p, r, w, el, guc);
        par(w, "endRod", el.x, el.y, el.z, 1, 0.2, 0.2, 0.2, 0.01);
    }

    if (gecen === CFG.blastSarj)
    {
        try { p.playStaticSound("block.note.pling", 0.6, 1.8); } catch (err) {}
    }

    // Cok uzun tutulursa kendiliginden cikar
    if (gecen > CFG.blastSarj + 80) blastBirak(p, r);
}

function blastBirak(p, r)
{
    var b = r.blast;

    if (!b) return;

    r.blast = null;

    var w = p.getWorld();
    var guc = sinirla((r.t - b.t0) / CFG.blastSarj, 0, 1);
    var bas = elKonum(p, 1);

    r.mermiler.push({ q: bas, d: nisanYon(p, r, w, bas), hiz: CFG.blastHiz, omur: 80, guc: guc });
    bekle(r, yetBul("blast"));

    donguDur(p, r, "blast_sarj", 0);
    efekt(w, "blast_atis", bas, 0.7 + guc * 0.3, 1.15 - guc * 0.3);
    par(w, "fireworksSpark", bas.x, bas.y, bas.z, 8, 0.1, 0.1, 0.1, 0.1);

    try { p.swingArm(0); } catch (err) {}
}

// Ucan enerji toplari
function mermiAdim(c, p, r, w)
{
    for (var i = r.mermiler.length - 1; i >= 0; i--)
    {
        var m = r.mermiler[i];
        var iz = izSur(p, r, w, m.q, m.d, m.hiz, false, 0.35 + m.guc * 0.3);

        m.q = iz.son;
        m.d = iz.yon;
        m.omur--;

        for (var j = 0; j < iz.parcalar.length; j++) cizgi(w, RENK.turkuaz, iz.parcalar[j][0], iz.parcalar[j][1], 0.5, 4);

        kure(w, RENK.yesil, m.q, 0.2 + m.guc * 0.3, 5 + Math.round(m.guc * 6));
        fxMermi(w, m.q, m.guc);
        par(w, "endRod", m.q.x, m.q.y, m.q.z, 1, 0.05, 0.05, 0.05, 0.01);

        if (iz.neden !== "menzil" || m.omur <= 0)
        {
            r.mermiler.splice(i, 1);
            patlat(p, r, w, m.q, m.guc);
        }
    }
}

function patlat(p, r, w, q, guc)
{
    var yr = ara(CFG.blastYaricap[0], CFG.blastYaricap[1], guc);
    var hasar = ara(CFG.blastHasar[0], CFG.blastHasar[1], guc);
    var L = cevre(p, r, w, q, yr);

    for (var i = 0; i < L.length; i++)
    {
        vur(p, r, L[i].e, hasar * (1 - 0.6 * L[i].u / yr));
        it(L[i].e, q, 0.5 + guc * 0.7, 0.35);
    }

    if (CFG.blastBlokKir)
    {
        try { w.explode(p, q.x, q.y, q.z, 1.5 + guc * 2, false, true); } catch (err) {}
    }

    patlamaFx(w, q, yr, RENK.turkuaz);
    fxPatlama(r, w, q, yr, FXR.turkuaz);
    par(w, guc > 0.6 ? "hugeexplosion" : "largeexplode", q.x, q.y, q.z, 1, 0, 0, 0, 0);
    efekt(w, "patlama", q, 0.6 + guc * 0.4, 1.2 - guc * 0.35);
}

// ============================================================================
//  FORCE FIELD  (fonksiyon: kalkan)
// ============================================================================
function yKalkan(c, p, r, y, asagi)
{
    if (!asagi) return;

    var w = p.getWorld();
    var m = govde(p);

    if (r.kalkan)
    {
        kalkanKapat(p, r);
        bekle(r, y);
        efekt(w, "kalkan_vurus", m, 0.7, 0.6);

        return;
    }

    if (!hazir(p, r, y)) return;

    harca(r, y.tur, y.bedel);
    r.kalkan = true;
    r.kalkanT = r.t;
    iksirVer(p, "resistance", 40, 3);       // Direnc IV = %80 az hasar

    kure(w, RENK.yesil, m, CFG.kalkanYaricap, 36);
    efekt(w, "kalkan_ac", m);
    dongu(p, r, "kalkan_dongu", 0.5);
}

function kalkanKapat(p, r)
{
    r.kalkan = false;
    donguDur(p, r, "kalkan_dongu", 8);

    var t = iksir("resistance");

    if (t === null) return;

    try { p.removePotion(t); } catch (err) {}
}

function kalkanAdim(c, p, r, w)
{
    if (!r.kalkan) return;

    r.tech = Math.max(0, r.tech - CFG.kalkanBedel / 20);
    r.sonT = r.t;

    var m = govde(p);
    var yr = CFG.kalkanYaricap;

    if (r.tech <= 0)
    {
        // Enerji bitti: kalkan parcalanir
        kalkanKapat(p, r);
        bekle(r, yetBul("kalkan"), CFG.kalkanKirilma);
        kure(w, RENK.beyaz, m, yr, 40);
        fxKalkanKir(r, w, m, yr);
        par(w, "fireworksSpark", m.x, m.y, m.z, 40, 0.8, 0.8, 0.8, 0.25);
        efekt(w, "kalkan_kir", m);
        bildir(p, "\u00a7cKalkan kirildi");

        return;
    }

    var gecen = r.t - r.kalkanT;

    if (gecen % 20 === 0) iksirVer(p, "resistance", 40, 3);
    if (gecen % 10 === 0) fxKalkan(p, r, w, yr);
    // Gorunum: kure + sirayla cizilen uc altigen kusak
    if (gecen % 4 === 0)
    {
        var sira = Math.floor(gecen / 4) % 3;
        var yuk = (sira - 1) * yr * 0.6;
        var cap = sira === 1 ? yr : yr * 0.8;

        kure(w, RENK.yesil, m, yr, 8);
        yildiz(w, RENK.acik, nokta(m.x, m.y + yuk, m.z), YATAY_U, YATAY_V, cap, 6, 1, r.t * 0.02 + sira * 0.5, 3);
    }

    // Yaklasani geri it
    if (gecen % 4 === 2)
    {
        var L = cevre(p, r, w, m, yr + 0.6);

        for (var i = 0; i < L.length; i++)
        {
            var q = govde(L[i].e);

            it(L[i].e, m, CFG.kalkanItme, 0.25);
            kure(w, RENK.beyaz, nokta(ara(m.x, q.x, 0.7), ara(m.y, q.y, 0.7), ara(m.z, q.z, 0.7)), 0.3, 5);
            fxKalkanVurus(r, w, nokta(ara(m.x, q.x, 0.7), ara(m.y, q.y, 0.7), ara(m.z, q.z, 0.7)));
        }

        if (L.length > 0) efekt(w, "kalkan_vurus", m, 0.6, 1.4);
    }
}

// ============================================================================
//  TELEKINESIS  (fonksiyonlar: telekinezi, firlat; fare tekerlegi: yaklastir / uzaklastir)
// ============================================================================
function yTk(c, p, r, y, asagi)
{
    if (!asagi) return;

    var w = p.getWorld();

    if (r.tk)
    {
        tkBirak(p, r, w, shiftBasili(p));
        bekle(r, y);

        return;
    }

    if (!hazir(p, r, y)) return;

    var liste = tkTopla(p, r, w);

    if (liste.length === 0)
    {
        bildir(p, "\u00a77Tutulacak bir sey yok");

        return;
    }

    var slot = 4, top = 0;

    try { slot = Number(p.getHotbarIndex()); } catch (err) {}

    for (var i = 0; i < liste.length; i++) top += liste[i].u;

    harca(r, y.tur, y.bedel);
    r.tk = { liste: liste, mesafe: sinirla(top / liste.length, 3, CFG.tkMenzil), slot: slot };

    efekt(w, "tk_ac", elKonum(p, 0));
    dongu(p, r, "tk_dongu", 0.45);
    bildir(p, "\u00a7a" + liste.length + " \u00a77varlik tutuldu \u00a78| \u00a77Tekerlek: mesafe");
}

// Bakis konisindeki canlilar ve yerdeki esyalar, imlece en yakin olanlar once
function tkTopla(p, r, w)
{
    var g = gozKonum(p), l = bakis(p);
    var yari = CFG.tkMenzil / 2;
    var cosMin = Math.cos(CFG.tkAci * Math.PI / 180);
    var aday = [], sonuc = [];
    var L = null;

    try { L = w.getEntities(g.x + l.x * yari, g.y + l.y * yari, g.z + l.z * yari, yari + 2); } catch (err) { return sonuc; }

    for (var i = 0; i < L.size(); i++)
    {
        var e = L.get(i);
        var canli = false, esya = false;

        try { canli = !!e.isLivingBase(); esya = !!e.isItem(); } catch (e1) {}

        if (canli) { if (!hedefMi(p, r, e)) continue; }
        else if (!esya) continue;

        var q = govde(e);
        var vx = q.x - g.x, vy = q.y - g.y, vz = q.z - g.z;
        var u = uz(vx, vy, vz);

        if (u < 1 || u > CFG.tkMenzil) continue;

        var cs = (vx * l.x + vy * l.y + vz * l.z) / u;

        if (cs < cosMin) continue;

        aday.push({ e: e, u: u, cs: cs, canli: canli });
    }

    aday.sort(function (a, b) { return b.cs - a.cs; });

    for (var j = 0; j < aday.length && j < CFG.tkEnCok; j++) sonuc.push(aday[j]);

    return sonuc;
}

function tkAdim(c, p, r, w)
{
    var tk = r.tk;

    if (!tk) return;

    r.magic = Math.max(0, r.magic - CFG.tkBedel / 20);
    r.sonM = r.t;

    if (r.magic <= 0)
    {
        tkBirak(p, r, w, false);
        bekle(r, yetBul("tk"));
        bildir(p, "\u00a7cMagic bitti: telekinezi birakti");

        return;
    }

    // Fare tekerlegi: tetikleyicisi olmadigi icin hotbar yuvasi degisiminden okunur
    var cur = tk.slot;

    try { cur = Number(p.getHotbarIndex()); } catch (err) {}

    if (cur !== tk.slot)
    {
        var fark = ((cur - tk.slot + 13) % 9) - 4;

        tk.mesafe = sinirla(tk.mesafe - fark * CFG.tkAdim, 2.5, CFG.tkMenzil);

        try { p.setHotbarIndex(tk.slot); } catch (e2) {}
    }

    // Olenleri listeden dus
    for (var i = tk.liste.length - 1; i >= 0; i--)
    {
        var k = tk.liste[i];
        var yasiyor = true;

        try { if (k.canli) yasiyor = Number(k.e.getHp()) > 0; } catch (e3) { yasiyor = false; }

        if (!yasiyor) tk.liste.splice(i, 1);
    }

    var n = tk.liste.length;

    if (n === 0)
    {
        tkBirak(p, r, w, false);
        bekle(r, yetBul("tk"));

        return;
    }

    var g = gozKonum(p), l = bakis(p);
    var uzak = tk.mesafe;
    var bt = blokIz(w, g, l, uzak + 0.8);

    if (bt) uzak = Math.max(1.5, bt.t - 0.8);

    var m = nokta(g.x + l.x * uzak, g.y + l.y * uzak, g.z + l.z * uzak);
    var s = sagVek(l), u = ustVek(l, s);
    var halka = n === 1 ? 0 : Math.min(2.2, 0.6 + 0.25 * n);

    for (var j = 0; j < n; j++)
    {
        var e = tk.liste[j].e;
        var a = j * 6.2832 / n + r.t * 0.03;
        var ca = Math.cos(a) * halka, sa = Math.sin(a) * halka;

        try
        {
            e.setPosition(m.x + s.x * ca + u.x * sa, m.y + s.y * ca + u.y * sa - boy(e) * 0.5, m.z + s.z * ca + u.z * sa);
            e.setMotion(0, 0, 0);
            e.setFallDistance(0);
        }
        catch (e4) {}
    }

    if (r.t % 3 === 0)
    {
        buyuCemberi(w, m, s, u, halka + 0.9, r.t * 0.06, 0.6);
        cizgi(w, RENK.acik, elKonum(p, 0), m, 0.9, 12);
    }

    if (r.t % 6 === 0)
    {
        for (var f = 0; f < n && f < 6; f++) { try { fxTk(r, w, govde(tk.liste[f].e)); } catch (e5) {} }

        fxCizgi(w, elKonum(p, 0), m, FXR.yesil, 0.18, 6, 1.4);
    }

    if (r.t % 30 === 0 && !donguVar(r, "tk_dongu")) ses(w, "block.portal.ambient", m, 0.35, 1.8);
}

function tkBirak(p, r, w, firlat)
{
    var tk = r.tk;

    if (!tk) return;

    r.tk = null;
    donguDur(p, r, "tk_dongu", 6);

    var l = null;

    try { l = bakis(p); } catch (err) { l = null; }

    for (var i = 0; i < tk.liste.length; i++)
    {
        var e = tk.liste[i].e;

        try
        {
            e.setFallDistance(0);

            if (firlat && l) e.addMotion(l.x * 1.8, l.y * 1.8 + 0.25, l.z * 1.8);
        }
        catch (e1) {}
    }

    if (!w) return;

    try
    {
        if (firlat) efekt(w, "tk_firlat", elKonum(p, 0));
        else ses(w, "entity.illusion_illager.mirror_move", elKonum(p, 0), 0.7, 1.0);
    }
    catch (e2) {}
}

// ============================================================================
//  DOOMBOT  (fonksiyonlar: doombot, botGeri)
// ============================================================================
function seriUret()
{
    var H = "ABCDEFGHJKLMNPRSTVXZ";

    return H.charAt(Math.floor(Math.random() * H.length)) + H.charAt(Math.floor(Math.random() * H.length))
        + "-" + Math.floor(rnd(1, 10)) + Math.floor(rnd(0, 10));
}

function yBot(c, p, r, y, asagi)
{
    if (!asagi) return;

    var w = p.getWorld();

    if (r.botlar.length > 0)
    {
        if (shiftBasili(p)) botGeriCagir(p, r);
        else bildir(p, "\u00a77Botlar zaten sahada (x" + r.botlar.length + ")");

        return;
    }

    if (!hazir(p, r, y)) return;

    var q = konum(p);
    var yaw = Number(p.getYaw()) * Math.PI / 180;

    for (var j = 0; j < CFG.botSayi; j++)
    {
        // Oyuncunun onunde yarim cember
        var a = yaw + Math.PI / 2 + (CFG.botSayi === 1 ? 0 : (j / (CFG.botSayi - 1) - 0.5) * 2.2);
        var yer = yerAyarla(w, nokta(q.x + Math.cos(a) * 2.2, q.y, q.z + Math.sin(a) * 2.2));
        var b = botUret(p, r, w, yer);

        if (!b) break;

        r.botlar.push(b);

        var m = nokta(yer.x, yer.y + 0.9, yer.z);

        kure(w, RENK.turkuaz, m, 0.9, 16);
        par(w, "fireworksSpark", m.x, m.y, m.z, 10, 0.3, 0.6, 0.3, 0.05);
    }

    if (r.botlar.length === 0)
    {
        p.send(CFG.onek + "\u00a7cDoombot cagrilamadi: '" + CFG.botSablon + "' adli NPC sablonu yok.");

        return;
    }

    harca(r, y.tur, y.bedel);
    bekle(r, y);
    efekt(w, "bot_cagir", q);
}

function botGeriCagir(p, r)
{
    if (r.botlar.length === 0)
    {
        bildir(p, "\u00a77Sahada bot yok");

        return;
    }

    var w = p.getWorld();

    for (var i = 0; i < r.botlar.length; i++) botSil(w, r.botlar[i], true);

    r.botlar = [];
    bildir(p, "\u00a77Botlar geri cagrildi");
}

function botUret(p, r, w, yer)
{
    var npc = null;

    try { npc = w.spawnNpc(CFG.botSablon, CFG.botDurum, yer.x, yer.y, yer.z); } catch (err) { npc = null; }

    if (!npc)
    {
        try { npc = w.spawnNpc("illusion", "default", yer.x, yer.y, yer.z); } catch (e2) { npc = null; }
    }

    if (!npc) return null;

    var seri = seriUret();

    // Sira onemli: durum ayarlari morph'u ve cani sablona dondurebilir, o yuzden once onlar
    try { npc.follow(r.ad); } catch (e3) {}

    try
    {
        npc.setWander(false);
        npc.setNpcSpeed(CFG.botHiz);
        npc.setDamage(CFG.botHasar);
        npc.setPathDistance(32);
        npc.setKillable(true);
        npc.setInvincible(false);
        npc.canPickUpLoot(false);
    }
    catch (e4) {}

    try
    {
        var morph = p.getMorph();

        if (morph) npc.setMorph(morph);
    }
    catch (e5) {}

    try { npc.setName("Doombot " + seri); } catch (e6) {}
    try { npc.setMaxHp(CFG.botCan); npc.setHp(CFG.botCan); } catch (e7) {}
    try { npc.setRotations(0, Number(p.getYaw()), Number(p.getYaw())); } catch (e8) {}
    try { npc.getStates().setString("doom_sahip", r.id); } catch (e9) {}

    fxBotCagir(r, w, yer);
    return { e: npc, id: kimlik(npc), bitis: r.t + CFG.botSure, seri: seri, atis: r.t + 20 };
}

function botSil(w, b, efekt)
{
    try
    {
        if (efekt && w)
        {
            var q = govde(b.e);

            kure(w, RENK.gri, q, 0.7, 10);
            par(w, "largesmoke", q.x, q.y, q.z, 8, 0.25, 0.5, 0.25, 0.02);
            ses(w, "entity.item.break", q, 0.6, 0.6);
        }
    }
    catch (err) {}

    try { b.e.remove(); } catch (e2) {}
}

// Mod acilirken: listedeki ve (sunucu yeniden baslamissa) sahipsiz kalmis botlari temizler
function botSupur(p, r)
{
    var w = null;

    try { w = p.getWorld(); } catch (err) { return; }

    for (var i = 0; i < r.botlar.length; i++) botSil(w, r.botlar[i], false);

    r.botlar = [];

    try
    {
        var q = konum(p);
        var L = w.getEntities(q.x, q.y, q.z, 48);

        for (var j = 0; j < L.size(); j++)
        {
            var e = L.get(j);

            if (!e.isNpc()) continue;

            var s = e.getStates();

            if (s && s.has("doom_sahip") && String(s.getString("doom_sahip")) === r.id) e.remove();
        }
    }
    catch (e2) {}
}

// Botlarin hedefi: once senin son vurdugun, yoksa sana ya da botlara saldiran en yakin varlik
function botHedef(p, r, w, sahip)
{
    var h = r.sonHedef;

    if (h)
    {
        var gecerli = false;

        try { gecerli = hedefMi(p, r, h) && mesafe(sahip, govde(h)) <= 26; } catch (err) { gecerli = false; }

        if (gecerli) return h;

        r.sonHedef = null;
    }

    var L = cevre(p, r, w, sahip, 16);
    var en = null, enU = 999;

    for (var i = 0; i < L.length; i++)
    {
        var bize = false;

        try
        {
            var t = L[i].e.getTarget();

            bize = !!t && (t.isSame(p) || botMu(r, t));
        }
        catch (e2) { bize = false; }

        if (bize && L[i].u < enU)
        {
            en = L[i].e;
            enU = L[i].u;
        }
    }

    return en;
}

// 10 tick'te bir calisir
function botAdim(c, p, r, w)
{
    if (r.botlar.length === 0) return;

    var sahip = govde(p), ayak = konum(p);
    var hedef = botHedef(p, r, w, sahip);

    for (var i = r.botlar.length - 1; i >= 0; i--)
    {
        var b = r.botlar[i];
        var hp = 0;

        try { hp = Number(b.e.getHp()); } catch (err) { hp = 0; }

        if (hp <= 0 || r.t >= b.bitis)
        {
            botSil(w, b, true);
            r.botlar.splice(i, 1);

            continue;
        }

        var q = govde(b.e);

        // Cok geride kaldi: sahibinin yanina isinla
        if (mesafe(q, sahip) > 28)
        {
            var yer = yerAyarla(w, nokta(ayak.x + rnd(-2, 2), ayak.y, ayak.z + rnd(-2, 2)));

            try { b.e.setPosition(yer.x, yer.y, yer.z); } catch (e2) {}

            q = nokta(yer.x, yer.y + 0.9, yer.z);
            par(w, "portal", q.x, q.y, q.z, 16, 0.3, 0.6, 0.3, 0.3);
        }

        var mevcut = null;

        try { mevcut = b.e.getTarget(); } catch (e3) { mevcut = null; }

        if (!hedef)
        {
            // Sahibine ya da baska bir bota donmesin
            try { if (mevcut && (mevcut.isSame(p) || botMu(r, mevcut))) b.e.setTarget(null); } catch (e4) {}

            continue;
        }

        try { if (!mevcut || !mevcut.isSame(hedef)) b.e.setTarget(hedef); } catch (e5) {}

        // Enerji atisi: yaklasik saniyede bir, 18 blok icinde ve gorus hattinda
        if (r.t < b.atis) continue;

        var hq = govde(hedef);
        var el = nokta(q.x, q.y + 0.4, q.z);

        if (mesafe(el, hq) > 18 || !gorusVar(w, el, hq)) continue;

        b.atis = r.t + 20 + Math.floor(rnd(0, 10));
        cizgi(w, RENK.yesil, el, hq, 0.5, 24);
        kure(w, RENK.acik, hq, 0.3, 5);
        efekt(w, "lazer", el, 0.5, 1.0 + rnd(0, 0.2));

        try { hedef.damageAs(b.e, CFG.botHasar); } catch (e6) {}
    }
}

// ============================================================================
//  PORTAL  (fonksiyon: portal; 1. cagri A, 2. cagri B, 3. cagri ikisini kapatir)
// ============================================================================
function yPortal(c, p, r, y, asagi)
{
    if (!asagi) return;

    var w = p.getWorld();

    if (r.portalA && r.portalB)
    {
        portalKapat(r, w);
        bekle(r, y);
        bildir(p, "\u00a77Portallar kapandi");

        return;
    }

    if (!hazir(p, r, y)) return;

    var g = gozKonum(p), l = bakis(p);
    var yaw = Number(p.getYaw()) * Math.PI / 180;
    var fx = -Math.sin(yaw), fz = Math.cos(yaw);
    var yr = CFG.portalYaricap;
    var uzak = CFG.portalUzak;
    var bt = blokIz(w, g, l, uzak + 0.6);

    if (bt) uzak = Math.max(1.2, bt.t - 0.6);

    var m = nokta(g.x + l.x * uzak, g.y + l.y * uzak, g.z + l.z * uzak);

    // Disk yere gomulmesin
    for (var i = 0; i < 4; i++)
    {
        if (!dolu(w, m.x, m.y - yr, m.z)) break;

        m.y += 0.5;
    }

    // Normal oyuncuya bakar; sag = (-nz, 0, nx)
    var pt = { x: m.x, y: m.y, z: m.z, nx: -fx, nz: -fz, rx: fz, rz: -fx, dim: Number(p.getDimension()) };

    harca(r, y.tur, y.bedel);
    bekle(r, y);

    if (!r.portalA)
    {
        r.portalA = pt;
        bildir(p, "\u00a7aPortal A \u00a77acildi \u00a78| \u00a77Ikincisi icin tekrar kullan");
    }
    else
    {
        r.portalB = pt;
        r.bagisik = {};
        bildir(p, "\u00a7bPortal B \u00a77acildi: gecis hazir \u00a78| \u00a77Kapatmak icin tekrar kullan");
    }

    buyuCemberi(w, m, { x: pt.rx, y: 0, z: pt.rz }, YUKARI, yr, 0, 1);
    efekt(w, "portal_ac", m);
}

function portalKapat(r, w)
{
    var L = [r.portalA, r.portalB];

    for (var i = 0; i < L.length; i++)
    {
        if (!L[i] || !w) continue;

        kure(w, RENK.acik, L[i], CFG.portalYaricap, 20);
        efekt(w, "portal_kapa", L[i]);
    }

    r.portalA = null;
    r.portalB = null;
    r.bagisik = {};
}

function portalCiz(w, pt, t, cift, k)
{
    var u = { x: pt.rx, y: 0, z: pt.rz };
    var yr = CFG.portalYaricap;

    cember(w, k, pt, u, YUKARI, yr, 14, t * 0.1);

    if (!cift)
    {
        // Tek portal: sonuk, eslesmeyi bekliyor
        toz(w, RENK.gri, pt.x + rnd(-0.5, 0.5) * u.x, pt.y + rnd(-0.6, 0.6), pt.z + rnd(-0.5, 0.5) * u.z);

        return;
    }

    // Ice dogru donen sarmal
    for (var i = 0; i < 3; i++)
    {
        var f = 1 - ((t * 0.04 + i / 3) % 1);
        var a = t * 0.25 + i * 2.094;
        var ca = Math.cos(a) * yr * f, sa = Math.sin(a) * yr * f;

        toz(w, RENK.acik, pt.x + u.x * ca, pt.y + sa, pt.z + u.z * ca);
    }

    par(w, "portal", pt.x, pt.y, pt.z, 2, 0.3, 0.5, 0.3, 0.3);
}

// "giris" diskine degen varliklari "cikis" portalinin onune tasir
function portalGecir(p, r, w, giris, cikis)
{
    var yr = CFG.portalYaricap;
    var L = null;

    try { L = w.getEntities(giris.x, giris.y, giris.z, yr + 1.5); } catch (err) { return; }

    for (var i = 0; i < L.size(); i++)
    {
        var e = L.get(i);
        var uygun = false;

        try { uygun = !!e.isLivingBase() || !!e.isItem(); } catch (e1) { uygun = false; }

        if (!uygun) continue;

        var id = kimlik(e);

        if (sayi(r.bagisik[id], 0) > r.t) continue;

        var q = govde(e);
        var vx = q.x - giris.x, vy = q.y - giris.y, vz = q.z - giris.z;

        if (Math.abs(vx * giris.nx + vz * giris.nz) > 0.55) continue;      // disk duzlemine uzaklik

        var yan = vx * giris.rx + vz * giris.rz;

        if (yan * yan + vy * vy > yr * yr) continue;

        // Ayni goreli konum (aynalanmis), cikis portalinin 0.9 blok onunde
        var yer = yerAyarla(w, nokta(cikis.x - yan * cikis.rx + cikis.nx * 0.9,
                                     cikis.y + vy - boy(e) * 0.5,
                                     cikis.z - yan * cikis.rz + cikis.nz * 0.9));

        try
        {
            // Bakis ve hiz yonu de portala gore doner
            var ya = Number(e.getYaw()) * Math.PI / 180;
            var bx = -Math.sin(ya), bz = Math.cos(ya);
            var dn = bx * giris.nx + bz * giris.nz, dr = bx * giris.rx + bz * giris.rz;
            var yeniYaw = yawAl(-dn * cikis.nx - dr * cikis.rx, -dn * cikis.nz - dr * cikis.rz);

            e.setPosition(yer.x, yer.y, yer.z);
            e.setRotations(Number(e.getPitch()), yeniYaw, yeniYaw);
            e.setFallDistance(0);

            if (!e.isPlayer())
            {
                var mv = e.getMotion();
                var mx = Number(mv.x), mz = Number(mv.z);
                var mn = mx * giris.nx + mz * giris.nz, mr = mx * giris.rx + mz * giris.rz;

                e.setMotion(-mn * cikis.nx - mr * cikis.rx, Number(mv.y), -mn * cikis.nz - mr * cikis.rz);
            }
        }
        catch (e2) { continue; }

        r.bagisik[id] = r.t + CFG.portalBagisik;

        par(w, "portal", q.x, q.y, q.z, 14, 0.3, 0.5, 0.3, 0.3);
        par(w, "portal", yer.x, yer.y + 0.9, yer.z, 14, 0.3, 0.5, 0.3, 0.3);
        efekt(w, "portal_gecis", giris, 0.7, 0.95);
        efekt(w, "portal_gecis", cikis, 0.7, 1.1);
    }
}

function portalAdim(c, p, r, w)
{
    if (!r.portalA) return;

    // Sahibi baska boyuta gectiyse portallar kapanir
    if (Number(p.getDimension()) !== r.portalA.dim)
    {
        portalKapat(r, null);

        return;
    }

    var cift = r.portalB !== null;

    if (r.t % 2 === 0)
    {
        portalCiz(w, r.portalA, r.t, cift, RENK.yesil);
        if (cift) portalCiz(w, r.portalB, r.t, true, RENK.turkuaz);

        if (r.t % 4 === 0)
        {
            fxPortal(r, w, r.portalA, cift, FXR.yesil);
            if (cift) fxPortal(r, w, r.portalB, true, FXR.turkuaz);
        }
    }

    if (!cift) return;

    if (r.t % 40 === 0)
    {
        for (var k in r.bagisik)
        {
            if (r.bagisik[k] <= r.t) delete r.bagisik[k];
        }
    }

    portalGecir(p, r, w, r.portalA, r.portalB);
    portalGecir(p, r, w, r.portalB, r.portalA);
}

// ============================================================================
//  MYSTIC BOLT  (fonksiyon: bolt; acikken seri atis)
// ============================================================================
function yBolt(c, p, r, y, asagi)
{
    // Tus birakildi ya da ("toggle" yoksa) ikinci kez basildi: dur
    if (!asagi || r.bolt)
    {
        if (r.bolt) bekle(r, y, 6);

        r.bolt = false;

        return;
    }

    if (!hazir(p, r, y)) return;

    r.bolt = true;
    r.boltT = 0;
}

function boltAdim(c, p, r, w)
{
    if (!r.bolt || r.t < r.boltT) return;

    var y = yetBul("bolt");

    if (!yeter(r, y.tur, y.bedel))
    {
        r.bolt = false;
        bekle(r, y, 20);
        bildir(p, "\u00a7cMagic bitti");

        return;
    }

    r.boltT = r.t + CFG.boltAralik;
    r.boltEl = -r.boltEl;
    harca(r, y.tur, y.bedel);

    var bas = elKonum(p, r.boltEl);
    var l = bakis(p), s = sagVek(l);
    var iz = izSur(p, r, w, bas, nisanYon(p, r, w, bas), CFG.menzil, false, 0.35);

    // Elin onunde buyu halkasi + mermi izi
    cember(w, RENK.acik, bas, s, ustVek(l, s), 0.28, 8, r.t * 0.3);

    for (var i = 0; i < iz.parcalar.length; i++) cizgi(w, RENK.yesil, iz.parcalar[i][0], iz.parcalar[i][1], 0.8, 24);

    if (iz.vurulan.length > 0) vur(p, r, iz.vurulan[0], CFG.boltHasar, true);

    if (iz.neden !== "menzil")
    {
        kure(w, RENK.acik, iz.son, 0.35, 6);
        par(w, "magicCrit", iz.son.x, iz.son.y, iz.son.z, 5, 0.15, 0.15, 0.15, 0.1);
    }

    fxBolt(w, bas, iz.son, iz.neden !== "menzil");
    efekt(w, "bolt", bas, 0.6, 0.9 + rnd(0, 0.3));
}

// ============================================================================
//  CURSE  (fonksiyon: lanet)
// ============================================================================
function yLanet(c, p, r, y, asagi)
{
    if (!asagi || !hazir(p, r, y)) return;

    var w = p.getWorld();
    var h = bakilan(p, r, CFG.menzil);
    var m = null;

    if (h) m = konum(h);
    else
    {
        var bt = blokIz(w, gozKonum(p), bakis(p), CFG.menzil);

        if (bt) m = nokta(bt.nokta.x, bt.nokta.y + 0.05, bt.nokta.z);
    }

    if (!m)
    {
        bildir(p, "\u00a77Lanet icin bir hedefe ya da zemine bak");

        return;
    }

    // Zemine indir
    for (var i = 0; i < 16; i++)
    {
        if (dolu(w, m.x, m.y - 0.3, m.z)) break;

        m.y -= 0.5;
    }

    harca(r, y.tur, y.bedel);
    bekle(r, y);
    r.lanetler.push({ x: m.x, y: m.y + 0.15, z: m.z, t0: r.t, bitis: r.t + CFG.lanetSure });

    efekt(w, "lanet", m);
}

function lanetAdim(c, p, r, w)
{
    for (var i = r.lanetler.length - 1; i >= 0; i--)
    {
        var L = r.lanetler[i];

        if (r.t >= L.bitis)
        {
            r.lanetler.splice(i, 1);

            continue;
        }

        var gecen = r.t - L.t0;
        var yr = CFG.lanetYaricap * Math.min(1, (gecen + 2) / 10);

        if (gecen % 4 === 0)
        {
            var a = gecen * 0.02;

            cember(w, RENK.koyu, L, YATAY_U, YATAY_V, yr, Math.round(8 + yr * 5), a);
            cember(w, RENK.yesil, L, YATAY_U, YATAY_V, yr * 0.85, Math.round(6 + yr * 4), -a);
            yildiz(w, RENK.yesil, L, YATAY_U, YATAY_V, yr * 0.85, 5, 2, a, Math.max(2, Math.round(yr * 1.6)));
            par(w, "witchMagic", L.x, L.y + 0.3, L.z, 3, yr * 0.4, 0.2, yr * 0.4, 0);

            if (gecen % 8 === 0) fxLanet(r, w, L, yr, gecen);
        }

        if (gecen % 10 !== 5) continue;

        var H = cevre(p, r, w, nokta(L.x, L.y + 1, L.z), CFG.lanetYaricap);

        for (var j = 0; j < H.length; j++)
        {
            var q = govde(H[j].e);

            iksirVer(H[j].e, "slowness", 30, CFG.lanetYavas);
            iksirVer(H[j].e, "weakness", 30, 0);
            vur(p, r, H[j].e, CFG.lanetHasar, true);
            par(w, "witchMagic", q.x, q.y, q.z, 4, 0.2, 0.4, 0.2, 0);
            fxVarlik(H[j].e, fxResim("fx_lanet.png", FXR.mor, { s: 0.8, don: gecen * 9 }), 10, 0, boy(H[j].e) + 0.6, 0, false);
        }
    }
}

// ============================================================================
//  DEATH RAY  (fonksiyon: isin)
// ============================================================================
function yIsin(c, p, r, y, asagi)
{
    if (!asagi || r.isin)
    {
        isinBitir(p, r);

        return;
    }

    if (!hazir(p, r, y)) return;

    harca(r, y.tur, y.bedel);
    r.isin = true;
    r.isinT = r.t;

    var el = elKonum(p, 0);

    efekt(p.getWorld(), "isin_bas", el);
    dongu(p, r, "isin_dongu", 0.6);
}

function isinBitir(p, r)
{
    if (!r.isin) return;

    r.isin = false;
    donguDur(p, r, "isin_dongu", 6);
    bekle(r, yetBul("isin"));
}

// Isinin carptigi blogu parcalar; geri gelmesi icin siraya yazar
function blokKir(r, w, b)
{
    if (!CFG.isinBlokKir) return false;

    try
    {
        var st = w.getBlock(b.x, b.y, b.z);

        if (st.isAir()) return false;

        var id = String(st.getBlockId());

        for (var i = 0; i < CFG.isinKirma.length; i++)
        {
            if (CFG.isinKirma[i] === id) return false;
        }

        // Sandik, firin gibi icinde veri tutan bloklara dokunma
        if (w.hasTileEntity(b.x, b.y, b.z)) return false;

        w.removeBlock(b.x, b.y, b.z);

        if (CFG.isinOnarSn > 0) r.kirik.push({ w: w, x: b.x, y: b.y, z: b.z, st: st, t: r.t + CFG.isinOnarSn * 20 });

        par(w, "largesmoke", b.x + 0.5, b.y + 0.5, b.z + 0.5, 3, 0.25, 0.25, 0.25, 0.02);
        par(w, "lava", b.x + 0.5, b.y + 0.5, b.z + 0.5, 1, 0.2, 0.2, 0.2, 0);

        return true;
    }
    catch (err) { return false; }
}

function onarBir(k)
{
    try
    {
        if (k.w.getBlock(k.x, k.y, k.z).isAir()) k.w.setBlock(k.st, k.x, k.y, k.z);
    }
    catch (err) {}
}

// Suresi dolan kirik bloklari geri koyar (isin kapaliyken ve oyuncu oluyken de calisir)
function onarAdim(c, p, r, w)
{
    var n = 0;

    while (r.kirik.length > 0 && r.kirik[0].t <= r.t && n < 12)
    {
        onarBir(r.kirik.shift());
        n++;
    }
}

function onarHepsi(r)
{
    for (var i = 0; i < r.kirik.length; i++) onarBir(r.kirik[i]);

    r.kirik = [];
}

function isinAdim(c, p, r, w)
{
    if (!r.isin) return;

    if (!yeter(r, "TM", CFG.isinBedel))
    {
        isinBitir(p, r);
        bildir(p, "\u00a7cEnerji bitti: isin kesildi");

        return;
    }

    harca(r, "TM", CFG.isinBedel);

    var gecen = r.t - r.isinT;
    var bas = elKonum(p, 0);
    var yon = nisanYon(p, r, w, bas);
    var iz = izSur(p, r, w, bas, yon, CFG.menzil, true, 0.6);

    for (var i = 0; i < iz.parcalar.length; i++)
    {
        var a = iz.parcalar[i][0], b = iz.parcalar[i][1];

        cizgi(w, RENK.yesil, a, b, 0.9, 48);

        if (gecen % 2 === 0) cizgi(w, RENK.beyaz, a, b, 1.8, 24);
    }

    if (gecen % 2 === 0) fxIsin(p, r, w, bas, iz.son, iz.parcalar, gecen);

    // Cikis noktasinda buyu cemberi
    if (gecen % 3 === 0)
    {
        var s = sagVek(yon);

        buyuCemberi(w, nokta(bas.x + yon.x * 0.5, bas.y + yon.y * 0.5, bas.z + yon.z * 0.5), s, ustVek(yon, s), 0.7, gecen * 0.12, 0.5);
    }

    if (gecen % 5 === 0)
    {
        for (var j = 0; j < iz.vurulan.length; j++)
        {
            var q = govde(iz.vurulan[j]);

            vur(p, r, iz.vurulan[j], CFG.isinHasar, true);
            par(w, "magicCrit", q.x, q.y, q.z, 6, 0.2, 0.4, 0.2, 0.2);
        }
    }

    if (iz.neden === "blok")
    {
        var kirildi = iz.blok ? blokKir(r, w, iz.blok) : false;

        if (!kirildi) par(w, "fireworksSpark", iz.son.x, iz.son.y, iz.son.z, 2, 0.1, 0.1, 0.1, 0.08);
        if (kirildi && gecen % 4 === 0) ses(w, "block.lava.extinguish", iz.son, 0.5, 1.3);
    }

    if (gecen > 0 && gecen % 40 === 0 && !donguVar(r, "isin_dongu")) ses(w, "entity.guardian.attack", bas, 1.0, 0.6);
}

// ============================================================================
//  JUDGMENT  (fonksiyon: ulti)
// ============================================================================
function yUlti(c, p, r, y, asagi)
{
    if (!asagi || r.ulti) return;
    if (!hazir(p, r, y)) return;

    var w = p.getWorld();
    var h = bakilan(p, r, 28);

    if (!h)
    {
        bildir(p, "\u00a77Hukum icin bir hedefe bak");

        return;
    }

    harca(r, y.tur, y.bedel);
    bekle(r, y);

    var k = konum(h);

    r.ulti = { e: h, t0: r.t, k: k, boy: boy(h) };
    r.sonHedef = h;

    iksirVer(h, "slowness", 100, 6);
    iksirVer(h, "blindness", 100, 0);

    // Botlar hedefin cevresine toplanir
    for (var i = 0; i < r.botlar.length; i++)
    {
        var a = i * 6.2832 / r.botlar.length + 0.5;
        var yer = yerAyarla(w, nokta(k.x + Math.cos(a) * 4.5, k.y, k.z + Math.sin(a) * 4.5));

        try
        {
            r.botlar[i].e.setPosition(yer.x, yer.y, yer.z);
            r.botlar[i].e.setTarget(h);
            par(w, "portal", yer.x, yer.y + 0.9, yer.z, 16, 0.3, 0.6, 0.3, 0.3);
        }
        catch (err) {}
    }

    efekt(w, "ulti_bas", govde(p));
    bildir(p, "\u00a72\u00a7lJUDGMENT");
}

function ultiBitir(r)
{
    r.ulti = null;
}

// Kesik kesik, iki renkli zincir
function zincir(w, a, b)
{
    var n = Math.min(16, Math.ceil(mesafe(a, b) / 0.35));

    for (var i = 0; i <= n; i++)
    {
        var f = n === 0 ? 0 : i / n;

        toz(w, i % 2 === 0 ? RENK.gri : RENK.beyaz, ara(a.x, b.x, f), ara(a.y, b.y, f), ara(a.z, b.z, f));
    }
}

function ultiAdim(c, p, r, w)
{
    var U = r.ulti;

    if (!U) return;

    var gecen = r.t - U.t0;
    var canli = false;

    try { canli = Number(U.e.getHp()) > 0; } catch (err) { canli = false; }

    if (!canli)
    {
        ultiBitir(r);

        return;
    }

    var k = U.k;
    var m = nokta(k.x, k.y + U.boy * 0.5, k.z);

    // Hedef zincirlerle yerinde tutulur
    try
    {
        U.e.setPosition(k.x, k.y, k.z);
        U.e.setMotion(0, 0, 0);
    }
    catch (e1) {}

    if (gecen < 85)
    {
        // 1) Dort buyu cemberinden zincirler uzanir
        if (gecen % 3 === 0)
        {
            var acik = Math.min(1, gecen / 20);

            for (var i = 0; i < 4; i++)
            {
                var a = i * 1.5708 + 0.7854;
                var c0 = nokta(k.x + Math.cos(a) * 4, k.y + 3.2, k.z + Math.sin(a) * 4);
                var nu = mesafe(c0, m);
                var n = { x: (m.x - c0.x) / nu, y: (m.y - c0.y) / nu, z: (m.z - c0.z) / nu };
                var s = sagVek(n);

                if (gecen % 6 === 0) buyuCemberi(w, c0, s, ustVek(n, s), 1.0, gecen * 0.05, 0.6);

                zincir(w, c0, nokta(ara(c0.x, m.x, acik), ara(c0.y, m.y, acik), ara(c0.z, m.z, acik)));
            }
        }

        // 2) Yerde buyuyen hukum cemberi ve cokuk karanlik
        if (gecen >= 40 && gecen % 4 === 0)
        {
            var yr = CFG.ultiAlan * Math.min(1, (gecen - 40) / 40);
            var yerde = nokta(k.x, k.y + 0.15, k.z);

            cember(w, RENK.yesil, yerde, YATAY_U, YATAY_V, yr, Math.round(10 + yr * 5), gecen * 0.03);
            yildiz(w, RENK.acik, yerde, YATAY_U, YATAY_V, yr, 6, 2, -gecen * 0.03, Math.max(2, Math.round(yr * 1.5)));
            par(w, "largesmoke", m.x, m.y + 1, m.z, 6, yr * 0.4, 1.2, yr * 0.4, 0.01);
        }

        fxUlti(p, r, w, k, m, gecen);

        if (gecen === 20) ses(w, "block.anvil.land", m, 0.7, 1.6);
        if (gecen === 40) ses(w, "entity.elder_guardian.curse", m, 0.8, 0.8);
        if (gecen === 64) ses(w, "entity.enderdragon.growl", m, 0.8, 0.7);

        return;
    }

    // 3) Hukum iner
    var tepe = nokta(k.x, k.y + 16, k.z);

    cizgi(w, RENK.beyaz, tepe, k, 0.35, 48);
    cizgi(w, RENK.yesil, nokta(tepe.x + 0.3, tepe.y, tepe.z), nokta(k.x + 0.3, k.y, k.z), 0.7, 24);
    cizgi(w, RENK.yesil, nokta(tepe.x - 0.3, tepe.y, tepe.z), nokta(k.x - 0.3, k.y, k.z), 0.7, 24);

    for (var h = 0; h < 4; h++) cember(w, RENK.acik, nokta(k.x, k.y + 1 + h * 3, k.z), YATAY_U, YATAY_V, 1.2 + h * 0.4, 12, h);

    for (var j = 0; j < r.botlar.length; j++)
    {
        try { cizgi(w, RENK.turkuaz, govde(r.botlar[j].e), m, 0.5, 24); } catch (e2) {}
    }

    patlamaFx(w, m, CFG.ultiAlan, RENK.yesil);
    fxUltiVurus(r, w, k, m);
    par(w, "hugeexplosion", m.x, m.y, m.z, 3, 1, 1, 1, 0);
    efekt(w, "ulti_vurus", m);

    var ana = U.e;
    var L = cevre(p, r, w, m, CFG.ultiAlan);

    ultiBitir(r);
    vur(p, r, ana, CFG.ultiHasar, true);

    for (var d = 0; d < L.length; d++)
    {
        var e = L[d].e;
        var ayni = false;

        try { ayni = e.isSame(ana); } catch (e3) { ayni = false; }

        if (!ayni) vur(p, r, e, CFG.ultiAlanHasar * (1 - 0.5 * L[d].u / CFG.ultiAlan), true);

        it(e, m, 1.0, 0.5);
    }
}

// Yetenek kimligi -> islev. Imza: (c, oyuncu, durum, yetenek, tusAsagiMi)
var YF = {
    blink: yBlink,
    shock: yShock,
    blast: yBlast,
    kalkan: yKalkan,
    bot: yBot,
    tk: yTk,
    portal: yPortal,
    bolt: yBolt,
    lanet: yLanet,
    isin: yIsin,
    ulti: yUlti
};

// ============================================================================
//  AYAR PANELI  (fonksiyon: panel)
// ============================================================================
var PANEL = { W: 320, H: 248, kartX: 10, kartY: 50, kartW: 148, kartH: 18, kartAra: 20, dugmeY: 224 };

function panelKatman(ui, id)
{
    return ui.graphics().id(id).rxy(0.5, 0.5).wh(PANEL.W, PANEL.H).anchor(0.5);
}

// Metni "px" piksele sigacak satirlara boler
function sar(metin, px)
{
    var kelime = String(metin).split(" ");
    var satir = [], s = "";

    for (var i = 0; i < kelime.length; i++)
    {
        var dene = s.length > 0 ? s + " " + kelime[i] : kelime[i];

        if (s.length > 0 && genislik(dene) > px)
        {
            satir.push(s);
            s = kelime[i];
        }
        else s = dene;
    }

    if (s.length > 0) satir.push(s);

    return satir;
}

function panelZemin(g)
{
    var W = PANEL.W, H = PANEL.H;

    g.shadow(0, 0, W, H, 0x88000000, 0x00000000, 8);
    g.rect(0, 0, W, H, 0xee06120c);
    g.gradient(0, 0, W, 22, 0xff0f5a30, 0xff083a20);
    g.rect(0, 22, W, 1, 0xff2bff88);
    g.image(doku("amblem.png"), 4, 2, 18, 18, 18, 18);
    g.text("\u00a7l" + CFG.baslik, 26, 7, 0xffffff);
    g.text("\u00a78Karta tikla: sec", 236, PANEL.dugmeY + 6, 0xffffff);
}

function panelCubuk(g, x, y, w, ad, deger, enCok, renk)
{
    g.text(ad, x, y, 0xffffff);
    g.text("\u00a7f" + Math.floor(deger) + " \u00a77/ " + enCok, x + w, y, 0xffffff, 1, 0);
    g.rect(x, y + 11, w, 6, 0xff10241a);

    var dolu = Math.round(w * sinirla(deger / enCok, 0, 1));

    if (dolu > 0) g.rect(x, y + 11, dolu, 6, renk);
}

function panelDurum(g, p, r)
{
    if (!g) return;

    var W = PANEL.W;
    var acik = modAcik(p) && donguCanli(r);

    g.removeAll();
    g.text(acik ? "\u00a7aMOD ACIK" : "\u00a7cMOD KAPALI", W - 10, 7, 0xffffff, 1, 0);
    panelCubuk(g, 10, 27, 145, "\u00a7bTech", r.tech, CFG.techMax, 0xff35b6ff);
    panelCubuk(g, 165, 27, 145, "\u00a7aMagic", r.magic, CFG.magicMax, 0xff3dff8a);
}

function panelKartlar(g, r)
{
    if (!g) return;

    g.removeAll();

    for (var i = 0; i < CUBUK.length; i++)
    {
        var y = cubukBilgi(CUBUK[i]);
        var x = PANEL.kartX + (i % 2) * (PANEL.kartW + 4);
        var yy = PANEL.kartY + Math.floor(i / 2) * PANEL.kartAra;
        var w = PANEL.kartW, h = PANEL.kartH;
        var secili = r.secili === i;
        var kutu = y.tur === "T" ? 0xff14506e : (y.tur === "M" ? 0xff14693a : 0xff6e5a14);

        g.rect(x, yy, w, h, secili ? 0xff1a5a38 : 0xff0c2418);

        if (secili)
        {
            g.rect(x, yy, w, 1, 0xff2bff88);
            g.rect(x, yy + h - 1, w, 1, 0xff2bff88);
            g.rect(x, yy, 1, h, 0xff2bff88);
            g.rect(x + w - 1, yy, 1, h, 0xff2bff88);
        }

        // Ikon (doku kutuphanesinden; resim yoksa enerji renginde kutu gorunur), yaninda tus etiketi
        g.rect(x + 2, yy + 2, 14, 14, kutu);
        g.image(doku("ikon_" + y.id + ".png"), x + 2, yy + 2, 14, 14, 14, 14);

        if (y.harf)
        {
            g.rect(x + 19, yy + 3, 12, 12, 0xff000000);
            g.text("\u00a7l" + y.harf, x + 25, yy + 5, 0xffffff, 0.5, 0);
            g.text(y.ad, x + 35, yy + 5, 0xffffff);
        }
        else
        {
            g.text(y.ad, x + 21, yy + 5, 0xffffff);
        }

        g.text(turRenk(y.tur) + y.bedel, x + w - 5, yy + 5, 0xffffff, 1, 0);
    }
}

function panelDetay(g, r)
{
    if (!g) return;

    var W = PANEL.W;
    var y = cubukBilgi(CUBUK[sinirla(r.secili, 0, CUBUK.length - 1)]);
    var tip = y.surekli ? " \u00a78| \u00a7esurekli" : (y.acKapa ? " \u00a78| \u00a7eac / kapa" : "");
    var kisaTur = y.tur === "T" ? "Tech" : (y.tur === "M" ? "Magic" : "Tech + Magic");
    var satir = sar(y.bilgi, W - 70);

    g.removeAll();
    g.rect(10, 174, W - 20, 46, 0xff0a1c13);
    g.rect(10, 174, 2, 46, 0xff2bff88);
    g.image(doku("ikon_" + y.id + ".png"), 16, 181, 32, 32, 32, 32);
    g.text(turRenk(y.tur) + "\u00a7l" + y.ad, 54, 178, 0xffffff);
    g.text((y.harf ? "\u00a78tus: \u00a7e" + y.harf + "  " : "") + "\u00a78fonksiyon: \u00a7f" + y.fn, W - 15, 178, 0xffffff, 1, 0);
    g.text(turRenk(y.tur) + y.bedel + " " + kisaTur + " \u00a78| \u00a77bekleme " + sureYaz(y.bekleme) + tip, 54, 189, 0xffffff);

    for (var i = 0; i < satir.length && i < 2; i++) g.text("\u00a77" + satir[i], 54, 200 + i * 10, 0xffffff);
}

function panelAc(c, p)
{
    var r = rtAl(p);
    var W = PANEL.W, H = PANEL.H;
    var ui = mappet.createUI(c, "panelHandler").background();

    ui.paused(false);

    panelZemin(panelKatman(ui, "zemin"));
    panelDurum(panelKatman(ui, "durum"), p, r);
    panelKartlar(panelKatman(ui, "kartlar"), r);
    panelDetay(panelKatman(ui, "detay"), r);

    if (r.cubukAcik) r.secili = r.cubukSec;

    for (var i = 0; i < CUBUK.length; i++)
    {
        ui.click().id("k" + i)
            .rx(0.5, -W / 2 + PANEL.kartX + (i % 2) * (PANEL.kartW + 4))
            .ry(0.5, -H / 2 + PANEL.kartY + Math.floor(i / 2) * PANEL.kartAra)
            .wh(PANEL.kartW, PANEL.kartH);
    }

    var dy = -H / 2 + PANEL.dugmeY;

    ui.button(modAcik(p) && donguCanli(r) ? "Modu kapat" : "Modu ac").id("mod").rx(0.5, -W / 2 + 10).ry(0.5, dy).wh(82, 20);
    ui.button(hudIstek(p) ? "HUD: acik" : "HUD: kapali").id("hud").rx(0.5, -W / 2 + 96).ry(0.5, dy).wh(82, 20);
    ui.button("Kapat").id("kapat").rx(0.5, -W / 2 + 182).ry(0.5, dy).wh(60, 20);

    r.panel = true;
    p.openUI(ui, true);
}

function hudDegistir(p, r)
{
    var yeni = hudIstek(p) ? 0 : 1;

    try { p.getStates().setNumber("doom_hud", yeni); } catch (err) {}

    if (yeni === 0) { hudKapat(p, r); secimHudKapat(p, r); }
    else if (modAcik(p) && donguCanli(r)) { hudAc(p, r); if (r.cubukAcik) secimHudAc(p, r); }
}

function panelHandler(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var r = rtAl(p);
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed())
    {
        r.panel = false;

        return;
    }

    try
    {
        var son = String(ctx.getLast());

        if (son === "kapat")
        {
            r.panel = false;
            p.closeUI();

            return;
        }

        if (son === "mod")
        {
            modDegistir(c, p);
            ctx.get("mod").label(modAcik(p) && donguCanli(r) ? "Modu kapat" : "Modu ac");
        }
        else if (son === "hud")
        {
            hudDegistir(p, r);
            ctx.get("hud").label(hudIstek(p) ? "HUD: acik" : "HUD: kapali");
        }
        else if (son.charAt(0) === "k")
        {
            var i = parseInt(son.substring(1), 10);

            if (!isNaN(i) && i >= 0 && i < CUBUK.length)
            {
                r.secili = i;

                // Yetenek cubugu aciksa karta tiklamak o yetenegi ortaya alir
                if (r.cubukAcik)
                {
                    r.cubukSec = i;
                    cubukKur(p, r, false);
                    secimHudGuncelle(p, r, true);
                }

                panelKartlar(ctx.get("kartlar"), r);
                panelDetay(ctx.get("detay"), r);
            }
        }

        panelDurum(ctx.get("durum"), p, r);
    }
    catch (err) { hataYaz("panel", err); }
}

// Panel acikken enerji cubuklarini canli tutar (10 tick'te bir)
function panelAdim(c, p, r, w)
{
    var ctx = null;

    try { ctx = p.getUIContext(); } catch (err) { ctx = null; }

    if (!ctx || ctx.isClosed())
    {
        r.panel = false;

        return;
    }

    var g = ctx.get("durum");

    if (!g)
    {
        r.panel = false;

        return;
    }

    panelDurum(g, p, r);
    ctx.sendToPlayer();
}
