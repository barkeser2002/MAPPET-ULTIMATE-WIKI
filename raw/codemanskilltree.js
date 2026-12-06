// =====================================================================
//  KANLI AYIN - YETENEK AGACI  v4  (Mappet 1.12.2 - mert surumu)
//  ---------------------------------------------------------------------
//  FONKSIYONLAR (script id: skilltree)
//    main      -> Agaci acar (oyuncu subject olmali)
//    giris     -> player_login / player_respawn / server_load icin.
//                 Efektleri hemen uygular, bakim dongusunu baslatir.
//    puanVer   -> Yonetici: baktigin oyuncuya, kimseye bakmiyorsan kendine puan verir
//                 (/mp script exec <yonetici> skilltree puanVer {hedef:"Ali",miktar:3})
//    puanKazan -> Subject'e puan verir (gorev/tetikleyici odulu)
//                 (/mp script exec @p skilltree puanKazan {miktar:2})
//    reset     -> Yonetici: baktigin oyuncuyu (yoksa kendini) sifirlar
//    resetall  -> Yonetici/konsol: herkesi sifirlar (cevrimdisi olanlar
//                 girince sifirlanir)
//  ---------------------------------------------------------------------
//  KURULUM
//    1) Bu dosyayi world/mappet/scripts/skilltree.js olarak kaydet.
//    2) CFG.yoneticiler'e kendi adini yaz (bos birakirsan oyunda kimse
//       puan veremez/sifirlayamaz, sadece konsol ve komut blogu).
//    3) Sunucu ayarlari > tetikleyiciler: player_login, player_respawn ve
//       server_load -> script "skilltree", fonksiyon "giris".
//       (Eski surumde morphDenetle bagliysa o da calisir.)
//    4) Agaci acmak icin: script "skilltree", fonksiyon "main".
//    5) GORSEL PAKET (v4): KanliAyin_kaynak_paketi.zip -> .minecraft/resourcepacks
//       ve oyunda etkinlestir. kanliayin_agac.json -> world/mappet/huds/
//       (HUD arka plani icin Blockbuster gerekir). Paket yoksa ekranda mor-siyah
//       kareler gorursun: o zaman CFG.dokular = false yap (v3 gorunumu).
//       HUD istemiyorsan CFG.hudSahne = "" yap.
//    Eski kayitlar (st_puan, st_acik) aynen kullanilir; morph'a gomulu
//    eski ek can ilk giriste geri alinir.
//  ---------------------------------------------------------------------
//  - Ekran boyutu ilk dokunusta olculur, panel ekrana gore yeniden kurulur
//    (1080p, 20:9 telefon, laptop; Auto GUI olcegi dahil).
//  - Can / kuvvet / hiz iksir degil attribute modifier: morph'la catismaz,
//    olumde kaybolursa 2 sn icinde geri gelir.
//  - Tiklamalarda UI yeniden acilmaz, sadece degisen katman gonderilir.
// =====================================================================

var CFG = {
    yoneticiler:    ["OyuncuAdi"],        // ornek: ["Mert"]  (bos = sadece konsol/komut blogu)
    baslangicPuan:  0,
    bakisMesafesi:  16,
    kuvvetHasar:    3,         // kuvvet seviyesi basina +hasar (Kuvvet iksiri ile ayni)
    hizEsik:        [1, 2, 4, 5],   // ceviklik toplami -> Hiz I..IV
    hizSeviyeBonus: 0.02,      // hiz seviyesi basina hareket hizi (+%20, Hiz iksiri ile ayni)
    bakimAraligi:   40,        // tick (2 sn)
    efektSuresi:    600,       // tick, iksir suresi (30 sn)
    efektYenile:    10000,     // ms, iksir suresi bu araliklarla uzatilir
    iadeAcik:       true,      // oyuncu IADE ile puanlarini geri alabilir
    iadeOrani:      1.0,       // geri verilen oran (0.5 = yarisi)
    hudSahne:       "kanliayin_agacv2", // arka plan HUD sahnesi (world/mappet/huds), "" = kapali
    dokular:        true,
    hotbarGizle:    true,
    hudHale:        3,         // HUD sahnesindeki renkli hale parcasinin sirasi (dala gore renk)
    hudParlama:     9,
    hudParcacik:    7,         // dala gore degisen parcacik katmani (kivilcim yerine)
    hudZirveAy:     10,        // zirve sinemasi: renkli ay katmani
    hudZirveMuhur:  11,        // zirve sinemasi: hizli donen muhur katmani
    karakter:       true,      // sol sutunda oyuncunun morph onizlemesi + kadim aurasi
    karakterYedek:  '{Name:"blockbuster.fred"}', // oyuncunun morph'u yoksa
    karakterKamera: [0, 0.9, 0, 4, 28, 2.3],    // konum x,y,z, egim, donus, uzaklik
    acNabiz:        true,      // acilabilir muhurde AC yazisi nabiz gibi atar
    ortamSes:       "minecraft:block.portal.ambient", // menu acikken alcak ugultu ("" = kapali)
    ortamPitch:     0.5,
    ortamSeviye:    0.22,
    ortamAralik:    12000,     // ms, ugultu tekrar suresi
    fisilti:        "minecraft:ambient.cave",          // ara sira fisilti ("" = kapali)
    fisiltiSans:    0.12,      // her 2 sn'de calma olasiligi
    sesKategori:    "ambient",         // HUD sahnesindeki parlama parcasinin sirasi (muhur acilinca)      // menu acikken ekranin altindaki hotbar/can/xp'yi karart      // kaynak paketi dokulari; paket yoksa false (v3 cizimi)
    // Dokular GitHub'dan iner (Blockbuster http/https dokulari kendisi indirir).
    // Kaynak paketi / jar ile kullanmak icin: "kanliayin:textures/"
    doku:           "https://raw.githubusercontent.com/mercan2m/kanliayin/main/textures/",
    gecis:          "slide_up",    // acilis gecisi, "" = kapali
    sesler:         true
};

var TEMA = {
    dis: 0xff050304, cizgi: 0xff3a1519, cizgi2: 0xff6e2027,
    altin: 0xffd8a84e, altin2: 0xfff3d489, kan: 0xffb51e28, parlak: 0xffe62832,
    yesil: 0xff4fd17a, mavi: 0xff54c6e8, beyaz: 0xfff1e6d8, soluk: 0xffb39791,
    silik: 0xff6d5150, kart: 0xff0f080a, sekme: 0xff1a0d10, kanKoyu: 0xff5a0e14
};

var DALLAR = {
    day: { ad: "DAYANIKLILIK", kisa: "DAYANIK", col: 0xffe58a3a },
    kuv: { ad: "KUVVET",       kisa: "KUVVET",  col: 0xffd9453f },
    kaz: { ad: "KAZI & HIZ",   kisa: "KAZI",    col: 0xffe5b842 },
    kor: { ad: "KORKU",        kisa: "KORKU",   col: 0xff6fd16f },
    gol: { ad: "GOLGE",        kisa: "GOLGE",   col: 0xffa26bea },
    rit: { ad: "RITUEL",       kisa: "RITUEL",  col: 0xffd75bd7 }
};
// Halka sirasi: ust yetenek ciftleri yan yana (day+kuv, kaz+kor, gol+rit).
// 8. ve 9. seviye, siradaki dalin 6. / 7. seviyesini de ister.
var SIRA = ["day", "kuv", "kaz", "kor", "gol", "rit"];
var SEKMELER = ["day", "kuv", "kaz", "kor", "gol", "rit", "kadim", "harita"];
var SEKME_AD = { kadim: "KADIM", harita: "HARITA" };

// 9x9 piksel ikonlar
var GLIF = {
    skull:  [".#######.", "#########", "##.###.##", "##.###.##", "####.####", ".#######.", "..#.#.#..", "..#####..", "........."],
    eye:    [".........", "...###...", ".##...##.", "#..###..#", "#.#####.#", "#..###..#", ".##...##.", "...###...", "........."],
    knife:  ["........#", ".......##", "......##.", ".....##..", "....##...", ".#.##....", ".###.....", "##.#.....", "#........"],
    moon:   ["...####..", "..###....", ".###.....", ".###.....", ".###.....", ".###.....", "..###....", "...####..", "........."],
    flame:  ["....#....", "...##....", "...###...", "..####.#.", ".#######.", ".#######.", ".#######.", "..#####..", "...###..."],
    hand:   [".#.#.#...", ".#.#.#.#.", ".#.#.#.#.", ".#######.", ".#######.", ".#######.", "..######.", "...####..", "...####.."],
    mask:   [".#######.", "#########", "##.###.##", "##.###.##", "#########", "#########", ".###.###.", "..#...#..", "...###..."],
    spiral: ["#########", "#.......#", "#.#####.#", "#.#...#.#", "#.#.#.#.#", "#.#.###.#", "#.#.....#", "#.#######", "........."],
    drop:   ["....#....", "...###...", "...###...", "..#####..", "..#####..", ".#######.", ".#######.", ".#######.", "..#####.."],
    web:    ["#...#...#", ".#..#..#.", "..#.#.#..", "...###...", "#########", "...###...", "..#.#.#..", ".#..#..#.", "#...#...#"],
    bat:    ["#..#.#..#", "##.###.##", "#########", "#########", ".#######.", "..#####..", "...###...", "....#....", "........."],
    door:   [".#######.", "#########", "##.....##", "##.....##", "##.....##", "##....###", "##.....##", "##.....##", "#########"],
    fang:   ["#########", "#########", ".##...##.", ".##...##.", "..#...#..", "..#...#..", "...#.#...", "...#.#...", "....#...."],
    ghost:  ["..#####..", ".#######.", "#########", "##.###.##", "##.###.##", "#########", "#########", "#########", "#.##.##.#"],
    key:    [".#####...", "##...##..", "#.....#..", "##...##..", ".#####...", "...#.....", "...##....", "...#.....", "...###..."],
    star:   ["....#....", "....#....", "#########", ".#######.", "..#####..", "..##.##..", ".##...##.", ".#.....#.", "........."]
};

// [ad, ikon, aciklama, can, kuvvetSeviye, kazmaSeviye, ceviklik, direnc, yenilenme, maliyet]
// can ve ceviklik toplanir; kuvvet/kazma/direnc/yenilenme en yuksek olan gecerlidir.
var DAL_VERI = {
    day: [
        ["+2 Can", "drop", "Dayanikliligin artar, +2 can kazanirsin.", 2, 0, 0, 0, 0, 0, 1],
        ["+4 Can", "hand", "Bedenin guclenir, +4 can daha kazanirsin.", 4, 0, 0, 0, 0, 0, 1],
        ["+6 Can & Direnc", "flame", "Darbelere karsi sertlesirsin.", 6, 0, 0, 0, 1, 0, 2],
        ["+8 Can & Iyilesme", "drop", "Yaralarin daha hizli kapanir.", 8, 0, 0, 0, 1, 1, 2],
        ["+12 Can & Demir", "skull", "Agir darbelere karsi celik gibi olursun.", 12, 0, 0, 0, 2, 1, 3],
        ["+18 Can & Zirh", "star", "Dayanikliligin zirveye ulasir.", 18, 0, 0, 1, 2, 2, 4],
        ["+30 Can Muhuru", "skull", "Kadim can muhuru bedeninle butunlesir.", 30, 0, 0, 1, 2, 2, 5],
        ["Kemik Kale", "mask", "Etim kemige, kemigim kara demire donustu.", 40, 0, 0, 1, 3, 2, 6],
        ["Olumsuz Et", "skull", "Olum bile canini almaya cekinir.", 55, 1, 0, 2, 3, 3, 7]
    ],
    kuv: [
        ["Kuvvet I", "knife", "Vurus gucun artar (Kuvvet I).", 0, 1, 0, 0, 0, 0, 1],
        ["Kuvvet II", "fang", "Saldirilarin daha agir iner (Kuvvet II).", 0, 2, 0, 1, 0, 0, 1],
        ["Kuvvet III", "flame", "Vuruslarin dusmani sarsar (Kuvvet III).", 0, 3, 0, 1, 0, 0, 2],
        ["Kuvvet IV", "hand", "Kas gucun gelisir (Kuvvet IV).", 0, 4, 0, 2, 1, 0, 2],
        ["Kuvvet V", "knife", "Agir darbe gucu kazanirsin (Kuvvet V).", 0, 5, 0, 2, 1, 0, 3],
        ["Kuvvet VI", "fang", "Yikici vurus gucu (Kuvvet VI).", 0, 6, 0, 3, 1, 1, 4],
        ["Kuvvet VII", "skull", "Kuvvetin en ust siniri (Kuvvet VII).", 6, 7, 0, 3, 2, 1, 5],
        ["Kanli Vurus VIII", "knife", "Her darbe kemik catirtisi getirir.", 8, 8, 0, 3, 2, 1, 6],
        ["Cellat Darbesi IX", "fang", "Karanligin en agir darbesi iner.", 12, 9, 0, 4, 2, 2, 7]
    ],
    kaz: [
        ["Hizli Kirma I", "hand", "Bloklari daha hizli kirarsin (Acele I).", 0, 0, 1, 1, 0, 0, 1],
        ["Hizli Kirma II", "flame", "Kazma hizin artar (Acele II).", 0, 0, 2, 1, 0, 0, 1],
        ["Hizli Kirma III", "star", "Maden kazimi belirgin sekilde hizlanir.", 0, 1, 3, 2, 0, 0, 2],
        ["Seri Kazici", "knife", "Hem hizli kirar hem de cevik kalirsin.", 2, 1, 4, 2, 0, 0, 2],
        ["Usta Kazici", "key", "Uzun kazilarda yorulmazsin.", 4, 2, 5, 3, 1, 0, 3],
        ["Tas Yaran", "fang", "Sert bloklari kolayca parcalarsin.", 4, 2, 6, 3, 1, 1, 3],
        ["Kadim Kazma", "star", "Kazma hizin zirveye ulasir.", 6, 3, 7, 4, 1, 1, 4],
        ["Yeralti Oyucusu", "key", "Derinlerin kayalari titreyerek yarilir.", 8, 3, 8, 4, 1, 1, 6],
        ["Kiyamet Kazmasi", "flame", "Karanlik madenler karsinda dayanamaz.", 10, 4, 9, 5, 2, 2, 7]
    ],
    kor: [
        ["Urpertici Bakis", "eye", "Varligin dusmani tedirgin eder.", 2, 1, 0, 0, 0, 0, 1],
        ["Fisiltilar", "ghost", "Karanlikta gucun artar.", 3, 2, 0, 1, 0, 0, 1],
        ["Korku Aurasi", "skull", "Yakindakiler zayiflar.", 5, 2, 0, 1, 1, 0, 2],
        ["Kabus Goruntusu", "mask", "Saldirilarin daha korkutucu olur.", 5, 3, 0, 1, 1, 0, 2],
        ["Panik Dalgasi", "spiral", "Dusmanlarin direnci kirilir.", 7, 3, 1, 2, 1, 1, 3],
        ["Kabus Muhuru", "ghost", "Kabus etkisi derinlesir.", 9, 4, 1, 2, 1, 1, 3],
        ["Dehset Tahti", "skull", "Korku yeteneklerin zirveye cikar.", 14, 5, 1, 2, 2, 1, 4],
        ["Terk Edilmis Ruh", "web", "Bakisin bile kan dondurur.", 20, 6, 2, 3, 2, 2, 6],
        ["Son Kabus", "mask", "Karanlikta tek gercek dehset sensin.", 28, 8, 2, 4, 3, 2, 7]
    ],
    gol: [
        ["Karanlik Gozu", "eye", "Karanlikta net gorursun.", 0, 0, 0, 1, 0, 0, 1],
        ["Golge Adimi", "bat", "Hareket hizin artar.", 0, 0, 0, 2, 0, 0, 1],
        ["Golge Darbesi", "ghost", "Golgeden ani vuruslar yaparsin.", 2, 2, 0, 2, 0, 0, 2],
        ["Sis Perdesi", "web", "Karanlikta daha cevik olursun.", 2, 2, 1, 3, 0, 0, 2],
        ["Cift Golge", "moon", "Vurus ve ceviklik birlesir.", 4, 3, 1, 3, 1, 0, 3],
        ["Golge Muhafizi", "mask", "Golgen darbelere karsi kalkan olur.", 6, 4, 2, 3, 1, 1, 3],
        ["Golge Hukumdari", "skull", "Golgenin gucu tam oturdu.", 10, 5, 2, 4, 2, 1, 4],
        ["Gecenin Hayaleti", "ghost", "Adimlarin sadece sis ve golge birakir.", 14, 6, 2, 5, 2, 1, 6],
        ["Bosluk Efendisi", "moon", "Karanligin icinden dogan mutlak golge.", 20, 7, 3, 5, 2, 2, 7]
    ],
    rit: [
        ["Mum Isigi", "flame", "Rituel kivilcimi gucunu artirir.", 2, 1, 1, 0, 0, 0, 1],
        ["Kadim Semboller", "star", "Sembollerin gucu damarlarlarinda akar.", 2, 2, 1, 1, 0, 0, 1],
        ["Kurban Cemberi", "spiral", "Cember gucu canini ve vurusunu artirir.", 5, 2, 1, 1, 1, 0, 2],
        ["Kapi Acilisi", "door", "Kadim kapidan guc cekersin.", 6, 3, 2, 2, 1, 0, 2],
        ["Ruh Bagi", "key", "Ruhun bedenini ve gucunu besler.", 8, 3, 2, 2, 1, 1, 3],
        ["Kan Yemini", "drop", "Yemin bedenin dayanikliligini arttirir.", 11, 4, 2, 2, 2, 1, 3],
        ["Buyuk Rituel", "star", "Kadim rituel tamamlanir.", 16, 5, 3, 3, 2, 2, 4],
        ["Kizil Sunak", "door", "Sunaktaki kan ayini bedenini kutsar.", 24, 6, 3, 3, 2, 2, 6],
        ["Ebedi Lanet", "drop", "Lanetle gelen kadim guc hic sonmez.", 34, 8, 4, 4, 3, 2, 7]
    ]
};

// Ust yetenekler: [id, ad, ikon, aciklama, tur, ata, can, kuv, kaz, cev, dir, reg, maliyet]
var UST_VERI = [
    ["u1", "Demir & Kan", "bat", "Dayaniklilik ve Kuvvet tek bedende birlesir.", "ult", ["day9", "kuv9"], 24, 7, 3, 3, 3, 2, 6],
    ["u2", "Sonsuz Kazma", "star", "Kazma ve Korku gucu birlesir.", "ult", ["kaz9", "kor9"], 20, 6, 9, 4, 3, 2, 6],
    ["u3", "Kizil Rituel", "door", "Golge ve Rituel gucu birlesir.", "ult", ["gol9", "rit9"], 24, 7, 4, 4, 3, 2, 6],
    ["u4", "Kan ve Golge", "moon", "Demir & Kan ile Kizil Rituel carpisti.", "ult", ["u1", "u3"], 30, 8, 5, 5, 3, 2, 7],
    ["u5", "Kabus ve Kazma", "key", "Demir & Kan ile Sonsuz Kazma birlesir.", "ult", ["u1", "u2"], 28, 8, 9, 5, 3, 2, 7],
    ["zirve", "Kabusun Kendisi", "skull", "Tum kadim muhurlerin son zirvesi.", "apex", ["u1", "u2", "u3", "u4", "u5"], 45, 10, 10, 6, 3, 3, 8]
];
var GECE_GORUSU = { gol1: true };

var SKILLS = [], BYID = {}, EDGES = [];

function dugumEkle(n) {
    SKILLS.push(n);
    BYID[n.id] = n;
    for (var i = 0; i < n.ata.length; i++) EDGES.push({ a: n.ata[i], b: n.id });
}

(function kur() {
    dugumEkle({ id: "kok", ad: "Uyanis", gl: "eye", oz: "Yolculuk burada baslar. Karanlik yollarin ilk kapisi.",
        dal: "", tier: 0, tur: "root", ata: [], can: 0, kuv: 0, kaz: 0, cev: 0, dir: 0, reg: 0, mal: 0, gece: false });
    for (var d = 0; d < SIRA.length; d++) {
        var dk = SIRA[d], liste = DAL_VERI[dk];
        for (var t = 0; t < liste.length; t++) {
            var s = liste[t], id = dk + (t + 1);
            var ata = [t === 0 ? "kok" : dk + t];
            if (t >= 7) ata.push(SIRA[(d + 1) % SIRA.length] + (t - 1));
            dugumEkle({ id: id, ad: s[0], gl: s[1], oz: s[2], dal: dk, tier: t + 1, tur: "skill", ata: ata,
                can: s[3], kuv: s[4], kaz: s[5], cev: s[6], dir: s[7], reg: s[8], mal: s[9], gece: !!GECE_GORUSU[id] });
        }
    }
    for (var u = 0; u < UST_VERI.length; u++) {
        var q = UST_VERI[u];
        dugumEkle({ id: q[0], ad: q[1], gl: q[2], oz: q[3], dal: "", tier: 10, tur: q[4], ata: q[5],
            can: q[6], kuv: q[7], kaz: q[8], cev: q[9], dir: q[10], reg: q[11], mal: q[12], gece: false });
    }
})();

// =====================================================================
//  KUCUK YARDIMCILAR
// =====================================================================
function R(v) { return Math.round(v); }
function sinir(v, a, b) { return Math.max(a, Math.min(b, v)); }
function cift(v) { v = Math.floor(v); return v - (v % 2); }
function rnd(seed) { var x = Math.sin(seed * 12.9898) * 43758.5453; return x - Math.floor(x); }
function simdi() { return (new Date()).getTime(); }

function argb(a, r, g, b) {
    return Math.round(sinir(a, 0, 255)) * 16777216 + Math.round(sinir(r, 0, 255)) * 65536 +
        Math.round(sinir(g, 0, 255)) * 256 + Math.round(sinir(b, 0, 255));
}
function renkA(c, a, k) {
    var r = Math.floor(c / 65536) % 256, g = Math.floor(c / 256) % 256, b = c % 256;
    return argb(a, r * k, g * k, b * k);
}
function roma(n) {
    var R_ = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
    return n >= 0 && n <= 10 ? R_[n] : String(n);
}

function oyuncuMu(p) { try { return !!p && p.isPlayer(); } catch (e) { return false; } }
function adAl(p) { try { return p ? String(p.getName()) : ""; } catch (e) { return ""; } }
function uuidAl(p) { try { return String(p.getUniqueId()); } catch (e) { return ""; } }
function sunucuStates(c) { try { var s = c.getServer(); return s ? s.getStates() : null; } catch (e) { return null; } }
// Bildirimler: agac acikken menunun icinde (bildirim katmani), kapaliyken action bar.
// o: { t: "ok" | "hata" | "bilgi" | "puan", b: baslik, n: parlatilacak dugum id }
var BILDIRIM = {
    ok:    [0xfff3d489, "star",  "MUHUR UYANDI"],
    hata:  [0xffe62832, "skull", "OLMADI"],
    bilgi: [0xff54c6e8, "eye",   "KANLI AYIN"],
    puan:  [0xffd8a84e, "drop",  "KAN PUANI"]
};
var ISLEYICI = false, BILDIRIM_BEKLIYOR = null;
function acikArayuz(p) {
    try {
        var uc = p.getUIContext();
        if (uc && !uc.isClosed() && uc.get("tik") && uc.get("bildirim")) return uc;
    } catch (e) {}
    return null;
}
function mesaj(p, s, o) {
    if (!oyuncuMu(p)) return;
    o = o || {};
    var uc = acikArayuz(p);
    if (uc) {
        var g = uc.get("bildirim"), L = duzenOku(p), v = veriOku(p);
        g.removeAll();
        cizBildirim(g, L, v, { m: String(s), t: o.t || "bilgi", b: o.b || "", n: o.n || "" });
        var ck = onbellekOku(p);
        ck.bz = simdi() + 3500;
        onbellekYaz(p, ck);
        if (ISLEYICI) BILDIRIM_BEKLIYOR = uc;
        else { try { uc.sendToPlayer(); } catch (e0) {} }
        return;
    }
    var tr = BILDIRIM[o.t] || BILDIRIM.bilgi;
    var renkKod = o.t === "hata" ? "\u00a7c" : (o.t === "ok" || o.t === "puan" ? "\u00a76" : "\u00a77");
    try { p.sendActionBar("\u00a74\u2620 " + renkKod + s); }
    catch (e1) { try { p.send("\u00a74\u2620 [KANLI AYIN] \u00a7c" + s); } catch (e2) {} }
}
// Suresi dolan bildirimi kaldir (dongu ve isleyici cagirir). gonder: hemen yolla
function bildirimTemizle(p, gonder) {
    var ck = onbellekOku(p);
    if (!ck.bz || simdi() < ck.bz) return false;
    ck.bz = 0;
    onbellekYaz(p, ck);
    var uc = acikArayuz(p);
    if (!uc) return false;
    uc.get("bildirim").removeAll();
    if (gonder) { try { uc.sendToPlayer(); } catch (e) {} }
    return true;
}

function ses(p, ad, pitch) {
    if (!CFG.sesler) return;
    try { var o = p.getPosition(); p.playSound(ad, o.x, o.y, o.z, 0.7, pitch || 1.0); } catch (e) {}
}

// Menu acikken ortam sesi (sadece o oyuncu duyar). acik: menu acik mi
function ortamSesi(p, acik) {
    if (!CFG.sesler || !CFG.ortamSes) return;
    var ck = onbellekOku(p), t = simdi();
    if (!acik) {
        if (!ck.os) return;
        ck.os = 0;
        onbellekYaz(p, ck);
        try { p.stopSound(CFG.ortamSes, CFG.sesKategori); } catch (e) {}
        if (CFG.fisilti) { try { p.stopSound(CFG.fisilti, CFG.sesKategori); } catch (e1) {} }
        return;
    }
    if (!ck.os || t >= ck.os) {
        try { p.playStaticSound(CFG.ortamSes, CFG.sesKategori, CFG.ortamSeviye, CFG.ortamPitch); } catch (e2) {}
        ck.os = t + CFG.ortamAralik;
        onbellekYaz(p, ck);
    } else if (CFG.fisilti && Math.random() < CFG.fisiltiSans) {
        try { p.playStaticSound(CFG.fisilti, CFG.sesKategori, 0.3, 0.55 + Math.random() * 0.25); } catch (e3) {}
    }
}

function sNum(st, k, d) {
    try {
        if (!st || !st.has(k)) return d;
        var v = Number(st.getNumber(k));
        return isNaN(v) ? d : v;
    } catch (e) { return d; }
}
function sStr(st, k, d) {
    try {
        if (!st || !st.has(k)) return d;
        var v = st.getString(k);
        if (v === null || v === undefined) return d;
        v = String(v);
        return (v === "" || v === "null" || v === "undefined") ? d : v;
    } catch (e) { return d; }
}

function yoneticiMi(p) {
    var ad = adAl(p).toLowerCase();
    for (var i = 0; i < CFG.yoneticiler.length; i++) {
        if (String(CFG.yoneticiler[i]).toLowerCase() === ad) return true;
    }
    return false;
}

// =====================================================================
//  VERI  (okuma hic state yazmaz; yazma sadece degisiklikte)
// =====================================================================
var ST = { puan: "st_puan", acik: "st_acik", sec: "st_sec", sekme: "st_sekme", ekran: "st_ekran",
    surum: "st_v3", epoch: "st_epoch", mTaban: "st_morph_taban", mEk: "st_morph_ek" };
var SS_EPOCH = "ka_epoch", SS_YEDEK = "ka_y_";

function listeCoz(raw) {
    var arr = null;
    try { arr = JSON.parse(raw); } catch (e) { arr = null; }
    var out = ["kok"], gor = { kok: true };
    if (arr && typeof arr.length === "number") {
        for (var i = 0; i < arr.length; i++) {
            var id = arr[i];
            if (typeof id === "string" && BYID[id] && !gor[id]) { gor[id] = true; out.push(id); }
        }
    }
    return out;
}

// Sekme butonunun y'si: HARITA en altta, IADE'nin hemen ustunde durur
function sekmeY(L, s) {
    if (SEKMELER[s] === "harita") {
        // KADIM'in hemen alti ile IADE'nin ustu arasinin ortasi
        var normal = L.ly + s * (L.sekH + 1) + 4, alt = L.ly + L.lh - L.iadeH - 4 - L.sekH;
        return Math.round((normal + alt) / 2);
    }
    return L.ly + s * (L.sekH + 1);
}
function dugumSekmesi(n) { return n.dal ? n.dal : (n.tur === "root" ? "day" : "kadim"); }

function veriOku(p) {
    var st = p.getStates();
    var liste = listeCoz(sStr(st, ST.acik, '["kok"]'));
    var acik = {};
    for (var i = 0; i < liste.length; i++) acik[liste[i]] = true;
    var v = { puan: Math.max(0, Math.floor(sNum(st, ST.puan, CFG.baslangicPuan))),
        liste: liste, acik: acik, sec: sStr(st, ST.sec, ""), sekme: sStr(st, ST.sekme, "") };
    if (!BYID[v.sec]) v.sec = "";
    if (SEKMELER.indexOf(v.sekme) < 0) v.sekme = v.sec ? dugumSekmesi(BYID[v.sec]) : "day";
    if (!v.sec) v.sec = ilkSecim(v.sekme, v);
    return v;
}

function veriYaz(c, p, v) {
    var st = p.getStates();
    st.setNumber(ST.puan, v.puan);
    st.setString(ST.acik, JSON.stringify(v.liste));
    yedekYaz(c, p, v);
}

function yedekYaz(c, p, v) {
    var ss = sunucuStates(c), u = uuidAl(p);
    if (!ss || !u) return;
    try {
        ss.setString(SS_YEDEK + u, JSON.stringify({ p: v.puan, a: v.liste, e: sNum(ss, SS_EPOCH, 0), n: adAl(p) }));
    } catch (e) {}
}

function stYaz(p, k, deger) {
    try {
        var st = p.getStates();
        if (sStr(st, k, null) !== deger) st.setString(k, deger);
    } catch (e) {}
}

// Giris noktalarinda cagrilir. Sadece gerekirse yazar.
function yedekOku(ss, u) {
    if (!ss || !u || !ss.has(SS_YEDEK + u)) return null;
    try {
        var y = JSON.parse(ss.getString(SS_YEDEK + u));
        return (y && typeof y === "object") ? y : null;
    } catch (e) { return null; }
}
function yedektenYaz(st, y, epoch) {
    st.setNumber(ST.puan, Math.max(0, Math.floor(Number(y.p) || 0)));
    st.setString(ST.acik, JSON.stringify(listeCoz(JSON.stringify(y.a || []))));
    st.setNumber(ST.epoch, epoch);
}

function hazirla(c, p) {
    var st = p.getStates(), ss = sunucuStates(c), u = uuidAl(p);
    var epoch = sNum(ss, SS_EPOCH, 0);

    // States bos (yeni oyuncu ya da Mohist'te boyut degisince klonlanip silinmis):
    // once UUID yedeginden geri yukle. Eski v2 isim yedegi buna engel olmasin.
    if (!st.has(ST.acik)) {
        var y0 = yedekOku(ss, u);
        if (y0 && Number(y0.e || 0) >= epoch) {
            yedektenYaz(st, y0, epoch);
            if (sNum(st, ST.surum, 0) !== 3) st.setNumber(ST.surum, 3);
        }
    }

    if (sNum(st, ST.surum, 0) !== 3) {
        eskiSurumGecis(c, p, st, ss);
        st.setNumber(ST.surum, 3);
    }

    if (sNum(st, ST.epoch, 0) < epoch) {
        if (st.has(ST.acik)) sifirlaVeri(c, p, 0);
        st.setNumber(ST.epoch, epoch);
    }

    // Onarim: states bos/varsayilan (kok, 0 puan) ama yedekte daha fazlasi var -> veri kaybi, geri yukle.
    // (Sifirlama, IADE ve satin alma yedegi de yazar; bu durum sadece kayipta olusur.)
    if (st.has(ST.acik) && sNum(st, ST.puan, 0) <= 0 && listeCoz(sStr(st, ST.acik, '["kok"]')).length <= 1) {
        var y1 = yedekOku(ss, u);
        if (y1 && Number(y1.e || 0) >= epoch && (Number(y1.p) > 0 || listeCoz(JSON.stringify(y1.a || [])).length > 1))
            yedektenYaz(st, y1, epoch);
    }

    if (!st.has(ST.acik)) {
        st.setString(ST.acik, '["kok"]');
        if (!st.has(ST.puan)) st.setNumber(ST.puan, CFG.baslangicPuan);
        // Var olan bir yedegin ustune bos veri yazma (veri kaybini onler)
        if (!yedekOku(ss, u)) yedekYaz(c, p, veriOku(p));
    }
}

// v2'den gecis: isimli yedekleri al, morph'a gomulu ek cani geri al.
function eskiSurumGecis(c, p, st, ss) {
    var k = adAl(p).toLowerCase();
    if (!st.has(ST.acik) && ss && k && ss.has("ka_acik_" + k)) {
        st.setString(ST.acik, JSON.stringify(listeCoz(sStr(ss, "ka_acik_" + k, '["kok"]'))));
        st.setNumber(ST.puan, Math.max(0, Math.floor(sNum(ss, "ka_puan_" + k, CFG.baslangicPuan))));
    }

    var ekCan = sNum(st, "st_uygulanan_ek_can", 0);
    var taban = sNum(st, "st_morph_taban_can", 0);
    if (ekCan > 0) {
        var m = null;
        try { m = p.getMorph(); } catch (e0) {}
        var tg = m ? morphEtiket(m) : null;
        var hp = m ? morphHpOku(m, tg) : NaN;
        if (m && tg && taban > 0 && hp === taban + ekCan) morphHpYaz(p, tg, taban);
        else if (!m) { try { p.setMaxHp(20); } catch (e1) {} }
        st.setNumber("st_uygulanan_ek_can", 0);
    }
    st.setNumber("st_tick", 0);
    iksirSil(p, "strength");
    iksirSil(p, "speed");
}

// ---- Morph cani -------------------------------------------------------
// Metamorph morph degisiminde max cani morph'un Settings.HP degerine gore yeniden
// kurar; attribute modifier'i buna guvenmek morph degisince ek cani kaybettiriyor.
// Bu yuzden morph varken ek can morph'un Settings.HP'sine yazilir (taban + ek),
// morph yokken attribute modifier kullanilir. Taban/ek states'te tutulur.
function morphEtiket(m) {
    try { return mappet.createCompound(String(m.toNBT())); } catch (e) { return null; }
}
function morphHpOku(m, tag) {
    try {
        if (tag && tag.has("Settings")) {
            var se = tag.getCompound("Settings");
            if (se.has("HP")) { var v = Number(se.getInt("HP")); if (v > 0) return v; }
        }
    } catch (e) {}
    try { var h = Number(m.settings.health); if (h > 0) return h; } catch (e2) {}
    return 20;
}
function morphHpYaz(p, tag, hp) {
    try {
        var se = tag.has("Settings") ? tag.getCompound("Settings") : mappet.createCompound();
        se.setInt("HP", Math.round(hp));
        tag.setCompound("Settings", se);
        tag.setBoolean("ForcedSettings", true);
        var yeni = mappet.createMorph(tag);
        if (!yeni) return false;
        return p.setMorph(yeni) !== false;
    } catch (e) { return false; }
}
function stSayiYaz(st, k, deger) {
    try { if (sNum(st, k, null) !== deger) st.setNumber(k, deger); } catch (e) {}
}
// Hedef: morph yoksa max can = taban + ek (modifier); morph varsa morph HP = taban + ek.
function canAyarla(p, ek) {
    var m = null;
    try { m = p.getMorph(); } catch (e0) {}
    if (!m) { modAyarla(p, "generic.maxHealth", ek); return; }

    var st = p.getStates(), tag = morphEtiket(m), hp = morphHpOku(m, tag);
    var taban = sNum(st, ST.mTaban, 0), eskiEk = sNum(st, ST.mEk, -1);
    var baz = (taban > 0 && eskiEk >= 0 && hp === taban + eskiEk) ? taban : hp;
    var hedef = baz + ek;
    if (hp !== hedef && !(tag && morphHpYaz(p, tag, hedef))) {
        // morph yeniden yazilamadi: modifier ile tamamla
        modAyarla(p, "generic.maxHealth", ek);
        return;
    }
    stSayiYaz(st, ST.mTaban, baz);
    stSayiYaz(st, ST.mEk, ek);
    // Morph cani kapaliysa (Metamorph ayari) ya da baska bir sey tabani degistirdiyse
    // eksik kalan kismi modifier ile tamamla.
    try {
        var mod = Number(p.getModifier("generic.maxHealth")) || 0;
        var tabanAttr = Number(p.getMaxHp()) - mod;
        var gerek = Math.round((hedef - tabanAttr) * 100) / 100;
        modAyarla(p, "generic.maxHealth", gerek > 0.5 ? gerek : 0);
    } catch (e1) {}
}

function stEkranOku(p) {
    var s = sStr(p.getStates(), ST.ekran, "");
    var parca = s.split(",");
    if (parca.length !== 2) return null;
    var w = Number(parca[0]), h = Number(parca[1]);
    return (w > 100 && h > 100) ? { w: w, h: h } : null;
}

// =====================================================================
//  ISTATISTIK & EFEKTLER
// =====================================================================
function gerekTamam(n, v) {
    for (var i = 0; i < n.ata.length; i++) if (!v.acik[n.ata[i]]) return false;
    return true;
}

function hizSeviye(cev) {
    var lv = 0;
    for (var i = 0; i < CFG.hizEsik.length; i++) if (cev >= CFG.hizEsik[i]) lv = i + 1;
    return lv;
}

function istatistik(v) {
    var s = { can: 0, kuv: 0, kaz: 0, cev: 0, dir: 0, reg: 0, gece: 0, harcanan: 0 };
    for (var i = 0; i < v.liste.length; i++) {
        var n = BYID[v.liste[i]];
        if (!n) continue;
        s.can += n.can;
        s.cev += n.cev;
        s.harcanan += n.mal;
        if (n.kuv > s.kuv) s.kuv = n.kuv;
        if (n.kaz > s.kaz) s.kaz = n.kaz;
        if (n.dir > s.dir) s.dir = n.dir;
        if (n.reg > s.reg) s.reg = n.reg;
        if (n.gece) s.gece = 1;
    }
    s.hiz = hizSeviye(s.cev);
    return s;
}

var IKSIRLER = [["haste", "kaz"], ["resistance", "dir"], ["regeneration", "reg"], ["night_vision", "gece"]];
var MODLAR = ["generic.maxHealth", "generic.attackDamage", "generic.movementSpeed"];

function iksirVar(p, ad) { try { return !!p.hasPotion(mappet.getPotion(ad)); } catch (e) { return false; } }
function iksirSil(p, ad) {
    try { var pt = mappet.getPotion(ad); if (pt && p.hasPotion(pt)) p.removePotion(pt); } catch (e) {}
}
function iksirVer(p, ad, seviye) {
    try { var pt = mappet.getPotion(ad); if (pt) p.applyPotion(pt, CFG.efektSuresi, seviye - 1, false); } catch (e) {}
}

function modAyarla(p, ad, deger) {
    try {
        var m = Number(p.getModifier(ad));
        if (isNaN(m)) m = 0;
        if (Math.abs(m - deger) < 0.0001) return;
        if (deger === 0) p.removeModifier(ad);
        else p.setModifier(ad, deger);
    } catch (e) {}
}

// Sunucu hafizasinda (mappet.get/set) oyuncu basina kucuk onbellek
function onbellekOku(p) {
    var o = null;
    try { o = JSON.parse(String(mappet.get("ka_c_" + uuidAl(p)))); } catch (e) { o = null; }
    return (o && typeof o === "object") ? o : {};
}
function onbellekYaz(p, o) { try { mappet.set("ka_c_" + uuidAl(p), JSON.stringify(o)); } catch (e) {} }

function bakimOyuncu(c, p, zorla) {
    var hp = 0;
    try { hp = Number(p.getHp()); } catch (e) {}
    if (!(hp > 0)) return;  // olu / olum ekranindaki oyuncuya dokunma

    var s = istatistik(veriOku(p));
    canAyarla(p, s.can);
    modAyarla(p, "generic.attackDamage", s.kuv * CFG.kuvvetHasar);
    modAyarla(p, "generic.movementSpeed", s.hiz * CFG.hizSeviyeBonus);
    try { var mx = Number(p.getMaxHp()); if (hp > mx) p.setHp(mx); } catch (e2) {}

    var ck = onbellekOku(p), t = simdi(), degisti = false;
    if (!ck.i) ck.i = {};
    for (var i = 0; i < IKSIRLER.length; i++) {
        var ad = IKSIRLER[i][0], lv = s[IKSIRLER[i][1]];
        var eski = ck.i[ad] || { l: 0, t: 0 };
        if (lv <= 0) {
            if (eski.l > 0) { iksirSil(p, ad); ck.i[ad] = { l: 0, t: 0 }; degisti = true; }
            continue;
        }
        var var_ = iksirVar(p, ad);
        if (zorla || eski.l !== lv || !var_ || t - eski.t > CFG.efektYenile) {
            if (var_ && eski.l !== lv) iksirSil(p, ad);
            iksirVer(p, ad, lv);
            ck.i[ad] = { l: lv, t: t };
            degisti = true;
        }
    }
    if (degisti) onbellekYaz(p, ck);
}

function efektleriKaldir(p) {
    canAyarla(p, 0);
    for (var i = 0; i < MODLAR.length; i++) { try { p.removeModifier(MODLAR[i]); } catch (e) {} }
    for (var j = 0; j < IKSIRLER.length; j++) iksirSil(p, IKSIRLER[j][0]);
    var ck = onbellekOku(p);
    ck.i = {};
    onbellekYaz(p, ck);
}

// ---------------------------------------------------------------------
//  Tek global bakim dongusu: her 2 sn'de cevrimici herkesi gezer.
//  Eski oyuncu nesnesine bagli kalmaz; ikinci bir dongu kendini kapatir.
// ---------------------------------------------------------------------
// Script her guncellendiginde degistir: eski surumun dongusu (eski kodla)
// sunucu acik kaldikca calismaya devam eder; surum farkliysa yenisi onu devralir.
var DONGU_SURUM = "4.10";

function donguBaslat(c) {
    var t = 0, sv = "";
    try { t = Number(mappet.get("ka_dongu_t")) || 0; } catch (e) {}
    try { sv = String(mappet.get("ka_dongu_v")); } catch (e1) {}
    if (sv === DONGU_SURUM && simdi() - t < CFG.bakimAraligi * 50 * 3 + 1000) return;
    mappet.set("ka_dongu_v", DONGU_SURUM);
    var id = simdi() + "_" + Math.floor(Math.random() * 1000000);
    mappet.set("ka_dongu_id", id);
    mappet.set("ka_dongu_t", simdi());
    donguPlanla(c, id);
}

function donguPlanla(c, id) {
    c.scheduleScript(CFG.bakimAraligi, function (c2) { donguAdim(c2, id); });
}

function donguAdim(c, id) {
    var aktif = "";
    try { aktif = String(mappet.get("ka_dongu_id")); } catch (e) {}
    if (aktif !== id) return;
    mappet.set("ka_dongu_t", simdi());

    var liste = null;
    try { liste = c.getServer().getAllPlayers(); } catch (e2) {}
    var n = liste ? liste.size() : 0;
    for (var i = 0; i < n; i++) {
        var p = liste.get(i);
        try { hazirla(c, p); bakimOyuncu(c, p, false); } catch (e3) {}
        try { bildirimTemizle(p, true); } catch (e4) {}
        try { ortamSesi(p, !!acikArayuz(p)); } catch (e5) {}
    }
    donguPlanla(c, id);
}

// =====================================================================
//  DUZEN  (panel ekrana gore: 400x230 .. 640x360 GUI piksel)
// =====================================================================
function duzenHesapla(ekran) {
    var sw = ekran ? ekran.w : 426, sh = ekran ? ekran.h : 240;
    var L = { W: cift(sinir(sw - 10, 400, 640)), H: cift(sinir(sh - 10, 230, 360)), HH: 26, M: 6, LW: 60 };
    if (CFG.dokular) L.LW = L.W < 440 ? 62 : 70;
    L.CW = L.W < 480 ? 140 : (L.W < 560 ? 156 : 176);
    L.lx = L.M; L.ly = L.HH + 4; L.lh = L.H - L.ly - L.M;
    L.cx = L.W - L.M - L.CW; L.cy = L.ly; L.ch = L.lh;
    L.tx = L.lx + L.LW + L.M; L.ty = L.ly; L.tw = L.cx - L.M - L.tx; L.th = L.lh;
    L.iadeH = 18;
    L.sekH = Math.min(22, Math.floor((L.lh - L.iadeH - 4 - 7) / 8));
    L.acBtn = { x: L.cx + 6, y: L.cy + L.ch - 26, w: L.CW - 12, h: 20 };
    // KADIM sekmesi ile HARITA arasindaki bosluk: karakter onizlemesi
    var kAlt = sekmeY(L, 6) + L.sekH + 3, hUst = sekmeY(L, 7) - 3;
    L.kar = (CFG.karakter && hUst - kAlt >= 40) ? { x: L.lx, y: kAlt, w: L.LW, h: hUst - kAlt } : null;
    return L;
}

function duzenOku(p) { return duzenHesapla(stEkranOku(p)); }

// Gorunumdeki dugumlerin panel konumlari (cizim ve tiklama ayni fonksiyonu kullanir)
var GOR_ONBELLEK = {};
function gorunum(L, sekme) {
    var key = L.W + "x" + L.H + ":" + sekme;
    if (GOR_ONBELLEK[key]) return GOR_ONBELLEK[key];
    var G = { liste: [], byId: {}, sekme: sekme };
    function koy(id, x, y, s) {
        var o = { id: id, x: R(x), y: R(y), s: R(s) };
        G.liste.push(o);
        G.byId[id] = o;
    }
    var X = L.tx, Y = L.ty + 14, TW = L.tw, TH = L.th - 14;

    if (DALLAR[sekme]) {
        var cw = TW / 3, ch = TH / 3, d = SIRA.indexOf(sekme);
        var ns = sinir(Math.floor(Math.min(cw, ch) * 0.46), 18, 36);
        var yol = [[0, 2], [1, 2], [2, 2], [2, 1], [1, 1], [0, 1], [0, 0], [1, 0], [2, 0]];
        for (var t = 0; t < 9; t++) {
            var j = (t === 0 || t === 8) ? 0 : 1;
            var jx = (rnd(t * 3.1 + d * 7.7) - 0.5) * cw * 0.22 * j;
            var jy = (rnd(t * 5.3 + d * 2.9) - 0.5) * ch * 0.22 * j;
            koy(sekme + (t + 1), X + cw * (yol[t][0] + 0.5) + jx, Y + ch * (yol[t][1] + 0.5) + jy, ns);
        }
    } else if (sekme === "kadim") {
        var ns2 = sinir(Math.floor(Math.min(TW / 4, TH / 4) * 0.6), 18, 34);
        var ms = sinir(Math.floor(ns2 * 0.6), 12, 20), dx = TW / 14;
        koy("zirve", X + TW / 2, Y + TH * 0.13, ns2 + 6);
        koy("u5", X + TW / 3, Y + TH * 0.37, ns2 + 2);
        koy("u4", X + TW * 2 / 3, Y + TH * 0.37, ns2 + 2);
        koy("u2", X + TW / 6, Y + TH * 0.62, ns2);
        koy("u1", X + TW / 2, Y + TH * 0.62, ns2);
        koy("u3", X + TW * 5 / 6, Y + TH * 0.62, ns2);
        var alt = [["kaz9", "kor9", 1 / 6], ["day9", "kuv9", 1 / 2], ["gol9", "rit9", 5 / 6]];
        for (var a = 0; a < alt.length; a++) {
            koy(alt[a][0], X + TW * alt[a][2] - dx, Y + TH * 0.88, ms);
            koy(alt[a][1], X + TW * alt[a][2] + dx, Y + TH * 0.88, ms);
        }
    } else {
        var cx = X + TW / 2, cy = Y + TH / 2, Rr = Math.min(TW, TH) / 2 - 8;
        var ds = sinir(Math.floor(Rr * 0.074) - 1, 3, 7);
        koy("kok", cx, cy, ds + 2);
        for (var b = 0; b < SIRA.length; b++) {
            var aci = (-90 + b * 60) * Math.PI / 180;
            for (var k = 1; k <= 9; k++) {
                var r = Rr * (0.17 + 0.074 * (k - 1));
                koy(SIRA[b] + k, cx + Math.cos(aci) * r, cy + Math.sin(aci) * r, ds);
            }
        }
        var ust = [["u1", -60, 0.86], ["u2", 60, 0.86], ["u3", 180, 0.86], ["u5", 0, 0.98], ["u4", 240, 0.98], ["zirve", 120, 0.98]];
        for (var q = 0; q < ust.length; q++) {
            var a2 = ust[q][1] * Math.PI / 180;
            koy(ust[q][0], cx + Math.cos(a2) * Rr * ust[q][2], cy + Math.sin(a2) * Rr * ust[q][2],
                ds + (ust[q][0] === "zirve" ? 4 : 2));
        }
    }
    GOR_ONBELLEK[key] = G;
    return G;
}

function dugumBul(L, sekme, px, py) {
    var G = gorunum(L, sekme), pad = sekme === "harita" ? 4 : 3, en = null, enD = 1e9;
    for (var i = 0; i < G.liste.length; i++) {
        var o = G.liste[i], h = o.s / 2 + pad;
        var dx = Math.abs(px - o.x), dy = Math.abs(py - o.y);
        if (dx <= h && dy <= h && dx + dy < enD) { enD = dx + dy; en = o; }
    }
    return en;
}

function ilkSecim(sekme, v) {
    var aday = [];
    if (DALLAR[sekme]) for (var t = 1; t <= 9; t++) aday.push(sekme + t);
    else if (sekme === "kadim") aday = ["u1", "u2", "u3", "u5", "u4", "zirve"];
    else return v.sec || "kok";
    for (var i = 0; i < aday.length; i++) if (!v.acik[aday[i]]) return aday[i];
    return aday[aday.length - 1];
}

// =====================================================================
//  METIN
// =====================================================================
var HARF = {
    " ": 4, "!": 2, "\"": 5, "'": 2, "(": 5, ")": 5, "*": 5, ",": 2, ".": 2, ":": 2, ";": 2,
    "<": 5, ">": 5, "@": 7, "I": 4, "[": 4, "]": 4, "`": 3, "f": 5, "i": 2, "k": 5, "l": 3,
    "t": 4, "|": 2, "{": 5, "}": 5, "~": 7
};
function mGen(s) {
    s = String(s === null || s === undefined ? "" : s);
    var t = 0;
    for (var i = 0; i < s.length; i++) {
        var w = HARF[s.charAt(i)];
        t += (w === undefined ? 6 : w);
    }
    return t;
}
function kirpMetin(s, maxW) {
    s = String(s === null || s === undefined ? "" : s);
    if (mGen(s) <= maxW) return s;
    while (s.length > 0 && mGen(s + "..") > maxW) s = s.substring(0, s.length - 1);
    return s + "..";
}
function sarmala(s, maxW, maxSatir) {
    var kel = String(s).split(" "), satir = [], cur = "";
    for (var i = 0; i < kel.length; i++) {
        var dene = cur ? cur + " " + kel[i] : kel[i];
        if (mGen(dene) <= maxW) cur = dene;
        else { if (cur) satir.push(cur); cur = kirpMetin(kel[i], maxW); }
    }
    if (cur) satir.push(cur);
    if (satir.length > maxSatir) {
        satir = satir.slice(0, maxSatir);
        satir[maxSatir - 1] = kirpMetin(satir[maxSatir - 1] + " ..", maxW);
    }
    return satir;
}
function yaz(g, s, x, y, renk, hiza) {
    if (hiza) g.text(String(s), R(x), R(y), renk, hiza, 0);
    else g.text(String(s), R(x), R(y), renk);
}

// =====================================================================
//  CIZIM YARDIMCILARI
// =====================================================================
function kutu(g, x, y, w, h, renk) { g.rect(R(x), R(y), R(w), R(h), renk); }
function cerceve(g, x, y, w, h, kenar, dolgu) {
    kutu(g, x, y, w, h, kenar);
    kutu(g, x + 1, y + 1, w - 2, h - 2, dolgu);
}
function glif(g, key, cx, cy, ps, renk) {
    var arr = GLIF[key];
    if (!arr) return;
    var ox = R(cx - 4.5 * ps), oy = R(cy - 4.5 * ps);
    for (var r = 0; r < 9; r++) {
        var row = arr[r], c0 = -1;
        for (var c = 0; c <= 9; c++) {
            var on = c < 9 && row.charAt(c) === "#";
            if (on && c0 < 0) c0 = c;
            if (!on && c0 >= 0) { g.rect(ox + c0 * ps, oy + r * ps, (c - c0) * ps, ps, renk); c0 = -1; }
        }
    }
}
function dugumRenk(n) {
    if (n.tur === "skill") return DALLAR[n.dal].col;
    if (n.tur === "ult") return TEMA.altin;
    if (n.tur === "apex") return TEMA.altin2;
    return TEMA.beyaz;
}
function sekmeRenk(k) { return DALLAR[k] ? DALLAR[k].col : (k === "kadim" ? TEMA.altin : TEMA.mavi); }
function sekmeEtiket(k) { return DALLAR[k] ? DALLAR[k].kisa : SEKME_AD[k]; }
// Mappet buton rengi alfasiz RGB ister (alfali ARGB negatif sayilir ve yok sayilir).
function rgb(c) { return Math.floor(c) % 16777216; }
function sekmeArka(k, aktif) { return rgb(aktif ? renkA(sekmeRenk(k), 255, 0.42) : TEMA.sekme); }
function sekmeYazi(k, aktif) { return rgb(aktif ? TEMA.beyaz : TEMA.soluk); }

function noktaliCizgi(g, A, B, renk, aralik, boy) {
    var dx = B.x - A.x, dy = B.y - A.y, len = Math.sqrt(dx * dx + dy * dy);
    if (len < 1) return;
    var bas = A.s / 2 + 3, son = len - B.s / 2 - 3;
    for (var d = bas; d <= son; d += aralik) {
        g.rect(R(A.x + dx * d / len - boy / 2), R(A.y + dy * d / len - boy / 2), boy, boy, renk);
    }
}

// =====================================================================
//  KATMANLAR
// =====================================================================
function cizArkaV3(g, L) {
    var W = L.W, H = L.H, a = CFG.hudSahne ? 0xb8 : 0xf4;
    kutu(g, 0, 0, W, H, TEMA.cizgi2);
    g.gradient(1, 1, W - 2, H - 2, argb(a, 23, 10, 13), argb(a, 5, 3, 4));
    g.gradient(1, 1, W - 2, L.HH - 1, 0xff2a0d11, 0xff0b0607);
    kutu(g, 1, L.HH, W - 2, 1, TEMA.cizgi2);
    var kose = [[3, 3, 1, 1], [W - 3, 3, -1, 1], [3, H - 3, 1, -1], [W - 3, H - 3, -1, -1]];
    for (var i = 0; i < 4; i++) {
        var k = kose[i];
        kutu(g, k[2] > 0 ? k[0] : k[0] - 12, k[3] > 0 ? k[1] : k[1] - 2, 12, 2, TEMA.altin);
        kutu(g, k[2] > 0 ? k[0] : k[0] - 2, k[3] > 0 ? k[1] : k[1] - 12, 2, 12, TEMA.altin);
    }
    // agac alani + yildizlar
    cerceve(g, L.tx, L.ty, L.tw, L.th, TEMA.cizgi, 0xff07040a);
    var n = Math.floor(L.tw * L.th / 650);
    for (var s = 0; s < n; s++) {
        var x = L.tx + 2 + Math.floor(rnd(s * 7.13 + 1) * (L.tw - 5));
        var y = L.ty + 16 + Math.floor(rnd(s * 3.71 + 2) * (L.th - 19));
        var b = rnd(s * 1.91 + 3), boy = b > 0.93 ? 2 : 1;
        g.rect(x, y, boy, boy, argb(40 + b * 150, 235, 225, 255));
    }
    // kart
    cerceve(g, L.cx, L.cy, L.CW, L.ch, TEMA.cizgi, TEMA.kart);
}

function cizUstV3(g, L, v, p) {
    var s = istatistik(v), can = 0;
    try { can = Math.round(Number(p.getMaxHp())); } catch (e) {}
    yaz(g, "KANLI AYIN", 14, 5, TEMA.altin2);
    yaz(g, "YETENEK AGACI", 14, 15, TEMA.parlak);
    var hap = [["HIZ " + (s.hiz ? roma(s.hiz) : "-"), TEMA.mavi], ["KUV " + s.kuv, TEMA.parlak],
        ["CAN " + can, TEMA.yesil], ["PUAN " + v.puan, TEMA.altin]];
    var x = L.W - 26;
    for (var i = 0; i < hap.length; i++) {
        var w = mGen(hap[i][0]) + 10;
        x -= w;
        kutu(g, x, 5, w, 16, 0xff12080a);
        kutu(g, x, 5, w, 1, hap[i][1]);
        yaz(g, hap[i][0], x + w / 2, 9, hap[i][1], 0.5);
        x -= 4;
    }
}

function cizAgacV3(g, L, v) {
    var sekme = v.sekme, G = gorunum(L, sekme), harita = sekme === "harita";
    var tint = DALLAR[sekme] ? DALLAR[sekme].col : (sekme === "kadim" ? TEMA.altin : TEMA.mavi);
    g.gradient(L.tx + 1, L.ty + 1, L.tw - 2, L.th - 2, renkA(tint, 0, 1), renkA(tint, 0x26, 1));

    // baslik
    var baslik = DALLAR[sekme] ? DALLAR[sekme].ad : (sekme === "kadim" ? "KADIM MUHURLER" : "TUM AGAC");
    var say = 0, top = 0;
    for (var i = 0; i < G.liste.length; i++) {
        var gn = BYID[G.liste[i].id];
        if (harita || (DALLAR[sekme] ? gn.dal === sekme : gn.tier >= 10)) { top++; if (v.acik[gn.id]) say++; }
    }
    yaz(g, baslik, L.tx + 6, L.ty + 4, tint);
    yaz(g, say + "/" + top, L.tx + L.tw - 6, L.ty + 4, TEMA.soluk, 1);

    // baglantilar
    for (var e = 0; e < EDGES.length; e++) {
        var A = G.byId[EDGES[e].a], B = G.byId[EDGES[e].b];
        if (!A || !B) continue;
        var nb = BYID[B.id], col = dugumRenk(nb);
        var renk = v.acik[A.id] && v.acik[nb.id] ? renkA(col, 255, 0.95)
            : (v.acik[A.id] ? renkA(col, 255, 0.55) : renkA(col, 255, 0.22));
        noktaliCizgi(g, A, B, renk, harita ? 4 : 4, harita ? 1 : 2);
    }

    // dugumler
    for (var j = 0; j < G.liste.length; j++) {
        var P = G.liste[j], n = BYID[P.id];
        dugumCiz(g, n, P, v);
        if (!harita && P.s >= 18 && n.tier > 0 && n.tier < 10) {
            yaz(g, roma(n.tier), P.x, P.y + P.s / 2 + 3, v.acik[n.id] ? TEMA.soluk : TEMA.silik, 0.5);
        }
        // komsu dal gereksinimi isareti (8. ve 9. seviye)
        if (DALLAR[sekme] && n.tur === "skill" && n.ata.length > 1) {
            var kn = BYID[n.ata[1]], kx = P.x + P.s / 2 - 2, ky = P.y - P.s / 2 - 4;
            kutu(g, kx, ky, 6, 6, v.acik[kn.id] ? TEMA.yesil : TEMA.kan);
            kutu(g, kx + 1, ky + 1, 4, 4, DALLAR[kn.dal].col);
        }
    }
    if (harita) yaz(g, "Dokun: sec  |  Tekrar dokun: dalina git", L.tx + L.tw / 2, L.ty + L.th - 11, TEMA.silik, 0.5);
}

function dugumCiz(g, n, P, v) {
    var col = dugumRenk(n), acik = !!v.acik[n.id], hazir = !acik && gerekTamam(n, v);
    var yeter = hazir && v.puan >= n.mal, s = P.s, x = R(P.x - s / 2), y = R(P.y - s / 2);
    var k = acik ? 1 : (hazir ? 0.7 : 0.32);
    if (acik && s < 12) {
        kutu(g, x - 1, y - 1, s + 2, s + 2, renkA(col, 0x50, 1));
    } else if (acik) {
        kutu(g, x - 4, y - 4, s + 8, s + 8, renkA(col, 0x20, 1));
        kutu(g, x - 2, y - 2, s + 4, s + 4, renkA(col, 0x48, 1));
    } else if (yeter && s < 12) {
        kutu(g, x - 1, y - 1, s + 2, s + 2, renkA(TEMA.altin, 0x60, 1));
    } else if (yeter) {
        kutu(g, x - 2, y - 2, s + 4, s + 4, renkA(TEMA.altin, 0x50, 1));
    }
    if (s >= 12) kutu(g, x + 2, y + 2, s, s, 0x99000000);
    kutu(g, x, y, s, s, renkA(col, 255, k));
    if (s >= 7) kutu(g, x + 1, y + 1, s - 2, s - 2, acik ? 0xff1d0f12 : 0xff0b0708);
    if (s >= 16) {
        glif(g, n.gl, P.x, P.y, Math.max(1, Math.floor((s - 6) / 9)), renkA(col, 255, acik ? 1 : (hazir ? 0.6 : 0.3)));
    } else if (s >= 7) {
        kutu(g, P.x - 1, P.y - 1, 3, 3, renkA(col, 255, acik ? 1 : k));
    }
}

function cizSecimV3(g, L, v) {
    var P = gorunum(L, v.sekme).byId[v.sec];
    if (!P) return;
    var s = P.s + (P.s >= 16 ? 8 : 6), x = R(P.x - s / 2), y = R(P.y - s / 2);
    var b = Math.max(3, Math.floor(s / 4)), c = TEMA.altin2;
    kutu(g, x, y, b, 1, c); kutu(g, x, y, 1, b, c);
    kutu(g, x + s - b, y, b, 1, c); kutu(g, x + s - 1, y, 1, b, c);
    kutu(g, x, y + s - 1, b, 1, c); kutu(g, x, y + s - b, 1, b, c);
    kutu(g, x + s - b, y + s - 1, b, 1, c); kutu(g, x + s - 1, y + s - b, 1, b, c);
}

function bonusListesi(n) {
    var b = [];
    if (n.can > 0) b.push(["Can +" + n.can, TEMA.yesil]);
    if (n.kuv > 0) b.push(["Kuvvet " + roma(n.kuv) + " (+" + (n.kuv * CFG.kuvvetHasar) + ")", TEMA.parlak]);
    if (n.kaz > 0) b.push(["Hizli Kirma " + roma(n.kaz), TEMA.altin]);
    if (n.cev > 0) b.push(["Ceviklik +" + n.cev, TEMA.mavi]);
    if (n.dir > 0) b.push(["Direnc " + roma(n.dir), TEMA.mavi]);
    if (n.reg > 0) b.push(["Yenilenme " + roma(n.reg), TEMA.yesil]);
    if (n.gece) b.push(["Gece Gorusu", TEMA.mavi]);
    return b;
}

// Acilirsa toplam degerler nasil degisir: [[etiket, once, sonra, renk], ...]
function farkListesi(v, n) {
    var a = istatistik(v), yeni = { liste: v.liste.concat([n.id]) }, b = istatistik(yeni), f = [];
    function sv(x) { return x ? roma(x) : "-"; }
    if (b.can !== a.can) f.push(["Can", "+" + a.can, "+" + b.can, TEMA.yesil]);
    if (b.kuv !== a.kuv) f.push(["Kuvvet", sv(a.kuv), sv(b.kuv), TEMA.parlak]);
    if (b.kaz !== a.kaz) f.push(["Kirma", sv(a.kaz), sv(b.kaz), TEMA.altin]);
    if (b.hiz !== a.hiz) f.push(["Hiz", sv(a.hiz), sv(b.hiz), TEMA.mavi]);
    else if (b.cev !== a.cev) f.push(["Ceviklik", "+" + a.cev, "+" + b.cev, TEMA.mavi]);
    if (b.dir !== a.dir) f.push(["Direnc", sv(a.dir), sv(b.dir), TEMA.mavi]);
    if (b.reg !== a.reg) f.push(["Yenilenme", sv(a.reg), sv(b.reg), TEMA.yesil]);
    if (b.gece !== a.gece) f.push(["Gece Gorusu", "yok", "var", TEMA.mavi]);
    return f;
}
// Bu dugum acilinca yolu acilan dugumler
function sonrakiler(n) {
    var o = [];
    for (var e = 0; e < EDGES.length; e++) if (EDGES[e].a === n.id && BYID[EDGES[e].b]) o.push(BYID[EDGES[e].b]);
    return o;
}

function durumBilgi(n, v) {
    if (v.acik[n.id]) return ["ACIK", TEMA.yesil];
    if (!gerekTamam(n, v)) return ["KILITLI", TEMA.parlak];
    if (v.puan < n.mal) return ["PUAN YETMIYOR", TEMA.altin];
    return ["ACILABILIR", TEMA.altin2];
}

function cizDetayV3(g, L, v) {
    var n = BYID[v.sec] || BYID.kok, col = dugumRenk(n), acik = !!v.acik[n.id];
    var X = L.cx, Y = L.cy, W = L.CW, ic = W - 12;
    var altSinir = L.acBtn.y - 18;

    kutu(g, X + 1, Y + 1, W - 2, 14, 0xff1b0c0f);
    kutu(g, X + 1, Y + 1, W - 2, 2, col);
    yaz(g, n.dal ? DALLAR[n.dal].kisa : (n.tur === "root" ? "KOK" : "KADIM"), X + 6, Y + 5, TEMA.soluk);
    yaz(g, n.tur === "skill" ? "SEVIYE " + roma(n.tier) : (n.tur === "apex" ? "ZIRVE" : (n.tur === "ult" ? "UST" : "")),
        X + W - 6, Y + 5, TEMA.silik, 1);

    var iy = Y + 20, is = 34, nx = X + 6 + is + 6, nw = X + W - 6 - nx;
    cerceve(g, X + 6, iy, is, is, col, 0xff0a0607);
    glif(g, n.gl, X + 6 + is / 2, iy + is / 2, 3, acik ? col : renkA(col, 255, 0.5));
    var adS = sarmala(n.ad, nw, 2);
    for (var i = 0; i < adS.length; i++) yaz(g, adS[i], nx, iy + 1 + i * 10, acik ? TEMA.altin2 : TEMA.beyaz);
    var du = durumBilgi(n, v);
    yaz(g, kirpMetin(du[0], nw), nx, iy + 3 + adS.length * 10, du[1]);

    var y = iy + is + 5;
    kutu(g, X + 6, y, ic, 1, TEMA.cizgi);
    y += 5;
    var oz = sarmala(n.oz, ic, 3);
    for (var o = 0; o < oz.length && y + 9 <= altSinir; o++) { yaz(g, oz[o], X + 6, y, TEMA.soluk); y += 10; }
    y += 3;

    var bon = bonusListesi(n);
    for (var b = 0; b < bon.length && y + 9 <= altSinir; b++) {
        kutu(g, X + 6, y + 3, 3, 3, bon[b][1]);
        yaz(g, kirpMetin(bon[b][0], ic - 8), X + 13, y, bon[b][1]);
        y += 10;
    }
    if (n.ata.length && y + 12 <= altSinir) {
        y += 2;
        yaz(g, "GEREKSINIM", X + 6, y, TEMA.silik);
        y += 10;
        for (var a = 0; a < n.ata.length && y + 9 <= altSinir; a++) {
            var an = BYID[n.ata[a]], ok = !!v.acik[an.id];
            kutu(g, X + 6, y + 3, 3, 3, ok ? TEMA.yesil : TEMA.parlak);
            var et = (an.dal && an.dal !== n.dal ? DALLAR[an.dal].kisa + ": " : "") + an.ad;
            yaz(g, kirpMetin(et, ic - 8), X + 13, y, ok ? TEMA.soluk : TEMA.parlak);
            y += 10;
        }
    }

    var by = L.acBtn.y - 15, yeter = v.puan >= n.mal;
    kutu(g, X + 6, by, ic, 12, acik ? 0xff15281a : (yeter ? 0xff1f3a1c : 0xff3a1216));
    yaz(g, "MALIYET " + n.mal, X + 10, by + 2, TEMA.beyaz);
    yaz(g, "SENDE " + v.puan, X + W - 10, by + 2, yeter || acik ? TEMA.yesil : TEMA.parlak, 1);
}

function acButonuAyarla(b, v) {
    if (!b || CFG.dokular) return;
    var n = BYID[v.sec] || BYID.kok, et, aktif = false;
    if (v.acik[n.id]) et = "ACIK";
    else if (!gerekTamam(n, v)) et = "KILITLI";
    else if (v.puan < n.mal) et = "PUAN YETMIYOR";
    else { et = "AC  (" + n.mal + " PUAN)"; aktif = true; }
    // enabled(false) kullanilmiyor: mclib kilitli butona yazinin ustune kilit ikonu ciziyor.
    b.label(et);
    b.background(aktif ? 0x7a5410 : 0x241214);
    b.color(rgb(aktif ? TEMA.altin2 : TEMA.silik));
}

// =====================================================================
//  DOKULU CIZIM (v4)  -  kaynak paketi: assets/kanliayin/textures/...
//  CFG.dokular = false ise asagidaki v3 cizimi kullanilir.
// =====================================================================
var SEKME_IKON = { day: "kalp", kuv: "knife", kaz: "kazma", kor: "eye", gol: "moon", rit: "spiral", kadim: "star", harita: "web" };
var BEYAZ = 0xffffffff;

function D(yol) { return CFG.doku + yol + ".png"; }
function resim(g, yol, x, y, w, h, renk) {
    w = R(w); h = R(h);
    if (w < 1 || h < 1) return;
    g.image(D(yol), R(x), R(y), w, h, w, h, renk === undefined ? BEYAZ : renk);
}
// merkezden kare resim
function resimM(g, yol, cx, cy, s, renk) { resim(g, yol, R(cx - s / 2), R(cy - s / 2), s, s, renk); }

function cizArka(g, L) { if (CFG.dokular) cizArkaD(g, L); else cizArkaV3(g, L); }
function cizUst(g, L, v, p) { if (CFG.dokular) cizUstD(g, L, v, p); else cizUstV3(g, L, v, p); }
function cizAgac(g, L, v) { if (CFG.dokular) cizAgacD(g, L, v); else cizAgacV3(g, L, v); }
function cizSecim(g, L, v) { if (CFG.dokular) cizSecimD(g, L, v); else cizSecimV3(g, L, v); }
function cizDetay(g, L, v) { if (CFG.dokular) cizDetayD(g, L, v); else cizDetayV3(g, L, v); }

function cizArkaD(g, L) {
    var W = L.W, hud = !!L.hud;
    // HUD yoksa (sahne dosyasi bulunamadi / kapali) gokyuzunu panelin kendisi cizer
    if (!hud) resim(g, "hud/gokyuzu", 0, 0, W, L.H, 0xffa8a0a0);
    // ust bant + logo
    resim(g, "ui/baslik_bandi", 0, 0, W, L.HH + 3);
    resim(g, "ui/logo", 2, 0, L.HH * 4, L.HH);
    if (W >= 520) resim(g, "ui/altbaslik", L.HH * 4 + 6, R(L.HH / 2 - 5), 96, 9);
    // sekme sutunu
    kutu(g, L.lx - 1, L.ly + 3, L.LW + 2, L.lh - 6, 0xff0c0607);   // chat/hotbar arkadan sizmasin
    resim(g, "ui/kart", L.lx - 3, L.ly, L.LW + 6, L.lh);
    // agac alani: HUD varsa ince bir perde, yoksa sabit ay + muhur
    var ust = hud ? 0x58 : 0x70, alt = hud ? 0x88 : 0xa8;
    g.gradient(L.tx, L.ty, L.tw, L.th, argb(ust, 12, 3, 6), argb(alt, 4, 1, 2));
    if (!hud) {
        var m = Math.min(L.tw, L.th);
        resimM(g, "hud/ay", L.tx + L.tw / 2, L.ty + L.th * 0.36, m * 0.7, 0x99ffffff);
        resimM(g, "hud/muhur", L.tx + L.tw / 2, L.ty + L.th / 2 + 6, m * 0.98, 0x55ffffff);
    }
    kutu(g, L.tx, L.ty, L.tw, 1, 0x70d8a84e);
    kutu(g, L.tx, L.ty + L.th - 1, L.tw, 1, 0x50d8a84e);
    // detay karti
    kutu(g, L.cx + 2, L.cy + 3, L.CW - 4, L.ch - 6, 0xff0c0607);
    resim(g, "ui/kart", L.cx, L.cy, L.CW, L.ch);
    kutu(g, L.cx, L.cy, L.CW, 1, 0x99d8a84e);
    kutu(g, L.cx, L.cy + L.ch - 1, L.CW, 1, 0x99d8a84e);
    kutu(g, L.cx, L.cy, 1, L.ch, 0x66d8a84e);
    kutu(g, L.cx + L.CW - 1, L.cy, 1, L.ch, 0x66d8a84e);
    var k = 14;
    resim(g, "ui/kose_1", L.cx - 2, L.cy - 2, k, k);
    resim(g, "ui/kose_2", L.cx + L.CW - k + 2, L.cy - 2, k, k);
    resim(g, "ui/kose_3", L.cx - 2, L.cy + L.ch - k + 2, k, k);
    resim(g, "ui/kose_4", L.cx + L.CW - k + 2, L.cy + L.ch - k + 2, k, k);
}

function cizUstD(g, L, v, p) {
    var s = istatistik(v), can = 0;
    try { can = Math.round(Number(p.getMaxHp())); } catch (e) {}
    var hap = [["kalp", "" + can, TEMA.yesil], ["knife", "" + s.kuv, TEMA.parlak],
        ["bat", s.hiz ? roma(s.hiz) : "-", TEMA.mavi], ["drop", "" + v.puan, TEMA.altin]];
    var etiket = ["CAN", "KUV", "HIZ", "PUAN"];
    var x = L.W - 28;
    for (var i = hap.length - 1; i >= 0; i--) {
        var yazi = etiket[i] + " " + hap[i][1];
        var w = mGen(yazi) + 26;
        x -= w;
        resim(g, "ui/hap", x, 5, w, 16, renkA(hap[i][2], 255, 0.9));
        resim(g, "ikon/" + hap[i][0], x + 6, 8, 10, 10, renkA(hap[i][2], 255, 1));
        yaz(g, yazi, x + 18, 9, i === 3 ? TEMA.altin2 : TEMA.beyaz);
        x -= 3;
    }
    resim(g, "ui/kapat", L.W - 24, 3, 20, 20);
}

function cizSekmeler(g, L, v, iadeOnay) {
    for (var s = 0; s < SEKMELER.length; s++) {
        var k = SEKMELER[s], aktif = k === v.sekme, col = sekmeRenk(k);
        var y = sekmeY(L, s);
        if (aktif) {
            resim(g, "ui/sekme", L.lx - 3, y, L.LW + 10, L.sekH, renkA(col, 255, 0.95));
            kutu(g, L.lx - 3, y + 2, 2, L.sekH - 4, TEMA.altin2);
        } else {
            resim(g, "ui/sekme", L.lx - 3, y, L.LW + 4, L.sekH, 0xa0402328);
        }
        var is = L.sekH >= 18 ? 11 : 9;
        resim(g, "ikon/" + SEKME_IKON[k], L.lx + 2, y + (L.sekH - is) / 2, is, is,
            aktif ? BEYAZ : renkA(col, 255, 0.7));
        var ilerle = L.sekH >= 16 ? 1 : 0;
        yaz(g, sekmeEtiket(k), L.lx + 4 + is, y + R((L.sekH - 8) / 2) - ilerle, aktif ? TEMA.beyaz : TEMA.soluk);
        if (ilerle) {
            // dal ilerleme cubugu
            var say = 0, top = 0;
            for (var q = 0; q < SKILLS.length; q++) {
                var sn = SKILLS[q];
                if (sn.tur === "root") continue;
                if (k === "harita" || (DALLAR[k] ? sn.dal === k : (k === "kadim" && sn.tier >= 10))) { top++; if (v.acik[sn.id]) say++; }
            }
            var bx = L.lx + 4 + is, bw = L.LW - 8 - is, by = y + L.sekH - 4;
            kutu(g, bx, by, bw, 1, 0x50000000);
            kutu(g, bx, by, bw, 1, 0x30ffffff);
            if (say > 0) kutu(g, bx, by, Math.max(1, R(bw * say / top)), 1, aktif ? TEMA.altin2 : renkA(col, 255, 0.9));
        }
    }
    if (CFG.iadeAcik) {
        var iy = L.ly + L.lh - L.iadeH;
        resim(g, "ui/buton", L.lx, iy, L.LW, L.iadeH, iadeOnay ? 0xffe0303a : 0xff6a585a);
        yaz(g, iadeOnay ? "ONAYLA?" : "IADE", L.lx + L.LW / 2, iy + R((L.iadeH - 8) / 2),
            iadeOnay ? TEMA.beyaz : TEMA.soluk, 0.5);
    }
}

function cizgiCiz(g, A, B, renk, aralik, boy) { noktaliCizgi(g, A, B, renk, aralik, boy); }

function cizAgacD(g, L, v) {
    var sekme = v.sekme, G = gorunum(L, sekme), harita = sekme === "harita";
    var tint = sekmeRenk(sekme);
    g.gradient(L.tx + 1, L.ty + 1, L.tw - 2, L.th - 2, renkA(tint, 0, 1), renkA(tint, 0x22, 1));

    var say = 0, top = 0;
    for (var i = 0; i < G.liste.length; i++) {
        var gn = BYID[G.liste[i].id];
        if (harita || (DALLAR[sekme] ? gn.dal === sekme : gn.tier >= 10)) { top++; if (v.acik[gn.id]) say++; }
    }
    resim(g, "ui/baslik_" + sekme, L.tx + 5, L.ty + 3, 96, 12, renkA(tint, 255, 1));
    yaz(g, say + "/" + top, L.tx + L.tw - 6, L.ty + 5, TEMA.soluk, 1);

    // baglantilar: acik = dolu kan cizgisi, yarim = kesik, kilitli = soluk nokta
    for (var e = 0; e < EDGES.length; e++) {
        var A = G.byId[EDGES[e].a], B = G.byId[EDGES[e].b];
        if (!A || !B) continue;
        var nb = BYID[B.id], col = dugumRenk(nb);
        if (v.acik[A.id] && v.acik[nb.id]) cizgiCiz(g, A, B, renkA(col, 255, 0.95), harita ? 2 : 2, harita ? 1 : 2);
        else if (v.acik[A.id]) cizgiCiz(g, A, B, renkA(col, 230, 0.6), 4, harita ? 1 : 2);
        else cizgiCiz(g, A, B, renkA(col, 200, 0.45), harita ? 5 : 4, harita ? 1 : 2);
    }

    for (var j = 0; j < G.liste.length; j++) {
        var P = G.liste[j], n = BYID[P.id];
        dugumCizD(g, n, P, v);
        if (!harita && P.s >= 18 && n.tier > 0 && n.tier < 10) {
            yaz(g, roma(n.tier), P.x + R(P.s * 0.42), P.y + R(P.s * 0.36), v.acik[n.id] ? TEMA.soluk : TEMA.silik);
        }
        if (DALLAR[sekme] && n.tur === "skill" && n.ata.length > 1) {
            var kn = BYID[n.ata[1]];
            var kx = P.x + R(P.s * 0.55), ky = P.y - R(P.s * 0.55);
            resimM(g, "ui/elmas", kx, ky, 9, v.acik[kn.id] ? TEMA.yesil : TEMA.kan);
            resimM(g, "ui/elmas", kx, ky, 5, renkA(DALLAR[kn.dal].col, 255, 1));
        }
    }
    if (harita) {
        haritaEtiketleri(g, L, v, G);
        yaz(g, "Dokun: sec  |  Tekrar dokun: dalina git", L.tx + L.tw / 2, L.ty + L.th - 13, TEMA.silik, 0.5);
    }
}

// Haritada her kolun ucuna dal adi (ilerleme ile)
function haritaEtiketleri(g, L, v, G) {
    var kok = G.byId.kok;
    if (!kok) return;
    for (var b = 0; b < SIRA.length; b++) {
        var k = SIRA[b], son = G.byId[k + "9"];
        if (!son) continue;
        var dx = son.x - kok.x, dy = son.y - kok.y, uz = Math.sqrt(dx * dx + dy * dy) || 1;
        var x = son.x + dx / uz * 22, y = son.y + dy / uz * 14 - 4;
        var et = DALLAR[k].kisa, w = mGen(et);
        x = sinir(x, L.tx + 6 + w / 2, L.tx + L.tw - 6 - w / 2);
        y = sinir(y, L.ty + 16, L.ty + L.th - 24);
        var say = 0;
        for (var t = 1; t <= 9; t++) if (v.acik[k + t]) say++;
        kutu(g, R(x - w / 2 - 3), R(y - 2), w + 6, 11, 0xa0100809);
        kutu(g, R(x - w / 2 - 3), R(y + 9), w + 6, 2, renkA(DALLAR[k].col, 0x70, 0.35));
        if (say) kutu(g, R(x - w / 2 - 3), R(y + 9), Math.max(2, R((w + 6) * say / 9)), 2, DALLAR[k].col);
        yaz(g, et, R(x), R(y), renkA(DALLAR[k].col, 255, say ? 1 : 0.7), 0.5);
    }
}

function dugumCizD(g, n, P, v) {
    var col = dugumRenk(n), acik = !!v.acik[n.id], hazir = !acik && gerekTamam(n, v);
    var yeter = hazir && v.puan >= n.mal, s = P.s;
    if (s < 12) {
        var d = s + 4;
        if (acik) resimM(g, "ui/parilti", P.x, P.y, d * 2.4, renkA(col, 0xa0, 1));
        else if (yeter) resimM(g, "ui/parilti", P.x, P.y, d * 2, renkA(TEMA.altin, 0x80, 1));
        if (!acik && !yeter) resimM(g, "ui/elmas", P.x, P.y, d + 2, renkA(col, hazir ? 0xd0 : 0x90, hazir ? 0.7 : 0.45));
        resimM(g, "ui/elmas", P.x, P.y, d, acik ? renkA(col, 255, 1)
            : (yeter ? renkA(TEMA.altin, 255, 0.85) : (hazir ? renkA(col, 255, 0.42) : 0xff2a1d20)));
        return;
    }
    var Dg = R(s * 1.45), cer = "dugum_cerceve", ic = "dugum_ic";
    if (n.tur === "ult") cer = "dugum_ust";
    else if (n.tur === "apex") { cer = "dugum_zirve"; ic = "dugum_zirve_ic"; }
    else if (n.tur === "root") { cer = "dugum_kok"; ic = "dugum_kok_ic"; }
    if (acik) resimM(g, "ui/parilti", P.x, P.y, Dg * 1.5, renkA(col, 0x88, 1));
    else if (yeter) resimM(g, "ui/parilti", P.x, P.y, Dg * 1.4, renkA(TEMA.altin, 0x66, 1));
    resimM(g, "ui/" + ic, P.x, P.y, Dg, acik ? BEYAZ : 0xffb0a0a0);
    var is = R(s * 0.6);
    resimM(g, "ikon/" + n.gl, P.x, P.y, is, acik ? renkA(col, 255, 1)
        : (hazir ? renkA(col, 255, 0.62) : renkA(col, 255, 0.3)));
    resimM(g, "ui/" + cer, P.x, P.y, Dg, acik ? renkA(col, 255, 1)
        : (yeter ? renkA(TEMA.altin, 255, 0.9) : (hazir ? renkA(col, 255, 0.6) : renkA(col, 255, 0.4))));
    if (!acik && !hazir && s >= 18) {
        var ks = s >= 26 ? 9 : 7, kx = P.x - R(s * 0.32) - ks, ky = P.y + R(s * 0.3);
        resimM(g, "ui/elmas", kx + ks / 2, ky + ks / 2, ks + 5, 0xff120a0b);
        resim(g, "ui/kilit", kx, ky, ks, ks, 0xff9a8486);
    }
}

function cizSecimD(g, L, v) {
    var P = gorunum(L, v.sekme).byId[v.sec];
    if (!P) return;
    if (P.s < 12) { cizSecimV3(g, L, v); return; }
    resimM(g, "ui/secim", P.x, P.y, R(P.s * 1.45 * 1.32), BEYAZ);
}

function cizDetayD(g, L, v) {
    var n = BYID[v.sec] || BYID.kok, col = dugumRenk(n), acik = !!v.acik[n.id];
    var X = L.cx, Y = L.cy, W = L.CW, ic = W - 12;
    var altSinir = L.acBtn.y - 18;

    g.gradient(X + 2, Y + 2, W - 4, 14, renkA(col, 0x70, 0.6), renkA(col, 0, 0.6));
    kutu(g, X + 6, Y + 16, ic, 1, renkA(col, 255, 0.8));
    yaz(g, n.dal ? DALLAR[n.dal].kisa : (n.tur === "root" ? "KOK" : "KADIM"), X + 6, Y + 5, TEMA.soluk);
    yaz(g, n.tur === "skill" ? "SEVIYE " + roma(n.tier) : (n.tur === "apex" ? "ZIRVE" : (n.tur === "ult" ? "UST" : "")),
        X + W - 6, Y + 5, TEMA.silik, 1);

    var iy = Y + 22, is = 34, icx = X + 6 + is / 2, icy = iy + is / 2;
    var nx = X + 6 + is + 6, nw = X + W - 6 - nx;
    dugumCizD(g, n, { x: icx, y: icy, s: 26 }, v);
    var adS = sarmala(n.ad, nw, 2);
    for (var i = 0; i < adS.length; i++) yaz(g, adS[i], nx, iy + 2 + i * 10, acik ? TEMA.altin2 : TEMA.beyaz);
    var du = durumBilgi(n, v), dy = iy + 4 + adS.length * 10;
    if (du[0] === "KILITLI") { resim(g, "ui/kilit", nx, dy - 1, 9, 9, renkA(TEMA.parlak, 255, 1)); yaz(g, du[0], nx + 11, dy, du[1]); }
    else yaz(g, kirpMetin(du[0], nw), nx, dy, du[1]);

    var y = iy + is + 6;
    resim(g, "ui/ayrac", X + 6, y - 2, ic, 7);
    y += 7;
    var oz = sarmala(n.oz, ic, 3);
    for (var o = 0; o < oz.length && y + 9 <= altSinir; o++) { yaz(g, oz[o], X + 6, y, TEMA.soluk); y += 10; }
    y += 3;

    var bon = bonusListesi(n);
    for (var b = 0; b < bon.length && y + 9 <= altSinir; b++) {
        resimM(g, "ui/elmas", X + 8, y + 4, 6, bon[b][1]);
        yaz(g, kirpMetin(bon[b][0], ic - 8), X + 14, y, bon[b][1]);
        y += 10;
    }
    if (n.ata.length && y + 12 <= altSinir) {
        y += 2;
        yaz(g, "GEREKSINIM", X + 6, y, TEMA.silik);
        y += 10;
        for (var a = 0; a < n.ata.length && y + 9 <= altSinir; a++) {
            var an = BYID[n.ata[a]], ok = !!v.acik[an.id];
            resimM(g, "ui/elmas", X + 8, y + 4, 6, ok ? TEMA.yesil : TEMA.parlak);
            var et = (an.dal && an.dal !== n.dal ? DALLAR[an.dal].kisa + ": " : "") + an.ad;
            yaz(g, kirpMetin(et, ic - 8), X + 14, y, ok ? TEMA.soluk : TEMA.parlak);
            y += 10;
        }
    }

    // ACINCA: toplam degerlerin once -> sonra hali
    var fark = acik ? [] : farkListesi(v, n);
    if (fark.length && y + 24 <= altSinir) {
        y += 3;
        resim(g, "ui/ayrac", X + 6, y - 2, ic, 7);
        y += 7;
        yaz(g, "ACINCA", X + 6, y, TEMA.silik);
        y += 10;
        for (var fi = 0; fi < fark.length && y + 9 <= altSinir; fi++) {
            var fr = fark[fi], sx = X + 6 + R(ic * 0.5);
            yaz(g, fr[0], X + 8, y, TEMA.soluk);
            yaz(g, fr[1], sx, y, TEMA.silik);
            var ox = sx + mGen(fr[1]) + 4;
            yaz(g, ">", ox, y, renkA(fr[3], 255, 0.8));
            yaz(g, fr[2], ox + 9, y, fr[3]);
            y += 10;
        }
    }
    // SONRAKI: bu muhurun yol actigi dugumler
    var sk = sonrakiler(n), ikS = 16;
    if (sk.length && y + 12 + ikS <= altSinir) {
        y += 3;
        yaz(g, "YOL ACAR", X + 6, y, TEMA.silik);
        y += 10;
        var sx2 = X + 6 + ikS / 2, sig = Math.max(1, Math.floor(ic / (ikS + 4)));
        for (var si = 0; si < sk.length && si < sig; si++) {
            var sn = sk[si], scol = dugumRenk(sn), sa = !!v.acik[sn.id];
            var cx2 = sx2 + si * (ikS + 4), cy2 = y + ikS / 2;
            resimM(g, "ui/elmas", cx2, cy2, ikS + 2, renkA(scol, 255, sa ? 1 : 0.55));
            resimM(g, "ui/elmas", cx2, cy2, ikS - 2, 0xff140a0c);
            resimM(g, "ikon/" + sn.gl, cx2, cy2, 9, renkA(scol, 255, sa ? 1 : 0.6));
        }
        if (sk.length === 1 && ic > ikS + 30) yaz(g, kirpMetin(sk[0].ad, ic - ikS - 8), X + 6 + ikS + 6, y + 4, TEMA.soluk);
        y += ikS + 2;
    }

    // maliyet satiri
    var by = L.acBtn.y - 15, yeter = v.puan >= n.mal;
    g.gradient(X + 6, by, ic, 12, acik ? 0xc0153a1f : (yeter ? 0xc01f3a1c : 0xc03a1216), 0x40000000, true);
    resim(g, "ikon/drop", X + 8, by + 1, 10, 10, renkA(TEMA.kan, 255, 1.2));
    yaz(g, "MALIYET " + n.mal, X + 20, by + 2, TEMA.beyaz);
    yaz(g, "SENDE " + v.puan, X + W - 10, by + 2, yeter || acik ? TEMA.yesil : TEMA.parlak, 1);

    // AC plakasi (buton gorunmez, yazi burada)
    var B = L.acBtn, et, aktif = false;
    if (acik) et = "MUHUR ACIK";
    else if (!gerekTamam(n, v)) et = "KILITLI";
    else if (v.puan < n.mal) et = "PUAN YETMIYOR";
    else { et = "AC  (" + n.mal + " PUAN)"; aktif = true; }
    if (aktif) resim(g, "ui/parilti", B.x - 4, B.y - 7, B.w + 8, B.h + 14, 0x60e8ba62);
    resim(g, "ui/buton", B.x, B.y, B.w, B.h, aktif ? 0xffe8ba62 : (acik ? 0xff4fa86a : 0xff6a585a));
    if (!(aktif && CFG.acNabiz)) yaz(g, et, B.x + B.w / 2, B.y + R((B.h - 8) / 2), aktif ? TEMA.altin2 : (acik ? TEMA.yesil : TEMA.silik), 0.5);
}

// Nabiz atan AC yazisi (fork animasyonu: pulse, dongulu). Gorunurluk/yazi canli guncellenir.
function acNabizDurum(v) {
    var n = BYID[v.sec] || BYID.kok;
    if (v.acik[n.id] || !gerekTamam(n, v) || v.puan < n.mal) return null;
    return "AC  (" + n.mal + " PUAN)";
}
function acNabizAyarla(lb, v) {
    if (!lb) return;
    var et = acNabizDurum(v);
    lb.label(et || "");
    lb.visible(!!et);
}

// Karakter nisi: kadim muhurlerine gore guclenen aura (morph bileseninin arkasinda)
var KADIM_IDLER = ["u1", "u2", "u3", "u4", "u5", "zirve"];
function cizAura(g, L, v) {
    var K = L.kar;
    if (!K) return;
    var say = 0;
    for (var i = 0; i < KADIM_IDLER.length; i++) if (v.acik[KADIM_IDLER[i]]) say++;
    var cx = K.x + K.w / 2, ayakY = K.y + K.h - 12, mh = K.h - 10;
    kutu(g, K.x + 2, K.y, K.w - 4, K.h, 0x900a0507);
    g.gradient(K.x + 2, K.y, K.w - 4, K.h, 0x00000000, renkA(TEMA.kan, 0x40, 0.5), true);
    if (say > 0) {
        var au = R(mh * (0.75 + say * 0.07));
        resimM(g, "ui/parilti", cx, K.y + mh * 0.5, au, renkA(TEMA.altin, 0x30 + say * 0x18, 1));
        if (say >= 3) resimM(g, "ui/dugum_cerceve", cx, K.y + mh * 0.5, R(mh * 0.8), renkA(TEMA.altin, 0x30 + (say - 3) * 0x20, 1));
        if (v.acik.zirve) resimM(g, "ui/parilti", cx, K.y + mh * 0.45, R(mh * 0.5), 0x70ffffff);
    }
    resim(g, "ui/parilti", R(cx - K.w * 0.4), ayakY - 4, R(K.w * 0.8), 9, say ? renkA(TEMA.altin, 0x80, 1) : 0x80b51e28);
    yaz(g, "KADIM " + say + "/6", cx, K.y + K.h - 9, say ? TEMA.altin2 : TEMA.silik, 0.5);
}
function karakterMorph(p) {
    var m = null;
    try { m = p.getMorph(); } catch (e) {}
    if (!m) { try { m = mappet.createMorph(CFG.karakterYedek); } catch (e1) {} }
    return m;
}

// Bildirimi dugumlerin en az ortulecegi yatay banda koy (esitlikte en ustteki).
function bildirimY(L, v, x, w, h, odak) {
    var G = gorunum(L, v.sekme), y0 = L.ty + 18, y1 = L.ty + L.th - h - 14;
    var enIyi = y0, enAz = -1;
    for (var y = y0; y <= y1; y += 2) {
        var puan = 0;
        for (var i = 0; i < G.liste.length; i++) {
            var P = G.liste[i], e = P.s < 12 ? P.s * 0.9 + 2 : P.s * 0.85;
            var ax = Math.max(x, P.x - e), bx = Math.min(x + w, P.x + e + (P.s < 12 ? 0 : P.s * 0.6));
            var ay = Math.max(y, P.y - e), by = Math.min(y + h, P.y + e);
            if (ax < bx && ay < by) puan += (bx - ax) * (by - ay) * (P.id === odak ? 4 : 1);
        }
        if (enAz < 0 || puan < enAz) { enAz = puan; enIyi = y; }
        if (puan === 0) break;
    }
    return enIyi;
}

// A-B dogrusu baska bir dugumun icinden geciyor mu (damga cizgisi dugumlerin ustune binmesin)
function cizgiEngelli(G, A, B) {
    var dx = B.x - A.x, dy = B.y - A.y, uz2 = dx * dx + dy * dy || 1;
    for (var i = 0; i < G.liste.length; i++) {
        var P = G.liste[i];
        if (P === A || P === B) continue;
        var t = ((P.x - A.x) * dx + (P.y - A.y) * dy) / uz2;
        if (t <= 0 || t >= 1) continue;
        var qx = A.x + dx * t - P.x, qy = A.y + dy * t - P.y;
        if (qx * qx + qy * qy < Math.pow(P.s * 0.7, 2)) return true;
    }
    return false;
}

function cizBildirim(g, L, v, b) {
    var tr = BILDIRIM[b.t] || BILDIRIM.bilgi, col = tr[0], dok = !!CFG.dokular;
    // acilan dugumde parlama
    if (b.n) {
        var G = gorunum(L, v.sekme), P = G.byId[b.n], nn = BYID[b.n];
        // damga: acilan dugume gelen yollar parlak kanla dolar, dugumun etrafinda muhur izi
        if (P && dok && b.t === "ok" && nn) {
            var kc = dugumRenk(nn), hb = v.sekme === "harita";
            for (var e = 0; e < EDGES.length; e++) {
                if (EDGES[e].b !== nn.id || !v.acik[EDGES[e].a]) continue;
                var A0 = G.byId[EDGES[e].a];
                if (A0 && !cizgiEngelli(G, A0, P)) cizgiCiz(g, A0, P, renkA(kc, 255, 1.25), 2, hb ? 2 : 3);
            }
            if (P.s >= 12) {
                resimM(g, "ui/dugum_cerceve", P.x, P.y, R(P.s * 2.3), renkA(kc, 0x70, 1.2));
                resimM(g, "ui/dugum_cerceve", P.x, P.y, R(P.s * 1.85), renkA(kc, 0xb0, 1.3));
            } else {
                resimM(g, "ui/elmas", P.x, P.y, R(P.s * 3), renkA(kc, 0x60, 1.2));
            }
        }
        if (P && dok) {
            var d = P.s < 12 ? P.s * 5 : P.s * 3.2;
            resimM(g, "ui/parilti", P.x, P.y, d, renkA(col, 0xb0, 1));
            resimM(g, "ui/parilti", P.x, P.y, d * 0.55, 0xd0ffffff);
        } else if (P) {
            kutu(g, P.x - P.s / 2 - 4, P.y - P.s / 2 - 4, P.s + 8, P.s + 8, renkA(col, 0x70, 1));
        }
    }
    var w = Math.min(L.tw - 16, 250), ic = w - 34;
    var satir = sarmala(b.m, ic, 2), h = 17 + satir.length * 10;
    var x = R(L.tx + (L.tw - w) / 2), y = bildirimY(L, v, x, w, h, b.n);
    if (dok) {
        resim(g, "ui/kart", x, y, w, h);
        g.gradient(x + 1, y + 1, w - 2, h - 2, renkA(col, 0x55, 0.8), renkA(col, 0, 0.8), true);
    } else {
        kutu(g, x, y, w, h, 0xf0100809);
    }
    kutu(g, x, y, w, 1, col);
    kutu(g, x, y + h - 1, w, 1, renkA(col, 0xa0, 0.7));
    kutu(g, x, y, 2, h, col);
    var iy = R(y + h / 2);
    if (dok) {
        resimM(g, "ui/elmas", x + 15, iy, 22, renkA(col, 255, 0.9));
        resimM(g, "ui/elmas", x + 15, iy, 18, 0xff140a0c);
        resimM(g, "ikon/" + tr[1], x + 15, iy, 11, col);
    } else {
        glif(g, tr[1], x + 15, iy, 1, col);
    }
    yaz(g, b.b || tr[2], x + 30, y + 4, col);
    for (var i = 0; i < satir.length; i++) yaz(g, satir[i], x + 30, y + 15 + i * 10, TEMA.beyaz);
}

// =====================================================================
//  ARAYUZ
// =====================================================================
// ---------------------------------------------------------------------
//  HUD efektleri (changeHUDMorph ile sahnenin tek bir parcasi degisir)
// ---------------------------------------------------------------------
function hudParca(p, index, snbt) {
    if (!CFG.hudSahne || index < 0) return;
    try { p.changeHUDMorph(CFG.hudSahne, index, mappet.createCompound(snbt)); } catch (e) {}
}
function argbInt(a, col) { return ((a & 255) << 24) | (col & 0xffffff); }
function hudResim(tex, renk, anim) {
    return '{Name:"blockbuster.image",Texture:"' + CFG.doku + 'hud/' + tex + '.png",Color:' + renk +
        (anim ? ',Animation:{Animates:1b,Duration:' + anim + '}' : '') + '}';
}
// Dala gore parcaciklar: [doku, kayma suresi (tick), yon (1 = kivilcim gibi, -1 = ters)]
var PARCACIK = {
    day: ["p_day", 520, 1], kuv: ["p_kuv", 240, -1], kaz: ["p_kaz", 900, -1], kor: ["p_kor", 1600, 1],
    gol: ["p_gol", 1400, 1], rit: ["p_rit", 700, 1], kadim: ["p_kadim", 1200, -1]
};
function parcacik(p, sekme) {
    var pc = PARCACIK[sekme] || ["kivilcim", 500, 1], renk = argbInt(200, 0xffffff);
    hudParca(p, CFG.hudParcacik, '{Name:"sequencer",List:[' +
        '{Morph:{Name:"blockbuster.image",Texture:"' + CFG.doku + 'hud/' + pc[0] + '.png",Color:' + renk + ',OffsetY:0.0f},Duration:0.0f,SetDuration:1b},' +
        '{Morph:{Name:"blockbuster.image",Texture:"' + CFG.doku + 'hud/' + pc[0] + '.png",Color:' + renk + ',OffsetY:' + (2048 * pc[2]) +
        '.0f,Animation:{Animates:1b,Duration:' + pc[1] + '}},Duration:' + pc[1] + '.0f,SetDuration:1b}]}');
}
// Sekmeye gore arka plandaki hale rengi (yumusak gecis) + dal parcaciklari
function atmosfer(p, sekme) {
    hudParca(p, CFG.hudHale, hudResim("hale", argbInt(0x60, sekmeRenk(sekme)), 20));
    parcacik(p, sekme);
}
// Zirve sinemasi: ay dalin rengine boyanir, muhur hizla doner, ekran guclu parlar.
function poseResim(tex, renk, aci, olcek, anim) {
    return '{Name:"blockbuster.image",Texture:"' + CFG.doku + 'hud/' + tex + '.png",Color:' + renk +
        ',Pose:{R:[0.0f,0.0f,' + aci + '.0f],S:[' + olcek + 'f,' + olcek + 'f,' + olcek + 'f]}' +
        (anim ? ',Animation:{Animates:1b,Duration:' + anim + '}' : '') + '}';
}
function zirveSinema(p, col) {
    var ck = onbellekOku(p);
    if (!ck.hud) return;
    ck.zn = ck.zn ? 0 : 1;
    onbellekYaz(p, ck);
    var bitis = (72000 + ck.zn) + '.0f,SetDuration:1b,EndPoint:1b}';
    // ay: 12 tick'te renklenir, 70 tick kalir, 30 tick'te soner
    var a0 = argbInt(0, col), a1 = argbInt(0xe6, col);
    hudParca(p, CFG.hudZirveAy, '{Name:"sequencer",Loop:1,List:[' +
        '{Morph:' + poseResim("ay_beyaz", a0, 0, 1.0, 0) + ',Duration:0.0f,SetDuration:1b},' +
        '{Morph:' + poseResim("ay_beyaz", a1, 0, 1.06, 12) + ',Duration:12.0f,SetDuration:1b},' +
        '{Morph:' + poseResim("ay_beyaz", a1, 0, 1.0, 70) + ',Duration:70.0f,SetDuration:1b},' +
        '{Morph:' + poseResim("ay_beyaz", a0, 0, 1.0, 30) + ',Duration:30.0f,SetDuration:1b},' +
        '{Morph:' + poseResim("ay_beyaz", a0, 0, 1.0, 0) + ',Duration:' + bitis + ']}');
    // muhur: 4 tick'te 120 derece (saniyede 1.5 tur), parlayip soner
    var liste = '{Morph:' + poseResim("muhur_beyaz", a0, 0, 1.0, 0) + ',Duration:0.0f,SetDuration:1b}';
    var adim = 26;
    for (var i = 1; i <= adim; i++) {
        var al = i <= 3 ? i / 3 : (i > adim - 6 ? (adim - i) / 6 : 1);
        var ol = (1 + 0.12 * Math.min(1, i / 4)).toFixed(3);
        liste += ',{Morph:' + poseResim("muhur_beyaz", argbInt(R(0xd0 * al), col), i * 120, ol, 4) + ',Duration:4.0f,SetDuration:1b}';
    }
    liste += ',{Morph:' + poseResim("muhur_beyaz", a0, adim * 120, 1.0, 0) + ',Duration:' + bitis;
    hudParca(p, CFG.hudZirveMuhur, '{Name:"sequencer",Loop:1,List:[' + liste + ']}');
    parlama(p, col, 0xd8, 30);
}
// Muhur acilinca ekranda kisa kizil/renkli parlama
function parlama(p, col, guc, sure) {
    var ck = onbellekOku(p);
    if (!ck.hud) return;
    ck.pn = ck.pn ? 0 : 1;               // ayni listeyi tekrar gonderince sequencer bastan baslamaz
    onbellekYaz(p, ck);
    var bas = argbInt(guc || 0x8c, col), son = argbInt(0, col), sr = sure || 14;
    hudParca(p, CFG.hudParlama, '{Name:"sequencer",Loop:1,List:[' +
        '{Morph:' + hudResim("beyaz", bas, 0) + ',Duration:0.0f,SetDuration:1b},' +
        '{Morph:' + hudResim("beyaz", son, sr) + ',Duration:' + sr + '.0f,SetDuration:1b},' +
        '{Morph:' + hudResim("beyaz", son, 0) + ',Duration:' + (72000 + ck.pn) + '.0f,SetDuration:1b,EndPoint:1b}]}');
}

function ac(c, p, ilk) {
    var v = veriOku(p), L = duzenOku(p), dok = !!CFG.dokular;
    // HUD sahnesi: ilk acilista kurulur; bulunamazsa (dosya yok) panel kendi arka planini cizer.
    var ck = onbellekOku(p);
    if (ilk) {
        ck.hud = 0;
        if (CFG.hudSahne) { try { ck.hud = p.setupHUD(CFG.hudSahne) === false ? 0 : 1; } catch (eh) { ck.hud = 0; } }
        onbellekYaz(p, ck);
    }
    L.hud = !!ck.hud;
    var ui = mappet.createUI(c, "agacHandler");
    if (!L.hud) ui.background();
    if (ilk && CFG.gecis) { try { ui.transition(CFG.gecis, 260); } catch (e0) {} }
    if (ilk && L.hud) atmosfer(p, v.sekme);

    function konum(comp, x, y, w, h) {
        comp.rx(0.5, R(x - L.W / 2)).ry(0.5, R(y - L.H / 2)).wh(R(w), R(h));
        return comp;
    }
    // Ekranin altini (hotbar, can, xp, chat'in alt satirlari) kapatan perde.
    // Oyun ici HUD menunun altinda cizilir; opak bir UI katmani onu gizler.
    if (CFG.hotbarGizle) {
        var pd1 = ui.graphics().id("perde1");
        pd1.rx(0).ry(1, -76).rw(1).h(34);
        pd1.gradient(0, 0, 4096, 34, 0x00030102, 0xf8030102);
        var pd2 = ui.graphics().id("perde2");
        pd2.rx(0).ry(1, -42).rw(1).h(42);
        pd2.rect(0, 0, 4096, 42, 0xff030102);
    }
    var katman = ["arka", "ust", "sekme", "aura", "agac", "secim", "detay", "bildirim"];
    var g = {};
    for (var i = 0; i < katman.length; i++) {
        g[katman[i]] = ui.graphics().id(katman[i]);
        konum(g[katman[i]], 0, 0, L.W, L.H);
    }
    cizArka(g.arka, L);
    cizUst(g.ust, L, v, p);
    if (dok) cizSekmeler(g.sekme, L, v, false);
    cizAura(g.aura, L, v);
    cizAgac(g.agac, L, v);
    cizSecim(g.secim, L, v);
    cizDetay(g.detay, L, v);
    ck.bz = 0;
    onbellekYaz(p, ck);

    // tam ekran dokunma katmani: dugum secimi + ekran boyutu olcumu
    ui.click().id("tik").rx(0).ry(0).rw(1).rh(1);

    // karakter onizlemesi (fareyle surukleyerek dondurulebilir)
    if (L.kar) {
        var km = karakterMorph(p);
        if (km) {
            try {
                var mk = ui.morph(km).id("karakter"), kk = CFG.karakterKamera;
                konum(mk, L.kar.x + 2, L.kar.y, L.kar.w - 4, L.kar.h - 10);
                mk.position(kk[0], kk[1], kk[2]).rotation(kk[3], kk[4]).distance(kk[5]).fov(40);
            } catch (em) {}
        }
    }
    // nabiz atan AC yazisi (gorunmez AC butonunun altinda; tiklamayi buton alir)
    if (dok && CFG.acNabiz) {
        var B = L.acBtn, lb = ui.label("").id("acNabiz");
        konum(lb, B.x + 14, B.y + 3, B.w - 28, B.h - 6);
        try {
            lb.labelAnchor(0.5, 0.5);
            lb.color(rgb(TEMA.altin2), true);
            lb.animate("pulse", 760, 0, true);
        } catch (ea) {}
        acNabizAyarla(lb, v);
    }

    // Dokulu modda butonlar gorunmez: gorunum "sekme"/"detay" katmanlarinda cizilir.
    for (var s = 0; s < SEKMELER.length; s++) {
        var k = SEKMELER[s];
        var b = ui.button(dok ? "" : sekmeEtiket(k)).id("t_" + k);
        konum(b, L.lx, sekmeY(L, s), L.LW, L.sekH);
        if (dok) b.noBackground();
        else {
            b.background(sekmeArka(k, k === v.sekme));
            b.color(sekmeYazi(k, k === v.sekme));
            b.hover("pulse");
        }
    }
    if (CFG.iadeAcik) {
        var bi = ui.button(dok ? "" : "IADE").id("iade");
        konum(bi, L.lx, L.ly + L.lh - L.iadeH, L.LW, L.iadeH);
        if (dok) bi.noBackground();
        else {
            bi.background(rgb(TEMA.sekme));
            bi.color(rgb(TEMA.soluk));
            bi.click("pulse");
        }
    }
    var ba = ui.button(dok ? "" : "AC").id("ac");
    konum(ba, L.acBtn.x, L.acBtn.y, L.acBtn.w, L.acBtn.h);
    ba.keybind(28, "ac", "Muhuru ac");
    if (dok) ba.noBackground();
    else {
        ba.hover("pulse").click("pulse");
        acButonuAyarla(ba, v);
    }

    var bk = ui.icon("close").id("kapat");
    konum(bk, L.W - 22, 5, 16, 16);

    p.openUI(ui, true);
    if (ilk) ortamSesi(p, true);
}

// Sadece istenen katmanlari yeniden cizip gonderir (UI yeniden acilmaz).
function guncelle(uc, p, L, v, o) {
    function yeniden(id, fn) {
        var g = uc.get(id);
        if (!g) return;
        g.removeAll();
        fn(g);
    }
    if (o.ust) yeniden("ust", function (g) { cizUst(g, L, v, p); });
    if (o.agac) yeniden("agac", function (g) { cizAgac(g, L, v); });
    if (o.secim) yeniden("secim", function (g) { cizSecim(g, L, v); });
    if (o.detay) {
        yeniden("detay", function (g) { cizDetay(g, L, v); });
        acButonuAyarla(uc.get("ac"), v);
        if (CFG.dokular && CFG.acNabiz) acNabizAyarla(uc.get("acNabiz"), v);
    }
    if (o.ust && L.kar) yeniden("aura", function (g) { cizAura(g, L, v); });
    // Sekme degisince eski bildirim + dugum parlamasi eski yerde kalmasin
    if (o.eskiSekme && BILDIRIM_BEKLIYOR !== uc) {
        var gb = uc.get("bildirim");
        if (gb) gb.removeAll();
        var ckb = onbellekOku(p);
        if (ckb.bz) { ckb.bz = 0; onbellekYaz(p, ckb); }
    }
    if (CFG.dokular && (o.eskiSekme || o.iade !== undefined || o.sekme)) {
        yeniden("sekme", function (g) { cizSekmeler(g, L, v, !!o.iade); });
    } else if (o.eskiSekme) {
        var e = uc.get("t_" + o.eskiSekme), y = uc.get("t_" + v.sekme);
        if (e) { e.background(sekmeArka(o.eskiSekme, false)); e.color(sekmeYazi(o.eskiSekme, false)); }
        if (y) { y.background(sekmeArka(v.sekme, true)); y.color(sekmeYazi(v.sekme, true)); }
    }
    if (o.iade !== undefined && !CFG.dokular) {
        var bi = uc.get("iade");
        if (bi) {
            bi.label(o.iade ? "EMIN MISIN?" : "IADE");
            bi.background(rgb(o.iade ? TEMA.kanKoyu : TEMA.sekme));
            bi.color(rgb(o.iade ? TEMA.beyaz : TEMA.soluk));
        }
    }
    BILDIRIM_BEKLIYOR = null;
    uc.sendToPlayer();
}

function sekmeyeGec(uc, p, L, v, o, k) {
    if (onbellekOku(p).hud) atmosfer(p, k);
    o.eskiSekme = v.sekme;
    v.sekme = k;
    stYaz(p, ST.sekme, k);
    if (!gorunum(L, k).byId[v.sec]) { v.sec = ilkSecim(k, v); stYaz(p, ST.sec, v.sec); }
    o.agac = 1; o.secim = 1; o.detay = 1;
    guncelle(uc, p, L, v, o);
}

function tikOku(uc) {
    try {
        var l = uc.getData().getList("tik");
        if (!l || l.size() < 4) return null;
        var t = { x: Number(l.getFloat(0)), y: Number(l.getFloat(1)), rx: Number(l.getFloat(2)), ry: Number(l.getFloat(3)) };
        if (isNaN(t.x) || isNaN(t.y)) return null;
        if (t.rx > 0.02 && t.ry > 0.02) { t.sw = R(t.x / t.rx); t.sh = R(t.y / t.ry); }
        return t;
    } catch (e) { return null; }
}

function agacHandler(c) {
    ISLEYICI = true;
    BILDIRIM_BEKLIYOR = null;
    try { agacIsle(c); }
    finally {
        ISLEYICI = false;
        if (BILDIRIM_BEKLIYOR) { try { BILDIRIM_BEKLIYOR.sendToPlayer(); } catch (e) {} }
        BILDIRIM_BEKLIYOR = null;
    }
}

function agacIsle(c) {
    var p = c.getSubject();
    if (!oyuncuMu(p)) return;
    var uc = p.getUIContext();
    if (!uc) return;
    if (uc.isClosed()) {
        if (CFG.hudSahne && onbellekOku(p).hud) { try { p.closeHUD(CFG.hudSahne); } catch (e0) {} }
        ortamSesi(p, false);
        return;
    }

    var last = "", hk = "";
    try { last = String(uc.getLast() || ""); } catch (e1) {}
    try { hk = String(uc.getHotkey() || ""); } catch (e2) {}
    if (hk === "ac") last = "ac";

    var L = duzenOku(p), v = veriOku(p), o = {};
    if (bildirimTemizle(p, false)) BILDIRIM_BEKLIYOR = uc;

    var ck = onbellekOku(p);
    if (last !== "iade" && ck.iade) { ck.iade = 0; onbellekYaz(p, ck); o.iade = false; }

    if (last === "kapat") { p.closeUI(); return; }

    if (last === "tik") {
        var t = tikOku(uc);
        if (!t) { if (o.iade !== undefined) guncelle(uc, p, L, v, o); return; }
        var ekran = t.sw ? { w: t.sw, h: t.sh } : stEkranOku(p);
        if (t.sw) {
            var L2 = duzenHesapla(ekran);
            stYaz(p, ST.ekran, t.sw + "," + t.sh);
            if (L2.W !== L.W || L2.H !== L.H) { ac(c, p, false); return; }
        }
        if (!ekran) return;
        var px = t.x - (Math.floor(ekran.w / 2) - L.W / 2), py = t.y - (Math.floor(ekran.h / 2) - L.H / 2);
        var bul = dugumBul(L, v.sekme, px, py);
        if (bul && bul.id === v.sec && v.sekme === "harita" && BYID[bul.id] && BYID[bul.id].tur !== "root") {
            sekmeyeGec(uc, p, L, v, o, dugumSekmesi(BYID[bul.id]));
            return;
        }
        if (bul && bul.id !== v.sec) {
            v.sec = bul.id;
            stYaz(p, ST.sec, v.sec);
            o.secim = 1; o.detay = 1;
        }
        if (o.secim || o.iade !== undefined) guncelle(uc, p, L, v, o);
        return;
    }

    if (last.indexOf("t_") === 0) {
        var k = last.substring(2);
        if (SEKMELER.indexOf(k) < 0 || k === v.sekme) {
            if (o.iade !== undefined) guncelle(uc, p, L, v, o);
            return;
        }
        sekmeyeGec(uc, p, L, v, o, k);
        return;
    }

    if (last === "ac") {
        if (satinAl(c, p, v)) {
            bakimOyuncu(c, p, true);
            o.ust = 1; o.agac = 1; o.detay = 1; o.sekme = 1;
        } else {
            o.detay = 1;
        }
        guncelle(uc, p, L, v, o);
        return;
    }

    if (last === "iade") {
        if (!CFG.iadeAcik) return;
        if (v.liste.length <= 1) {
            mesaj(p, "Geri alinacak muhur yok.", { t: "bilgi", b: "IADE" });
            return;
        }
        if (!ck.iade || simdi() - ck.iade > 6000) {
            ck.iade = simdi();
            onbellekYaz(p, ck);
            mesaj(p, "Tum muhurler sokulecek, " + Math.floor(istatistik(v).harcanan * CFG.iadeOrani) +
                " puan geri gelecek. Onaylamak icin 6 sn icinde IADE'ye tekrar bas.", { t: "hata", b: "EMIN MISIN?" });
            guncelle(uc, p, L, v, { iade: true });
            return;
        }
        ck.iade = 0;
        onbellekYaz(p, ck);
        var geri = Math.floor(istatistik(v).harcanan * CFG.iadeOrani);
        sifirlaVeri(c, p, v.puan + geri);
        v = veriOku(p);
        bakimOyuncu(c, p, true);
        ses(p, "minecraft:block.portal.travel", 1.6);
        mesaj(p, geri + " kan puani damarlarina geri akti.", { t: "puan", b: "MUHURLER SOKULDU" });
        guncelle(uc, p, L, v, { ust: 1, agac: 1, secim: 1, detay: 1, iade: false, sekme: 1 });
        return;
    }

    if (o.iade !== undefined) guncelle(uc, p, L, v, o);
}

function satinAl(c, p, v) {
    var n = BYID[v.sec];
    if (!n || v.acik[n.id]) return false;
    if (!gerekTamam(n, v)) {
        var g = [];
        for (var i = 0; i < n.ata.length; i++) if (!v.acik[n.ata[i]]) g.push(BYID[n.ata[i]].ad);
        mesaj(p, "Once uyandir: " + g.join(", "), { t: "hata", b: "KAPI ACILMADI" });
        ses(p, "minecraft:block.note.bass", 0.6);
        return false;
    }
    if (v.puan < n.mal) {
        mesaj(p, "Gereken " + n.mal + " puan, sende " + v.puan + " var.", { t: "hata", b: "KANIN YETMIYOR" });
        ses(p, "minecraft:block.note.bass", 0.6);
        return false;
    }
    v.puan -= n.mal;
    v.liste.push(n.id);
    v.acik[n.id] = true;
    veriYaz(c, p, v);
    stYaz(p, ST.sec, n.id);
    if (n.tur === "apex") ses(p, "minecraft:ui.toast.challenge_complete", 0.8);
    else ses(p, "minecraft:entity.player.levelup", n.tur === "ult" ? 0.6 : 0.8);
    var zirve = n.tur === "apex" || (n.tur === "skill" && n.tier === 9);
    if (zirve) zirveSinema(p, n.tur === "apex" ? TEMA.altin : dugumRenk(n));
    else parlama(p, dugumRenk(n));
    mesaj(p, n.ad + " bedenine isledi. Kalan puan: " + v.puan,
        { t: "ok", b: n.tur === "apex" ? "ZIRVEYE ULASTIN" : "MUHUR UYANDI", n: n.id });
    return true;
}

// =====================================================================
//  YONETICI / ODUL / SIFIRLAMA
// =====================================================================
function sifirlaVeri(c, p, puan) {
    var st = p.getStates();
    st.setNumber(ST.puan, Math.max(0, Math.floor(puan)));
    st.setString(ST.acik, '["kok"]');
    st.setString(ST.sec, "");
    efektleriKaldir(p);
    yedekYaz(c, p, veriOku(p));
}

function arayuzAciksaYenile(c, p) {
    var uc = acikArayuz(p);
    if (!uc) return;
    try {
        var v = veriOku(p), L = duzenOku(p);
        if (!gorunum(L, v.sekme).byId[v.sec]) v.sec = ilkSecim(v.sekme, v);
        guncelle(uc, p, L, v, { ust: 1, agac: 1, secim: 1, detay: 1, sekme: 1 });
    } catch (e) {}
}

function bakilanOyuncu(c, p) {
    try {
        var ray = p.rayTrace(CFG.bakisMesafesi);
        if (ray && ray.isEntity()) {
            var e = ray.getEntity();
            if (e && e.isPlayer() && !e.isSame(p)) return e;
        }
    } catch (e1) {}
    try {
        var pos = p.getPosition(), look = p.getLook(), liste = c.getServer().getAllPlayers();
        var enIyi = null, enIyiDot = 0.55;
        for (var i = 0; i < liste.size(); i++) {
            var ent = liste.get(i);
            if (ent.isSame(p)) continue;
            var ep = ent.getPosition();
            var dx = ep.x - pos.x, dy = (ep.y + 1.0) - (pos.y + 1.6), dz = ep.z - pos.z;
            var d = Math.sqrt(dx * dx + dy * dy + dz * dz);
            if (d < 0.2 || d > CFG.bakisMesafesi) continue;
            var dot = (dx * look.x + dy * look.y + dz * look.z) / d;
            if (dot > enIyiDot) { enIyiDot = dot; enIyi = ent; }
        }
        return enIyi;
    } catch (e2) {}
    return null;
}

function veriSayi(c, k, d) {
    try { var v = Number(c.getValue(k)); return isNaN(v) || v === 0 ? d : v; } catch (e) { return d; }
}
function veriYazi(c, k) {
    try { var v = c.getValue(k); return v === null || v === undefined ? "" : String(v); } catch (e) { return ""; }
}

function puanEkle(c, hedef, miktar) {
    hazirla(c, hedef);
    var v = veriOku(hedef);
    v.puan = Math.max(0, v.puan + miktar);
    veriYaz(c, hedef, v);
    arayuzAciksaYenile(c, hedef);
    return v.puan;
}

function puanVer(c) {
    var p = c.getSubject(), oyuncu = oyuncuMu(p);
    if (oyuncu && !yoneticiMi(p)) { mesaj(p, "Karanlik muhur sana itaat etmedi... yetkin yok."); return; }
    var miktar = Math.floor(veriSayi(c, "miktar", 1));
    var ad = veriYazi(c, "hedef"), hedef = null;
    if (ad) { try { hedef = c.getServer().getPlayer(ad); } catch (e) {} }
    else if (oyuncu) hedef = bakilanOyuncu(c, p) || p;   // kimseye bakmiyorsan kendine
    if (!hedef) return;
    var yeni = puanEkle(c, hedef, miktar);
    mesaj(hedef, "Karanlik bir el omzuna dokundu: +" + miktar + " puan (toplam " + yeni + ")", { t: "puan", b: "+" + miktar + " KAN PUANI" });
    if (oyuncu && hedef !== p) mesaj(p, adAl(hedef) + " uzerine +" + miktar + " puan kazindi (toplam " + yeni + ")", { t: "bilgi" });
}

function puanKazan(c) {
    var p = c.getSubject();
    if (!oyuncuMu(p)) return;
    var miktar = Math.floor(veriSayi(c, "miktar", 1));
    var yeni = puanEkle(c, p, miktar);
    mesaj(p, "Toplam puanin: " + yeni, { t: "puan", b: "+" + miktar + " KAN PUANI" });
}

function reset(c) {
    var p = c.getSubject();
    if (!oyuncuMu(p)) return;
    if (!yoneticiMi(p)) { mesaj(p, "Bunu sadece yoneticiler yapabilir. Puanlarini geri almak icin agacta IADE'ye bas."); return; }
    var hedef = bakilanOyuncu(c, p) || p;
    hazirla(c, hedef);
    sifirlaVeri(c, hedef, 0);
    mesaj(hedef, "Yetenek agacin ve puanlarin sifirlandi.", { t: "hata", b: "MUHURLER KOPARILDI" });
    if (hedef !== p) mesaj(p, adAl(hedef) + " uzerindeki muhurler silindi.");
    arayuzAciksaYenile(c, hedef);
}

// Yonetici: oyuncunun agacini sunucu yedeginden zorla geri yukler.
// /mp script exec <oyuncu> skilltree geriYukle   (oyuncu kendi yedegini; yonetici bakilan oyuncuyu)
// /mp script exec @p skilltree geriYukle {hedef:"Isim"}
function geriYukle(c) {
    var p = c.getSubject(), oyuncu = oyuncuMu(p);
    var ad = veriYazi(c, "hedef"), hedef = null, yon = !oyuncu || yoneticiMi(p);
    if (ad) { try { hedef = c.getServer().getPlayer(ad); } catch (e) {} }
    else if (oyuncu) hedef = (yon ? bakilanOyuncu(c, p) : null) || p;   // yonetici olmayan sadece kendini
    if (hedef && oyuncu && hedef !== p && !yon) { mesaj(p, "Baskasinin muhurlerine dokunamazsin."); return; }
    if (!hedef) return;
    var ss = sunucuStates(c), y = yedekOku(ss, uuidAl(hedef));
    var bilgi = function (s) { if (oyuncu) mesaj(p, s, { t: "bilgi", b: "YEDEK" }); };
    if (!y) { bilgi(adAl(hedef) + " icin yedek bulunamadi."); return; }
    var liste = listeCoz(JSON.stringify(y.a || []));
    if (liste.length <= 1 && !(Number(y.p) > 0)) { bilgi("Yedek de bos (puan 0, sadece kok). Geri yuklenecek bir sey yok."); return; }
    yedektenYaz(hedef.getStates(), y, sNum(ss, SS_EPOCH, 0));
    bakimOyuncu(c, hedef, true);
    arayuzAciksaYenile(c, hedef);
    mesaj(hedef, "Muhurlerin geri geldi: " + (liste.length - 1) + " muhur, " + Math.floor(Number(y.p) || 0) + " puan.",
        { t: "puan", b: "KAN HAFIZASI" });
    if (hedef !== p) bilgi(adAl(hedef) + " geri yuklendi.");
}

function resetall(c) {
    var p = c.getSubject();
    if (oyuncuMu(p) && !yoneticiMi(p)) { mesaj(p, "Tum kan agacini yikacak yetkin yok..."); return; }
    var ss = sunucuStates(c);
    if (!ss) return;
    ss.setNumber(SS_EPOCH, sNum(ss, SS_EPOCH, 0) + 1);
    var liste = null;
    try { liste = c.getServer().getAllPlayers(); } catch (e) {}
    for (var i = 0; liste && i < liste.size(); i++) {
        var op = liste.get(i);
        hazirla(c, op);
        mesaj(op, "Tum fanilerin yetenek agaci sifirlandi.", { t: "hata", b: "KADIM YIKIM" });
        arayuzAciksaYenile(c, op);
    }
    if (oyuncuMu(p)) mesaj(p, "Cevrimdisi oyuncular girdiklerinde sifirlanacak.");
}

// =====================================================================
//  GIRIS NOKTALARI
// =====================================================================
function main(c) {
    var p = c.getSubject();
    if (!oyuncuMu(p)) { try { c.send("\u00a74\u2620 [KANLI AYIN] \u00a7cBu ayin yalnizca fanilere aciktir."); } catch (e) {} return; }
    donguBaslat(c);
    hazirla(c, p);
    bakimOyuncu(c, p, true);
    ac(c, p, true);
}

function giris(c) {
    donguBaslat(c);
    var p = c.getSubject();
    if (!oyuncuMu(p)) return;
    hazirla(c, p);
    bakimOyuncu(c, p, true);
}

// Eski surumun tetikleyici adlari icin uyumluluk
function morphDenetle(c) { giris(c); }
function bakimTick(c) {}