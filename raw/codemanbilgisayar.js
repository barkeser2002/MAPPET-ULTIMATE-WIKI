// =====================================================================
//  ATHENA OS 3  -  RP BILGISAYAR (Mappet 1.12.2 / Nashorn ES5)
// =====================================================================
//  KURULUM
//   1) Bu dosyayi Mappet'e "bilgisayar" adiyla kaydet.
//      Script ayarlarinda "Unique" kutusunu AC (her tiklamada scriptin
//      yeniden derlenmesini onler; en buyuk performans kazanci budur).
//   2) Bilgisayari acmak icin: item / blok / hotkey / komut tetikleyicisi
//      -> fonksiyon: main
//   3) Sunucu ayarlari (Server settings) tetikleyicileri:
//        player_login  -> giris   (rehbere kayit + okunmamis posta bildirimi)
//   4) Yonetici komutlari (/mp script exec <oyuncu> bilgisayar <fn> <veri>):
//        haberEkle    {kategori:"Sehir",baslik:"...",detay:"..."}
//                     (eski bicim de calisir: {veri:"Sehir|Baslik|Detay"})
//        haberKategori {ekle:"Ekonomi"} | {sil:"Ekonomi"} | {} (liste)
//                     (kategoriler Haberler uygulamasindan da eklenip silinir;
//                      haberEkle'de yazilan yeni kategori otomatik eklenir)
//        yetkiliEkle  {ad:"OyuncuAdi"}  / yetkiliSil {ad:"OyuncuAdi"} / {} liste
//                     -> oyuncuya haber+kategori yetkisi (OP'ler otomatik degil)
//        postaDuyuru  {kimden:"Belediye",konu:"...",mesaj:"..."}
//                     -> rehberdeki herkese sistem postasi
//        postaSifirla {hedef:"OyuncuAdi"}  -> o oyuncunun posta kutusunu bosaltir
//
//  NOTLAR
//   - Tum kalici veri SUNUCU state'lerinde, oyuncu adina gore tutulur
//     (Mohist'te boyut degisiminde oyuncu state'leri kaybolabildigi icin).
//     v2'nin anahtarlari (pc_mail_, pc_files_, pc_gallery_, pc_ayar_ ...)
//     aynen okunur, eski veriler otomatik tasinir.
//   - Arayuz durumu (acik uygulama, secimler, taslak yazilar) bellekte
//     (mappet.get/set) tutulur; state_changed olayi uretmez.
//   - Ekran olcusu ilk tiklamada olculur ve pencere ekrana gore boyutlanir
//     (telefon 20:9, PC 16:9, GUI olcegi 2/3/4/Oto).
//   - Script ES5'tir; let/const/arrow/template literal kullanilmaz.
// =====================================================================

var CONFIG = {
    surum: "3.0",
    // Posta
    maxMail: 90,            // kutu basina toplam mail
    maxGovde: 2500,         // mail govdesi karakter siniri
    maxAlici: 6,            // ayni anda en fazla alici
    gonderBekleme: 3000,    // iki gonderim arasi ms
    dakikaLimit: 8,         // 60 sn icinde en fazla gonderim
    kargo: true,            // elindeki esyayi postayla gonderme
    ekMaxKarakter: 6000,    // dosya eki boyutu
    // Dosyalar / cizim
    maxDosya: 150,
    maxGaleri: 30,
    maxUndo: 15,
    tuvalW: 32,
    tuvalH: 20,
    // Haberler
    maxHaber: 60,
    maxKategori: 12,         // en fazla haber kategorisi
    // YONETICILER: haber yazma/silme ve kategori ekleme/silme yetkisi.
    // OP olmak yetmez; yoneticiler sadece buradan veya komutla belirlenir.
    // Ornek: yetkililer: ["OyuncuAdi", "BaskaOyuncu"],
    // Script'e dokunmadan da eklenebilir: yetkiliEkle / yetkiliSil komutlari.
    yetkililer: [],
    // Ekran
    minW: 400, minH: 236,
    maxW: 760, maxH: 470,
    varsayilanEkran: [480, 270]
};

// MC varsayilan fontunun karakter genislikleri (ASCII 32..126, ascii.png'den)
var FONT_W = "42566663555626266666666666225656766666666466666666666666666464663666665662653666666646666665257";

// 32 renkli cizim paleti (indeks -> "0".."v")
var PALET = [
    0xff000000, 0xff1d1f26, 0xff3c414d, 0xff6b7280, 0xffa3aab8, 0xffd6dae2, 0xfff5f7fa, 0xffffffff,
    0xff5b1a1a, 0xffa8282a, 0xffe5484d, 0xffff8a80, 0xff7a3a12, 0xffd9731a, 0xffffa94d, 0xffffd8a8,
    0xff8a6d00, 0xfff5c518, 0xfffff176, 0xff2f6b1f, 0xff4caf50, 0xffa5e887, 0xff0f5156, 0xff1fb5a8,
    0xff7ff0e4, 0xff1b2f7a, 0xff3b6ff0, 0xff8fb4ff, 0xff4a1f7a, 0xff9b5de5, 0xffff5fa2, 0xff8b5a2b
];
var PALET_HARF = "0123456789abcdefghijklmnopqrstuv";

var TEMALAR = [
    { ad: "Gece Mavisi", bg: 0xff0f141c, pan: 0xff161d28, pan2: 0xff1c2533, pan3: 0xff243043, cizgi: 0xff2c3a50,
      yazi: 0xffeef3fb, soluk: 0xff8d9bb0, vurgu: 0xff3d7eea, vurgu2: 0xff8fc1ff, iyi: 0xff3ecf8e, kotu: 0xffef5350, uyari: 0xfff5b83d },
    { ad: "Kizil Ay", bg: 0xff140b0d, pan: 0xff1d1013, pan2: 0xff26151a, pan3: 0xff331c22, cizgi: 0xff47262e,
      yazi: 0xfffbeff1, soluk: 0xffb48d95, vurgu: 0xffc23246, vurgu2: 0xffff9aa8, iyi: 0xff3ecf8e, kotu: 0xffff5a5a, uyari: 0xfff5b83d },
    { ad: "Zumrut", bg: 0xff0a1511, pan: 0xff0f1d18, pan2: 0xff14271f, pan3: 0xff1b3429, cizgi: 0xff234638,
      yazi: 0xffeefbf4, soluk: 0xff86ab98, vurgu: 0xff22a06b, vurgu2: 0xff86efbd, iyi: 0xff4ade80, kotu: 0xffef5350, uyari: 0xfff5b83d },
    { ad: "Ametist", bg: 0xff110d1a, pan: 0xff181224, pan2: 0xff20182f, pan3: 0xff2a203d, cizgi: 0xff3a2c54,
      yazi: 0xfff6f0ff, soluk: 0xffa597c0, vurgu: 0xff8b5cf6, vurgu2: 0xffcdb6ff, iyi: 0xff3ecf8e, kotu: 0xffef5350, uyari: 0xfff5b83d },
    { ad: "Grafit", bg: 0xff111214, pan: 0xff18191c, pan2: 0xff1f2125, pan3: 0xff292c31, cizgi: 0xff363a41,
      yazi: 0xfff2f3f5, soluk: 0xff9a9fa8, vurgu: 0xff5f6b7a, vurgu2: 0xffc9d2de, iyi: 0xff3ecf8e, kotu: 0xffef5350, uyari: 0xfff5b83d },
    { ad: "Okyanus", bg: 0xff07141a, pan: 0xff0b1d25, pan2: 0xff0f2731, pan3: 0xff15333f, cizgi: 0xff1d4554,
      yazi: 0xffeaf9fd, soluk: 0xff84aab7, vurgu: 0xff0ea5c6, vurgu2: 0xff7ee3f5, iyi: 0xff3ecf8e, kotu: 0xffef5350, uyari: 0xfff5b83d },
    { ad: "Gun Batimi", bg: 0xff17100c, pan: 0xff201610, pan2: 0xff2a1d14, pan3: 0xff36261a, cizgi: 0xff4a3322,
      yazi: 0xfffff6ee, soluk: 0xffc0a38c, vurgu: 0xffe8772e, vurgu2: 0xffffc48f, iyi: 0xff3ecf8e, kotu: 0xffef5350, uyari: 0xfff5d33d }
];

var DUVARLAR = [
    { ad: "Nebula", tur: "nebula", a: 0xff070b1c, b: 0xff1a1446, c: 0xff6d5dfc },
    { ad: "Sehir Gecesi", tur: "sehir", a: 0xff060912, b: 0xff1a2440, c: 0xfff5b83d },
    { ad: "Aurora", tur: "aurora", a: 0xff030d10, b: 0xff0b2a2c, c: 0xff3fe0a0 },
    { ad: "Gun Batimi", tur: "batim", a: 0xff2b0f2e, b: 0xffe8772e, c: 0xffffd27a },
    { ad: "Kizil Ay", tur: "ay", a: 0xff0c0306, b: 0xff3a0a12, c: 0xffd63a3a },
    { ad: "Sade", tur: "sade", a: 0xff0e1320, b: 0xff1d2840, c: 0xff3d7eea }
];

// id, ad, mclib ikonu, karo rengi (ust, alt), masaustu glifi
var UYGULAMALAR = [
    { id: "posta", ad: "Posta", ikon: "bubble", r1: 0xff4f8dff, r2: 0xff2456c9, glif: "zarf" },
    { id: "dosya", ad: "Dosyalar", ikon: "folder", r1: 0xfff7b84b, r2: 0xffc77c12, glif: "klasor" },
    { id: "cizim", ad: "Cizim", ikon: "edit", r1: 0xffff6f91, r2: 0xffc2185b, glif: "firca" },
    { id: "galeri", ad: "Galeri", ikon: "image", r1: 0xff4dd0e1, r2: 0xff00838f, glif: "resim" },
    { id: "haber", ad: "Haberler", ikon: "bookmark", r1: 0xff66d17a, r2: 0xff2e7d32, glif: "gazete" },
    { id: "hesap", ad: "Hesap", ikon: "code", r1: 0xffb39ddb, r2: 0xff5e35b1, glif: "hesap" },
    { id: "mayin", ad: "Mayin", ikon: "maze", r1: 0xff90a4ae, r2: 0xff455a64, glif: "mayin" },
    { id: "ayar", ad: "Ayarlar", ikon: "gear", r1: 0xff8d9bb0, r2: 0xff4a5568, glif: "cark" },
    { id: "bilgi", ad: "Sistem", ikon: "processor", r1: 0xffff9e5e, r2: 0xffd84315, glif: "ekran" }
];

// Haber kategorileri sabit degil: yoneticiler Haberler uygulamasindan
// (veya haberKategori komutuyla) ekler/siler. Renkler addan otomatik secilir.
var KATEGORI_RENK = [0xff38bdf8, 0xffef4444, 0xfffbbf24, 0xffa78bfa, 0xff22c55e, 0xfffb7185, 0xff2dd4bf, 0xfff97316, 0xff818cf8, 0xffa3e635];

var POSTA_KLASOR = [
    { id: "gelen", ad: "Gelen", ikon: "download" },
    { id: "yildiz", ad: "Yildizli", ikon: "favorite" },
    { id: "taslak", ad: "Taslaklar", ikon: "edit" },
    { id: "giden", ad: "Giden", ikon: "upload" },
    { id: "arsiv", ad: "Arsiv", ikon: "folder" },
    { id: "cop", ad: "Cop", ikon: "remove" },
    { id: "rehber", ad: "Rehber", ikon: "bubble" }
];

// 12x12 masaustu glifleri ('#' = ana renk, '+' = golge)
var GLIFLER = {
    zarf: ["............", "############", "##........##", "#+#......#+#", "#.+#....#+.#", "#..+#..#+..#",
           "#...+##+...#", "#....++....#", "#..........#", "############", "............", "............"],
    klasor: ["............", "#####.......", "#...#.......", "#...######..", "############", "#++++++++++#",
             "#..........#", "#..........#", "#..........#", "#..........#", "############", "............"],
    firca: ["..........##", ".........###", "........###.", ".......###..", "......###...", ".....###....",
            "....+#+.....", "...###......", "..####......", ".#####......", "####........", "##.........."],
    resim: ["############", "#..........#", "#.++.......#", "#.++.......#", "#......#...#", "#.....###..#",
            "#..#.#####.#", "#.########.#", "#..........#", "############", "............", "............"],
    gazete: ["##########..", "#........#..", "#.######.###", "#........#.#", "#.###.##.#.#", "#.###....#.#",
             "#.###.##.#.#", "#........#.#", "#.######.#.#", "#........#.#", "###########+", "............"],
    hesap: [".##########.", ".#++++++++#.", ".#++++++++#.", ".##########.", ".#.##.##.##.", ".##########.",
            ".#.##.##.##.", ".##########.", ".#.##.##.##.", ".##########.", "............", "............"],
    mayin: [".....#......", "...#.#.#....", "....###.....", "..#######...", "..##+####...", "####+######.",
            "..#######...", "..#######...", "....###.....", "...#.#.#....", ".....#......", "............"],
    cark: [".....##.....", "..#.####.#..", ".##########.", "..###..###..", ".###....###.", "####....####",
           "####....####", ".###....###.", "..###..###..", ".##########.", "..#.####.#..", ".....##....."],
    ekran: ["############", "#++++++++++#", "#+........+#", "#+........+#", "#+........+#", "#+........+#",
            "#++++++++++#", "############", ".....##.....", "...######...", "............", "............"]
};

// =====================================================================
//  GENEL YARDIMCILAR
// =====================================================================
var UID_SAYAC = 0;

function nowMs() {
    try { return Number(java.lang.System.currentTimeMillis()); } catch (e) { return new Date().getTime(); }
}
function pName(p) { try { return String(p.getName()); } catch (e) { return "Oyuncu"; } }
function lk(n) { return String(n === null || n === undefined ? "" : n).toLowerCase(); }
function str(s) { return String(s === null || s === undefined ? "" : s); }
function trim(s) { return str(s).replace(/^\s+|\s+$/g, ""); }
function ikiHane(n) { n = Number(n); return (n < 10 ? "0" : "") + String(n); }
function clamp(v, a, b) { v = Number(v); if (isNaN(v)) v = a; return v < a ? a : (v > b ? b : v); }
function R(v) { return Math.round(v); }
function uid(pr) { UID_SAYAC++; return str(pr || "id") + nowMs().toString(36) + UID_SAYAC.toString(36) + Math.floor(Math.random() * 1296).toString(36); }
function diziMi(a) { return Object.prototype.toString.call(a) === "[object Array]"; }
function kopya(o) { return JSON.parse(JSON.stringify(o)); }

function trAscii(s) {
    s = str(s);
    var m = { 231: "c", 199: "C", 287: "g", 286: "G", 305: "i", 304: "I", 246: "o", 214: "O", 351: "s", 350: "S", 252: "u", 220: "U" };
    var out = "";
    for (var i = 0; i < s.length; i++) { var k = s.charCodeAt(i); out += m[k] ? m[k] : s.charAt(i); }
    return out;
}

// ---------- metin olcumu (gercek MC font genislikleri) ----------
function kw(ch) {
    var k = ch.charCodeAt(0);
    if (k >= 32 && k <= 126) return FONT_W.charCodeAt(k - 32) - 48;
    if (k === 167) return 0;
    return 6;
}
function gen(s) {
    s = str(s);
    var w = 0;
    for (var i = 0; i < s.length; i++) {
        var ch = s.charAt(i);
        if (ch === "§") { i++; continue; }
        w += kw(ch);
    }
    return w;
}
// piksel genisligine sigacak sekilde kisalt
function kes(s, px) {
    s = str(s).replace(/[\r\n\t]+/g, " ");
    if (px <= 0) return "";
    if (gen(s) <= px) return s;
    var w = gen("..");
    var out = "";
    for (var i = 0; i < s.length; i++) {
        var c = kw(s.charAt(i));
        if (w + c > px) break;
        w += c; out += s.charAt(i);
    }
    return out.replace(/\s+$/, "") + "..";
}
// piksel genisligine gore satirlara bol
function sar(metin, px, maxSatir) {
    metin = str(metin).replace(/\r/g, "").replace(/\t/g, "  ");
    var paragraflar = metin.split("\n");
    var out = [];
    for (var i = 0; i < paragraflar.length; i++) {
        var kel = paragraflar[i].split(" ");
        var satir = "", sw = 0;
        for (var k = 0; k < kel.length; k++) {
            var w = kel[k];
            var ww = gen(w);
            while (ww > px) {
                if (satir) { out.push(satir); satir = ""; sw = 0; }
                var parca = "", pw = 0, j = 0;
                for (; j < w.length; j++) { var cw = kw(w.charAt(j)); if (pw + cw > px) break; pw += cw; parca += w.charAt(j); }
                if (!parca) { parca = w.charAt(0); j = 1; }
                out.push(parca); w = w.substring(j); ww = gen(w);
            }
            var ek = (satir ? 4 : 0) + ww;
            if (sw + ek <= px) { satir += (satir ? " " : "") + w; sw += ek; }
            else { out.push(satir); satir = w; sw = ww; }
        }
        out.push(satir);
        if (maxSatir && out.length > maxSatir) break;
    }
    if (maxSatir && out.length > maxSatir) {
        out = out.slice(0, maxSatir);
        out[maxSatir - 1] = kes(out[maxSatir - 1] + " ...", px);
    }
    return out;
}

// ---------- renk ----------
function argb(a, r, g, b) { return (((a & 255) << 24) | ((r & 255) << 16) | ((g & 255) << 8) | (b & 255)) >>> 0; }
function alfa(c, a) { return (((a & 255) << 24) | (c & 0xffffff)) | 0; }
function karis(c1, c2, t) {
    var a1 = (c1 >>> 24) & 255, r1 = (c1 >> 16) & 255, g1 = (c1 >> 8) & 255, b1 = c1 & 255;
    var a2 = (c2 >>> 24) & 255, r2 = (c2 >> 16) & 255, g2 = (c2 >> 8) & 255, b2 = c2 & 255;
    return (((R(a1 + (a2 - a1) * t) & 255) << 24) | ((R(r1 + (r2 - r1) * t) & 255) << 16) |
        ((R(g1 + (g2 - g1) * t) & 255) << 8) | (R(b1 + (b2 - b1) * t) & 255)) | 0;
}
function acik(c, t) { return karis(c, (c & 0xff000000) | 0xffffff, t); }
function koyu(c, t) { return karis(c, (c & 0xff000000) | 0x000000, t); }
function ii(c) { return c | 0; }  // Java int'e guvenli

// ---------- zaman ----------
function tsTarih(ts) {
    try { var d = new Date(Number(ts)); return ikiHane(d.getDate()) + "." + ikiHane(d.getMonth() + 1) + "." + d.getFullYear(); }
    catch (e) { return "--.--.----"; }
}
function tsSaat(ts, s24) {
    try {
        var d = new Date(Number(ts)), h = d.getHours();
        if (s24 === false) { var ap = h >= 12 ? "PM" : "AM"; var hh = h % 12; if (hh === 0) hh = 12; return hh + ":" + ikiHane(d.getMinutes()) + " " + ap; }
        return ikiHane(h) + ":" + ikiHane(d.getMinutes());
    } catch (e) { return "--:--"; }
}
function ayniGun(a, b) {
    var x = new Date(Number(a)), y = new Date(Number(b));
    return x.getFullYear() === y.getFullYear() && x.getMonth() === y.getMonth() && x.getDate() === y.getDate();
}
// liste icin kisa zaman: bugun -> saat, dun -> "Dun", yoksa tarih
function tsKisa(ts, s24) {
    var n = nowMs();
    if (ayniGun(ts, n)) return tsSaat(ts, s24);
    if (ayniGun(ts, n - 86400000)) return "Dun";
    var d = new Date(Number(ts));
    return ikiHane(d.getDate()) + "." + ikiHane(d.getMonth() + 1);
}
function gunAdi(ts) {
    var g = ["Pazar", "Pazartesi", "Sali", "Carsamba", "Persembe", "Cuma", "Cumartesi"];
    try { return g[new Date(Number(ts)).getDay()]; } catch (e) { return ""; }
}
function ayAdi(ts) {
    var a = ["Ocak", "Subat", "Mart", "Nisan", "Mayis", "Haziran", "Temmuz", "Agustos", "Eylul", "Ekim", "Kasim", "Aralik"];
    try { return a[new Date(Number(ts)).getMonth()]; } catch (e) { return ""; }
}
function sureStr(ms) {
    var s = Math.floor(ms / 1000);
    if (s < 60) return "az once";
    if (s < 3600) return Math.floor(s / 60) + " dk once";
    if (s < 86400) return Math.floor(s / 3600) + " saat once";
    return Math.floor(s / 86400) + " gun once";
}
function boyutStr(n) {
    n = Number(n) || 0;
    if (n < 1024) return n + " B";
    return (Math.round(n / 102.4) / 10) + " KB";
}

function kategoriRenk(k) {
    k = str(k);
    if (!k || !kategoriVarMi(k)) return 0xff94a3b8;
    var h = 0;
    for (var i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) % 100003;
    return KATEGORI_RENK[h % KATEGORI_RENK.length];
}
function kategoriDuzelt(k) { return trim(str(k)).replace(/[|:]/g, "").substring(0, 16); }
function uygulama(id) {
    for (var i = 0; i < UYGULAMALAR.length; i++) if (UYGULAMALAR[i].id === id) return UYGULAMALAR[i];
    return null;
}
function temizAd(s, def) {
    s = trim(str(s)).replace(/[\r\n\t]/g, " ").replace(/[\\\/:*?"<>|]/g, "_").replace(/\s+/g, " ");
    if (s.length > 28) s = s.substring(0, 28);
    s = trim(s);
    return s || def || "Yeni";
}


// =====================================================================
//  DEPOLAMA
//  - Kalici: sunucu state'leri (buyuk JSON 12000 karakterlik parcalara bolunur)
//  - Istek onbellegi: ayni tiklama icinde ayni anahtar bir kez parse edilir
//  - Gecici: mappet.get/set (sunucu acik kaldikca, state olayi uretmez)
// =====================================================================
var SUNUCU = null;
var SERVER = null;
var CHUNK = 12000;
var ONB = {};        // istek onbellegi: anahtar -> parse edilmis deger
var YAZILDI = {};    // bu istekte yazilan anahtarlar (istatistik)

function basla(c) {
    ONB = {};
    YAZILDI = {};
    try { SERVER = c.getServer(); SUNUCU = SERVER.getStates(); } catch (e) { SERVER = null; SUNUCU = null; }
}

function getStr(k) {
    try {
        if (!SUNUCU) return "";
        k = String(k);
        var n = 0;
        if (SUNUCU.has(k + "__n")) n = Math.floor(Number(SUNUCU.getNumber(k + "__n")));
        if (n > 0) {
            var s = "";
            for (var i = 0; i < n; i++) s += str(SUNUCU.getString(k + "__" + i));
            return s;
        }
        if (!SUNUCU.has(k)) return "";
        return str(SUNUCU.getString(k));
    } catch (e) { return ""; }
}

function setStr(k, v) {
    try {
        if (!SUNUCU) return;
        k = String(k);
        var s = str(v);
        var eski = 0;
        if (SUNUCU.has(k + "__n")) eski = Math.floor(Number(SUNUCU.getNumber(k + "__n")));
        if (!s) {
            if (SUNUCU.has(k)) SUNUCU.reset(k);
            if (SUNUCU.has(k + "__n")) SUNUCU.reset(k + "__n");
            for (var j = 0; j < eski; j++) SUNUCU.reset(k + "__" + j);
            return;
        }
        if (s.length <= CHUNK && eski === 0) {
            SUNUCU.setString(k, s);
            return;
        }
        if (SUNUCU.has(k)) SUNUCU.reset(k);
        var n = Math.ceil(s.length / CHUNK);
        for (var i = 0; i < n; i++) SUNUCU.setString(k + "__" + i, s.substring(i * CHUNK, (i + 1) * CHUNK));
        SUNUCU.setNumber(k + "__n", n);
        for (var r = n; r < eski; r++) SUNUCU.reset(k + "__" + r);
    } catch (e) {}
}

function yukle(k, def) {
    if (ONB.hasOwnProperty(k)) return ONB[k];
    var v = def;
    try {
        var s = getStr(k);
        if (s) { var p = JSON.parse(s); if (p !== null && p !== undefined) v = p; }
    } catch (e) { v = def; }
    ONB[k] = v;
    return v;
}

function kaydet(k, v) {
    ONB[k] = v;
    YAZILDI[k] = 1;
    try { setStr(k, JSON.stringify(v)); } catch (e) {}
}

function sil(k) {
    delete ONB[k];
    setStr(k, "");
}

// ---------- gecici bellek ----------
function hafizaAl(k, def) {
    try {
        var v = mappet.get(String(k));
        if (v === null || v === undefined) return def;
        return JSON.parse(String(v));
    } catch (e) { return def; }
}
function hafizaYaz(k, v) {
    try { mappet.set(String(k), JSON.stringify(v)); } catch (e) {}
}

// ---------- oyuncu ----------
function oyuncu(c, ad) {
    try { var pl = (SERVER || c.getServer()).getPlayer(String(ad)); return pl ? pl : null; } catch (e) { return null; }
}
function cevrimiciMi(ad) {
    try { return !!SERVER.getPlayer(String(ad)); } catch (e) { return false; }
}
function oyuncuListesi() {
    var out = [];
    try {
        var ps = SERVER.getAllPlayers();
        for (var i = 0; i < ps.size(); i++) out.push(ps.get(i));
    } catch (e) {
        try { var it = SERVER.getAllPlayers().iterator(); while (it.hasNext()) out.push(it.next()); } catch (e2) {}
    }
    return out;
}
function yetkiliMi(p) {
    var ad = lk(pName(p));
    for (var i = 0; i < CONFIG.yetkililer.length; i++) if (lk(CONFIG.yetkililer[i]) === ad) return true;
    var ek = yukle("pc_yetkililer", null);
    if (diziMi(ek)) for (var j = 0; j < ek.length; j++) if (lk(ek[j]) === ad) return true;
    return false;
}
function ses(p, id, vol, pitch) {
    try {
        if (!ayarlarAl(p).ses) return;
        p.playStaticSound(String(id), vol === undefined ? 0.35 : vol, pitch === undefined ? 1.0 : pitch);
    } catch (e) {}
}
function sesZorla(p, id, vol, pitch) {
    try { p.playStaticSound(String(id), vol === undefined ? 0.5 : vol, pitch === undefined ? 1.0 : pitch); } catch (e) {}
}
function aksiyonBar(p, s) { try { p.sendActionBar(String(s)); } catch (e) {} }

// c.getValue ile yonetici komut verisini oku
function arg(c, k, def) {
    try {
        var v = c.getValue(k);
        if (v !== null && v !== undefined && str(v) !== "") return str(v);
    } catch (e) {}
    return def;
}

// =====================================================================
//  AYARLAR
// =====================================================================
function varsayilanAyar() {
    return { tema: 0, duvar: 0, bildirim: true, saat24: true, ses: true, imza: "", oto: false, otoMetin: "",
             engel: [], fav: [], mayinRekor: {}, ilk: true };
}
function ayarlarAl(p) {
    var a = yukle("pc_ayar_" + lk(pName(p)), null);
    if (!a || typeof a !== "object") { a = varsayilanAyar(); ONB["pc_ayar_" + lk(pName(p))] = a; }
    var v = varsayilanAyar();
    for (var k in v) if (v.hasOwnProperty(k) && (a[k] === undefined || a[k] === null || typeof a[k] !== typeof v[k])) a[k] = v[k];
    if (!diziMi(a.engel)) a.engel = [];
    if (!diziMi(a.fav)) a.fav = [];
    if (a.tema < 0 || a.tema >= TEMALAR.length) a.tema = 0;
    if (a.duvar < 0 || a.duvar >= DUVARLAR.length) a.duvar = 0;
    return a;
}
function ayarYaz(p, a) { kaydet("pc_ayar_" + lk(pName(p)), a); }
function engelliMi(ayar, lad) {
    for (var i = 0; i < ayar.engel.length; i++) if (ayar.engel[i] === lad) return true;
    return false;
}
function favoriMi(ayar, lad) {
    for (var i = 0; i < ayar.fav.length; i++) if (ayar.fav[i] === lad) return true;
    return false;
}

// =====================================================================
//  REHBER (sunucudaki bilinen oyuncular)  pc_rehber = { lad: [Ad, sonGorulme] }
// =====================================================================
function rehberAl() {
    var r = yukle("pc_rehber", null);
    if (!r || typeof r !== "object" || diziMi(r)) { r = {}; ONB["pc_rehber"] = r; }
    return r;
}
function rehbereEkle(p) {
    var r = rehberAl();
    var ad = pName(p), l = lk(ad);
    var e = r[l];
    var n = nowMs();
    // ayni oturumda tekrar tekrar yazmamak icin 10 dk esigi
    if (e && e[0] === ad && n - Number(e[1]) < 600000) return;
    r[l] = [ad, n];
    kaydet("pc_rehber", r);
}
function rehberAd(lad) {
    var e = rehberAl()[lk(lad)];
    return e ? e[0] : null;
}
function rehberListe() {
    var r = rehberAl(), out = [];
    for (var k in r) if (r.hasOwnProperty(k)) out.push({ l: k, ad: r[k][0], son: Number(r[k][1]) || 0 });
    return out;
}
// en yakin isim onerisi (onek, sonra icerir, sonra harf farki)
function isimOner(q) {
    q = lk(trim(q));
    if (!q) return null;
    var liste = rehberListe(), en = null, puan = 999;
    for (var i = 0; i < liste.length; i++) {
        var l = liste[i].l, s;
        if (l.indexOf(q) === 0) s = 0;
        else if (l.indexOf(q) > 0) s = 1;
        else s = 2 + duzenlemeMesafe(l, q);
        if (s < puan) { puan = s; en = liste[i].ad; }
    }
    return puan <= 4 ? en : null;
}
function duzenlemeMesafe(a, b) {
    if (Math.abs(a.length - b.length) > 3) return 9;
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) { d.push([i]); }
    for (j = 1; j <= b.length; j++) d[0][j] = j;
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++)
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
    return d[a.length][b.length];
}

// =====================================================================
//  DOSYALAR
// =====================================================================
function varsayilanDosyalar(ad) {
    var n = nowMs();
    return [
        { id: "dir_belgeler", tur: "folder", ad: "Belgeler", parent: "", icerik: "", ts: n - 7000 },
        { id: "dir_resimler", tur: "folder", ad: "Resimler", parent: "", icerik: "", ts: n - 6000 },
        { id: "dir_indir", tur: "folder", ad: "Indirilenler", parent: "", icerik: "", ts: n - 5500 },
        { id: "dir_sistem", tur: "folder", ad: "Sistem", parent: "", icerik: "", ts: n - 5000 },
        { id: "txt_hosgeldin", tur: "txt", ad: "beni_oku.txt", parent: "", ts: n - 4000,
          icerik: "AthenaOS 3'e hos geldin, " + ad + "!\n\nPosta ile oyunculara mail, dosya eki ve esya (kargo) gonderebilirsin.\nDosyalar'da belge yaz, Cizim'de resim yap, Galeri'den paylas.\n\nIpucu: Sag tik masaustunde hizli menuyu acar." },
        { id: "txt_sistem", tur: "txt", ad: "surum.txt", parent: "dir_sistem", ts: n - 1000,
          icerik: "AthenaOS " + CONFIG.surum + "\nMappet 1.12.2 / Nashorn" }
    ];
}
function dosyalarAl(p) {
    var k = "pc_files_" + lk(pName(p));
    var arr = yukle(k, null);
    if (!diziMi(arr)) { arr = varsayilanDosyalar(pName(p)); kaydet(k, arr); return arr; }
    if (!ONB[k + "#n"]) {
        ONB[k + "#n"] = 1;
        var deg = false, temiz = [];
        for (var i = 0; i < arr.length; i++) {
            var f = arr[i];
            if (!f || typeof f !== "object") { deg = true; continue; }
            if (!f.id) { f.id = uid("f"); deg = true; }
            if (f.tur === "klasor") { f.tur = "folder"; deg = true; }
            if (f.tur !== "folder" && f.tur !== "txt" && f.tur !== "belge" && f.tur !== "cizim") { f.tur = "txt"; deg = true; }
            if (!f.ad) { f.ad = f.tur === "folder" ? "Klasor" : "dosya.txt"; deg = true; }
            if (f.parent === null || f.parent === undefined) { f.parent = ""; deg = true; }
            if (f.icerik === null || f.icerik === undefined) { f.icerik = ""; deg = true; }
            if (typeof f.ts !== "number") { f.ts = nowMs() - i * 1000; deg = true; }
            // eski surumden kalan sistem dosyalari guncel metinle yenilenir
            if ((f.id === "txt_hosgeldin" || f.id === "txt_sistem") && f.icerik.indexOf("AthenaOS") < 0 &&
                (f.icerik.indexOf("3'e hos geldin, ") > 0 || f.icerik.indexOf("Mappet 1.12.2 / Nashorn") > 0)) {
                var vd = varsayilanDosyalar(pName(p));
                for (var v = 0; v < vd.length; v++) if (vd[v].id === f.id) f.icerik = vd[v].icerik;
                deg = true;
            }
            // kaldirilan hazir dosyalar (oyuncu degistirmediyse silinir)
            if (f.id === "txt_notlar" && f.icerik === "Yapilacaklar:\n- Belediyeye kayit\n- Limanda bulusma (aksam)\n- Bankaya ugra") { deg = true; continue; }
            if (f.id === "belge_kimlik" && /^RP KIMLIK KAYDI\n\nAd: [^\n]*\nMeslek: -\nSehir: -\nTelefon: -$/.test(f.icerik)) { deg = true; continue; }
            temiz.push(f);
        }
        if (deg) { arr = temiz; kaydet(k, arr); }
    }
    return arr;
}
function dosyalarYaz(p, arr) { kaydet("pc_files_" + lk(pName(p)), arr); }
function dosyaBul(arr, id) {
    if (!id) return null;
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return null;
}
function dosyaIdx(arr, id) {
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return i;
    return -1;
}
function dosyaCocuklar(arr, parent) {
    var out = [];
    for (var i = 0; i < arr.length; i++) if (str(arr[i].parent) === str(parent)) out.push(arr[i]);
    return dosyaSirala(out);
}
function dosyaSirala(out) {
    out.sort(function (a, b) {
        var af = a.tur === "folder" ? 0 : 1, bf = b.tur === "folder" ? 0 : 1;
        if (af !== bf) return af - bf;
        return lk(a.ad) < lk(b.ad) ? -1 : (lk(a.ad) > lk(b.ad) ? 1 : 0);
    });
    return out;
}
function dosyaYol(arr, id) {
    var yol = [], cur = id, guard = 0;
    while (cur && guard++ < 30) { var f = dosyaBul(arr, cur); if (!f) break; yol.unshift(f); cur = f.parent; }
    return yol;
}
function dosyaYolStr(arr, id) {
    var y = dosyaYol(arr, id), s = "/";
    for (var i = 0; i < y.length; i++) s += (i ? "/" : "") + y[i].ad;
    return s;
}
function dosyaSilRek(arr, id) {
    var silinecek = {}; silinecek[id] = 1;
    var deg = true, guard = 0;
    while (deg && guard++ < 40) {
        deg = false;
        for (var i = 0; i < arr.length; i++)
            if (silinecek[arr[i].parent] && !silinecek[arr[i].id]) { silinecek[arr[i].id] = 1; deg = true; }
    }
    var kalan = [], n = 0;
    for (var j = 0; j < arr.length; j++) { if (silinecek[arr[j].id]) n++; else kalan.push(arr[j]); }
    return { kalan: kalan, sayi: n };
}
function klasorBulAd(arr, ad) {
    for (var i = 0; i < arr.length; i++) if (arr[i].tur === "folder" && !arr[i].parent && lk(arr[i].ad) === lk(ad)) return arr[i];
    return null;
}
function klasorGarantile(arr, ad) {
    var f = klasorBulAd(arr, ad);
    if (f) return f.id;
    var nf = { id: uid("dir"), tur: "folder", ad: ad, parent: "", icerik: "", ts: nowMs() };
    arr.push(nf);
    return nf.id;
}
function dosyaAdBenzersiz(arr, parent, ad, haricId) {
    var kok = ad, uz = "";
    var nokta = ad.lastIndexOf(".");
    if (nokta > 0) { kok = ad.substring(0, nokta); uz = ad.substring(nokta); }
    var aday = ad, s = 2;
    while (s < 60) {
        var var1 = false;
        for (var i = 0; i < arr.length; i++) {
            if (haricId && arr[i].id === haricId) continue;
            if (str(arr[i].parent) === str(parent) && lk(arr[i].ad) === lk(aday)) { var1 = true; break; }
        }
        if (!var1) return aday;
        aday = kok + " (" + s + ")" + uz;
        s++;
    }
    return kok + "_" + nowMs().toString(36) + uz;
}
function dosyaTurAd(t) { return t === "folder" ? "Klasor" : (t === "belge" ? "Belge" : (t === "cizim" ? "Cizim" : "Metin")); }
function dosyaTurRenk(t) { return t === "folder" ? 0xfff5b83d : (t === "belge" ? 0xff38bdf8 : (t === "cizim" ? 0xffff6f91 : 0xff4ade80)); }
function dosyaTurIkon(t) { return t === "folder" ? "folder" : (t === "cizim" ? "image" : "file"); }
function dosyaBoyut(f) { return f && f.tur !== "folder" ? str(f.icerik).length : 0; }

// =====================================================================
//  CIZIM VERISI  (kompakt: her piksel PALET_HARF'ten bir karakter)
// =====================================================================
function bosPx(w, h) {
    var s = "", n = w * h;
    for (var i = 0; i < n; i++) s += "7";
    return s;
}
function enYakinPalet(c) {
    c = c >>> 0;
    var r = (c >> 16) & 255, g = (c >> 8) & 255, b = c & 255, en = 7, ed = 1e9;
    for (var i = 0; i < PALET.length; i++) {
        var q = PALET[i] >>> 0;
        var dr = r - ((q >> 16) & 255), dg = g - ((q >> 8) & 255), db = b - (q & 255);
        var d = dr * dr * 3 + dg * dg * 4 + db * db * 2;
        if (d < ed) { ed = d; en = i; }
    }
    return en;
}
// v2 grid (ARGB dizileri) -> kompakt
function griddenPx(grid, w, h) {
    var s = "";
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
        var v = (grid && grid[y] && grid[y][x] !== undefined) ? grid[y][x] : 0xffffffff;
        s += PALET_HARF.charAt(enYakinPalet(v));
    }
    return s;
}
function tuvalAl(p) {
    var l = lk(pName(p)), k = "pc_tuval_" + l;
    var t = yukle(k, null);
    var W = CONFIG.tuvalW, H = CONFIG.tuvalH;
    if (!t || typeof t.px !== "string" || t.px.length !== W * H) {
        var eski = yukle("pc_paint_" + l, null);
        t = { px: diziMi(eski) ? griddenPx(eski, W, H) : bosPx(W, H) };
        ONB[k] = t;
    }
    return t;
}
function tuvalYaz(p, t) { kaydet("pc_tuval_" + lk(pName(p)), t); }

function galeriAl(p) {
    var k = "pc_gallery_" + lk(pName(p));
    var arr = yukle(k, null);
    if (!diziMi(arr)) { arr = []; ONB[k] = arr; return arr; }
    var deg = false;
    for (var i = 0; i < arr.length; i++) {
        var g = arr[i];
        if (!g || typeof g !== "object") { arr.splice(i, 1); i--; deg = true; continue; }
        if (typeof g.px !== "string") { g.px = griddenPx(g.grid, CONFIG.tuvalW, CONFIG.tuvalH); delete g.grid; deg = true; }
        if (!g.id) { g.id = uid("img"); deg = true; }
        if (!g.ad) { g.ad = "Cizim " + (i + 1); deg = true; }
        if (typeof g.ts !== "number") { g.ts = nowMs() - i * 1000; deg = true; }
    }
    if (deg) kaydet(k, arr);
    return arr;
}
function galeriYaz(p, arr) { kaydet("pc_gallery_" + lk(pName(p)), arr); }
function galeriBul(arr, id) {
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return null;
}
function galeriAdBenzersiz(arr, ad, haric) {
    var aday = ad, s = 2;
    while (s < 60) {
        var v = false;
        for (var i = 0; i < arr.length; i++) if (arr[i].id !== haric && lk(arr[i].ad) === lk(aday)) { v = true; break; }
        if (!v) return aday;
        aday = ad + " (" + s + ")"; s++;
    }
    return ad + " " + nowMs().toString(36);
}
function pxDolu(px) { return /[^7]/.test(px); }

// =====================================================================
//  HABERLER (global)
// =====================================================================
function haberleriAl() {
    var arr = yukle("pc_news_global", null);
    if (!diziMi(arr)) return [];
    var goc = false;
    // eski surumun ornek haberleri (n_1..n_5) kaldirildi: haber akisi bos baslar
    var temiz = [];
    for (var o = 0; o < arr.length; o++) { if (arr[o] && /^n_[1-5]$/.test(str(arr[o].id))) goc = true; else temiz.push(arr[o]); }
    arr = temiz;
    for (var i = 0; i < arr.length; i++) {
        var h = arr[i];
        if (!h.id) h.id = "n_old_" + i;
        h.kategori = kategoriDuzelt(h.kategori);
        if (typeof h.ts !== "number") h.ts = nowMs() - i * 60000;
        if (!h.baslik) h.baslik = "Sunucu Haberi";
        if (h.detay === undefined || h.detay === null) h.detay = "";
    }
    if (goc) kaydet("pc_news_global", arr);
    return arr;
}
function okunanHaberler(p) {
    var a = yukle("pc_news_okunan_" + lk(pName(p)), null);
    return diziMi(a) ? a : [];
}
function okunmamisHaber(p) {
    var arr = haberleriAl(), a = okunanHaberler(p), m = {}, n = 0;
    for (var i = 0; i < a.length; i++) m[a[i]] = 1;
    for (var j = 0; j < arr.length; j++) if (!m[arr[j].id]) n++;
    return n;
}
function haberOkundu(p, id) {
    var a = okunanHaberler(p);
    for (var i = 0; i < a.length; i++) if (a[i] === id) return;
    a.push(id);
    while (a.length > 150) a.shift();
    kaydet("pc_news_okunan_" + lk(pName(p)), a);
}
function haberTumu(p) {
    var arr = haberleriAl(), a = [];
    for (var j = 0; j < arr.length; j++) a.push(arr[j].id);
    kaydet("pc_news_okunan_" + lk(pName(p)), a);
}

// ---------------------------------------------------------------- haber kategorileri
function kategoriler() {
    var k = "pc_haber_kat";
    if (ONB.hasOwnProperty(k + "#k")) return ONB[k + "#k"];
    var a = yukle(k, null);
    if (!diziMi(a)) a = [];
    ONB[k + "#k"] = a;
    return a;
}
function kategoriVarMi(ad) {
    var a = kategoriler(), l = lk(ad);
    for (var i = 0; i < a.length; i++) if (lk(a[i]) === l) return a[i];
    return "";
}
// sonuc: { ok, ad } veya { hata }
function kategoriEkle(ad) {
    ad = kategoriDuzelt(ad);
    if (!ad) return { hata: "Kategori adi bos olamaz." };
    if (lk(ad) === "tumu") return { hata: "Bu ad kullanilamaz." };
    var var0 = kategoriVarMi(ad);
    if (var0) return { ok: true, ad: var0, vardi: true };
    var a = kategoriler().slice();
    if (a.length >= CONFIG.maxKategori) return { hata: "En fazla " + CONFIG.maxKategori + " kategori olabilir." };
    a.push(ad);
    kaydet("pc_haber_kat", a);
    ONB["pc_haber_kat#k"] = a;
    return { ok: true, ad: ad };
}
function kategoriSil(ad) {
    var a = kategoriler(), out = [], l = lk(ad), n = 0;
    for (var i = 0; i < a.length; i++) { if (lk(a[i]) === l) n++; else out.push(a[i]); }
    if (!n) return false;
    kaydet("pc_haber_kat", out);
    ONB["pc_haber_kat#k"] = out;
    return true;
}

// =====================================================================
//  POSTA VERISI
//  pc_mail_<ad> = [ { id, kim, kimL, kime, konu, icerik, ts, okundu, kutu,
//                     yildiz, onem, ref, alindi{}, ek{}, kargo{}, sys } ]
//  kutu: gelen | giden | taslak | arsiv | cop
// =====================================================================
var KUTULAR = { gelen: 1, giden: 1, taslak: 1, arsiv: 1, cop: 1 };

function kutuAl(lad) {
    lad = lk(lad);
    var k = "pc_mail_" + lad;
    var arr = yukle(k, null);
    if (!diziMi(arr)) { arr = []; ONB[k] = arr; return arr; }
    if (!ONB[k + "#n"]) {
        ONB[k + "#n"] = 1;
        var deg = false;
        for (var i = 0; i < arr.length; i++) {
            var m = arr[i];
            if (!m || typeof m !== "object") { arr.splice(i, 1); i--; deg = true; continue; }
            if (!m.id) { m.id = uid("m"); deg = true; }
            if (!KUTULAR[m.kutu]) { m.kutu = "gelen"; deg = true; }
            if (typeof m.ts !== "number") { m.ts = nowMs() - i * 60000; deg = true; }
            if (!m.kim) { m.kim = "Sistem"; deg = true; }
            if (m.kimL === undefined) { m.kimL = lk(m.kim); deg = true; }
            if (m.konu === undefined || m.konu === null) { m.konu = ""; deg = true; }
            if (m.icerik === undefined || m.icerik === null) { m.icerik = ""; deg = true; }
            if (typeof m.okundu !== "boolean") { m.okundu = m.kutu !== "gelen"; deg = true; }
            if (m.kime === undefined) { m.kime = ""; deg = true; }
        }
        if (deg) kaydet(k, arr);
    }
    return arr;
}
function kutuYaz(lad, arr) { kaydet("pc_mail_" + lk(lad), arr); }
function benimKutu(p) { return kutuAl(pName(p)); }

function mailBul(arr, id) {
    if (!id) return null;
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return null;
}
function mailIdx(arr, id) {
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return i;
    return -1;
}

function hosgeldinPostasi(p) {
    return {
        id: "mail_hosgeldin", kim: "AthenaOS", kimL: "athenaos", kime: pName(p), ts: nowMs(), okundu: false, kutu: "gelen",
        yildiz: true, sys: true, konu: "AthenaOS 3'e hos geldin",
        icerik: "Kisisel bilgisayarin hazir!\n\nYENI POSTA OZELLIKLERI\n- Birden fazla aliciya yaz: Ali, Veli\n" +
            "- Dosya eki: belge veya cizimlerini gonder\n- Kargo: elindeki esyayi postayla yolla\n" +
            "- Okundu bilgisi: Giden kutusunda tik isareti\n- Rehber: oyunculari bul, favorile, engelle\n" +
            "- Otomatik yanit ve imza: Ayarlar > Posta\n\nIyi rol yapmalar!"
    };
}
function kutuHazirla(p) {
    var l = lk(pName(p));
    if (getStr("pc_mail_" + l)) {
        // eski surumden kalan karsilama postasi guncel adla yenilenir
        var kutu = kutuAl(l), i = mailIdx(kutu, "mail_hosgeldin");
        if (i >= 0 && kutu[i].kimL !== "athenaos") {
            var y = hosgeldinPostasi(p), e = kutu[i];
            y.ts = e.ts; y.okundu = e.okundu; y.kutu = e.kutu; y.yildiz = e.yildiz;
            kutu[i] = y;
            kutuYaz(l, kutu);
        }
        return;
    }
    kutuYaz(l, [hosgeldinPostasi(p)]);
}

// gecerli, silinmemesi gereken (talep edilmemis kargo) mail
function korunmali(m) { return m.kargo && !m.kargo.alindi && !m.kargo.iade; }

function yerAc(arr, max) {
    max = max || CONFIG.maxMail;
    var guard = 0;
    while (arr.length >= max && guard++ < 50) {
        var idx = -1, i;
        for (i = arr.length - 1; i >= 0 && idx < 0; i--) if (arr[i].kutu === "cop" && !korunmali(arr[i])) idx = i;
        for (i = arr.length - 1; i >= 0 && idx < 0; i--) if (arr[i].okundu && !arr[i].yildiz && arr[i].kutu !== "taslak" && !korunmali(arr[i])) idx = i;
        for (i = arr.length - 1; i >= 0 && idx < 0; i--) if (!korunmali(arr[i]) && arr[i].kutu !== "taslak") idx = i;
        if (idx < 0) return false;
        arr.splice(idx, 1);
    }
    return arr.length < max;
}

function okunmamisSay(p) {
    var arr = benimKutu(p), n = 0;
    for (var i = 0; i < arr.length; i++) if (arr[i].kutu === "gelen" && !arr[i].okundu) n++;
    return n;
}

function klasorSay(arr, kl) {
    var n = 0, i;
    if (kl === "gelen") { for (i = 0; i < arr.length; i++) if (arr[i].kutu === "gelen" && !arr[i].okundu) n++; return n; }
    if (kl === "yildiz") { for (i = 0; i < arr.length; i++) if (arr[i].yildiz && arr[i].kutu !== "cop") n++; return n; }
    for (i = 0; i < arr.length; i++) if (arr[i].kutu === kl) n++;
    return n;
}

function mailListe(arr, kl, ara, sadeceOkunmamis) {
    var out = [], q = lk(trAscii(trim(ara)));
    for (var i = 0; i < arr.length; i++) {
        var m = arr[i];
        if (kl === "yildiz") { if (!m.yildiz || m.kutu === "cop") continue; }
        else if (m.kutu !== kl) continue;
        if (sadeceOkunmamis && m.okundu) continue;
        if (q) {
            var hay = lk(trAscii(m.kim + " " + m.kime + " " + m.konu + " " + m.icerik));
            if (hay.indexOf(q) < 0) continue;
        }
        out.push(m);
    }
    out.sort(function (a, b) { return b.ts - a.ts; });
    return out;
}

function aliciCoz(s) {
    var par = str(s).split(/[,;\s]+/), out = [], gor = {};
    for (var i = 0; i < par.length; i++) {
        var a = trim(par[i]).replace(/^@/, "");
        if (!a || gor[lk(a)]) continue;
        gor[lk(a)] = 1;
        out.push(a);
    }
    return out;
}

// gonderim siniri (bellekte)
function hizSiniri(p) {
    var k = "pcrl_" + lk(pName(p));
    var a = hafizaAl(k, []), n = nowMs(), yeni = [];
    for (var i = 0; i < a.length; i++) if (n - a[i] < 60000) yeni.push(a[i]);
    if (yeni.length && n - yeni[yeni.length - 1] < CONFIG.gonderBekleme)
        return "Biraz bekle (" + Math.ceil((CONFIG.gonderBekleme - (n - yeni[yeni.length - 1])) / 1000) + " sn).";
    if (yeni.length >= CONFIG.dakikaLimit) return "Cok hizli gonderiyorsun. 1 dakika bekle.";
    yeni.push(n);
    hafizaYaz(k, yeni);
    return "";
}

function ekOlustur(p, ekId) {
    if (!ekId) return null;
    if (ekId.indexOf("g:") === 0) {
        var g = galeriBul(galeriAl(p), ekId.substring(2));
        if (!g) return null;
        return { tur: "cizim", ad: g.ad, px: g.px };
    }
    var f = dosyaBul(dosyalarAl(p), ekId);
    if (!f || f.tur === "folder") return null;
    if (f.tur === "cizim") {
        var g2 = galeriBul(galeriAl(p), f.galeriId);
        return g2 ? { tur: "cizim", ad: g2.ad, px: g2.px } : null;
    }
    return { tur: f.tur, ad: f.ad, icerik: str(f.icerik).substring(0, CONFIG.ekMaxKarakter) };
}
function ekAd(ekId, p) {
    var e = ekOlustur(p, ekId);
    return e ? e.ad : "";
}

// el esyasini kargoya cevir (gonderim aninda)
function kargoAl(p) {
    try {
        var st = p.getMainItem();
        if (!st || st.isEmpty()) return null;
        var k = {
            nbt: String(st.serialize().stringify()),
            ad: str(st.getDisplayName()),
            adet: Number(st.getCount()),
            alindi: false
        };
        p.setMainItem(mappet.createItem("minecraft:air"));
        return k;
    } catch (e) { return null; }
}
function kargoVer(p, k) {
    try {
        var st = mappet.createItem(mappet.createCompound(k.nbt));
        if (!st || st.isEmpty()) return false;
        p.giveItem(st, true, true);
        return true;
    } catch (e) { return false; }
}
function eldekiEsya(p) {
    try {
        var st = p.getMainItem();
        if (!st || st.isEmpty()) return "";
        return str(st.getDisplayName()) + " x" + st.getCount();
    } catch (e) { return ""; }
}

// t = { kime, konu, icerik, ekId, kargo(bool), taslakId, onem }
function postaGonder(c, p, t) {
    var ayar = ayarlarAl(p);
    var benAd = pName(p), ben = lk(benAd);
    var alicilar = aliciCoz(t.kime);
    var konu = trim(t.konu).substring(0, 60);
    var icerik = str(t.icerik).replace(/\r/g, "");
    if (!alicilar.length) return { hata: "Alici yaz (birden fazlaysa virgulle ayir)." };
    if (alicilar.length > CONFIG.maxAlici) return { hata: "En fazla " + CONFIG.maxAlici + " alici." };
    if (!trim(icerik) && !t.ekId && !t.kargo) return { hata: "Mesaj bos olamaz." };
    if (icerik.length > CONFIG.maxGovde) return { hata: "Mesaj cok uzun (" + icerik.length + "/" + CONFIG.maxGovde + ")." };
    if (t.kargo && !CONFIG.kargo) return { hata: "Kargo bu sunucuda kapali." };
    if (t.kargo && alicilar.length !== 1) return { hata: "Kargo sadece tek aliciya gonderilebilir." };

    var hedefler = [];
    for (var i = 0; i < alicilar.length; i++) {
        var gad = rehberAd(alicilar[i]);
        if (!gad) {
            var on = isimOner(alicilar[i]);
            return { hata: "'" + alicilar[i] + "' bulunamadi." + (on ? " " + on + " mi?" : ""), oneri: on, yanlis: alicilar[i] };
        }
        hedefler.push(gad);
    }
    var ek = null;
    if (t.ekId) {
        ek = ekOlustur(p, t.ekId);
        if (!ek) return { hata: "Ek dosyasi bulunamadi." };
    }
    if (t.kargo && !eldekiEsya(p)) return { hata: "Kargo icin elinde bir esya tut." };
    var hiz = hizSiniri(p);
    if (hiz) return { hata: hiz };

    var kargo = null;
    if (t.kargo) {
        kargo = kargoAl(p);
        if (!kargo) return { hata: "Esya alinamadi." };
    }

    if (ayar.imza && trim(ayar.imza)) icerik += "\n\n-- \n" + trim(ayar.imza);
    var n = nowMs();
    var gidenId = uid("m");
    var kimeStr = hedefler.join(", ");
    var ulasan = [], hatalar = [];

    for (var h = 0; h < hedefler.length; h++) {
        var had = hedefler[h], hl = lk(had);
        var hAyar = (hl === ben) ? ayar : (yukle("pc_ayar_" + hl, null) || {});
        if (diziMi(hAyar.engel) && engelliMi(hAyar, ben)) { hatalar.push(had + " seni engellemis"); continue; }
        var kutu = kutuAl(hl);
        if (!yerAc(kutu)) { hatalar.push(had + " kutusu dolu"); continue; }
        var m = { id: uid("m"), kim: benAd, kimL: ben, kime: kimeStr, konu: konu || "(Konusuz)", icerik: icerik, ts: n,
                  okundu: false, kutu: "gelen", yildiz: false, ref: gidenId };
        if (t.onem) m.onem = true;
        if (ek) m.ek = ek;
        if (kargo) m.kargo = kargo;
        kutu.unshift(m);
        kutuYaz(hl, kutu);
        ulasan.push(had);
        if (hl !== ben) {
            postaBildir(c, had, benAd, m.konu, !!kargo);
            otoYanit(c, hl, had, hAyar, benAd, m.konu);
        }
    }

    if (!ulasan.length) {
        if (kargo) kargoVer(p, kargo);
        return { hata: hatalar.join(", ") || "Gonderilemedi." };
    }

    var benim = benimKutu(p);
    if (t.taslakId) { var ti = mailIdx(benim, t.taslakId); if (ti >= 0) benim.splice(ti, 1); }
    yerAc(benim);
    var g = { id: gidenId, kim: benAd, kimL: ben, kime: ulasan.join(", "), konu: konu || "(Konusuz)", icerik: icerik, ts: n,
              okundu: true, kutu: "giden", yildiz: false, alindi: {} };
    if (t.onem) g.onem = true;
    if (ek) g.ek = ek;
    if (kargo) g.kargo = { ad: kargo.ad, adet: kargo.adet, alindi: false, giden: true };
    benim.unshift(g);
    kutuYaz(ben, benim);
    return { ok: true, n: ulasan.length, uyari: hatalar.length ? hatalar.join(", ") : "" };
}

// sistemden (yonetici/oto yanit/iade) posta
function sistemPostasi(c, hedefAd, kim, konu, icerik, ekstra) {
    var hl = lk(hedefAd);
    var kutu = kutuAl(hl);
    if (!yerAc(kutu)) return false;
    var m = { id: uid("m"), kim: kim, kimL: lk(kim), kime: hedefAd, konu: konu, icerik: icerik, ts: nowMs(),
              okundu: false, kutu: "gelen", yildiz: false, sys: true };
    if (ekstra) for (var k in ekstra) if (ekstra.hasOwnProperty(k)) m[k] = ekstra[k];
    kutu.unshift(m);
    kutuYaz(hl, kutu);
    postaBildir(c, hedefAd, kim, konu, !!m.kargo);
    return true;
}

function otoYanit(c, hl, had, hAyar, gonderen, konu) {
    try {
        if (!hAyar || !hAyar.oto || !trim(hAyar.otoMetin)) return;
        var k = "pcoto_" + hl + "_" + lk(gonderen);
        var son = hafizaAl(k, 0);
        if (nowMs() - son < 6 * 3600000) return;
        hafizaYaz(k, nowMs());
        var kutu = kutuAl(gonderen);
        if (!yerAc(kutu)) return;
        kutu.unshift({ id: uid("m"), kim: had, kimL: hl, kime: gonderen, konu: "Otomatik yanit: " + konu,
                       icerik: trim(hAyar.otoMetin), ts: nowMs() + 1, okundu: false, kutu: "gelen", yildiz: false, oto: true });
        kutuYaz(gonderen, kutu);
    } catch (e) {}
}

// alici maili actiginda gonderenin "giden" kopyasina okundu bilgisi yaz
function okunduBildir(m, okuyanL) {
    try {
        if (!m.ref || m.sys || m.oto || !m.kimL || m.kimL === okuyanL) return;
        var kutu = kutuAl(m.kimL);
        var g = mailBul(kutu, m.ref);
        if (!g) return;
        if (!g.alindi || typeof g.alindi !== "object") g.alindi = {};
        if (g.alindi[okuyanL]) return;
        g.alindi[okuyanL] = nowMs();
        kutuYaz(m.kimL, kutu);
    } catch (e) {}
}
function kargoTeslimBildir(m, alanL) {
    try {
        if (!m.ref || !m.kimL) return;
        var kutu = kutuAl(m.kimL);
        var g = mailBul(kutu, m.ref);
        if (!g || !g.kargo) return;
        g.kargo.alindi = true;
        g.kargo.alan = alanL;
        kutuYaz(m.kimL, kutu);
    } catch (e) {}
}
function alindiSay(m) {
    if (!m.alindi || typeof m.alindi !== "object") return 0;
    var n = 0;
    for (var k in m.alindi) if (m.alindi.hasOwnProperty(k)) n++;
    return n;
}
function aliciSay(m) { return aliciCoz(m.kime).length || 1; }

// =====================================================================
//  CIZIM CEKIRDEGI
//  Her katman bir graphics bileseni. Cizerken tiklama alanlari (hit) de
//  kaydedilir; tiklamada cizim tekrar calistirilmaz, kayitli alanlara bakilir.
// =====================================================================
function Katman(comp) {
    this.g = comp;
    this.hits = [];
    this.tbs = [];
    this.n = 0;
}
var K = Katman.prototype;
// panel sinirina kirp (graphics bileseni kendisi kirpmaz)
K.kirp = function (a) {
    if (!this.W) return a;
    var x = a[0], y = a[1], w = a[2], h = a[3];
    if (x < 0) { w += x; x = 0; }
    if (y < 0) { h += y; y = 0; }
    if (x + w > this.W) w = this.W - x;
    if (y + h > this.H) h = this.H - y;
    return [x, y, w, h];
};
K.r = function (x, y, w, h, c) {
    if (w <= 0 || h <= 0) return null;
    if (this.W && (x < 0 || y < 0 || x + w > this.W || y + h > this.H)) { var k = this.kirp([x, y, w, h]); x = k[0]; y = k[1]; w = k[2]; h = k[3]; if (w <= 0 || h <= 0) return null; }
    this.n++;
    return this.g ? this.g.rect(R(x), R(y), R(w), R(h), ii(c)) : null;
};
K.gr = function (x, y, w, h, c1, c2, yatay) {
    if (w <= 0 || h <= 0) return null;
    if (this.W && (x < 0 || y < 0 || x + w > this.W || y + h > this.H)) { var k = this.kirp([x, y, w, h]); x = k[0]; y = k[1]; w = k[2]; h = k[3]; if (w <= 0 || h <= 0) return null; }
    this.n++;
    return this.g ? this.g.gradient(R(x), R(y), R(w), R(h), ii(c1), ii(c2), !!yatay) : null;
};
K.t = function (s, x, y, c, ax) {
    s = str(s);
    if (!s) return null;
    this.n++;
    return this.g ? this.g.text(s, R(x), R(y), ii(c), ax || 0, 0) : null;
};
// genislige gore kisaltilmis metin
K.tk = function (s, x, y, px, c, ax) { return this.t(kes(s, px), x, y, c, ax); };
K.i = function (ad, x, y, c) {
    this.n++;
    return this.g ? this.g.icon(String(ad), R(x), R(y), ii(c === undefined ? 0xffffffff : c), 0.5, 0.5) : null;
};
K.hov = function (x, y, w, h, c) {
    if (w <= 0 || h <= 0 || !this.g) return;
    this.n++;
    try { this.g.rect(R(x), R(y), R(w), R(h), ii(c === undefined ? 0x1effffff : c)).hoverOnly(); } catch (e) {}
};
K.hit = function (x, y, w, h, act) { if (act) this.hits.push([R(x), R(y), R(w), R(h), String(act)]); };
K.sh = function (x, y, w, h, off) {
    this.n++;
    if (this.g) { try { this.g.shadow(R(x), R(y), R(w), R(h), ii(0x88000000), 0, off || 6); } catch (e) {} }
};
// yuvarlak koseli dikdortgen (1px yaricap)
K.yr = function (x, y, w, h, c) {
    if (w < 3 || h < 3) { this.r(x, y, w, h, c); return; }
    this.r(x + 1, y, w - 2, h, c);
    this.r(x, y + 1, 1, h - 2, c);
    this.r(x + w - 1, y + 1, 1, h - 2, c);
};
K.cerceve = function (x, y, w, h, c) {
    this.r(x + 1, y, w - 2, 1, c); this.r(x + 1, y + h - 1, w - 2, 1, c);
    this.r(x, y + 1, 1, h - 2, c); this.r(x + w - 1, y + 1, 1, h - 2, c);
};
// kart: dolgu + ince kenar + ust parlama
K.kart = function (x, y, w, h, t, dolgu) {
    this.yr(x, y, w, h, t.cizgi);
    this.yr(x + 1, y + 1, w - 2, h - 2, dolgu === undefined ? t.pan2 : dolgu);
    this.r(x + 2, y + 1, w - 4, 1, alfa(0xffffff, 0x10));
};
K.ayrac = function (x, y, w, t) { this.r(x, y, w, 1, t.cizgi); };
K.rozet = function (x, y, s, bg) {
    s = String(s);
    var w = Math.max(9, gen(s) + 4);
    this.yr(x - w, y, w, 9, bg === undefined ? 0xffef4444 : bg);
    this.t(s, x - w / 2, y + 1, 0xffffffff, 0.5);
    return w;
};
// buton. o: { tip: ana|ikincil|tehlike|hayalet|basari, ikon, aktif, kapali, renk }
K.btn = function (x, y, w, h, act, etiket, t, o) {
    o = o || {};
    var bg;
    if (o.renk !== undefined) bg = o.renk;
    else if (o.tip === "ana") bg = t.vurgu;
    else if (o.tip === "tehlike") bg = koyu(t.kotu, 0.15);
    else if (o.tip === "basari") bg = koyu(t.iyi, 0.3);
    else if (o.tip === "hayalet") bg = 0;
    else bg = t.pan3;
    if (o.aktif) bg = t.vurgu;
    if (o.kapali) bg = bg ? koyu(bg, 0.45) : 0;
    if (bg) {
        this.yr(x, y, w, h, bg);
        this.r(x + 1, y, w - 2, 1, acik(bg, 0.18));
        this.r(x + 1, y + h - 1, w - 2, 1, koyu(bg, 0.3));
    }
    var fg = o.kapali ? t.soluk : (o.fg !== undefined ? o.fg : (bg ? 0xffffffff : t.yazi));
    var ik = o.ikon;
    var ty = y + R((h - 7) / 2);
    if (ik && etiket) {
        var lw = Math.min(gen(etiket), w - 22);
        var top = 14 + lw;
        var sx = x + R((w - top) / 2);
        this.i(ik, sx + 6, y + h / 2, fg);
        this.tk(etiket, sx + 14, ty, w - 20, fg, 0);
    } else if (ik) {
        this.i(ik, x + w / 2, y + h / 2, fg);
    } else if (etiket) {
        this.tk(etiket, x + w / 2, ty, w - 4, fg, 0.5);
    }
    if (!o.kapali) {
        this.hov(x, y, w, h, bg ? 0x26ffffff : 0x1affffff);
        this.hit(x, y, w, h, act);
    }
};
// ikonlu satir ogesi (kenar cubugu)
K.ogeSatir = function (x, y, w, h, act, etiket, ikon, sayi, aktif, t, sayiRenk) {
    if (aktif) {
        this.yr(x, y, w, h, alfa(t.vurgu, 0x55));
        this.r(x, y + 2, 2, h - 4, t.vurgu2);
    }
    var ty = y + R((h - 7) / 2);
    var tx = x + 6;
    if (ikon) { this.i(ikon, x + 10, y + h / 2, aktif ? t.vurgu2 : t.soluk); tx = x + 20; }
    var sw = 0;
    if (sayi) {
        var s = sayi > 99 ? "99+" : String(sayi);
        sw = gen(s) + 6;
        this.yr(x + w - sw - 3, y + R((h - 9) / 2), sw, 9, sayiRenk === undefined ? (aktif ? t.vurgu : t.pan3) : sayiRenk);
        this.t(s, x + w - 3 - sw / 2, y + R((h - 9) / 2) + 1, 0xffffffff, 0.5);
    }
    this.tk(etiket, tx, ty, w - (tx - x) - sw - 6, aktif ? t.yazi : t.soluk, 0);
    this.hov(x, y, w, h, 0x14ffffff);
    this.hit(x, y, w, h, act);
};
// yazi alani zemini (uzerine textbox oturur)
K.alan = function (x, y, w, h, t, ipucu, odak) {
    this.yr(x, y, w, h, odak ? t.vurgu : t.cizgi);
    this.yr(x + 1, y + 1, w - 2, h - 2, koyu(t.bg, 0.2));
    this.r(x + 2, y + 1, w - 4, 1, 0x30000000);
};
// textbox iste (cizimden sonra konum/gorunurluk uygulanir)
K.tb = function (id, x, y, w, h) { this.tbs.push([id, R(x), R(y), R(w), R(h)]); };
// ilerleme cubugu
K.bar = function (x, y, w, h, oran, c, t) {
    this.yr(x, y, w, h, koyu(t.bg, 0.3));
    var f = Math.max(0, Math.min(1, oran));
    if (f > 0) this.yr(x, y, Math.max(3, R(w * f)), h, c);
};
// onay kutusu / anahtar
K.anahtar = function (x, y, acikMi, t) {
    this.yr(x, y, 22, 11, acikMi ? t.vurgu : t.pan3);
    this.r(x + 1, y, 20, 1, 0x22ffffff);
    this.yr(acikMi ? x + 12 : x + 1, y + 1, 9, 9, acikMi ? 0xffffffff : t.soluk);
};

// ---------- glif ve daire ----------
function glifCiz(L, ad, x, y, s, renk, golge) {
    var d = GLIFLER[ad];
    if (!d) return;
    for (var yy = 0; yy < d.length; yy++) {
        var row = d[yy], xx = 0;
        while (xx < row.length) {
            var ch = row.charAt(xx);
            if (ch === ".") { xx++; continue; }
            var bas = xx;
            while (xx < row.length && row.charAt(xx) === ch) xx++;
            L.r(x + bas * s, y + yy * s, (xx - bas) * s, s, ch === "+" ? golge : renk);
        }
    }
}
function daire(L, cx, cy, r, c, adim) {
    adim = adim || 1;
    for (var yy = -r; yy < r; yy += adim) {
        var m = yy + adim / 2;
        var half = Math.sqrt(Math.max(0, r * r - m * m));
        if (half >= 0.5) L.r(cx - half, cy + yy, half * 2, adim, c);
    }
}
function parilti(L, cx, cy, r, renk, guc) {
    var a = guc || 0x22;
    daire(L, cx, cy, r, alfa(renk, R(a * 0.35)), 4);
    daire(L, cx, cy, R(r * 0.7), alfa(renk, R(a * 0.5)), 3);
    daire(L, cx, cy, R(r * 0.45), alfa(renk, a), 2);
}
// deterministik sahte rastgele
function srand(i) { var x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }

// =====================================================================
//  DUVAR KAGITLARI
// =====================================================================
function cizDuvar(L, W, H, d) {
    L.gr(0, 0, W, H, d.a, d.b);
    var i;
    if (d.tur === "sade") {
        L.gr(0, 0, W, R(H * 0.6), alfa(d.c, 0x30), 0);
        parilti(L, R(W * 0.8), R(H * 0.15), R(H * 0.45), d.c, 0x26);
        parilti(L, R(W * 0.1), R(H * 0.9), R(H * 0.35), acik(d.c, 0.3), 0x18);
        return;
    }
    if (d.tur === "nebula" || d.tur === "sehir" || d.tur === "ay" || d.tur === "aurora") {
        var yildiz = d.tur === "sehir" ? 45 : 85;
        for (i = 0; i < yildiz; i++) {
            var sx = R(srand(i) * W), sy = R(srand(i + 500) * H * (d.tur === "nebula" ? 1 : 0.6));
            var b = srand(i + 900);
            if (b > 0.93) { L.r(sx - 1, sy, 3, 1, 0xccffffff); L.r(sx, sy - 1, 1, 3, 0xccffffff); }
            else L.r(sx, sy, 1, 1, b > 0.6 ? 0xaaffffff : 0x55ffffff);
        }
    }
    if (d.tur === "nebula") {
        for (i = 0; i < 5; i++) {
            var nx = R(srand(i + 40) * W * 0.8), ny = R(srand(i + 60) * H * 0.7);
            var nw = R(W * (0.3 + srand(i + 80) * 0.4)), nh = R(H * (0.12 + srand(i + 90) * 0.18));
            L.gr(nx, ny, nw, nh, alfa(i % 2 ? d.c : 0xff3fb8ff, 0x22), 0, true);
            L.gr(nx, ny + nh, nw, R(nh * 0.6), alfa(i % 2 ? 0xffff5fa2 : d.c, 0x16), 0);
        }
        var pr = R(H * 0.2), px = R(W * 0.76), py = R(H * 0.32);
        parilti(L, px, py, R(pr * 1.7), d.c, 0x20);
        daire(L, px, py, pr, 0xff2a2266, 1);
        daire(L, px - R(pr * 0.25), py - R(pr * 0.25), R(pr * 0.72), 0x3a8f7cff, 2);
        L.r(px - pr - R(pr * 0.5), py + 1, pr * 2 + pr, 2, 0x88c9b6ff);
        L.r(px - pr - R(pr * 0.3), py + 4, pr * 2 + R(pr * 0.6), 1, 0x55c9b6ff);
        daire(L, R(W * 0.14), R(H * 0.22), R(H * 0.04), 0xffd9e2ff, 1);
    } else if (d.tur === "sehir") {
        daire(L, R(W * 0.82), R(H * 0.2), R(H * 0.07), 0xfff4f1d8, 1);
        parilti(L, R(W * 0.82), R(H * 0.2), R(H * 0.2), 0xfff4f1d8, 0x1a);
        var taban = H - 6, x = 0, k = 0;
        // arka siluet
        while (x < W) {
            var bw = 14 + R(srand(k + 300) * 22), bh = R(H * (0.18 + srand(k + 310) * 0.22));
            L.r(x, taban - bh, bw, bh, 0xff0d1426);
            x += bw; k++;
        }
        x = -6; k = 0;
        while (x < W) {
            var w2 = 18 + R(srand(k + 100) * 26), h2 = R(H * (0.12 + srand(k + 120) * 0.3));
            var by = taban - h2;
            L.r(x, by, w2, h2, 0xff070b16);
            L.r(x, by, w2, 1, 0xff1a2440);
            for (var wy = by + 5; wy < taban - 6; wy += 6) for (var wx = x + 3; wx < x + w2 - 3; wx += 5) {
                var q = srand(wx * 7 + wy * 13);
                if (q > 0.62) L.r(wx, wy, 2, 2, q > 0.9 ? 0xffffe28a : alfa(d.c, 0xaa));
            }
            x += w2 + 2; k++;
        }
        L.gr(0, taban, W, 6, 0xff0a1226, 0xff04060c);
        L.gr(0, R(H * 0.55), W, R(H * 0.45), 0, alfa(d.c, 0x14));
    } else if (d.tur === "aurora") {
        for (var b2 = 0; b2 < 3; b2++) {
            var renk = b2 === 1 ? 0xff7a5cff : d.c;
            for (var cx = 0; cx < W; cx += 6) {
                var dalga = Math.sin(cx / W * 6.28 * (1 + b2 * 0.35) + b2 * 1.7);
                var yy = R(H * (0.18 + b2 * 0.09) + dalga * H * 0.07);
                var uz = R(H * (0.16 + 0.06 * Math.cos(cx / 37 + b2)));
                L.gr(cx, yy, 6, uz, 0, alfa(renk, 0x30 - b2 * 6));
                L.gr(cx, yy + uz, 6, R(uz * 0.4), alfa(renk, 0x30 - b2 * 6), 0);
            }
        }
        cizDaglar(L, W, H, 0xff061612, 0.72, 11);
        cizDaglar(L, W, H, 0xff020807, 0.82, 23);
    } else if (d.tur === "batim") {
        L.gr(0, R(H * 0.35), W, R(H * 0.3), 0, alfa(0xffffb36b, 0x66));
        var gx = R(W * 0.5), gy = R(H * 0.62);
        parilti(L, gx, gy, R(H * 0.4), d.c, 0x2a);
        daire(L, gx, gy, R(H * 0.13), 0xffffd27a, 1);
        cizDaglar(L, W, H, 0xff5a1f3a, 0.58, 5);
        cizDaglar(L, W, H, 0xff2a0f24, 0.66, 17);
        L.gr(0, R(H * 0.7), W, H - R(H * 0.7), 0xff1a0b1c, 0xff0a050c);
        for (i = 0; i < 9; i++) {
            var lw = R(H * 0.26 * (1 - i / 10));
            L.r(gx - lw / 2, R(H * 0.72) + i * 5, lw, 1, alfa(0xffffd27a, 0x88 - i * 8));
        }
    } else if (d.tur === "ay") {
        var mx = R(W * 0.5), my = R(H * 0.36), mr = R(H * 0.17);
        parilti(L, mx, my, R(mr * 2.4), d.c, 0x30);
        daire(L, mx, my, mr, 0xffb3202a, 1);
        daire(L, mx + R(mr * 0.3), my - R(mr * 0.2), R(mr * 0.22), 0x33000000, 2);
        daire(L, mx - R(mr * 0.35), my + R(mr * 0.3), R(mr * 0.15), 0x33000000, 2);
        for (i = 0; i < 4; i++) L.gr(0, R(H * (0.5 + i * 0.07)), W, R(H * 0.06), 0, alfa(0xff5a1018, 0x40));
        cizDaglar(L, W, H, 0xff12040a, 0.74, 31);
        L.gr(0, R(H * 0.85), W, R(H * 0.15) + 1, 0xff12040a, 0xff050104);
    }
}
function cizDaglar(L, W, H, renk, oran, tohum) {
    var x = 0, k = 0;
    while (x < W) {
        var w = 8;
        var h = R(H * (1 - oran) * (0.55 + 0.45 * Math.sin(x / W * 9 + tohum) * Math.cos(x / W * 4 + tohum * 0.3) + srand(k + tohum) * 0.15));
        if (h < 2) h = 2;
        L.r(x, H - h, w, h, renk);
        x += w; k++;
    }
}

// =====================================================================
//  YERLESIM (ekran boyutuna gore)
// =====================================================================
function panelBoyut(ekran) {
    var sw = ekran[0], sh = ekran[1];
    var W = clamp(Math.floor(sw - 10), CONFIG.minW, CONFIG.maxW);
    var H = clamp(Math.floor(sh - 8), CONFIG.minH, CONFIG.maxH);
    return [W, H];
}
function yerlesim(W, H) {
    var L = { W: W, H: H };
    L.kucuk = H < 300;
    L.TB = L.kucuk ? 14 : 16;
    L.DK = L.kucuk ? 26 : 32;
    L.wx = 4; L.wy = L.TB + 3;
    L.ww = W - 8; L.wh = H - L.TB - L.DK - 6;
    L.TH = 15;
    L.cx = L.wx + 4; L.cy = L.wy + L.TH + 3;
    L.cw = L.ww - 8; L.ch = L.wh - L.TH - 7;
    L.SATIR = L.kucuk ? 22 : 26;   // liste satiri
    L.BH = L.kucuk ? 15 : 17;      // buton yuksekligi
    return L;
}

// =====================================================================
//  UST BAR + DOK
// =====================================================================
function cizUst(A, p, st, L, t) {
    var W = L.W, H = L.H, TB = L.TB;
    A.gr(0, 0, W, TB, alfa(t.bg, 0xee), alfa(t.bg, 0xd0));
    A.r(0, TB, W, 1, alfa(t.cizgi, 0xcc));
    // logo
    A.yr(4, 3, 4, 4, t.vurgu2); A.yr(9, 3, 4, 4, t.vurgu);
    A.yr(4, 8, 4, 4, t.vurgu); A.yr(9, 8, 4, 4, t.vurgu2);
    A.hov(2, 0, 70, TB, 0x14ffffff);
    A.hit(2, 0, 70, TB, "ovl:baslat");
    A.t("AthenaOS", 17, R((TB - 7) / 2), t.yazi, 0);
    var u = uygulama(st.app);
    var baslik = st.app === "masaustu" ? "Masaustu" : (u ? u.ad : "");
    A.t("|", 62, R((TB - 7) / 2), t.cizgi, 0);
    A.tk(baslik, 68, R((TB - 7) / 2), 90, t.vurgu2, 0);
    // orta: tarih
    var n = nowMs();
    if (W >= 440) A.t(gunAdi(n) + ", " + new Date(n).getDate() + " " + ayAdi(n), W / 2, R((TB - 7) / 2), t.soluk, 0.5);
    // sag: saat, bildirim, kapat
    var ay = ayarlarAl(p);
    var x = W - 4;
    A.hov(x - 16, 1, 16, TB - 2, 0x30ff5050);
    A.i("close", x - 8, TB / 2, 0xffff8a8a);
    A.hit(x - 16, 0, 16, TB, "kapat");
    x -= 20;
    var okm = okunmamisSay(p) + okunmamisHaber(p);
    A.hov(x - 16, 1, 16, TB - 2, 0x20ffffff);
    A.i("bubble", x - 8, TB / 2, st.ovl === "bildirim" ? t.vurgu2 : t.yazi);
    if (okm > 0) A.rozet(x + 1, 0, okm > 9 ? "9+" : okm);
    A.hit(x - 16, 0, 16, TB, "ovl:bildirim");
    x -= 22;
    A.t(tsSaat(n, ay.saat24), x, R((TB - 7) / 2), t.yazi, 1);
    var sayi = oyuncuListesi().length;
    if (W >= 520) {
        x -= gen(tsSaat(n, ay.saat24)) + 10;
        A.i("server", x - 6, TB / 2, t.iyi);
        A.t(String(sayi), x - 15, R((TB - 7) / 2), t.soluk, 1);
    }

    // ---- dok ----
    var s = L.DK - 8;
    var n2 = UYGULAMALAR.length + 2;
    var dw = n2 * (s + 4) + 12;
    var dx = R((W - dw) / 2), dy = H - L.DK + 1;
    A.yr(dx, dy, dw, L.DK - 3, alfa(t.bg, 0xd8));
    A.cerceve(dx, dy, dw, L.DK - 3, alfa(t.cizgi, 0xcc));
    A.r(dx + 2, dy + 1, dw - 4, 1, 0x18ffffff);
    var ix = dx + 6, iy = dy + 2;
    dokKaro(A, ix, iy, s, "more", t.pan3, koyu(t.pan3, 0.3), st.ovl === "baslat", "ovl:baslat", t);
    ix += s + 4;
    A.r(ix - 2, iy + 3, 1, s - 6, t.cizgi);
    ix += 2;
    for (var i = 0; i < UYGULAMALAR.length; i++) {
        var a = UYGULAMALAR[i];
        dokKaro(A, ix, iy, s, a.ikon, a.r1, a.r2, st.app === a.id, "app:" + a.id, t);
        var r = 0;
        if (a.id === "posta") r = okunmamisSay(p);
        else if (a.id === "haber") r = okunmamisHaber(p);
        if (r > 0) A.rozet(ix + s + 2, iy - 2, r > 9 ? "9+" : r);
        ix += s + 4;
    }
    dokKaro(A, ix, iy, s, "fullscreen", t.pan3, koyu(t.pan3, 0.3), st.app === "masaustu", "masaustu", t);
}
function dokKaro(A, x, y, s, ikon, r1, r2, aktif, act, t) {
    A.gr(x + 1, y, s - 2, s, r1, r2);
    A.r(x, y + 1, 1, s - 2, r1);
    A.r(x + s - 1, y + 1, 1, s - 2, r2);
    A.r(x + 1, y, s - 2, 1, 0x40ffffff);
    A.i(ikon, x + s / 2, y + s / 2, 0xffffffff);
    if (aktif) A.r(x + R(s / 2) - 3, y + s + 1, 6, 2, t.vurgu2);
    A.hov(x, y, s, s, 0x30ffffff);
    A.hit(x, y, s, s, act);
}

// =====================================================================
//  PENCERE CERCEVESI
// =====================================================================
function cizPencere(A, st, L, t) {
    var u = uygulama(st.app);
    A.sh(L.wx, L.wy, L.ww, L.wh, 8);
    A.yr(L.wx, L.wy, L.ww, L.wh, t.cizgi);
    A.yr(L.wx + 1, L.wy + 1, L.ww - 2, L.wh - 2, t.pan);
    A.gr(L.wx + 1, L.wy + 1, L.ww - 2, L.TH, t.pan3, t.pan2);
    A.r(L.wx + 2, L.wy + 1, L.ww - 4, 1, 0x22ffffff);
    A.r(L.wx + 1, L.wy + L.TH + 1, L.ww - 2, 1, t.cizgi);
    if (u) {
        A.gr(L.wx + 5, L.wy + 3, 11, 11, u.r1, u.r2);
        A.t(u.ad, L.wx + 21, L.wy + 5, t.yazi, 0);
    }
    // sag kontroller
    var bx = L.wx + L.ww - 18;
    A.hov(bx, L.wy + 2, 15, L.TH - 2, 0x40ff5050);
    A.i("close", bx + 7, L.wy + 1 + L.TH / 2, t.soluk);
    A.hit(bx, L.wy + 1, 15, L.TH, "masaustu");
    bx -= 17;
    A.hov(bx, L.wy + 2, 15, L.TH - 2, 0x20ffffff);
    A.i("minimize", bx + 7, L.wy + 1 + L.TH / 2, t.soluk);
    A.hit(bx, L.wy + 1, 15, L.TH, "masaustu");
}

// =====================================================================
//  MASAUSTU
// =====================================================================
var RAKAM = {
    "0": ["###", "#.#", "#.#", "#.#", "###"], "1": [".#.", "##.", ".#.", ".#.", "###"], "2": ["###", "..#", "###", "#..", "###"],
    "3": ["###", "..#", ".##", "..#", "###"], "4": ["#.#", "#.#", "###", "..#", "..#"], "5": ["###", "#..", "###", "..#", "###"],
    "6": ["###", "#..", "###", "#.#", "###"], "7": ["###", "..#", ".#.", ".#.", ".#."], "8": ["###", "#.#", "###", "#.#", "###"],
    "9": ["###", "#.#", "###", "..#", "###"], ":": [".", "#", ".", "#", "."], " ": ["..", "..", "..", "..", ".."],
    "A": ["###", "#.#", "###", "#.#", "#.#"], "P": ["###", "#.#", "###", "#..", "#.."], "M": ["#.#", "###", "###", "#.#", "#.#"]
};
function buyukYazi(A, s, x, y, k, renk, golge) {
    var cx = x;
    for (var i = 0; i < s.length; i++) {
        var d = RAKAM[s.charAt(i)];
        if (!d) { cx += 4 * k; continue; }
        for (var yy = 0; yy < 5; yy++) {
            var row = d[yy], xx = 0;
            while (xx < row.length) {
                if (row.charAt(xx) !== "#") { xx++; continue; }
                var b = xx;
                while (xx < row.length && row.charAt(xx) === "#") xx++;
                if (golge) A.r(cx + b * k + 1, y + yy * k + 1, (xx - b) * k, k, golge);
                A.r(cx + b * k, y + yy * k, (xx - b) * k, k, renk);
            }
        }
        cx += (d[0].length + 1) * k;
    }
    return cx - x;
}
function buyukGen(s, k) {
    var w = 0;
    for (var i = 0; i < s.length; i++) { var d = RAKAM[s.charAt(i)]; w += ((d ? d[0].length : 3) + 1) * k; }
    return w - k;
}

function cizMasaustu(A, p, st, L, t) {
    var ust = L.TB + 8, alt = L.H - L.DK - 6;
    var TS = L.kucuk ? 28 : 36;
    var cw = TS + 24, chh = TS + 20;
    var widget = L.W >= 460;
    var wW = widget ? clamp(R(L.W * 0.3), 140, 210) : 0;
    var alanW = L.W - wW - 16;
    var satir = Math.max(1, Math.floor((alt - ust) / chh));
    for (var i = 0; i < UYGULAMALAR.length; i++) {
        var a = UYGULAMALAR[i];
        var col = Math.floor(i / satir), row = i % satir;
        var x = 10 + col * cw, y = ust + row * chh;
        if (x + cw > alanW + 10) break;
        var tx = x + R((cw - TS) / 2);
        A.r(tx + 2, y + 3, TS, TS, 0x40000000);
        A.gr(tx + 1, y, TS - 2, TS, a.r1, a.r2);
        A.r(tx, y + 1, 1, TS - 2, a.r1);
        A.r(tx + TS - 1, y + 1, 1, TS - 2, a.r2);
        A.gr(tx + 1, y, TS - 2, R(TS / 2), 0x30ffffff, 0x00ffffff);
        var gs = L.kucuk ? 2 : 2;
        var gx = tx + R((TS - 12 * gs) / 2), gy = y + R((TS - 12 * gs) / 2);
        glifCiz(A, a.glif, gx, gy, gs, 0xf2ffffff, alfa(koyu(a.r2, 0.4), 0xcc));
        A.tk(a.ad, x + cw / 2, y + TS + 3, cw, 0xffffffff, 0.5);
        var r = a.id === "posta" ? okunmamisSay(p) : (a.id === "haber" ? okunmamisHaber(p) : 0);
        if (r > 0) A.rozet(tx + TS + 3, y - 3, r > 99 ? "99+" : r);
        A.hov(x + 2, y - 2, cw - 4, chh - 2, 0x22ffffff);
        A.hit(x + 2, y - 2, cw - 4, chh - 2, "app:" + a.id);
    }
    if (!widget) return;

    // ---- widget sutunu ----
    var wx = L.W - wW - 8, wy = ust - 2;
    var ay = ayarlarAl(p), n = nowMs();
    // saat
    var saat = tsSaat(n, true);
    var k = L.kucuk ? 4 : 5;
    var hS = 5 * k + 30;
    A.yr(wx, wy, wW, hS, alfa(t.bg, 0x99));
    A.cerceve(wx, wy, wW, hS, alfa(0xffffff, 0x14));
    var bw = buyukGen(saat, k);
    buyukYazi(A, saat, wx + R((wW - bw) / 2), wy + 8, k, 0xffffffff, 0x66000000);
    A.t(gunAdi(n) + ", " + new Date(n).getDate() + " " + ayAdi(n) + " " + new Date(n).getFullYear(), wx + wW / 2, wy + 5 * k + 14, t.soluk, 0.5);
    wy += hS + 6;

    // posta widget
    var kutu = benimKutu(p), son = mailListe(kutu, "gelen", "", false);
    var okm = klasorSay(kutu, "gelen");
    var hP = L.kucuk ? 46 : 58;
    A.yr(wx, wy, wW, hP, alfa(t.bg, 0x99));
    A.cerceve(wx, wy, wW, hP, alfa(0xffffff, 0x14));
    A.i("bubble", wx + 10, wy + 9, 0xff8fb4ff);
    A.t("Posta", wx + 20, wy + 5, t.yazi, 0);
    A.t(okm ? okm + " yeni" : "Yeni posta yok", wx + wW - 6, wy + 5, okm ? t.uyari : t.soluk, 1);
    var sat = L.kucuk ? 2 : 3;
    for (var j = 0; j < sat && j < son.length; j++) {
        var m = son[j];
        var yy = wy + 18 + j * 11;
        if (!m.okundu) A.r(wx + 6, yy + 3, 3, 3, t.vurgu2);
        A.tk(m.kim + ": " + m.konu, wx + 12, yy, wW - 18, m.okundu ? t.soluk : t.yazi, 0);
    }
    A.hov(wx, wy, wW, hP, 0x12ffffff);
    A.hit(wx, wy, wW, hP, "app:posta");
    wy += hP + 6;

    // haber widget
    if (wy + 40 < alt) {
        var hs = haberleriAl().slice(0).sort(function (a, b) { return b.ts - a.ts; });
        var hH = Math.min(L.kucuk ? 40 : 52, alt - wy);
        A.yr(wx, wy, wW, hH, alfa(t.bg, 0x99));
        A.cerceve(wx, wy, wW, hH, alfa(0xffffff, 0x14));
        A.i("bookmark", wx + 10, wy + 9, 0xff86efac);
        A.t("Son Haber", wx + 20, wy + 5, t.yazi, 0);
        if (hs.length) {
            A.r(wx + 6, wy + 18, 2, hH - 24, kategoriRenk(hs[0].kategori));
            var sl = sar(hs[0].baslik, wW - 18, L.kucuk ? 2 : 3);
            for (var q = 0; q < sl.length; q++) A.t(sl[q], wx + 12, wy + 18 + q * 10, t.yazi, 0);
        } else A.t("Henuz haber yok", wx + 12, wy + 18, t.soluk, 0);
        A.hov(wx, wy, wW, hH, 0x12ffffff);
        A.hit(wx, wy, wW, hH, "app:haber");
        wy += hH + 6;
    }
    // cevrimici
    if (wy + 22 < alt) {
        var ol = oyuncuListesi();
        A.yr(wx, wy, wW, 20, alfa(t.bg, 0x99));
        A.r(wx + 7, wy + 8, 4, 4, t.iyi);
        var adlar = [];
        for (var o = 0; o < ol.length && o < 4; o++) adlar.push(pName(ol[o]));
        A.tk(ol.length + " cevrimici: " + adlar.join(", "), wx + 15, wy + 6, wW - 20, t.soluk, 0);
        A.hit(wx, wy, wW, 20, "posta_rehber");
        A.hov(wx, wy, wW, 20, 0x12ffffff);
    }
    if (ay.ilk) {
        // ilk acilis ipucu
        var ix = 10, iy = alt - 18;
        A.yr(ix, iy, Math.min(alanW, 260), 16, alfa(t.vurgu, 0xaa));
        A.tk("Ipucu: masaustune sag tikla -> hizli menu", ix + 6, iy + 4, Math.min(alanW, 260) - 10, 0xffffffff, 0);
    }
}

// =====================================================================
//  OVERLAY'LER: baslat, bildirim, sag tik menusu, modal, toast
// =====================================================================
function cizBaslat(O, p, st, L, t) {
    var w = Math.min(250, L.W - 20), sat = Math.ceil(UYGULAMALAR.length / 2);
    var h = 40 + sat * 22 + 30;
    var x = R((L.W - w) / 2) - (L.W > 520 ? R(L.W * 0.18) : 0), y = L.H - L.DK - h - 2;
    if (x < 6) x = 6;
    O.sh(x, y, w, h, 8);
    O.yr(x, y, w, h, t.cizgi);
    O.yr(x + 1, y + 1, w - 2, h - 2, alfa(t.pan, 0xf6));
    O.hit(x, y, w, h, "yok");
    // kullanici
    var ad = pName(p);
    O.yr(x + 8, y + 7, 24, 24, avatarRenk(ad));
    O.t(ad.charAt(0).toUpperCase(), x + 20, y + 15, 0xffffffff, 0.5);
    O.tk(ad, x + 38, y + 9, w - 46, t.yazi, 0);
    O.t("AthenaBook Pro  -  v" + CONFIG.surum, x + 38, y + 20, t.soluk, 0);
    O.ayrac(x + 6, y + 36, w - 12, t);
    var cw = R((w - 16) / 2);
    for (var i = 0; i < UYGULAMALAR.length; i++) {
        var a = UYGULAMALAR[i];
        var ix = x + 8 + (i % 2) * cw, iy = y + 40 + Math.floor(i / 2) * 22;
        O.gr(ix + 2, iy + 2, 16, 16, a.r1, a.r2);
        O.i(a.ikon, ix + 10, iy + 10, 0xffffffff);
        O.tk(a.ad, ix + 22, iy + 6, cw - 26, t.yazi, 0);
        O.hov(ix, iy, cw - 2, 20, 0x1affffff);
        O.hit(ix, iy, cw - 2, 20, "app:" + a.id);
    }
    var by = y + h - 24;
    O.ayrac(x + 6, by - 4, w - 12, t);
    O.btn(x + 8, by, 80, 18, "app:ayar", "Ayarlar", t, { ikon: "gear" });
    O.btn(x + w - 88, by, 80, 18, "kapat", "Kapat", t, { tip: "tehlike", ikon: "close" });
}
function avatarRenk(ad) {
    var r = [0xff3d7eea, 0xffe5484d, 0xff22a06b, 0xff8b5cf6, 0xffe8772e, 0xff0ea5c6, 0xffd6409f];
    var h = 0; ad = lk(ad);
    for (var i = 0; i < ad.length; i++) h = (h * 31 + ad.charCodeAt(i)) | 0;
    return r[Math.abs(h) % r.length];
}
function avatar(A, x, y, s, ad) {
    A.yr(x, y, s, s, avatarRenk(ad));
    A.r(x + 1, y, s - 2, 1, 0x30ffffff);
    A.t(str(ad).charAt(0).toUpperCase(), x + s / 2, y + R((s - 7) / 2), 0xffffffff, 0.5);
}

function cizBildirimMerkezi(O, p, st, L, t) {
    var w = Math.min(230, L.W - 16), x = L.W - w - 6, y = L.TB + 4;
    var kutu = benimKutu(p);
    var ok = mailListe(kutu, "gelen", "", true);
    var hb = haberleriAl(), okunan = okunanHaberler(p), om = {};
    for (var i = 0; i < okunan.length; i++) om[okunan[i]] = 1;
    var ho = [];
    for (var j = 0; j < hb.length; j++) if (!om[hb[j].id]) ho.push(hb[j]);
    ho.sort(function (a, b) { return b.ts - a.ts; });
    var gecmis = st.gecmis || [];
    var maxH = L.H - L.DK - y - 6;
    O.sh(x, y, w, maxH, 8);
    O.yr(x, y, w, maxH, t.cizgi);
    O.yr(x + 1, y + 1, w - 2, maxH - 2, alfa(t.pan, 0xf6));
    O.hit(x, y, w, maxH, "yok");
    O.t("Bildirimler", x + 8, y + 7, t.yazi, 0);
    O.btn(x + w - 70, y + 4, 64, 14, "bildirim_okundu", "Tumu okundu", t, { tip: "hayalet", fg: t.vurgu2 });
    var cy = y + 22;
    var alt = y + maxH - 6;
    function baslik(s, ikon, renk) {
        O.i(ikon, x + 12, cy + 5, renk);
        O.t(s, x + 22, cy + 1, t.soluk, 0);
        cy += 13;
    }
    baslik("Posta (" + ok.length + " okunmamis)", "bubble", 0xff8fb4ff);
    if (!ok.length) { O.t("Yeni posta yok.", x + 12, cy, t.soluk, 0); cy += 12; }
    for (var a = 0; a < ok.length && a < 4 && cy + 22 < alt; a++) {
        var m = ok[a];
        O.yr(x + 6, cy, w - 12, 21, t.pan2);
        O.tk(m.kim, x + 10, cy + 2, w - 60, t.yazi, 0);
        O.t(tsKisa(m.ts, true), x + w - 10, cy + 2, t.soluk, 1);
        O.tk(m.konu, x + 10, cy + 11, w - 22, t.soluk, 0);
        O.hov(x + 6, cy, w - 12, 21, 0x18ffffff);
        O.hit(x + 6, cy, w - 12, 21, "posta_ac:" + m.id);
        cy += 23;
    }
    cy += 3;
    if (cy + 30 < alt) {
        baslik("Haberler (" + ho.length + " yeni)", "bookmark", 0xff86efac);
        for (var b = 0; b < ho.length && b < 3 && cy + 14 < alt; b++) {
            O.r(x + 8, cy + 1, 2, 9, kategoriRenk(ho[b].kategori));
            O.tk(ho[b].baslik, x + 14, cy + 2, w - 24, t.yazi, 0);
            O.hov(x + 6, cy, w - 12, 12, 0x18ffffff);
            O.hit(x + 6, cy, w - 12, 12, "haber_ac:" + ho[b].id);
            cy += 13;
        }
        if (!ho.length) { O.t("Yeni haber yok.", x + 12, cy, t.soluk, 0); cy += 12; }
    }
    cy += 3;
    if (cy + 26 < alt && gecmis.length) {
        baslik("Son olaylar", "refresh", t.soluk);
        for (var g = gecmis.length - 1; g >= 0 && cy + 11 < alt; g--) {
            O.tk(gecmis[g].m, x + 12, cy, w - 60, t.soluk, 0);
            O.t(sureStr(nowMs() - gecmis[g].ts), x + w - 10, cy, alfa(t.soluk, 0x99), 1);
            cy += 11;
        }
    }
}

function cizMenu(O, p, st, L, t) {
    var ogeler = [
        ["menu:yeni_posta", "Yeni posta", "bubble"],
        ["menu:yeni_belge", "Yeni belge", "file"],
        ["menu:yeni_klasor", "Yeni klasor", "folder"],
        ["menu:cizim", "Yeni cizim", "edit"],
        ["-"],
        ["menu:duvar", "Sonraki duvar kagidi", "image"],
        ["menu:tema", "Sonraki tema", "material"],
        ["menu:yenile", "Yenile", "refresh"],
        ["-"],
        ["app:ayar", "Ayarlar", "gear"],
        ["app:bilgi", "Bu bilgisayar", "processor"]
    ];
    var w = 140, h = 6;
    for (var i = 0; i < ogeler.length; i++) h += ogeler[i][0] === "-" ? 5 : 15;
    var x = clamp(st.menuX, 2, L.W - w - 2), y = clamp(st.menuY, 2, L.H - h - 2);
    O.sh(x, y, w, h, 6);
    O.yr(x, y, w, h, t.cizgi);
    O.yr(x + 1, y + 1, w - 2, h - 2, alfa(t.pan, 0xf8));
    O.hit(x, y, w, h, "yok");
    var cy = y + 3;
    for (var j = 0; j < ogeler.length; j++) {
        var o = ogeler[j];
        if (o[0] === "-") { O.r(x + 6, cy + 2, w - 12, 1, t.cizgi); cy += 5; continue; }
        O.i(o[2], x + 11, cy + 7, t.soluk);
        O.t(o[1], x + 22, cy + 4, t.yazi, 0);
        O.hov(x + 2, cy, w - 4, 15, alfa(t.vurgu, 0x88));
        O.hit(x + 2, cy, w - 4, 15, o[0]);
        cy += 15;
    }
}

// modal tanimlari
function modalTanim(st) {
    var m = st.modal || {};
    var d = { baslik: "Onay", aciklama: "", onay: "Tamam", girdi: false, tur: false, tehlike: false };
    var tr = m.tur;
    if (tr === "dosya_yeni") { d.baslik = "Yeni olustur"; d.aciklama = "Adini yaz ve turunu sec."; d.onay = "Olustur"; d.girdi = true; d.tur = true; }
    else if (tr === "dosya_ad") { d.baslik = "Yeniden adlandir"; d.aciklama = "Yeni adi yaz."; d.onay = "Kaydet"; d.girdi = true; }
    else if (tr === "dosya_sil") { d.baslik = "Silinsin mi?"; d.aciklama = "Klasorler icindekilerle birlikte kalici silinir."; d.onay = "Sil"; d.tehlike = true; }
    else if (tr === "galeri_ad") { d.baslik = "Cizimi adlandir"; d.aciklama = "Galeride gorunecek adi yaz."; d.onay = "Kaydet"; d.girdi = true; }
    else if (tr === "galeri_sil") { d.baslik = "Cizim silinsin mi?"; d.aciklama = "Galeriden ve Resimler klasorunden silinir."; d.onay = "Sil"; d.tehlike = true; }
    else if (tr === "cizim_kaydet") { d.baslik = "Cizimi kaydet"; d.aciklama = "Galeriye ve Resimler klasorune kaydedilir."; d.onay = "Kaydet"; d.girdi = true; }
    else if (tr === "cizim_temizle") { d.baslik = "Tuval temizlensin mi?"; d.aciklama = "Geri Al ile kurtarabilirsin."; d.onay = "Temizle"; d.tehlike = true; }
    else if (tr === "posta_bosalt") { d.baslik = "Cop bosaltilsin mi?"; d.aciklama = "Coptaki tum postalar kalici silinir (bekleyen kargolar haric)."; d.onay = "Bosalt"; d.tehlike = true; }
    else if (tr === "posta_kalici") { d.baslik = "Kalici silinsin mi?"; d.aciklama = "Bu posta geri getirilemez."; d.onay = "Sil"; d.tehlike = true; }
    else if (tr === "kargo_iade") { d.baslik = "Kargo iade edilsin mi?"; d.aciklama = "Esya gondericiye postayla geri yollanir."; d.onay = "Iade et"; }
    else if (tr === "veri_sifirla") { d.baslik = "Tum veriler sifirlansin mi?"; d.aciklama = "Dosyalar, postalar, cizimler ve ayarlar silinir. Geri alinamaz."; d.onay = "Sifirla"; d.tehlike = true; }
    else if (tr === "kategori_ekle") { d.baslik = "Yeni haber kategorisi"; d.aciklama = "En fazla 16 karakter. Renk addan otomatik secilir."; d.onay = "Ekle"; d.girdi = true; }
    else if (tr === "kategori_sil") { d.baslik = "Kategori silinsin mi?"; d.aciklama = "Haberler silinmez, sadece kategorisiz kalir."; d.onay = "Sil"; d.tehlike = true; }
    else if (tr === "haber_sil") { d.baslik = "Haber silinsin mi?"; d.aciklama = "Herkesin haber listesinden kaldirilir."; d.onay = "Sil"; d.tehlike = true; }
    return d;
}
function modalHedef(p, st) {
    var m = st.modal || {};
    if (m.tur === "dosya_ad" || m.tur === "dosya_sil") { var f = dosyaBul(dosyalarAl(p), m.id); return f ? f.ad : ""; }
    if (m.tur === "galeri_ad" || m.tur === "galeri_sil") { var g = galeriBul(galeriAl(p), m.id); return g ? g.ad : ""; }
    if (m.tur === "dosya_yeni") return "Konum: " + dosyaYolStr(dosyalarAl(p), st.dk);
    if (m.tur === "posta_kalici" || m.tur === "kargo_iade") { var ml = mailBul(benimKutu(p), m.id); return ml ? ml.konu : ""; }
    if (m.tur === "kategori_sil") return m.id;
    if (m.tur === "haber_sil") { var hb = haberleriAl(); for (var i = 0; i < hb.length; i++) if (hb[i].id === m.id) return hb[i].baslik; }
    return "";
}
function cizModal(O, p, st, L, t) {
    var d = modalTanim(st);
    var w = Math.min(300, L.W - 30);
    var h = 70 + (d.girdi ? 26 : 0) + (d.tur ? 22 : 0);
    var x = R((L.W - w) / 2), y = R((L.H - h) / 2) - 10;
    O.sh(x, y, w, h, 10);
    O.yr(x, y, w, h, d.tehlike ? koyu(t.kotu, 0.2) : t.cizgi);
    O.yr(x + 1, y + 1, w - 2, h - 2, t.pan);
    O.r(x + 1, y + 1, w - 2, 2, d.tehlike ? t.kotu : t.vurgu);
    O.hit(x, y, w, h, "yok");
    O.i(d.tehlike ? "exclamation" : "help", x + 14, y + 14, d.tehlike ? t.kotu : t.vurgu2);
    O.t(d.baslik, x + 26, y + 10, t.yazi, 0);
    O.tk(d.aciklama, x + 10, y + 26, w - 20, t.soluk, 0);
    var hedef = modalHedef(p, st);
    if (hedef) O.tk(hedef, x + 10, y + 38, w - 20, t.vurgu2, 0);
    var cy = y + 50;
    if (d.tur) {
        var turler = [["klasor", "Klasor", "folder"], ["txt", "Metin", "file"], ["belge", "Belge", "file"]];
        var tw = R((w - 20 - 8) / 3);
        for (var i = 0; i < turler.length; i++)
            O.btn(x + 10 + i * (tw + 4), cy, tw, 16, "modal_tur:" + turler[i][0], turler[i][1], t,
                { ikon: turler[i][2], aktif: (st.modal.tur2 || "txt") === turler[i][0] });
        cy += 22;
    }
    if (d.girdi) {
        O.alan(x + 10, cy, w - 20, 18, t, "", true);
        O.tb("tb_modal", x + 12, cy + 1, w - 24, 16);
        cy += 26;
    }
    O.btn(x + w - 170, y + h - 24, 76, 17, "modal_iptal", "Vazgec", t, {});
    O.btn(x + w - 88, y + h - 24, 78, 17, "modal_ok", d.onay, t, { tip: d.tehlike ? "tehlike" : "ana" });
}

function cizToast(O, st, L, t) {
    var to = st.toast;
    if (!to || !to.m || nowMs() - to.ts > 4500) return;
    var s = kes(to.m, Math.min(360, L.W - 60));
    var w = gen(s) + 34, h = 18;
    var x = R((L.W - w) / 2), y = L.H - L.DK - h - 8;
    var renk = to.tip === "hata" ? t.kotu : (to.tip === "iyi" ? t.iyi : t.vurgu);
    O.sh(x, y, w, h, 5);
    O.yr(x, y, w, h, alfa(koyu(t.bg, 0.2), 0xf4));
    O.cerceve(x, y, w, h, alfa(renk, 0xaa));
    O.r(x + 1, y + 2, 2, h - 4, renk);
    O.i(to.tip === "hata" ? "exclamation" : (to.tip === "iyi" ? "saved" : "bubble"), x + 12, y + 9, renk);
    O.t(s, x + 22, y + 6, t.yazi, 0);
}

// =====================================================================
//  POSTA UYGULAMASI
// =====================================================================
function cizPosta(A, p, st, L, t) {
    var x0 = L.cx, y0 = L.cy, W = L.cw, H = L.ch;
    var kutu = benimKutu(p);
    var NW = clamp(R(W * 0.2), 84, 118);

    // ---- sol menu ----
    A.yr(x0, y0, NW, H, t.pan2);
    A.btn(x0 + 4, y0 + 4, NW - 8, L.BH + 2, "posta_yeni", "Yeni posta", t, { tip: "ana", ikon: "add" });
    var oy = y0 + L.BH + 10, oh = L.kucuk ? 16 : 18;
    for (var i = 0; i < POSTA_KLASOR.length; i++) {
        var k = POSTA_KLASOR[i];
        if (k.id === "rehber") { A.ayrac(x0 + 6, oy + 2, NW - 12, t); oy += 6; }
        var sayi = k.id === "rehber" ? 0 : klasorSay(kutu, k.id);
        var aktif = !st.yaz && st.pk === k.id;
        A.ogeSatir(x0 + 3, oy, NW - 6, oh, "posta_klasor:" + k.id, k.ad, k.ikon, sayi, aktif, t,
            k.id === "gelen" && sayi ? t.vurgu : undefined);
        oy += oh + 1;
    }
    // depolama
    if (oy + 26 < y0 + H) {
        var by = y0 + H - 20;
        A.t("Depo", x0 + 6, by - 2, t.soluk, 0);
        A.t(kutu.length + "/" + CONFIG.maxMail, x0 + NW - 6, by - 2, t.soluk, 1);
        var oran = kutu.length / CONFIG.maxMail;
        A.bar(x0 + 6, by + 9, NW - 12, 4, oran, oran > 0.85 ? t.kotu : t.vurgu, t);
    }

    var rx = x0 + NW + 5, rw = W - NW - 5;
    if (st.yaz) { cizPostaYaz(A, p, st, L, t, rx, y0, rw, H); return; }
    if (st.pk === "rehber") { cizRehber(A, p, st, L, t, rx, y0, rw, H); return; }

    var liste = mailListe(kutu, st.pk, st.para, st.pfiltre);
    var tek = rw < 330;           // dar ekran: tek panel
    var LW = tek ? rw : clamp(R(rw * 0.44), 140, 250);
    var okuX = rx + LW + 5, okuW = rw - LW - 5;
    var secili = mailBul(kutu, st.psec);
    if (tek && secili) { cizPostaOku(A, p, st, L, t, rx, y0, rw, H, secili, true); return; }

    // ---- liste ----
    A.yr(rx, y0, LW, H, t.pan2);
    var hy = y0 + 4;
    var bw = 16, araW = LW - 8 - (bw + 2) * 2;
    A.alan(rx + 4, hy, araW, 16, t);
    if (!st.para) A.i("search", rx + 4 + araW - 9, hy + 8, alfa(t.soluk, 0x88));
    A.tb("tb_para", rx + 6, hy, araW - 16, 16);
    A.btn(rx + 6 + araW, hy, bw, 16, "posta_filtre", "", t, { ikon: "filter", aktif: st.pfiltre });
    if (st.pk === "cop") A.btn(rx + 8 + araW + bw, hy, bw, 16, "posta_bosalt", "", t, { ikon: "remove", tip: "tehlike" });
    else A.btn(rx + 8 + araW + bw, hy, bw, 16, "posta_hepsiokundu", "", t, { ikon: "visible" });

    var ly = hy + 20, lh = H - (ly - y0) - 18;
    var S = L.SATIR;
    var per = Math.max(1, Math.floor(lh / S));
    var maxS = Math.max(0, Math.ceil(liste.length / per) - 1);
    var sayfa = Math.min(st.psayfa || 0, maxS);
    if (!liste.length) {
        A.i(st.para ? "search" : "bubble", rx + LW / 2, ly + 30, t.cizgi);
        A.t(st.para ? "Sonuc yok" : (st.pfiltre ? "Okunmamis posta yok" : "Bu klasor bos"), rx + LW / 2, ly + 44, t.soluk, 0.5);
    }
    var ay = ayarlarAl(p);
    for (var j = 0; j < per; j++) {
        var idx = sayfa * per + j;
        if (idx >= liste.length) break;
        var m = liste[idx];
        var yy = ly + j * S;
        var sec = secili && secili.id === m.id;
        if (sec) A.yr(rx + 2, yy, LW - 4, S - 1, alfa(t.vurgu, 0x50));
        else if (j % 2) A.r(rx + 2, yy, LW - 4, S - 1, 0x0affffff);
        var okunmadi = m.kutu === "gelen" && !m.okundu;
        if (okunmadi) A.r(rx + 2, yy + 2, 2, S - 5, t.vurgu2);
        var kisi = (m.kutu === "giden" || m.kutu === "taslak") ? (m.kime || "(alici yok)") : m.kim;
        var av = S - 8;
        var ny = yy + R((S - 20) / 2) + 1, ky = ny + 10;
        avatar(A, rx + 6, yy + 3, av, m.kutu === "taslak" ? "?" : kisi);
        var tx = rx + 10 + av;
        var zaman = tsKisa(m.ts, ay.saat24);
        var sagW = gen(zaman) + 4;
        var isaret = "";
        if (m.yildiz) isaret += "*";
        A.tk((m.kutu === "giden" ? "> " : "") + kisi, tx, ny, LW - (tx - rx) - sagW - 6, okunmadi ? t.yazi : acik(t.soluk, 0.2), 0);
        A.t(zaman, rx + LW - 5, ny, okunmadi ? t.vurgu2 : t.soluk, 1);
        var ikonW = 0;
        if (m.kargo) ikonW += 10;
        if (m.ek) ikonW += 10;
        if (m.yildiz) ikonW += 8;
        if (m.onem) ikonW += 6;
        if (m.kutu === "giden" && alindiSay(m) > 0) ikonW += 14;
        A.tk(m.konu, tx, ky, LW - (tx - rx) - ikonW - 6, okunmadi ? t.yazi : t.soluk, 0);
        var ix = rx + LW - 8;
        if (m.kutu === "giden" && alindiSay(m) > 0) {
            var tik = alindiSay(m) >= aliciSay(m) ? "vv" : "v";
            A.t(tik, rx + LW - 5, ky, t.iyi, 1);
            ix -= gen(tik) + 2;
        }
        if (m.yildiz) { A.t("*", ix, ky, t.uyari, 0.5); ix -= 8; }
        if (m.ek) { A.r(ix - 3, ky, 6, 8, t.soluk); A.r(ix - 2, ky + 1, 4, 1, t.pan2); ix -= 10; }
        if (m.kargo) { A.r(ix - 4, ky + 1, 8, 6, m.kargo.alindi ? t.soluk : t.uyari); A.r(ix - 4, ky + 3, 8, 1, 0x66000000); ix -= 10; }
        if (m.onem) A.t("!", ix, ky, t.kotu, 0.5);
        A.hov(rx + 2, yy, LW - 4, S - 1, 0x14ffffff);
        A.hit(rx + 2, yy, LW - 4, S - 1, "posta_ac:" + m.id);
    }
    // sayfa
    var fy = y0 + H - 16;
    A.t((sayfa + 1) + "/" + (maxS + 1) + "  (" + liste.length + ")", rx + 6, fy + 4, t.soluk, 0);
    A.btn(rx + LW - 38, fy, 16, 14, "posta_sayfa:-", "", t, { ikon: "move_left", kapali: sayfa <= 0 });
    A.btn(rx + LW - 20, fy, 16, 14, "posta_sayfa:+", "", t, { ikon: "move_right", kapali: sayfa >= maxS });

    if (tek) return;
    if (secili) cizPostaOku(A, p, st, L, t, okuX, y0, okuW, H, secili, false);
    else {
        A.yr(okuX, y0, okuW, H, t.pan2);
        A.i("bubble", okuX + okuW / 2, y0 + H / 2 - 14, t.cizgi);
        A.t("Bir posta sec", okuX + okuW / 2, y0 + H / 2, t.soluk, 0.5);
        A.t(klasorSay(kutu, "gelen") + " okunmamis posta", okuX + okuW / 2, y0 + H / 2 + 11, alfa(t.soluk, 0x99), 0.5);
    }
}

function cizPostaOku(A, p, st, L, t, x, y, w, h, m, geri) {
    A.yr(x, y, w, h, t.pan2);
    var ay = ayarlarAl(p);
    var cy = y + 5;
    var bx = x + 5;
    if (geri) { A.btn(x + 4, cy, 16, 14, "posta_geri", "", t, { ikon: "move_left" }); bx = x + 24; }
    // konu
    var bas = sar(m.konu, w - (bx - x) - 26, 2);
    for (var i = 0; i < bas.length; i++) A.t(bas[i], bx, cy + 2 + i * 10, t.yazi, 0);
    A.btn(x + w - 20, cy, 16, 14, "posta_yildiz:" + m.id, "", t, { ikon: "favorite", tip: "hayalet", fg: m.yildiz ? t.uyari : t.soluk });
    cy += bas.length * 10 + 6;
    // gonderen
    avatar(A, x + 5, cy, 18, m.kim);
    var gidenMi = m.kutu === "giden" || m.kutu === "taslak";
    A.tk((m.sys ? "[Sistem] " : "") + m.kim + (m.onem ? "  !" : ""), x + 28, cy, w - 34, m.sys ? t.uyari : t.yazi, 0);
    A.tk("Kime: " + (m.kime || "-"), x + 28, cy + 10, w - 34, t.soluk, 0);
    cy += 21;
    A.t(gunAdi(m.ts) + ", " + tsTarih(m.ts) + "  " + tsSaat(m.ts, ay.saat24), x + 5, cy, alfa(t.soluk, 0xbb), 0);
    if (m.kutu === "giden") {
        var n = alindiSay(m), top = aliciSay(m);
        A.t(n ? (n >= top ? "Okundu" : "Okundu " + n + "/" + top) : "Iletildi", x + w - 6, cy, n ? t.iyi : t.soluk, 1);
    }
    cy += 11;
    A.ayrac(x + 4, cy, w - 8, t);
    cy += 4;
    // ek / kargo kartlari
    if (m.ek) {
        A.yr(x + 4, cy, w - 8, 18, t.pan3);
        A.i(m.ek.tur === "cizim" ? "image" : "file", x + 13, cy + 9, m.ek.tur === "cizim" ? 0xffff8fb1 : 0xff7dd3fc);
        var etiket = m.kutu === "gelen" || m.kutu === "arsiv" ? (m.ekKaydedildi ? "Kaydedildi" : "Kaydet") : "";
        var ew = etiket ? gen(etiket) + 12 : 0;
        A.tk(m.ek.ad + (m.ek.tur !== "cizim" ? "  (" + boyutStr(str(m.ek.icerik).length) + ")" : ""), x + 22, cy + 5, w - 34 - ew, t.yazi, 0);
        if (etiket) A.btn(x + w - ew - 7, cy + 2, ew, 14, "posta_ekkaydet:" + m.id, etiket, t, { tip: m.ekKaydedildi ? "" : "ana", kapali: !!m.ekKaydedildi });
        A.hov(x + 4, cy, w - 16 - ew, 18, 0x12ffffff);
        A.hit(x + 4, cy, w - 16 - ew, 18, "posta_ekbak:" + m.id);
        cy += 21;
    }
    if (m.kargo) {
        A.yr(x + 4, cy, w - 8, 18, koyu(t.uyari, 0.72));
        A.r(x + 9, cy + 5, 9, 8, t.uyari); A.r(x + 9, cy + 7, 9, 1, 0x66000000); A.r(x + 13, cy + 5, 1, 8, 0x66000000);
        var kd = m.kargo, kEt = "", kAct = "";
        if (m.kutu === "giden") kEt = kd.alindi ? "Teslim edildi" : "Bekliyor";
        else if (kd.iade) kEt = "Iade edildi";
        else if (kd.alindi) kEt = "Teslim alindi";
        var kw2 = 0;
        if (!kEt && m.kutu !== "giden") {
            kw2 = 108;
            A.btn(x + w - 60, cy + 2, 53, 14, "posta_kargoal:" + m.id, "Teslim al", t, { tip: "basari" });
            if (!m.sys) A.btn(x + w - 108, cy + 2, 46, 14, "posta_kargoiade:" + m.id, "Iade", t, {});
            else kw2 = 60;
        }
        A.tk("Kargo: " + kd.ad + " x" + kd.adet, x + 22, cy + 5, w - 34 - kw2 - (kEt ? gen(kEt) + 6 : 0), 0xffffffff, 0);
        if (kEt) A.t(kEt, x + w - 8, cy + 5, kd.alindi ? t.iyi : 0xffffe8b0, 1);
        cy += 21;
    }
    // govde
    var altH = 22;
    var govdeH = y + h - altH - cy - 2;
    var satirlar = sar(m.icerik, w - 14, 0);
    var per = Math.max(1, Math.floor(govdeH / 10));
    var maxS = Math.max(0, Math.ceil(satirlar.length / per) - 1);
    var sayfa = Math.min(st.pokuSayfa || 0, maxS);
    for (var s = 0; s < per; s++) {
        var li = sayfa * per + s;
        if (li >= satirlar.length) break;
        var satir = satirlar[li];
        var renk = t.yazi;
        if (satir.indexOf(">") === 0 || satir.indexOf("---") === 0) renk = t.soluk;
        if (satir === "-- ") renk = t.soluk;
        A.t(satir, x + 7, cy + s * 10, renk, 0);
    }
    if (maxS > 0) {
        A.btn(x + w - 20, cy, 16, 14, "posta_okusayfa:-", "", t, { ikon: "move_up", kapali: sayfa <= 0 });
        A.t((sayfa + 1) + "/" + (maxS + 1), x + w - 12, cy + 18, t.soluk, 0.5);
        A.btn(x + w - 20, cy + 30, 16, 14, "posta_okusayfa:+", "", t, { ikon: "move_down", kapali: sayfa >= maxS });
    }
    // arac cubugu
    var araclar = [];
    if (m.kutu === "cop") {
        araclar.push(["posta_geriyukle:" + m.id, "Geri al", "refresh", ""]);
        araclar.push(["posta_kalici:" + m.id, "Kalici sil", "remove", "tehlike"]);
    } else if (m.kutu === "taslak") {
        araclar.push(["posta_taslakac:" + m.id, "Duzenle", "edit", "ana"]);
        araclar.push(["posta_sil:" + m.id, "Sil", "remove", "tehlike"]);
    } else if (m.kutu === "giden") {
        araclar.push(["posta_ilet:" + m.id, "Ilet", "upload", "ana"]);
        araclar.push(["posta_tekrar:" + m.id, "Tekrar yaz", "dupe", ""]);
        araclar.push(["posta_sil:" + m.id, "Sil", "remove", "tehlike"]);
    } else {
        if (!m.sys) araclar.push(["posta_yanit:" + m.id, "Yanitla", "reverse", "ana"]);
        if (!m.sys && aliciSay(m) > 1) araclar.push(["posta_yanithepsi:" + m.id, "Tumune", "bubble", ""]);
        araclar.push(["posta_ilet:" + m.id, "Ilet", "upload", ""]);
        araclar.push(["posta_okunmadi:" + m.id, "Okunmadi", "invisible", ""]);
        araclar.push(["posta_arsiv:" + m.id, m.kutu === "arsiv" ? "Gelen'e" : "Arsiv", "folder", ""]);
        araclar.push(["posta_sil:" + m.id, "Sil", "remove", "tehlike"]);
    }
    aracCubugu(A, x + 4, y + h - altH + 2, w - 8, 17, araclar, t);
}

// genislige gore ikon+etiket veya sadece ikon
function aracCubugu(A, x, y, w, h, araclar, t) {
    var bosluk = 3, i, top = 0;
    var gw = [];
    for (i = 0; i < araclar.length; i++) { gw.push(gen(araclar[i][1]) + 24); top += gw[i] + bosluk; }
    var sadeIkon = top > w;
    var bw = sadeIkon ? Math.min(26, Math.floor((w - bosluk * (araclar.length - 1)) / araclar.length)) : 0;
    var cx = x;
    for (i = 0; i < araclar.length; i++) {
        var a = araclar[i];
        var ww = sadeIkon ? bw : gw[i];
        A.btn(cx, y, ww, h, a[0], sadeIkon ? "" : a[1], t, { ikon: a[2], tip: a[3] });
        cx += ww + bosluk;
    }
}

function cizPostaYaz(A, p, st, L, t, x, y, w, h) {
    var yz = st.yaz;
    A.yr(x, y, w, h, t.pan2);
    var baslik = yz.taslakId ? "Taslak" : (yz.mod === "yanit" ? "Yanit" : (yz.mod === "ilet" ? "Ilet" : "Yeni posta"));
    A.i("edit", x + 11, y + 10, t.vurgu2);
    A.t(baslik, x + 20, y + 6, t.yazi, 0);
    A.btn(x + w - 20, y + 3, 16, 14, "posta_vazgec", "", t, { ikon: "close", tip: "hayalet" });
    var lx = x + 6, fw = w - 12, cy = y + 21;
    var etW = 34;
    // kime
    A.t("Kime", lx, cy + 5, t.soluk, 0);
    A.alan(lx + etW, cy, fw - etW, 16, t);
    A.tb("tb_kime", lx + etW + 2, cy, fw - etW - 4, 16);
    cy += 18;
    // oneriler
    var oneriler = aliciOnerileri(yz.kime, 5);
    var ox = lx + etW;
    if (oneriler.length) {
        for (var i = 0; i < oneriler.length; i++) {
            var o = oneriler[i];
            var ow = gen(o.ad) + (o.cevrim ? 14 : 8);
            if (ox + ow > lx + fw) break;
            A.yr(ox, cy, ow, 11, o.cevrim ? alfa(t.iyi, 0x40) : t.pan3);
            if (o.cevrim) A.r(ox + 3, cy + 4, 3, 3, t.iyi);
            A.t(o.ad, ox + (o.cevrim ? 9 : 4), cy + 2, t.yazi, 0);
            A.hov(ox, cy, ow, 11, 0x30ffffff);
            A.hit(ox, cy, ow, 11, "posta_oneri:" + o.ad);
            ox += ow + 3;
        }
    } else {
        A.t("Virgulle birden fazla alici yazabilirsin.", ox, cy + 2, alfa(t.soluk, 0x99), 0);
    }
    cy += 14;
    // konu
    A.t("Konu", lx, cy + 5, t.soluk, 0);
    A.alan(lx + etW, cy, fw - etW, 16, t);
    A.tb("tb_konu", lx + etW + 2, cy, fw - etW - 4, 16);
    cy += 20;
    // govde
    var altH = 44;
    var gh = y + h - altH - cy;
    A.alan(lx, cy, fw, gh, t);
    A.tb("tb_mesaj", lx + 2, cy + 2, fw - 4, gh - 4);
    cy += gh + 4;
    // ek + kargo + onem
    var ex = lx;
    if (yz.ekId) {
        var ead = ekAd(yz.ekId, p) || "(silinmis)";
        var ew = Math.min(gen(ead) + 26, R(fw * 0.45));
        A.yr(ex, cy, ew, 15, t.pan3);
        A.i("file", ex + 8, cy + 7, 0xff7dd3fc);
        A.tk(ead, ex + 15, cy + 4, ew - 26, t.yazi, 0);
        A.btn(ex + ew - 12, cy + 2, 11, 11, "posta_ekkaldir", "", t, { ikon: "close", tip: "hayalet" });
        ex += ew + 4;
    } else {
        A.btn(ex, cy, 62, 15, "ovl:ek", "Dosya ekle", t, { ikon: "file" });
        ex += 66;
    }
    if (CONFIG.kargo) {
        var esya = eldekiEsya(p);
        var kt = yz.kargo ? (esya ? "Kargo: " + esya : "Kargo: elin bos!") : "Elindekini gonder";
        var kwid = Math.min(gen(kt) + 26, lx + fw - ex - 40);
        A.btn(ex, cy, kwid, 15, "posta_kargo", kt, t, { ikon: "download", aktif: !!yz.kargo, renk: yz.kargo ? koyu(t.uyari, 0.35) : undefined });
        ex += kwid + 4;
    }
    A.btn(lx + fw - 32, cy, 32, 15, "posta_onem", "!", t, { aktif: !!yz.onem, renk: yz.onem ? t.kotu : undefined });
    cy += 19;
    // butonlar
    var uz = str(yz.icerik).length;
    A.t(uz + "/" + CONFIG.maxGovde, lx, cy + 5, uz > CONFIG.maxGovde ? t.kotu : t.soluk, 0);
    A.btn(lx + fw - 72, cy, 72, L.BH, "posta_gonder", "Gonder", t, { tip: "ana", ikon: "upload" });
    A.btn(lx + fw - 136, cy, 60, L.BH, "posta_taslak", "Taslak", t, { ikon: "save" });
    if (fw > 260) A.btn(lx + fw - 196, cy, 56, L.BH, "posta_vazgec", "Vazgec", t, {});
}

function aliciOnerileri(kime, max) {
    var par = str(kime).split(/[,;]/);
    var son = lk(trim(par[par.length - 1]));
    var var1 = {};
    for (var i = 0; i < par.length - 1; i++) var1[lk(trim(par[i]))] = 1;
    var liste = rehberListe(), out = [];
    for (var j = 0; j < liste.length; j++) {
        var e = liste[j];
        if (var1[e.l]) continue;
        if (son && e.l.indexOf(son) < 0) continue;
        if (son && e.l === son) continue;
        out.push({ ad: e.ad, l: e.l, cevrim: cevrimiciMi(e.ad), son: e.son, bas: son ? (e.l.indexOf(son) === 0 ? 0 : 1) : 0 });
    }
    out.sort(function (a, b) {
        if (a.bas !== b.bas) return a.bas - b.bas;
        if (a.cevrim !== b.cevrim) return a.cevrim ? -1 : 1;
        return b.son - a.son;
    });
    return out.slice(0, max);
}

function cizRehber(A, p, st, L, t, x, y, w, h) {
    A.yr(x, y, w, h, t.pan2);
    var ay = ayarlarAl(p);
    A.i("bubble", x + 11, y + 10, t.vurgu2);
    A.t("Rehber", x + 20, y + 6, t.yazi, 0);
    var aw = Math.min(150, w - 90);
    A.alan(x + w - aw - 5, y + 3, aw, 15, t);
    if (!st.rara) A.i("search", x + w - 14, y + 10, alfa(t.soluk, 0x88));
    A.tb("tb_rara", x + w - aw - 3, y + 3, aw - 16, 15);
    var q = lk(trim(st.rara));
    var liste = rehberListe(), out = [];
    for (var i = 0; i < liste.length; i++) {
        var e = liste[i];
        if (q && e.l.indexOf(q) < 0) continue;
        e.cevrim = cevrimiciMi(e.ad);
        e.fav = favoriMi(ay, e.l);
        e.engel = engelliMi(ay, e.l);
        out.push(e);
    }
    out.sort(function (a, b) {
        if (a.fav !== b.fav) return a.fav ? -1 : 1;
        if (a.cevrim !== b.cevrim) return a.cevrim ? -1 : 1;
        return b.son - a.son;
    });
    var ly = y + 22, S = L.SATIR, lh = h - 22 - 18;
    var per = Math.max(1, Math.floor(lh / S));
    var maxS = Math.max(0, Math.ceil(out.length / per) - 1);
    var sayfa = Math.min(st.rsayfa || 0, maxS);
    if (!out.length) A.t(q ? "Eslesen oyuncu yok." : "Rehber bos.", x + w / 2, ly + 20, t.soluk, 0.5);
    for (var j = 0; j < per; j++) {
        var idx = sayfa * per + j;
        if (idx >= out.length) break;
        var o = out[idx], yy = ly + j * S;
        if (j % 2) A.r(x + 2, yy, w - 4, S - 1, 0x0affffff);
        avatar(A, x + 5, yy + 3, S - 7, o.ad);
        if (o.cevrim) { A.r(x + S - 5, yy + S - 8, 5, 5, t.pan2); A.r(x + S - 4, yy + S - 7, 3, 3, t.iyi); }
        var bx = x + w - 4;
        var bw = 18;
        bx -= bw; A.btn(bx, yy + R((S - 15) / 2), bw, 15, "rehber_engel:" + o.l, "", t, { ikon: o.engel ? "locked" : "unlocked", tip: "hayalet", fg: o.engel ? t.kotu : t.soluk });
        bx -= bw + 2; A.btn(bx, yy + R((S - 15) / 2), bw, 15, "rehber_fav:" + o.l, "", t, { ikon: "favorite", tip: "hayalet", fg: o.fav ? t.uyari : t.soluk });
        var yazW = w > 300 ? 46 : 20;
        bx -= yazW + 2; A.btn(bx, yy + R((S - 15) / 2), yazW, 15, "rehber_yaz:" + o.ad, w > 300 ? "Yaz" : "", t, { ikon: "edit", tip: "ana", kapali: o.engel });
        var tx = x + S + 2;
        A.tk(o.ad + (o.l === lk(pName(p)) ? " (sen)" : ""), tx, yy + R((S - 20) / 2) + 1, bx - tx - 4, o.engel ? t.soluk : t.yazi, 0);
        A.tk(o.engel ? "Engellendi" : (o.cevrim ? "Cevrimici" : "Son gorulme: " + sureStr(nowMs() - o.son)), tx, yy + R((S - 20) / 2) + 11, bx - tx - 4,
            o.engel ? t.kotu : (o.cevrim ? t.iyi : t.soluk), 0);
    }
    var fy = y + h - 16;
    A.t((sayfa + 1) + "/" + (maxS + 1) + "  (" + out.length + " oyuncu)", x + 6, fy + 4, t.soluk, 0);
    A.btn(x + w - 38, fy, 16, 14, "rehber_sayfa:-", "", t, { ikon: "move_left", kapali: sayfa <= 0 });
    A.btn(x + w - 20, fy, 16, 14, "rehber_sayfa:+", "", t, { ikon: "move_right", kapali: sayfa >= maxS });
}

// ek secici overlay
function cizEkSec(O, p, st, L, t) {
    var w = Math.min(280, L.W - 30), h = Math.min(210, L.H - L.TB - L.DK - 16);
    var x = R((L.W - w) / 2), y = R((L.H - h) / 2);
    O.sh(x, y, w, h, 10);
    O.yr(x, y, w, h, t.cizgi);
    O.yr(x + 1, y + 1, w - 2, h - 2, t.pan);
    O.hit(x, y, w, h, "yok");
    O.i("file", x + 12, y + 11, t.vurgu2);
    O.t("Dosya ekle", x + 22, y + 7, t.yazi, 0);
    O.btn(x + w - 20, y + 4, 16, 14, "ovl_kapat", "", t, { ikon: "close", tip: "hayalet" });
    var liste = [];
    var arr = dosyalarAl(p), i;
    for (i = 0; i < arr.length; i++) if (arr[i].tur === "txt" || arr[i].tur === "belge") liste.push({ id: arr[i].id, ad: arr[i].ad, tur: arr[i].tur, ek: boyutStr(dosyaBoyut(arr[i])) });
    var gal = galeriAl(p);
    for (i = 0; i < gal.length; i++) liste.push({ id: "g:" + gal[i].id, ad: gal[i].ad, tur: "cizim", ek: "cizim", px: gal[i].px });
    var S = 18, ly = y + 22, per = Math.max(1, Math.floor((h - 44) / S));
    var maxS = Math.max(0, Math.ceil(liste.length / per) - 1);
    var sayfa = Math.min(st.eksayfa || 0, maxS);
    if (!liste.length) O.t("Eklenebilir dosya yok.", x + w / 2, ly + 20, t.soluk, 0.5);
    for (var j = 0; j < per; j++) {
        var idx = sayfa * per + j;
        if (idx >= liste.length) break;
        var e = liste[idx], yy = ly + j * S;
        var sec = st.yaz && st.yaz.ekId === e.id;
        if (sec) O.yr(x + 4, yy, w - 8, S - 1, alfa(t.vurgu, 0x50));
        if (e.tur === "cizim") miniCiz(O, e.px, x + 8, yy + 2, 22, 14);
        else O.i("file", x + 18, yy + 9, dosyaTurRenk(e.tur));
        O.tk(e.ad, x + 34, yy + 5, w - 90, t.yazi, 0);
        O.t(e.ek, x + w - 10, yy + 5, t.soluk, 1);
        O.hov(x + 4, yy, w - 8, S - 1, 0x18ffffff);
        O.hit(x + 4, yy, w - 8, S - 1, "posta_eksec:" + e.id);
    }
    var fy = y + h - 20;
    O.t((sayfa + 1) + "/" + (maxS + 1), x + 8, fy + 4, t.soluk, 0);
    O.btn(x + w - 40, fy, 16, 14, "ek_sayfa:-", "", t, { ikon: "move_left", kapali: sayfa <= 0 });
    O.btn(x + w - 22, fy, 16, 14, "ek_sayfa:+", "", t, { ikon: "move_right", kapali: sayfa >= maxS });
}

// =====================================================================
//  DOSYALAR
// =====================================================================
function dosyaListe(p, st) {
    var arr = dosyalarAl(p);
    var q = lk(trAscii(trim(st.dara)));
    if (!q) return dosyaCocuklar(arr, st.dk);
    var out = [];
    for (var i = 0; i < arr.length; i++) if (lk(trAscii(arr[i].ad)).indexOf(q) >= 0 || (arr[i].tur !== "folder" && lk(trAscii(arr[i].icerik)).indexOf(q) >= 0)) out.push(arr[i]);
    return dosyaSirala(out);
}

function cizDosyalar(A, p, st, L, t) {
    var x0 = L.cx, y0 = L.cy, W = L.cw, H = L.ch;
    var arr = dosyalarAl(p);
    var SW = clamp(R(W * 0.2), 84, 118);
    // ---- kenar ----
    A.yr(x0, y0, SW, H, t.pan2);
    A.btn(x0 + 4, y0 + 4, SW - 8, L.BH + 2, "dosya_yeni", "Yeni", t, { tip: "ana", ikon: "add" });
    var yy = y0 + L.BH + 10, oh = L.kucuk ? 16 : 18;
    var hizli = [["", "Ana dizin", "server"], ["Belgeler", "Belgeler", "file"], ["Resimler", "Resimler", "image"], ["Indirilenler", "Indirilenler", "download"], ["Sistem", "Sistem", "processor"]];
    for (var i = 0; i < hizli.length; i++) {
        var kid = "";
        if (hizli[i][0]) { var kf = klasorBulAd(arr, hizli[i][0]); if (!kf) continue; kid = kf.id; }
        A.ogeSatir(x0 + 3, yy, SW - 6, oh, "dosya_git:" + kid, hizli[i][1], hizli[i][2], dosyaCocuklar(arr, kid).length,
            st.dk === kid && !st.dara, t);
        yy += oh + 1;
    }
    if (yy + 26 < y0 + H) {
        var by = y0 + H - 20;
        var toplam = 0;
        for (var b = 0; b < arr.length; b++) toplam += dosyaBoyut(arr[b]);
        A.t(arr.length + "/" + CONFIG.maxDosya, x0 + 6, by - 2, t.soluk, 0);
        A.t(boyutStr(toplam), x0 + SW - 6, by - 2, t.soluk, 1);
        A.bar(x0 + 6, by + 9, SW - 12, 4, arr.length / CONFIG.maxDosya, t.vurgu, t);
    }
    var rx = x0 + SW + 5, rw = W - SW - 5;
    // ---- yol + arama ----
    A.yr(rx, y0, rw, 22, t.pan2);
    var aw = clamp(R(rw * 0.32), 80, 150);
    A.alan(rx + rw - aw - 4, y0 + 3, aw, 16, t);
    if (!st.dara) A.i("search", rx + rw - 13, y0 + 11, alfa(t.soluk, 0x88));
    A.tb("tb_dara", rx + rw - aw - 2, y0 + 3, aw - 16, 16);
    var bx = rx + 5;
    A.btn(bx, y0 + 4, 16, 14, "dosya_yukari", "", t, { ikon: "move_up", tip: "hayalet", kapali: !st.dk });
    bx += 20;
    if (st.dara) A.tk("Arama: " + st.dara, bx, y0 + 8, rw - aw - 34, t.uyari, 0);
    else {
        var yol = dosyaYol(arr, st.dk), maxX = rx + rw - aw - 10;
        var parca = [{ id: "", ad: "~" }];
        for (var y1 = 0; y1 < yol.length; y1++) parca.push(yol[y1]);
        var bas = 0;
        while (bas < parca.length - 1) {
            var gw = 0;
            for (var q = bas; q < parca.length; q++) gw += gen(kes(parca[q].ad, 70)) + 10;
            if (bx + gw < maxX) break;
            bas++;
        }
        for (var s = bas; s < parca.length; s++) {
            var ad = kes(parca[s].ad, 70), w2 = gen(ad);
            var son = s === parca.length - 1;
            A.t(ad, bx, y0 + 8, son ? t.yazi : t.vurgu2, 0);
            if (!son) { A.hov(bx - 2, y0 + 4, w2 + 4, 14, 0x20ffffff); A.hit(bx - 2, y0 + 4, w2 + 4, 14, "dosya_git:" + parca[s].id); }
            bx += w2 + 3;
            if (!son) { A.t(">", bx, y0 + 8, t.soluk, 0); bx += 8; }
        }
    }
    var ly0 = y0 + 26, lh0 = H - 26;
    var secili = dosyaBul(arr, st.dsec);
    var tek = rw < 330;
    var LW = tek ? rw : clamp(R(rw * 0.42), 130, 230);
    if (tek && secili && secili.tur !== "folder") { cizDosyaDetay(A, p, st, L, t, rx, ly0, rw, lh0, secili, arr, true); return; }
    // ---- liste ----
    A.yr(rx, ly0, LW, lh0, t.pan2);
    var liste = dosyaListe(p, st);
    var S = L.kucuk ? 18 : 20;
    var per = Math.max(1, Math.floor((lh0 - 22) / S));
    var maxS = Math.max(0, Math.ceil(liste.length / per) - 1);
    var sayfa = Math.min(st.dsayfa || 0, maxS);
    if (!liste.length) {
        A.i(st.dara ? "search" : "folder", rx + LW / 2, ly0 + 30, t.cizgi);
        A.t(st.dara ? "Sonuc yok" : "Klasor bos", rx + LW / 2, ly0 + 44, t.soluk, 0.5);
    }
    for (var j = 0; j < per; j++) {
        var idx = sayfa * per + j;
        if (idx >= liste.length) break;
        var f = liste[idx], ry = ly0 + 3 + j * S;
        var sec = secili && secili.id === f.id;
        if (sec) A.yr(rx + 2, ry, LW - 4, S - 1, alfa(t.vurgu, 0x50));
        A.i(dosyaTurIkon(f.tur), rx + 11, ry + S / 2, dosyaTurRenk(f.tur));
        var meta = f.tur === "folder" ? String(dosyaCocuklar(arr, f.id).length) : boyutStr(dosyaBoyut(f));
        var mw = gen(meta) + 6;
        A.tk(f.ad, rx + 21, ry + R((S - 7) / 2), LW - 26 - mw, t.yazi, 0);
        A.t(meta, rx + LW - 5, ry + R((S - 7) / 2), t.soluk, 1);
        A.hov(rx + 2, ry, LW - 4, S - 1, 0x14ffffff);
        A.hit(rx + 2, ry, LW - 4, S - 1, "dosya_ac:" + f.id);
    }
    var fy = ly0 + lh0 - 16;
    A.t((sayfa + 1) + "/" + (maxS + 1), rx + 6, fy + 4, t.soluk, 0);
    A.btn(rx + LW - 38, fy, 16, 14, "dosya_sayfa:-", "", t, { ikon: "move_left", kapali: sayfa <= 0 });
    A.btn(rx + LW - 20, fy, 16, 14, "dosya_sayfa:+", "", t, { ikon: "move_right", kapali: sayfa >= maxS });
    if (tek) return;
    cizDosyaDetay(A, p, st, L, t, rx + LW + 5, ly0, rw - LW - 5, lh0, secili, arr, false);
}

function cizDosyaDetay(A, p, st, L, t, x, y, w, h, f, arr, geri) {
    A.yr(x, y, w, h, t.pan2);
    if (!f) {
        var kl = dosyaBul(arr, st.dk);
        A.i("folder", x + w / 2, y + h / 2 - 22, t.cizgi);
        A.t(kl ? kl.ad : "Ana dizin", x + w / 2, y + h / 2 - 8, t.yazi, 0.5);
        A.t(dosyaCocuklar(arr, st.dk).length + " oge", x + w / 2, y + h / 2 + 4, t.soluk, 0.5);
        A.t("Bir dosya sec veya yeni olustur.", x + w / 2, y + h / 2 + 18, alfa(t.soluk, 0x99), 0.5);
        return;
    }
    var bx = x + 5;
    if (geri) { A.btn(x + 4, y + 4, 16, 14, "dosya_kapat", "", t, { ikon: "move_left" }); bx = x + 24; }
    A.i(dosyaTurIkon(f.tur), bx + 6, y + 11, dosyaTurRenk(f.tur));
    A.tk(f.ad, bx + 15, y + 4, w - (bx - x) - 22, t.yazi, 0);
    A.tk(dosyaTurAd(f.tur) + "  -  " + tsTarih(f.ts) + " " + tsSaat(f.ts, true), bx + 15, y + 14, w - (bx - x) - 22, t.soluk, 0);
    var cy = y + 26;
    A.ayrac(x + 4, cy - 2, w - 8, t);
    var araclar;
    if (f.tur === "folder") {
        var n = dosyaCocuklar(arr, f.id).length;
        A.i("folder", x + w / 2, cy + 30, t.uyari);
        A.t(n + " oge", x + w / 2, cy + 44, t.soluk, 0.5);
        A.tk(dosyaYolStr(arr, f.id), x + w / 2, cy + 56, w - 12, alfa(t.soluk, 0xaa), 0.5);
        araclar = [["dosya_git:" + f.id, "Ac", "folder", "ana"], ["dosya_ad:" + f.id, "Adlandir", "edit", ""], ["dosya_sil:" + f.id, "Sil", "remove", "tehlike"]];
    } else if (f.tur === "cizim") {
        var g = galeriBul(galeriAl(p), f.galeriId);
        var pw = w - 16, ph = h - 60;
        if (g) {
            var s = Math.max(1, Math.floor(Math.min(pw / CONFIG.tuvalW, ph / CONFIG.tuvalH)));
            var gw = s * CONFIG.tuvalW, gh = s * CONFIG.tuvalH;
            tuvalCiz(A, g.px, x + R((w - gw) / 2), cy + 4, s, false);
        } else A.t("Cizim verisi yok.", x + w / 2, cy + 20, t.soluk, 0.5);
        araclar = [["galeri_duzenle:" + f.galeriId, "Duzenle", "edit", "ana"], ["dosya_postala:" + f.id, "Postala", "upload", ""], ["dosya_sil:" + f.id, "Sil", "remove", "tehlike"]];
    } else {
        var taslakVar = st.dtaslak && st.dtaslak.id === f.id && st.dtaslak.icerik !== f.icerik;
        var eh = h - (cy - y) - 26;
        A.alan(x + 4, cy, w - 8, eh, t);
        A.tb("tb_dosya", x + 6, cy + 2, w - 12, eh - 4);
        if (taslakVar) A.t("* kaydedilmedi", x + w - 6, y + 4, t.uyari, 1);
        araclar = [["dosya_kaydet", "Kaydet", "save", "ana"], ["dosya_postala:" + f.id, "Postala", "upload", ""], ["dosya_ad:" + f.id, "Ad", "edit", ""], ["dosya_sil:" + f.id, "Sil", "remove", "tehlike"]];
    }
    aracCubugu(A, x + 4, y + h - 20, w - 8, 17, araclar, t);
}

// =====================================================================
//  CIZIM (tuval ayri katmanda: boyarken sadece tuval yeniden gonderilir)
// =====================================================================
var ALETLER = [["firca", "Firca", "edit"], ["silgi", "Silgi", "remove"], ["doldur", "Doldur", "material"],
               ["cizgi", "Cizgi", "graph"], ["kutu", "Kutu", "maximize"], ["damla", "Damla", "visible"]];

function pxAl(px, x, y) { return PALET_HARF.indexOf(px.charAt(y * CONFIG.tuvalW + x)); }

// RLE ile tuval cizimi
function tuvalCiz(A, px, x, y, s, izgara) {
    var W = CONFIG.tuvalW, H = CONFIG.tuvalH;
    A.r(x - 1, y - 1, W * s + 2, H * s + 2, 0xff000000);
    for (var yy = 0; yy < H; yy++) {
        var xx = 0;
        while (xx < W) {
            var ch = px.charAt(yy * W + xx), bas = xx;
            while (xx < W && px.charAt(yy * W + xx) === ch) xx++;
            A.r(x + bas * s, y + yy * s, (xx - bas) * s, s, PALET[PALET_HARF.indexOf(ch)]);
        }
    }
    if (izgara && s >= 6) {
        for (var gx = 1; gx < W; gx++) A.r(x + gx * s, y, 1, H * s, gx % 8 === 0 ? 0x30000000 : 0x14000000);
        for (var gy = 1; gy < H; gy++) A.r(x, y + gy * s, W * s, 1, gy % 5 === 0 ? 0x30000000 : 0x14000000);
    }
}
// kucuk onizleme (ornekleme + RLE)
function miniCiz(A, px, x, y, w, h) {
    var W = CONFIG.tuvalW, H = CONFIG.tuvalH;
    var cols = Math.min(W, Math.max(4, Math.floor(w / 2))), rows = Math.max(3, R(cols * H / W));
    var cw = w / cols, chh = h / rows;
    for (var r = 0; r < rows; r++) {
        var sy = Math.min(H - 1, Math.floor((r + 0.5) * H / rows));
        var c = 0;
        while (c < cols) {
            var ch = px.charAt(sy * W + Math.min(W - 1, Math.floor((c + 0.5) * W / cols))), bas = c;
            while (c < cols && px.charAt(sy * W + Math.min(W - 1, Math.floor((c + 0.5) * W / cols))) === ch) c++;
            A.r(x + R(bas * cw), y + R(r * chh), R(c * cw) - R(bas * cw), R((r + 1) * chh) - R(r * chh), PALET[PALET_HARF.indexOf(ch)]);
        }
    }
}

function cizimGeo(L) {
    var TW = clamp(R(L.cw * 0.2), 86, 112);
    var ustH = 22;
    var alanX = L.cx + TW + 6, alanW = L.cw - TW - 6;
    var bilgi = alanW > 420;
    var cwMax = alanW - (bilgi ? 96 : 0) - 8;
    var s = clamp(Math.floor(Math.min(cwMax / CONFIG.tuvalW, (L.ch - ustH - 8) / CONFIG.tuvalH)), 3, 16);
    var gw = s * CONFIG.tuvalW, gh = s * CONFIG.tuvalH;
    var tx = alanX + R((alanW - (bilgi ? 96 : 0) - gw) / 2);
    var ty = L.cy + ustH + R((L.ch - ustH - gh) / 2);
    return { TW: TW, ustH: ustH, alanX: alanX, alanW: alanW, bilgi: bilgi, s: s, x: tx, y: ty, w: gw, h: gh };
}

function cizCizim(A, p, st, L, t) {
    var x0 = L.cx, y0 = L.cy, H = L.ch;
    var G = cizimGeo(L);
    // ---- arac sutunu ----
    A.yr(x0, y0, G.TW, H, t.pan2);
    var bw = R((G.TW - 10) / 2), bh = L.kucuk ? 15 : 17;
    for (var i = 0; i < ALETLER.length; i++) {
        var a = ALETLER[i];
        A.btn(x0 + 4 + (i % 2) * (bw + 2), y0 + 4 + Math.floor(i / 2) * (bh + 2), bw, bh, "cizim_alet:" + a[0], G.TW > 100 ? a[1] : "", t,
            { ikon: a[2], aktif: st.alet === a[0] });
    }
    var cy = y0 + 4 + 3 * (bh + 2) + 2;
    for (var b = 1; b <= 3; b++)
        A.btn(x0 + 4 + (b - 1) * R((G.TW - 8) / 3), cy, R((G.TW - 8) / 3) - 2, 13, "cizim_boyut:" + b, b + "px", t, { aktif: st.firca === b });
    cy += 15;
    A.btn(x0 + 4, cy, G.TW - 8, 13, "cizim_ayna", st.ayna ? "Ayna: acik" : "Ayna: kapali", t, { aktif: !!st.ayna, ikon: "reverse" });
    cy += 17;
    // palet
    var kolon = 4;
    var ps = Math.floor((G.TW - 8) / kolon);
    var satir = Math.ceil(PALET.length / kolon);
    var kalan = y0 + H - cy - 4;
    if (satir * ps > kalan) { kolon = 8; ps = Math.floor((G.TW - 8) / kolon); satir = Math.ceil(PALET.length / kolon); }
    for (var r = 0; r < PALET.length; r++) {
        var rx = x0 + 4 + (r % kolon) * ps, ry = cy + Math.floor(r / kolon) * ps;
        if (ry + ps > y0 + H) break;
        if (st.renk === r) A.r(rx, ry, ps, ps, 0xffffffff);
        A.r(rx + 1, ry + 1, ps - 2, ps - 2, PALET[r]);
        A.hit(rx, ry, ps, ps, "cizim_renk:" + r);
    }
    // ---- ust cubuk ----
    var ux = G.alanX, uw = G.alanW;
    A.yr(ux, y0, uw, G.ustH - 2, t.pan2);
    var aw = clamp(R(uw * 0.34), 70, 150);
    A.alan(ux + 4, y0 + 2, aw, 16, t);
    A.tb("tb_baslik", ux + 6, y0 + 2, aw - 4, 16);
    var araclar = [["cizim_geri", "Geri", "move_left", ""], ["cizim_ileri", "Ileri", "move_right", ""],
                   ["cizim_temizle", "Temizle", "remove", "tehlike"], ["cizim_kaydet", "Kaydet", "save", "ana"], ["app:galeri", "Galeri", "image", ""]];
    aracCubugu(A, ux + aw + 8, y0 + 2, uw - aw - 12, 16, araclar, t);
    // ---- bilgi ----
    if (G.bilgi) {
        var ix = ux + uw - 92, iy = G.y;
        A.yr(ix, iy, 92, G.h, t.pan2);
        A.t("Renk", ix + 6, iy + 5, t.soluk, 0);
        A.r(ix + 6, iy + 16, 30, 20, 0xff000000);
        A.r(ix + 7, iy + 17, 28, 18, PALET[st.renk]);
        A.t("#" + ("000000" + (PALET[st.renk] & 0xffffff).toString(16)).slice(-6).toUpperCase(), ix + 40, iy + 22, t.yazi, 0);
        var al = "";
        for (var q = 0; q < ALETLER.length; q++) if (ALETLER[q][0] === st.alet) al = ALETLER[q][1];
        A.t("Alet: " + al, ix + 6, iy + 42, t.yazi, 0);
        A.t("Boyut: " + st.firca + "px", ix + 6, iy + 53, t.yazi, 0);
        A.t("Galeri: " + galeriAl(p).length + "/" + CONFIG.maxGaleri, ix + 6, iy + 64, t.soluk, 0);
        var ip = sar("Sol tik: boya. Sag tik: sil. Cizgi ve kutu iki tik ister.", 80, 6);
        for (var k = 0; k < ip.length; k++) if (iy + 80 + k * 10 < iy + G.h - 4) A.t(ip[k], ix + 6, iy + 80 + k * 10, alfa(t.soluk, 0xbb), 0);
    }
}
function cizCizimTuval(T, p, st, L, t) {
    var G = cizimGeo(L);
    var tv = tuvalAl(p);
    T.sh(G.x, G.y, G.w, G.h, 4);
    tuvalCiz(T, tv.px, G.x, G.y, G.s, true);
    if (st.bas) {
        var bp = st.bas.split(",");
        var bx = Number(bp[0]), by = Number(bp[1]);
        T.cerceve(G.x + bx * G.s - 1, G.y + by * G.s - 1, G.s + 2, G.s + 2, t.uyari);
    }
    // hover hucre izi
    T.hit(G.x, G.y, G.w, G.h, "cizim_px");
    st.geo = [G.x, G.y, G.s];
}

// boyama islemleri (px dizesi uzerinde)
function pxYaz(dz, x, y, ri) {
    if (x < 0 || y < 0 || x >= CONFIG.tuvalW || y >= CONFIG.tuvalH) return;
    dz[y * CONFIG.tuvalW + x] = PALET_HARF.charAt(ri);
}
function fircaBas(dz, x, y, ri, boyut, ayna) {
    var b = -Math.floor((boyut - 1) / 2);
    for (var oy = 0; oy < boyut; oy++) for (var ox = 0; ox < boyut; ox++) {
        pxYaz(dz, x + b + ox, y + b + oy, ri);
        if (ayna) pxYaz(dz, CONFIG.tuvalW - 1 - (x + b + ox), y + b + oy, ri);
    }
}
function cizgiBas(dz, x0, y0, x1, y1, ri, boyut, ayna) {
    var dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, err = dx - dy, g = 0;
    while (g++ < 200) {
        fircaBas(dz, x0, y0, ri, boyut, ayna);
        if (x0 === x1 && y0 === y1) break;
        var e2 = 2 * err;
        if (e2 > -dy) { err -= dy; x0 += sx; }
        if (e2 < dx) { err += dx; y0 += sy; }
    }
}
function kutuBas(dz, x0, y0, x1, y1, ri, boyut, ayna) {
    cizgiBas(dz, x0, y0, x1, y0, ri, boyut, ayna); cizgiBas(dz, x1, y0, x1, y1, ri, boyut, ayna);
    cizgiBas(dz, x1, y1, x0, y1, ri, boyut, ayna); cizgiBas(dz, x0, y1, x0, y0, ri, boyut, ayna);
}
function doldurBas(dz, x, y, ri) {
    var W = CONFIG.tuvalW, H = CONFIG.tuvalH;
    var hedef = PALET_HARF.charAt(ri), eski = dz[y * W + x];
    if (eski === hedef) return;
    var kuyruk = [x, y], g = 0;
    while (kuyruk.length && g++ < 4000) {
        var cy = kuyruk.pop(), cx = kuyruk.pop();
        if (cx < 0 || cy < 0 || cx >= W || cy >= H || dz[cy * W + cx] !== eski) continue;
        dz[cy * W + cx] = hedef;
        kuyruk.push(cx + 1, cy, cx - 1, cy, cx, cy + 1, cx, cy - 1);
    }
}

// =====================================================================
//  GALERI
// =====================================================================
function cizGaleri(A, p, st, L, t) {
    var x0 = L.cx, y0 = L.cy, W = L.cw, H = L.ch;
    var gal = galeriAl(p);
    var secili = galeriBul(gal, st.gsec);
    var tek = W < 430;
    var DW = tek ? 0 : clamp(R(W * 0.36), 150, 260);
    if (tek && secili) { cizGaleriDetay(A, p, st, L, t, x0, y0, W, H, secili, true); return; }
    var gw = W - DW - (DW ? 5 : 0);
    A.yr(x0, y0, gw, H, t.pan2);
    A.i("image", x0 + 11, y0 + 10, t.vurgu2);
    A.t("Galeri", x0 + 20, y0 + 6, t.yazi, 0);
    A.t(gal.length + "/" + CONFIG.maxGaleri, x0 + 60, y0 + 6, t.soluk, 0);
    A.btn(x0 + gw - 70, y0 + 3, 66, 15, "app:cizim", "Yeni cizim", t, { tip: "ana", ikon: "add" });
    var kw = L.kucuk ? 78 : 96;
    var kh = R(kw * CONFIG.tuvalH / CONFIG.tuvalW) + 16;
    var kol = Math.max(1, Math.floor((gw - 8) / (kw + 6)));
    var sat = Math.max(1, Math.floor((H - 22 - 18) / (kh + 6)));
    var per = kol * sat;
    var maxS = Math.max(0, Math.ceil(gal.length / per) - 1);
    var sayfa = Math.min(st.gsayfa || 0, maxS);
    var ox = x0 + R((gw - kol * (kw + 6) + 6) / 2);
    if (!gal.length) {
        A.i("image", x0 + gw / 2, y0 + H / 2 - 10, t.cizgi);
        A.t("Henuz cizim yok", x0 + gw / 2, y0 + H / 2 + 4, t.soluk, 0.5);
    }
    for (var i = 0; i < per; i++) {
        var idx = sayfa * per + i;
        if (idx >= gal.length) break;
        var g = gal[idx];
        var gx = ox + (i % kol) * (kw + 6), gy = y0 + 22 + Math.floor(i / kol) * (kh + 6);
        var sec = secili && secili.id === g.id;
        A.yr(gx, gy, kw, kh, sec ? t.vurgu : t.cizgi);
        A.yr(gx + 1, gy + 1, kw - 2, kh - 2, t.pan3);
        miniCiz(A, g.px, gx + 3, gy + 3, kw - 6, kh - 19);
        A.tk(g.ad, gx + 4, gy + kh - 12, kw - 8, sec ? t.yazi : t.soluk, 0);
        A.hov(gx, gy, kw, kh, 0x20ffffff);
        A.hit(gx, gy, kw, kh, "galeri_sec:" + g.id);
    }
    var fy = y0 + H - 16;
    A.t((sayfa + 1) + "/" + (maxS + 1), x0 + 6, fy + 4, t.soluk, 0);
    A.btn(x0 + gw - 38, fy, 16, 14, "galeri_sayfa:-", "", t, { ikon: "move_left", kapali: sayfa <= 0 });
    A.btn(x0 + gw - 20, fy, 16, 14, "galeri_sayfa:+", "", t, { ikon: "move_right", kapali: sayfa >= maxS });
    if (DW) cizGaleriDetay(A, p, st, L, t, x0 + gw + 5, y0, DW, H, secili, false);
}
function cizGaleriDetay(A, p, st, L, t, x, y, w, h, g, geri) {
    A.yr(x, y, w, h, t.pan2);
    if (!g) {
        A.i("image", x + w / 2, y + h / 2 - 10, t.cizgi);
        A.t("Bir cizim sec", x + w / 2, y + h / 2 + 4, t.soluk, 0.5);
        return;
    }
    var bx = x + 6;
    if (geri) { A.btn(x + 4, y + 4, 16, 14, "galeri_kapat", "", t, { ikon: "move_left" }); bx = x + 24; }
    A.tk(g.ad, bx, y + 5, w - (bx - x) - 6, t.yazi, 0);
    A.t(tsTarih(g.ts) + " " + tsSaat(g.ts, true), bx, y + 15, t.soluk, 0);
    var pw = w - 12, ph = h - 70;
    var s = Math.max(1, Math.floor(Math.min(pw / CONFIG.tuvalW, ph / CONFIG.tuvalH)));
    tuvalCiz(A, g.px, x + R((w - s * CONFIG.tuvalW) / 2), y + 30, s, false);
    var araclar = [["galeri_duzenle:" + g.id, "Duzenle", "edit", "ana"], ["galeri_postala:" + g.id, "Postala", "upload", ""],
                   ["galeri_ad:" + g.id, "Ad", "edit", ""], ["galeri_sil:" + g.id, "Sil", "remove", "tehlike"]];
    aracCubugu(A, x + 4, y + h - 20, w - 8, 17, araclar, t);
}

// =====================================================================
//  HABERLER
// =====================================================================
function haberListe(st) {
    var arr = haberleriAl(), out = [];
    if (st.hk !== "Tumu" && !kategoriVarMi(st.hk)) st.hk = "Tumu";
    for (var i = 0; i < arr.length; i++) if (st.hk === "Tumu" || lk(arr[i].kategori) === lk(st.hk)) out.push(arr[i]);
    out.sort(function (a, b) { return b.ts - a.ts; });
    return out;
}
function cizHaber(A, p, st, L, t) {
    var x0 = L.cx, y0 = L.cy, W = L.cw, H = L.ch;
    var NW = clamp(R(W * 0.2), 84, 118);
    var arr = haberleriAl();
    var okunan = okunanHaberler(p), om = {};
    for (var o = 0; o < okunan.length; o++) om[okunan[o]] = 1;
    A.yr(x0, y0, NW, H, t.pan2);
    var yetki = yetkiliMi(p);
    var yy = y0 + 4;
    if (yetki) { A.btn(x0 + 4, yy, NW - 8, L.BH + 2, "haber_yaz", "Haber yaz", t, { tip: "ana", ikon: "edit" }); yy += L.BH + 6; }
    var katlar = ["Tumu"].concat(kategoriler());
    if (st.hk !== "Tumu" && !kategoriVarMi(st.hk)) st.hk = "Tumu";
    var oh = L.kucuk ? 16 : 18;
    var altSinir = y0 + H - 22 - (yetki ? oh + 2 : 0);
    for (var i = 0; i < katlar.length; i++) {
        if (yy + oh > altSinir) break;
        var n = 0;
        for (var j = 0; j < arr.length; j++) if ((i === 0 || lk(arr[j].kategori) === lk(katlar[i])) && !om[arr[j].id]) n++;
        var aktif = !st.hyaz && lk(st.hk) === lk(katlar[i]);
        var silW = (yetki && aktif && i > 0) ? 14 : 0;
        A.ogeSatir(x0 + 3, yy, NW - 6 - silW, oh, "haber_kat:" + katlar[i], katlar[i], null, n, aktif, t);
        if (i > 0 && !silW) A.r(x0 + NW - 8, yy + R(oh / 2) - 1, 3, 3, kategoriRenk(katlar[i]));
        if (silW) A.btn(x0 + NW - 17, yy + R((oh - 14) / 2), 14, 14, "haber_katsil:" + katlar[i], "", t, { ikon: "close", tip: "hayalet", fg: t.kotu });
        yy += oh + 1;
    }
    if (yetki && kategoriler().length < CONFIG.maxKategori) {
        A.btn(x0 + 4, yy + 2, NW - 8, oh - 2, "haber_katekle", "Kategori", t, { ikon: "add", tip: "hayalet", fg: t.soluk });
        yy += oh + 2;
    }
    if (yy + 22 < y0 + H) A.btn(x0 + 4, y0 + H - 20, NW - 8, 16, "haber_tumu", "Tumu okundu", t, { ikon: "visible" });

    var rx = x0 + NW + 5, rw = W - NW - 5;
    if (st.hyaz) { cizHaberYaz(A, p, st, L, t, rx, y0, rw, H); return; }
    var liste = haberListe(st);
    var secili = null;
    for (var s = 0; s < arr.length; s++) if (arr[s].id === st.hsec) secili = arr[s];
    var tek = rw < 330;
    if (tek && secili) { cizHaberOku(A, p, st, L, t, rx, y0, rw, H, secili, true, yetki); return; }
    var LW = tek ? rw : clamp(R(rw * 0.45), 140, 250);
    A.yr(rx, y0, LW, H, t.pan2);
    var S = L.kucuk ? 30 : 36;
    var per = Math.max(1, Math.floor((H - 22) / S));
    var maxS = Math.max(0, Math.ceil(liste.length / per) - 1);
    var sayfa = Math.min(st.hsayfa || 0, maxS);
    if (!liste.length) A.t(st.hk === "Tumu" ? "Henuz haber yok." : "Bu kategoride haber yok.", rx + LW / 2, y0 + 30, t.soluk, 0.5);
    for (var q = 0; q < per; q++) {
        var idx = sayfa * per + q;
        if (idx >= liste.length) break;
        var h = liste[idx], ry = y0 + 3 + q * S;
        var sec = secili && secili.id === h.id, ok = !!om[h.id];
        if (sec) A.yr(rx + 2, ry, LW - 4, S - 2, alfa(t.vurgu, 0x50));
        A.r(rx + 3, ry + 2, 2, S - 6, kategoriRenk(h.kategori));
        var etiket = kategoriVarMi(h.kategori);
        if (etiket) A.tk(etiket.toUpperCase(), rx + 9, ry + 3, LW - 60, kategoriRenk(etiket), 0);
        else A.tk(h.yazar || "Haber", rx + 9, ry + 3, LW - 60, t.soluk, 0);
        A.t(tsKisa(h.ts, true), rx + LW - 5, ry + 3, t.soluk, 1);
        A.tk(h.baslik, rx + 9, ry + 13, LW - 16, ok ? t.soluk : t.yazi, 0);
        if (S > 32) A.tk(h.detay, rx + 9, ry + 23, LW - 16, alfa(t.soluk, 0xaa), 0);
        if (!ok) A.r(rx + LW - 7, ry + 14, 3, 3, t.vurgu2);
        A.hov(rx + 2, ry, LW - 4, S - 2, 0x14ffffff);
        A.hit(rx + 2, ry, LW - 4, S - 2, "haber_ac:" + h.id);
    }
    var fy = y0 + H - 16;
    A.t((sayfa + 1) + "/" + (maxS + 1), rx + 6, fy + 4, t.soluk, 0);
    A.btn(rx + LW - 38, fy, 16, 14, "haber_sayfa:-", "", t, { ikon: "move_left", kapali: sayfa <= 0 });
    A.btn(rx + LW - 20, fy, 16, 14, "haber_sayfa:+", "", t, { ikon: "move_right", kapali: sayfa >= maxS });
    if (tek) return;
    var ox = rx + LW + 5, ow = rw - LW - 5;
    if (secili) cizHaberOku(A, p, st, L, t, ox, y0, ow, H, secili, false, yetki);
    else {
        A.yr(ox, y0, ow, H, t.pan2);
        A.i("bookmark", ox + ow / 2, y0 + H / 2 - 10, t.cizgi);
        A.t("Bir haber sec", ox + ow / 2, y0 + H / 2 + 4, t.soluk, 0.5);
    }
}
function cizHaberOku(A, p, st, L, t, x, y, w, h, hb, geri, yetki) {
    A.yr(x, y, w, h, t.pan2);
    var cy = y + 5, bx = x + 6;
    if (geri) { A.btn(x + 4, cy, 16, 14, "haber_geri", "", t, { ikon: "move_left" }); bx = x + 24; }
    var etk = kategoriVarMi(hb.kategori);
    if (etk) {
        var kr = kategoriRenk(etk);
        var kw2 = gen(etk.toUpperCase()) + 8;
        A.yr(bx, cy + 1, kw2, 11, kr);
        A.t(etk.toUpperCase(), bx + kw2 / 2, cy + 3, 0xff0b1220, 0.5);
    } else A.t("HABER", bx, cy + 3, t.soluk, 0);
    if (yetki) A.btn(x + w - 20, cy, 16, 14, "haber_sil:" + hb.id, "", t, { ikon: "remove", tip: "hayalet", fg: t.kotu });
    cy += 16;
    var bas = sar(hb.baslik, w - 14, 3);
    for (var i = 0; i < bas.length; i++) A.t(bas[i], x + 6, cy + i * 10, t.yazi, 0);
    cy += bas.length * 10 + 3;
    A.tk((hb.yazar ? hb.yazar + "  -  " : "") + gunAdi(hb.ts) + " " + tsTarih(hb.ts) + " " + tsSaat(hb.ts, true), x + 6, cy, w - 12, t.soluk, 0);
    cy += 12;
    A.ayrac(x + 4, cy, w - 8, t);
    cy += 5;
    var satir = sar(hb.detay, w - 14, 0);
    var per = Math.max(1, Math.floor((y + h - cy - 6) / 10));
    var maxS = Math.max(0, Math.ceil(satir.length / per) - 1);
    var sayfa = Math.min(st.hokuSayfa || 0, maxS);
    for (var s = 0; s < per; s++) {
        var li = sayfa * per + s;
        if (li >= satir.length) break;
        A.t(satir[li], x + 7, cy + s * 10, t.yazi, 0);
    }
    if (maxS > 0) {
        A.btn(x + w - 20, cy, 16, 14, "haber_okusayfa:-", "", t, { ikon: "move_up", kapali: sayfa <= 0 });
        A.btn(x + w - 20, cy + 18, 16, 14, "haber_okusayfa:+", "", t, { ikon: "move_down", kapali: sayfa >= maxS });
    }
}
function cizHaberYaz(A, p, st, L, t, x, y, w, h) {
    var hy = st.hyaz;
    A.yr(x, y, w, h, t.pan2);
    A.i("edit", x + 11, y + 10, t.vurgu2);
    A.t("Haber yayinla", x + 20, y + 6, t.yazi, 0);
    A.btn(x + w - 20, y + 3, 16, 14, "haber_vazgec", "", t, { ikon: "close", tip: "hayalet" });
    var cy = y + 22;
    // kategori secimi (yoneticinin ekledikleri; "Yok" = kategorisiz), satira sigmazsa alta gecer
    var secenek = [""].concat(kategoriler());
    var bx = x + 6, satirN = 0;
    for (var i = 0; i < secenek.length; i++) {
        var ad = secenek[i] || "Yok";
        var bw = gen(ad) + 12;
        if (bx + bw > x + w - 6) { if (satirN >= 1) break; satirN++; bx = x + 6; cy += 18; }
        var sec = lk(hy.kat || "") === lk(secenek[i]);
        A.btn(bx, cy, bw, 15, "haber_yazkat:" + secenek[i], ad, t, { aktif: sec, renk: sec && secenek[i] ? koyu(kategoriRenk(secenek[i]), 0.35) : undefined });
        bx += bw + 3;
    }
    if (secenek.length === 1) A.t("Kategori eklemek icin soldaki + Kategori", bx + 4, cy + 4, t.soluk, 0);
    cy += 20;
    A.t("Baslik", x + 6, cy + 5, t.soluk, 0);
    A.alan(x + 44, cy, w - 50, 16, t);
    A.tb("tb_hb", x + 46, cy, w - 54, 16);
    cy += 20;
    var gh = y + h - cy - 26;
    A.alan(x + 6, cy, w - 12, gh, t);
    A.tb("tb_hd", x + 8, cy + 2, w - 16, gh - 4);
    A.btn(x + w - 86, y + h - 21, 80, L.BH, "haber_yayinla", "Yayinla", t, { tip: "ana", ikon: "upload" });
    A.t("Tum oyunculara bildirim gider.", x + 6, y + h - 16, t.soluk, 0);
}

// =====================================================================
//  AYARLAR
// =====================================================================
var AYAR_SEKME = [["genel", "Genel", "gear"], ["gorunum", "Gorunum", "image"], ["posta", "Posta", "bubble"], ["veri", "Veriler", "server"], ["hakkinda", "Hakkinda", "help"]];
function cizAyar(A, p, st, L, t) {
    var x0 = L.cx, y0 = L.cy, W = L.cw, H = L.ch;
    var NW = clamp(R(W * 0.2), 84, 118);
    var ay = ayarlarAl(p);
    A.yr(x0, y0, NW, H, t.pan2);
    var yy = y0 + 4, oh = L.kucuk ? 17 : 19;
    for (var i = 0; i < AYAR_SEKME.length; i++) {
        A.ogeSatir(x0 + 3, yy, NW - 6, oh, "ayar_sekme:" + AYAR_SEKME[i][0], AYAR_SEKME[i][1], AYAR_SEKME[i][2], 0, st.ak === AYAR_SEKME[i][0], t);
        yy += oh + 1;
    }
    var x = x0 + NW + 5, w = W - NW - 5;
    A.yr(x, y0, w, H, t.pan2);
    var cy = y0 + 6;
    function baslik(s) { A.t(s, x + 8, cy, t.vurgu2, 0); cy += 12; }
    function satir(etiket, aciklama, deger, act) {
        A.yr(x + 5, cy, w - 10, 24, t.pan3);
        A.t(etiket, x + 11, cy + 4, t.yazi, 0);
        A.tk(aciklama, x + 11, cy + 14, w - 50, t.soluk, 0);
        A.anahtar(x + w - 34, cy + 7, deger, t);
        A.hov(x + 5, cy, w - 10, 24, 0x10ffffff);
        A.hit(x + 5, cy, w - 10, 24, act);
        cy += 27;
    }
    if (st.ak === "genel") {
        baslik("TERCIHLER");
        satir("Sohbet bildirimleri", "Yeni posta ve haberler sohbette de yazilir", ay.bildirim, "ayar_ac:bildirim");
        satir("24 saat bicimi", "Kapaliyken 12 saat (AM/PM)", ay.saat24, "ayar_ac:saat24");
        satir("Arayuz sesleri", "Tiklama ve bildirim sesleri", ay.ses, "ayar_ac:ses");
        if (cy + 40 < y0 + H) {
            cy += 4;
            baslik("BILGISAYAR");
            A.t("Kullanici: " + pName(p), x + 10, cy, t.yazi, 0); cy += 11;
            A.t("Panel: " + L.W + "x" + L.H + "  Ekran: " + st.ekran[0] + "x" + st.ekran[1], x + 10, cy, t.soluk, 0);
        }
    } else if (st.ak === "gorunum") {
        baslik("TEMA");
        var tw = Math.floor((w - 16 - 3 * 4) / 4), th = 26;
        for (var k = 0; k < TEMALAR.length; k++) {
            var tm = TEMALAR[k], tx = x + 8 + (k % 4) * (tw + 4), ty = cy + Math.floor(k / 4) * (th + 4);
            A.yr(tx, ty, tw, th, ay.tema === k ? tm.vurgu2 : tm.cizgi);
            A.yr(tx + 1, ty + 1, tw - 2, th - 2, tm.pan);
            A.r(tx + 4, ty + 4, 8, 8, tm.vurgu); A.r(tx + 13, ty + 4, 8, 8, tm.vurgu2); A.r(tx + 22, ty + 4, 8, 8, tm.pan3);
            A.tk(tm.ad, tx + 4, ty + 15, tw - 8, tm.yazi, 0);
            A.hov(tx, ty, tw, th, 0x20ffffff);
            A.hit(tx, ty, tw, th, "ayar_tema:" + k);
        }
        cy += Math.ceil(TEMALAR.length / 4) * (th + 4) + 6;
        baslik("DUVAR KAGIDI");
        var dw = Math.floor((w - 16 - 2 * 4) / 3), dh = Math.min(40, Math.floor((y0 + H - cy - 8) / 2) - 4);
        for (var d = 0; d < DUVARLAR.length; d++) {
            var dv = DUVARLAR[d], dx = x + 8 + (d % 3) * (dw + 4), dy = cy + Math.floor(d / 3) * (dh + 4);
            A.yr(dx, dy, dw, dh, ay.duvar === d ? t.vurgu2 : t.cizgi);
            A.gr(dx + 1, dy + 1, dw - 2, dh - 2, dv.a, dv.b);
            A.r(dx + R(dw * 0.65), dy + R(dh * 0.25), R(dh * 0.3), R(dh * 0.3), alfa(dv.c, 0xcc));
            A.r(dx + 1, dy + dh - 12, dw - 2, 11, 0x88000000);
            A.tk(dv.ad, dx + 4, dy + dh - 10, dw - 8, 0xffffffff, 0);
            A.hov(dx, dy, dw, dh, 0x20ffffff);
            A.hit(dx, dy, dw, dh, "ayar_duvar:" + d);
        }
    } else if (st.ak === "posta") {
        baslik("IMZA");
        A.alan(x + 8, cy, w - 16, 30, t);
        A.tb("tb_imza", x + 10, cy + 1, w - 20, 28);
        cy += 34;
        satir("Otomatik yanit", "Sana yazanlara asagidaki metin gonderilir (6 saatte bir)", ay.oto, "ayar_ac:oto");
        A.alan(x + 8, cy, w - 16, 30, t);
        A.tb("tb_oto", x + 10, cy + 1, w - 20, 28);
        cy += 34;
        A.btn(x + w - 74, cy, 66, 15, "ayar_postakaydet", "Kaydet", t, { tip: "ana", ikon: "save" });
        A.t("Engellenen: " + ay.engel.length, x + 8, cy + 4, t.soluk, 0);
        cy += 19;
        for (var e = 0; e < ay.engel.length && cy + 14 < y0 + H; e++) {
            A.yr(x + 8, cy, w - 16, 14, t.pan3);
            A.tk(rehberAd(ay.engel[e]) || ay.engel[e], x + 12, cy + 3, w - 80, t.yazi, 0);
            A.btn(x + w - 66, cy + 1, 56, 12, "rehber_engel:" + ay.engel[e], "Kaldir", t, {});
            cy += 16;
        }
    } else if (st.ak === "veri") {
        baslik("DEPOLAMA");
        var kutu = benimKutu(p), dsy = dosyalarAl(p), gal = galeriAl(p);
        var ogeler = [["Posta", kutu.length, CONFIG.maxMail, t.vurgu], ["Dosyalar", dsy.length, CONFIG.maxDosya, t.uyari], ["Galeri", gal.length, CONFIG.maxGaleri, 0xffff6f91]];
        for (var g = 0; g < ogeler.length; g++) {
            A.t(ogeler[g][0], x + 10, cy, t.yazi, 0);
            A.t(ogeler[g][1] + " / " + ogeler[g][2], x + w - 10, cy, t.soluk, 1);
            A.bar(x + 10, cy + 10, w - 20, 5, ogeler[g][1] / ogeler[g][2], ogeler[g][3], t);
            cy += 21;
        }
        cy += 4;
        baslik("SIFIRLAMA");
        A.tk("Tum dosya, posta, cizim ve ayarlarini siler.", x + 10, cy, w - 20, t.soluk, 0);
        cy += 12;
        A.btn(x + 10, cy, 120, L.BH, "ayar_sifirla", "Verileri sifirla", t, { tip: "tehlike", ikon: "remove" });
    } else {
        var lx = x + w / 2;
        glifCiz(A, "ekran", lx - 18, cy + 4, 3, t.vurgu2, t.vurgu);
        cy += 44;
        A.t("AthenaOS " + CONFIG.surum, lx, cy, t.yazi, 0.5); cy += 11;
        A.t("Mappet 1.12.2 / Nashorn", lx, cy, t.soluk, 0.5); cy += 16;
        var oz = ["Coklu alici, ek, kargo, okundu bilgisi", "Rehber, favori, engelleme, otomatik yanit", "Katmanli cizim: sadece degisen kisim gonderilir",
                  "Ekrana uyumlu pencere (telefon / PC)", "Veriler sunucuda, boyut degisiminde kaybolmaz"];
        for (var z = 0; z < oz.length && cy + 10 < y0 + H; z++) { A.r(x + 12, cy + 3, 3, 3, t.iyi); A.tk(oz[z], x + 19, cy, w - 26, t.soluk, 0); cy += 11; }
    }
}

// =====================================================================
//  HESAP MAKINESI
// =====================================================================
var HESAP_TUS = [["C", "c"], ["<", "geri"], ["%", "%"], ["/", "/"],
                 ["7", "7"], ["8", "8"], ["9", "9"], ["x", "*"],
                 ["4", "4"], ["5", "5"], ["6", "6"], ["-", "-"],
                 ["1", "1"], ["2", "2"], ["3", "3"], ["+", "+"],
                 ["(", "("], ["0", "0"], [".", "."], ["=", "="]];
function hesapGeo(L) {
    var w = Math.min(L.cw, 220), x = L.cx + (L.cw >= 420 ? 4 : R((L.cw - w) / 2));
    var ekH = 36;
    var tusH = Math.floor((L.ch - ekH - 8 - 4 * 3) / 5);
    return { x: x, y: L.cy, w: w, ekH: ekH, tusH: Math.min(tusH, 32) };
}
function cizHesap(A, p, st, L, t) {
    var g = hesapGeo(L);
    A.yr(g.x, g.y, g.w, L.ch, t.pan2);
    var tw = Math.floor((g.w - 8 - 3 * 3) / 4);
    for (var i = 0; i < HESAP_TUS.length; i++) {
        var k = HESAP_TUS[i];
        var tx = g.x + 4 + (i % 4) * (tw + 3), ty = g.y + g.ekH + 8 + Math.floor(i / 4) * (g.tusH + 3);
        var tip = k[1] === "=" ? "ana" : ((i % 4 === 3 || i < 3) ? "" : "hayalet");
        var renk = (i % 4 === 3) ? koyu(t.vurgu, 0.35) : (i < 3 ? koyu(t.kotu, 0.4) : t.pan3);
        if (k[1] === "=") renk = t.vurgu;
        A.btn(tx, ty, tw, g.tusH, "hesap:" + k[1], k[0], t, { renk: renk });
    }
    if (L.cw >= 420) {
        var hx = g.x + g.w + 6, hw = L.cw - g.w - 10;
        A.yr(hx, g.y, hw, L.ch, t.pan2);
        A.t("Gecmis", hx + 6, g.y + 5, t.soluk, 0);
        A.btn(hx + hw - 20, g.y + 2, 16, 14, "hesap:temizle", "", t, { ikon: "remove", tip: "hayalet" });
        var gec = (st.hs && st.hs.gecmis) || [];
        var cy = g.y + 20;
        for (var j = gec.length - 1; j >= 0 && cy + 20 < g.y + L.ch; j--) {
            A.tk(gec[j][0], hx + hw - 6, cy, hw - 12, t.soluk, 1);
            A.tk("= " + gec[j][1], hx + hw - 6, cy + 9, hw - 12, t.yazi, 1);
            A.hov(hx + 2, cy - 1, hw - 4, 19, 0x14ffffff);
            A.hit(hx + 2, cy - 1, hw - 4, 19, "hesap_gecmis:" + j);
            cy += 21;
        }
    }
}
function cizHesapEkran(T, p, st, L, t) {
    var g = hesapGeo(L);
    var hs = st.hs || {};
    T.yr(g.x + 4, g.y + 4, g.w - 8, g.ekH, koyu(t.bg, 0.3));
    T.tk(hs.ifade || "", g.x + g.w - 10, g.y + 8, g.w - 20, t.soluk, 1);
    var s = hs.sonuc !== undefined && hs.sonuc !== "" ? String(hs.sonuc) : (hs.ifade ? "" : "0");
    T.tk(s, g.x + g.w - 10, g.y + 22, g.w - 20, hs.hata ? t.kotu : t.yazi, 1);
}
// guvenli ifade hesaplayici (eval yok)
function hesapla(ifade) {
    var s = str(ifade).replace(/x/g, "*").replace(/\s+/g, "");
    var tok = [], i = 0;
    while (i < s.length) {
        var c = s.charAt(i);
        if ((c >= "0" && c <= "9") || c === ".") {
            var j = i; while (j < s.length && ((s.charAt(j) >= "0" && s.charAt(j) <= "9") || s.charAt(j) === ".")) j++;
            var n = parseFloat(s.substring(i, j)); if (isNaN(n)) throw "Hata";
            tok.push(n); i = j; continue;
        }
        if ("+-*/()%".indexOf(c) >= 0) {
            if (c === "-" && (!tok.length || (typeof tok[tok.length - 1] === "string" && tok[tok.length - 1] !== ")" && tok[tok.length - 1] !== "%"))) { tok.push("neg"); i++; continue; }
            tok.push(c); i++; continue;
        }
        throw "Hata";
    }
    var pos = 0;
    function ifadeAl() { var v = terimAl(); while (tok[pos] === "+" || tok[pos] === "-") { var o = tok[pos++]; var r = terimAl(); v = o === "+" ? v + r : v - r; } return v; }
    function terimAl() { var v = carpanAl(); while (tok[pos] === "*" || tok[pos] === "/") { var o = tok[pos++]; var r = carpanAl(); if (o === "/" && r === 0) throw "Sifira bolme"; v = o === "*" ? v * r : v / r; } return v; }
    function carpanAl() {
        var t0 = tok[pos++], v;
        if (t0 === "neg") return -carpanAl();
        if (t0 === "(") { v = ifadeAl(); if (tok[pos] === ")") pos++; }
        else if (typeof t0 === "number") v = t0;
        else throw "Hata";
        while (tok[pos] === "%") { pos++; v = v / 100; }
        return v;
    }
    var sonuc = ifadeAl();
    if (pos < tok.length) throw "Hata";
    if (!isFinite(sonuc)) throw "Hata";
    return Math.round(sonuc * 1e10) / 1e10;
}

// =====================================================================
//  MAYIN TARLASI
// =====================================================================
var MAYIN_SEVIYE = { kolay: [9, 9, 10], orta: [14, 10, 22], zor: [18, 12, 40] };
var MAYIN_RENK = [0, 0xff4f8dff, 0xff3ecf8e, 0xffef5350, 0xff9b5de5, 0xffe8772e, 0xff0ea5c6, 0xffffffff, 0xffa3aab8];
function mayinYeni(sev) {
    var s = MAYIN_SEVIYE[sev] || MAYIN_SEVIYE.kolay;
    var n = s[0] * s[1], bos = "";
    for (var i = 0; i < n; i++) bos += "0";
    return { sev: sev, w: s[0], h: s[1], m: s[2], may: bos, acik: bos, bay: bos, durum: "hazir", bas: 0, bit: 0, bayrakMod: false };
}
function strSet(s, i, ch) { return s.substring(0, i) + ch + s.substring(i + 1); }
function mayinKomsu(my, x, y) {
    var n = 0;
    for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
        var nx = x + dx, ny = y + dy;
        if ((dx || dy) && nx >= 0 && ny >= 0 && nx < my.w && ny < my.h && my.may.charAt(ny * my.w + nx) === "1") n++;
    }
    return n;
}
function mayinYerlestir(my, gx, gy) {
    var n = my.w * my.h, konan = 0, g = 0;
    var arr = my.may.split("");
    while (konan < my.m && g++ < 5000) {
        var i = Math.floor(Math.random() * n), x = i % my.w, y = Math.floor(i / my.w);
        if (Math.abs(x - gx) <= 1 && Math.abs(y - gy) <= 1) continue;
        if (arr[i] === "1") continue;
        arr[i] = "1"; konan++;
    }
    my.may = arr.join("");
}
function mayinAc(my, x, y) {
    var acik = my.acik.split(""), kuyruk = [x, y], g = 0;
    while (kuyruk.length && g++ < 1000) {
        var cy = kuyruk.pop(), cx = kuyruk.pop(), i = cy * my.w + cx;
        if (cx < 0 || cy < 0 || cx >= my.w || cy >= my.h || acik[i] === "1" || my.bay.charAt(i) === "1") continue;
        acik[i] = "1";
        if (my.may.charAt(i) !== "1" && mayinKomsu(my, cx, cy) === 0)
            for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) if (dx || dy) kuyruk.push(cx + dx, cy + dy);
    }
    my.acik = acik.join("");
}
function mayinKazandiMi(my) {
    for (var i = 0; i < my.w * my.h; i++) if (my.may.charAt(i) !== "1" && my.acik.charAt(i) !== "1") return false;
    return true;
}
function mayinGeo(L, my) {
    var ustH = 22;
    var s = clamp(Math.floor(Math.min((L.cw - 8) / my.w, (L.ch - ustH - 6) / my.h)), 8, 20);
    var gw = s * my.w, gh = s * my.h;
    return { s: s, x: L.cx + R((L.cw - gw) / 2), y: L.cy + ustH + R((L.ch - ustH - gh) / 2), w: gw, h: gh, ustH: ustH };
}
function cizMayin(A, p, st, L, t) {
    var my = st.my;
    var ay = ayarlarAl(p);
    A.yr(L.cx, L.cy, L.cw, 20, t.pan2);
    var seviyeler = [["kolay", "Kolay"], ["orta", "Orta"], ["zor", "Zor"]];
    for (var i = 0; i < seviyeler.length; i++)
        A.btn(L.cx + 4 + i * 46, L.cy + 3, 44, 14, "mayin_yeni:" + seviyeler[i][0], seviyeler[i][1], t, { aktif: my.sev === seviyeler[i][0] });
    A.btn(L.cx + 4 + 3 * 46 + 4, L.cy + 3, 58, 14, "mayin_bayrak", "Bayrak", t, { aktif: my.bayrakMod, ikon: "bookmark", renk: my.bayrakMod ? koyu(t.kotu, 0.3) : undefined });
    var rek = ay.mayinRekor[my.sev];
    if (L.cw > 360) A.t("Rekor: " + (rek ? rek + " sn" : "-"), L.cx + L.cw - 6, L.cy + 6, t.uyari, 1);
}
function cizMayinTarla(T, p, st, L, t) {
    var my = st.my, G = mayinGeo(L, my);
    var bayrak = 0;
    for (var b = 0; b < my.bay.length; b++) if (my.bay.charAt(b) === "1") bayrak++;
    var sure = my.durum === "oyun" ? Math.floor((nowMs() - my.bas) / 1000) : (my.bit ? Math.floor((my.bit - my.bas) / 1000) : 0);
    var bilgi = "Mayin: " + (my.m - bayrak) + "   Sure: " + sure + " sn";
    if (my.durum === "kazandi") bilgi = "Kazandin! " + sure + " sn";
    else if (my.durum === "kaybetti") bilgi = "Patladi! Tekrar dene.";
    var bx = L.cx + 4 + 3 * 46 + 66;
    T.tk(bilgi, bx, L.cy + 6, L.cx + L.cw - bx - (L.cw > 360 ? 70 : 4), my.durum === "kazandi" ? t.iyi : (my.durum === "kaybetti" ? t.kotu : t.yazi), 0);
    T.sh(G.x, G.y, G.w, G.h, 4);
    T.r(G.x - 1, G.y - 1, G.w + 2, G.h + 2, 0xff0a0c10);
    var s = G.s;
    var bitti = my.durum === "kazandi" || my.durum === "kaybetti";
    for (var y = 0; y < my.h; y++) for (var x = 0; x < my.w; x++) {
        var i = y * my.w + x, cx = G.x + x * s, cy = G.y + y * s;
        var acikMi = my.acik.charAt(i) === "1", mayin = my.may.charAt(i) === "1", bay = my.bay.charAt(i) === "1";
        if (acikMi || (bitti && mayin)) {
            T.r(cx, cy, s, s, mayin ? (acikMi ? 0xffb3202a : 0xff3a2a2e) : ((x + y) % 2 ? 0xff1f242c : 0xff232831));
            if (mayin) { T.r(cx + R(s * 0.3), cy + R(s * 0.3), s - 2 * R(s * 0.3), s - 2 * R(s * 0.3), 0xff0a0a0a); }
            else {
                var n = mayinKomsu(my, x, y);
                if (n) T.t(String(n), cx + s / 2 + 1, cy + R((s - 7) / 2), MAYIN_RENK[n], 0.5);
            }
        } else {
            var z = (x + y) % 2 ? 0xff3b4656 : 0xff414d5f;
            T.r(cx, cy, s, s, z);
            T.r(cx, cy, s, 1, acik(z, 0.18));
            T.r(cx, cy + s - 1, s, 1, koyu(z, 0.35));
            if (bay) { T.r(cx + R(s * 0.35), cy + R(s * 0.2), 2, s - R(s * 0.4), 0xffeeeeee); T.r(cx + R(s * 0.35) + 2, cy + R(s * 0.2), R(s * 0.35), R(s * 0.28), 0xffef4444); }
            if (!bitti) T.hov(cx, cy, s, s, 0x30ffffff);
        }
    }
    T.hit(G.x, G.y, G.w, G.h, "mayin_hucre");
    st.geo = [G.x, G.y, s];
}

// =====================================================================
//  SISTEM BILGISI
// =====================================================================
function cizBilgi(A, p, st, L, t) {
    var x0 = L.cx, y0 = L.cy, W = L.cw, H = L.ch;
    var sw = W >= 420 ? R(W * 0.42) : W;
    A.yr(x0, y0, sw, H, t.pan2);
    var mx = x0 + sw / 2;
    A.gr(x0 + 1, y0 + 1, sw - 2, 60, alfa(t.vurgu, 0x40), 0);
    glifCiz(A, "ekran", R(mx - 18), y0 + 10, 3, t.vurgu2, t.vurgu);
    A.t("AthenaOS " + CONFIG.surum, mx, y0 + 50, t.yazi, 0.5);
    A.t("AthenaBook Pro", mx, y0 + 61, t.soluk, 0.5);
    var bil = [["Islemci", "AthenaCore i7 (8 cekirdek)"], ["Bellek", "16 GB"], ["Depolama", "512 GB SSD"], ["Ag", "NKVD Fiber"],
               ["Cevrimici", oyuncuListesi().length + " oyuncu"], ["Rehber", rehberListe().length + " kayitli"]];
    var cy = y0 + 78;
    for (var i = 0; i < bil.length && cy + 10 < y0 + H; i++) {
        A.t(bil[i][0], x0 + 8, cy, t.soluk, 0);
        A.tk(bil[i][1], x0 + sw - 8, cy, sw - 70, t.yazi, 1);
        cy += 12;
    }
    if (W < 420) return;
    var x = x0 + sw + 5, w = W - sw - 5;
    A.yr(x, y0, w, H, t.pan2);
    cy = y0 + 6;
    A.t("HESAP", x + 8, cy, t.vurgu2, 0); cy += 12;
    avatar(A, x + 8, cy, 28, pName(p));
    A.tk(pName(p), x + 42, cy + 3, w - 50, t.yazi, 0);
    A.t(yetkiliMi(p) ? "Yonetici" : "Vatandas", x + 42, cy + 15, yetkiliMi(p) ? t.uyari : t.iyi, 0);
    cy += 36;
    var kutu = benimKutu(p);
    var ist = [["Gelen", klasorSay(kutu, "gelen") + " yeni"], ["Giden", String(klasorSay(kutu, "giden"))], ["Dosya", String(dosyalarAl(p).length)], ["Cizim", String(galeriAl(p).length)]];
    var kw = Math.floor((w - 16 - 9) / 4);
    for (var k = 0; k < ist.length; k++) {
        var kx = x + 8 + k * (kw + 3);
        A.yr(kx, cy, kw, 28, t.pan3);
        A.tk(ist[k][1], kx + kw / 2, cy + 5, kw - 4, t.yazi, 0.5);
        A.t(ist[k][0], kx + kw / 2, cy + 16, t.soluk, 0.5);
    }
    cy += 36;
    A.t("PERFORMANS", x + 8, cy, t.vurgu2, 0); cy += 12;
    var pf = st.perf || {};
    var pl = [["Son cizim", (pf.ms || 0) + " ms"], ["Gonderilen grafik", String(pf.n || 0)], ["Katmanlar", pf.k || "-"], ["Panel", L.W + "x" + L.H]];
    for (var q = 0; q < pl.length && cy + 10 < y0 + H; q++) {
        A.t(pl[q][0], x + 8, cy, t.soluk, 0);
        A.t(pl[q][1], x + w - 8, cy, t.yazi, 1);
        cy += 11;
    }
}

// =====================================================================
//  AKSIYONLAR
//  ctx.kat: yeniden cizilecek katmanlar  { duvar, ust, app, tuval, ovl }
// =====================================================================
function kat(ctx) { for (var i = 1; i < arguments.length; i++) ctx.kat[arguments[i]] = 1; }
function hepsi(ctx) { kat(ctx, "ust", "app", "ovl"); }
function bildir(ctx, st, m, tip) { toast(st, m, tip); ctx.toast = true; kat(ctx, "ovl"); }
function sayfaYon(v, yon, max) { return clamp((v || 0) + (yon === "+" ? 1 : -1), 0, max === undefined ? 999 : max); }

function appAc(p, st, app) {
    st.app = app;
    st.ovl = "";
    var ay = ayarlarAl(p);
    if (ay.ilk) { ay.ilk = false; ayarYaz(p, ay); }
    if (app === "ayar" && st.ak === "posta") { tbKoy(st, "tb_imza", ay.imza); tbKoy(st, "tb_oto", ay.otoMetin); }
    if (app === "cizim") st.bas = "";
}

function aksiyon(c, p, st, act, ctx) {
    var once = st.ovl + "|" + (st.modal ? st.modal.tur : "") + "|" + st.app;
    aksiyonIc(c, p, st, act, ctx);
    // overlay / modal / uygulama degistiyse ilgili katmanlari da ciz
    if (once !== st.ovl + "|" + (st.modal ? st.modal.tur : "") + "|" + st.app) kat(ctx, "ovl", "ust");
}
function aksiyonIc(c, p, st, act, ctx) {
    var i = act.indexOf(":");
    var tur = i >= 0 ? act.substring(0, i) : act;
    var arg = i >= 0 ? act.substring(i + 1) : "";
    if (act !== "sagtik") ses(p, "minecraft:ui.button.click", 0.18, 1.6);

    // ---------------- kabuk ----------------
    if (act === "kapat") { kapanis(p, st); try { p.closeUI(); } catch (e) {} return; }
    if (act === "masaustu") { appAc(p, st, "masaustu"); hepsi(ctx); return; }
    if (tur === "app") {
        if (st.app === arg && !st.ovl) appAc(p, st, "masaustu");
        else appAc(p, st, arg);
        hepsi(ctx); return;
    }
    if (tur === "ovl") {
        st.ovl = (st.ovl === arg) ? "" : arg;
        if (arg === "ek") st.eksayfa = 0;
        kat(ctx, "ovl", "ust"); return;
    }
    if (act === "yok") return;
    if (tur === "ekbak_sayfa") { st.ekbakSayfa = sayfaYon(st.ekbakSayfa, arg); kat(ctx, "ovl"); return; }
    if (act === "ovl_kapat") { st.ovl = ""; st.modal = null; kat(ctx, "ovl", "ust"); return; }
    if (act === "sagtik") { st.ovl = "menu"; st.menuX = ctx.px; st.menuY = ctx.py; var ay0 = ayarlarAl(p); if (ay0.ilk) { ay0.ilk = false; ayarYaz(p, ay0); kat(ctx, "app"); } kat(ctx, "ovl"); return; }
    if (tur === "menu") { menuAksiyon(c, p, st, arg, ctx); return; }
    if (tur === "modal_tur") { if (st.modal) st.modal.tur2 = arg; modalTurAd(st); kat(ctx, "ovl"); return; }
    if (act === "modal_iptal") { st.ovl = ""; st.modal = null; kat(ctx, "ovl"); return; }
    if (act === "modal_ok") { modalUygula(c, p, st, ctx); return; }
    if (act === "bildirim_okundu") {
        var kutu = benimKutu(p), n = 0;
        for (var b = 0; b < kutu.length; b++) if (kutu[b].kutu === "gelen" && !kutu[b].okundu) { kutu[b].okundu = true; if (n++ < 20) okunduBildir(kutu[b], lk(pName(p))); }
        kutuYaz(pName(p), kutu);
        haberTumu(p);
        st.gecmis = [];
        bildir(ctx, st, "Tum bildirimler okundu.", "iyi");
        hepsi(ctx); return;
    }

    if (tur.indexOf("posta") === 0 || tur.indexOf("rehber") === 0 || tur === "ek_sayfa") { postaAksiyon(c, p, st, tur, arg, ctx); return; }
    if (tur.indexOf("dosya") === 0) { dosyaAksiyon(c, p, st, tur, arg, ctx); return; }
    if (tur.indexOf("cizim") === 0 || tur.indexOf("galeri") === 0) { cizimAksiyon(c, p, st, tur, arg, ctx); return; }
    if (tur.indexOf("haber") === 0) { haberAksiyon(c, p, st, tur, arg, ctx); return; }
    if (tur.indexOf("ayar") === 0) { ayarAksiyon(c, p, st, tur, arg, ctx); return; }
    if (tur.indexOf("hesap") === 0) { hesapAksiyon(p, st, tur, arg, ctx); return; }
    if (tur.indexOf("mayin") === 0) { mayinAksiyon(p, st, tur, arg, ctx); return; }
}

function menuAksiyon(c, p, st, arg, ctx) {
    st.ovl = "";
    var ay = ayarlarAl(p);
    if (arg === "yeni_posta") { appAc(p, st, "posta"); yazAc(st, {}, "yeni"); }
    else if (arg === "yeni_belge" || arg === "yeni_klasor") {
        appAc(p, st, "dosya");
        st.modal = { tur: "dosya_yeni", tur2: arg === "yeni_klasor" ? "klasor" : "txt" };
        modalTurAd(st);
        st.ovl = "modal";
    }
    else if (arg === "cizim") appAc(p, st, "cizim");
    else if (arg === "duvar") { ay.duvar = (ay.duvar + 1) % DUVARLAR.length; ayarYaz(p, ay); kat(ctx, "duvar"); bildir(ctx, st, "Duvar kagidi: " + DUVARLAR[ay.duvar].ad); }
    else if (arg === "tema") { ay.tema = (ay.tema + 1) % TEMALAR.length; ayarYaz(p, ay); kat(ctx, "duvar"); bildir(ctx, st, "Tema: " + TEMALAR[ay.tema].ad); }
    else if (arg === "yenile") kat(ctx, "duvar");
    hepsi(ctx);
}
function modalTurAd(st) {
    var m = st.modal;
    if (!m) return;
    var t2 = m.tur2 || "txt";
    var ad = str(m.ad);
    var varsayilan = { klasor: "Yeni Klasor", txt: "yeni.txt", belge: "yeni.belge" };
    if (!ad || ad === "Yeni Klasor" || ad === "yeni.txt" || ad === "yeni.belge") tbKoy(st, "tb_modal", varsayilan[t2]);
}
function modalAc(st, tur, id, ad) {
    st.modal = { tur: tur, id: id || "", ad: "" };
    st.ovl = "modal";
    tbKoy(st, "tb_modal", ad || "");
}

// =====================================================================
//  POSTA
// =====================================================================
function yazAc(st, o, mod) {
    st.yaz = { kime: o.kime || "", konu: o.konu || "", icerik: o.icerik || "", ekId: o.ekId || "", ekObj: o.ekObj || null,
               kargo: false, onem: false, taslakId: o.taslakId || "", mod: mod || "yeni" };
    tbKoy(st, "tb_kime", st.yaz.kime);
    tbKoy(st, "tb_konu", st.yaz.konu);
    tbKoy(st, "tb_mesaj", st.yaz.icerik);
    st.sonOneri = null;
    st.psec = "";
}
function alinti(m) {
    var govde = str(m.icerik);
    if (govde.length > 600) govde = govde.substring(0, 600) + " ...";
    var satir = govde.split("\n"), out = [];
    for (var i = 0; i < satir.length && i < 14; i++) out.push("> " + satir[i]);
    return "\n\n--- " + m.kim + ", " + tsTarih(m.ts) + " " + tsSaat(m.ts, true) + " ---\n" + out.join("\n");
}
function onEk(on, konu) {
    konu = str(konu);
    var l = lk(konu);
    if (l.indexOf(lk(on)) === 0) return konu;
    return (on + konu).substring(0, 60);
}
function taslakKaydet(p, st) {
    var y = st.yaz;
    var kutu = benimKutu(p);
    var m = y.taslakId ? mailBul(kutu, y.taslakId) : null;
    if (!m) {
        yerAc(kutu);
        m = { id: uid("m"), kutu: "taslak", okundu: true, yildiz: false, kim: pName(p), kimL: lk(pName(p)) };
        kutu.unshift(m);
        y.taslakId = m.id;
    }
    m.kime = trim(y.kime); m.konu = trim(y.konu) || "(Konusuz)"; m.icerik = str(y.icerik).substring(0, CONFIG.maxGovde);
    m.ts = nowMs(); m.ekId = y.ekId || "";
    kutuYaz(pName(p), kutu);
}

function postaAksiyon(c, p, st, tur, arg, ctx) {
    var ben = lk(pName(p));
    var kutu = benimKutu(p);
    var m = arg ? mailBul(kutu, arg) : null;
    st.app = "posta";
    kat(ctx, "app");

    if (tur === "posta_yeni") { st.ovl = ""; yazAc(st, {}, "yeni"); return; }
    if (tur === "posta_klasor") { st.pk = arg; st.yaz = null; st.psec = ""; st.psayfa = 0; st.rsayfa = 0; return; }
    if (tur === "posta_rehber") { st.ovl = ""; st.pk = "rehber"; st.yaz = null; kat(ctx, "ust", "ovl"); return; }
    if (tur === "posta_ac") {
        if (!m) return;
        st.ovl = ""; kat(ctx, "ust", "ovl");
        if (m.kutu === "taslak") { yazAc(st, { kime: m.kime, konu: m.konu === "(Konusuz)" ? "" : m.konu, icerik: m.icerik, ekId: m.ekId, taslakId: m.id }, "taslak"); return; }
        if (st.pk !== "yildiz" || !m.yildiz) { if (m.kutu !== st.pk) { st.pk = m.kutu; st.psayfa = 0; } }
        st.yaz = null;
        st.psec = m.id; st.pokuSayfa = 0;
        if (!m.okundu) { m.okundu = true; kutuYaz(ben, kutu); okunduBildir(m, ben); }
        return;
    }
    if (tur === "posta_geri") { st.psec = ""; return; }
    if (tur === "posta_filtre") { st.pfiltre = !st.pfiltre; st.psayfa = 0; return; }
    if (tur === "posta_sayfa") { st.psayfa = sayfaYon(st.psayfa, arg); return; }
    if (tur === "posta_okusayfa") { st.pokuSayfa = sayfaYon(st.pokuSayfa, arg); return; }
    if (tur === "posta_hepsiokundu") {
        var n = 0;
        for (var i = 0; i < kutu.length; i++) if ((kutu[i].kutu === st.pk || st.pk === "yildiz") && !kutu[i].okundu) { kutu[i].okundu = true; if (n++ < 20) okunduBildir(kutu[i], ben); }
        kutuYaz(ben, kutu); kat(ctx, "ust");
        bildir(ctx, st, n ? n + " posta okundu." : "Okunmamis posta yok.", "iyi");
        return;
    }
    if (tur === "posta_bosalt") { modalAc(st, "posta_bosalt", "", ""); return; }
    if (tur === "posta_yildiz") { if (m) { m.yildiz = !m.yildiz; kutuYaz(ben, kutu); } return; }
    if (tur === "posta_okunmadi") { if (m) { m.okundu = false; kutuYaz(ben, kutu); st.psec = ""; kat(ctx, "ust"); } return; }
    if (tur === "posta_arsiv") {
        if (!m) return;
        m.kutu = m.kutu === "arsiv" ? "gelen" : "arsiv"; kutuYaz(ben, kutu); st.psec = "";
        bildir(ctx, st, m.kutu === "arsiv" ? "Arsive tasindi." : "Gelen kutusuna tasindi.");
        return;
    }
    if (tur === "posta_sil") {
        if (!m) return;
        if (m.kutu === "taslak") { kutu.splice(mailIdx(kutu, m.id), 1); }
        else { m.eskiKutu = m.kutu; m.kutu = "cop"; m.okundu = true; }
        kutuYaz(ben, kutu); st.psec = ""; kat(ctx, "ust");
        bildir(ctx, st, "Cop kutusuna tasindi.");
        return;
    }
    if (tur === "posta_geriyukle") {
        if (!m) return;
        m.kutu = m.eskiKutu && KUTULAR[m.eskiKutu] ? m.eskiKutu : (m.kimL === ben ? "giden" : "gelen");
        delete m.eskiKutu; kutuYaz(ben, kutu); st.psec = "";
        bildir(ctx, st, "Geri alindi.", "iyi");
        return;
    }
    if (tur === "posta_kalici") {
        if (!m) return;
        if (korunmali(m)) { bildir(ctx, st, "Once kargoyu teslim al veya iade et.", "hata"); return; }
        modalAc(st, "posta_kalici", m.id, ""); return;
    }
    if (tur === "posta_yanit" || tur === "posta_yanithepsi") {
        if (!m) return;
        var kime = m.kim;
        if (tur === "posta_yanithepsi") {
            var al = aliciCoz(m.kime), out = [m.kim];
            for (var a = 0; a < al.length; a++) if (lk(al[a]) !== ben && lk(al[a]) !== lk(m.kim)) out.push(al[a]);
            kime = out.join(", ");
        }
        yazAc(st, { kime: kime, konu: onEk("Re: ", m.konu), icerik: alinti(m) }, "yanit");
        return;
    }
    if (tur === "posta_ilet") {
        if (!m) return;
        yazAc(st, { kime: "", konu: onEk("Ilt: ", m.konu), icerik: "\n\n--- Iletilen posta ---\nKimden: " + m.kim + "\nKime: " + m.kime + "\nTarih: " + tsTarih(m.ts) + "\n\n" + m.icerik, ekObj: m.ek || null }, "ilet");
        return;
    }
    if (tur === "posta_tekrar") { if (m) yazAc(st, { kime: m.kime, konu: m.konu, icerik: m.icerik, ekObj: m.ek || null }, "yeni"); return; }
    if (tur === "posta_taslakac") { if (m) yazAc(st, { kime: m.kime, konu: m.konu, icerik: m.icerik, ekId: m.ekId, taslakId: m.id }, "taslak"); return; }
    if (tur === "posta_vazgec") { st.yaz = null; st.tbs = {}; return; }
    if (tur === "posta_taslak") {
        if (!st.yaz) return;
        taslakKaydet(p, st); st.yaz = null; st.pk = "taslak"; st.psayfa = 0;
        bildir(ctx, st, "Taslak kaydedildi.", "iyi");
        return;
    }
    if (tur === "posta_oneri") {
        if (!st.yaz) return;
        var par = str(st.yaz.kime).split(/[,;]/);
        par[par.length - 1] = arg;
        var temiz = [];
        for (var q = 0; q < par.length; q++) if (trim(par[q])) temiz.push(trim(par[q]));
        tbKoy(st, "tb_kime", temiz.join(", ") + ", ");
        st.sonOneri = "";
        return;
    }
    if (tur === "posta_ekkaldir") { if (st.yaz) { st.yaz.ekId = ""; st.yaz.ekObj = null; } return; }
    if (tur === "posta_eksec") { if (st.yaz) { st.yaz.ekId = arg; st.yaz.ekObj = null; } st.ovl = ""; kat(ctx, "ovl"); return; }
    if (tur === "ek_sayfa") { st.eksayfa = sayfaYon(st.eksayfa, arg); kat(ctx, "ovl"); return; }
    if (tur === "posta_kargo") {
        if (!st.yaz) return;
        if (!st.yaz.kargo && !eldekiEsya(p)) { bildir(ctx, st, "Once gondermek istedigin esyayi eline al.", "hata"); return; }
        st.yaz.kargo = !st.yaz.kargo; return;
    }
    if (tur === "posta_onem") { if (st.yaz) st.yaz.onem = !st.yaz.onem; return; }
    if (tur === "posta_gonder") {
        if (!st.yaz) return;
        var y = st.yaz;
        var r = postaGonderEk(c, p, y);
        if (r.hata) {
            if (r.oneri && r.yanlis) {
                var yeni = str(y.kime).replace(new RegExp("(^|[,;\\s])" + r.yanlis.replace(/[^\w]/g, "\\$&") + "(?=$|[,;\\s])"), "$1" + r.oneri);
                if (yeni !== y.kime) { tbKoy(st, "tb_kime", yeni); r.hata += " (duzeltildi, tekrar gonder)"; }
            }
            bildir(ctx, st, r.hata, "hata");
            sesZorla(p, "minecraft:block.note.bass", 0.4, 0.8);
            return;
        }
        st.yaz = null; st.pk = "giden"; st.psec = ""; st.psayfa = 0;
        bildir(ctx, st, (r.n > 1 ? r.n + " kisiye gonderildi." : "Gonderildi.") + (r.uyari ? " (" + r.uyari + ")" : ""), "iyi");
        ses(p, "minecraft:entity.experience_orb.pickup", 0.4, 1.4);
        kat(ctx, "ust");
        return;
    }
    if (tur === "posta_ekkaydet") {
        if (!m || !m.ek || m.ekKaydedildi) return;
        var sonuc = ekKaydet(p, m.ek);
        if (sonuc.hata) { bildir(ctx, st, sonuc.hata, "hata"); return; }
        m.ekKaydedildi = true; kutuYaz(ben, kutu);
        if (st.ovl === "ekbak") st.ovl = "";
        bildir(ctx, st, sonuc.mesaj, "iyi");
        return;
    }
    if (tur === "posta_ekbak") { if (m && m.ek) { st.ekbak = m.id; st.ekbakSayfa = 0; st.ovl = "ekbak"; kat(ctx, "ovl"); } return; }
    if (tur === "posta_kargoal") {
        if (!m || !m.kargo || m.kargo.alindi || m.kargo.iade || !m.kargo.nbt) return;
        if (!kargoVer(p, m.kargo)) { bildir(ctx, st, "Esya olusturulamadi.", "hata"); return; }
        m.kargo.alindi = true; m.kargo.nbt = "";
        kutuYaz(ben, kutu);
        kargoTeslimBildir(m, ben);
        bildir(ctx, st, "Kargo teslim alindi: " + m.kargo.ad + " x" + m.kargo.adet, "iyi");
        ses(p, "minecraft:entity.item.pickup", 0.5, 1.0);
        return;
    }
    if (tur === "posta_kargoiade") { if (m && m.kargo && !m.kargo.alindi) modalAc(st, "kargo_iade", m.id, ""); return; }
    // rehber
    if (tur === "rehber_sayfa") { st.rsayfa = sayfaYon(st.rsayfa, arg); return; }
    if (tur === "rehber_yaz") { yazAc(st, { kime: arg + ", " }, "yeni"); return; }
    if (tur === "rehber_fav" || tur === "rehber_engel") {
        var ay = ayarlarAl(p);
        var dizi = tur === "rehber_fav" ? ay.fav : ay.engel;
        var idx = -1;
        for (var e = 0; e < dizi.length; e++) if (dizi[e] === arg) idx = e;
        if (idx >= 0) dizi.splice(idx, 1);
        else if (arg !== ben || tur === "rehber_fav") dizi.push(arg);
        ayarYaz(p, ay);
        if (tur === "rehber_engel") bildir(ctx, st, (idx >= 0 ? "Engel kaldirildi: " : "Engellendi: ") + (rehberAd(arg) || arg));
        if (st.app !== "posta") st.app = st.app;
        return;
    }
}
// ekObj (iletilen ek) destegiyle gonderim
function postaGonderEk(c, p, y) {
    var t = { kime: y.kime, konu: y.konu, icerik: y.icerik, ekId: y.ekId, kargo: y.kargo, taslakId: y.taslakId, onem: y.onem };
    if (y.ekObj && !y.ekId) {
        // gecici olarak eki dosya gibi davrandir
        var eskiOlustur = ekOlustur;
        var obj = y.ekObj;
        ekOlustur = function (pp, id) { return id === "__ilet" ? obj : eskiOlustur(pp, id); };
        t.ekId = "__ilet";
        try { return postaGonder(c, p, t); } finally { ekOlustur = eskiOlustur; }
    }
    return postaGonder(c, p, t);
}
function ekKaydet(p, ek) {
    var arr = dosyalarAl(p);
    if (arr.length >= CONFIG.maxDosya) return { hata: "Dosya limiti dolu." };
    if (ek.tur === "cizim") {
        var gal = galeriAl(p);
        if (gal.length >= CONFIG.maxGaleri) return { hata: "Galeri dolu." };
        var gid = uid("img"), ad = galeriAdBenzersiz(gal, ek.ad || "Gelen cizim", null);
        gal.unshift({ id: gid, ad: ad, px: ek.px, ts: nowMs() });
        galeriYaz(p, gal);
        var rid = klasorGarantile(arr, "Resimler");
        arr.push({ id: uid("f"), tur: "cizim", ad: dosyaAdBenzersiz(arr, rid, kes(ad, 90) + ".cizim", null), parent: rid, icerik: "", galeriId: gid, ts: nowMs() });
        dosyalarYaz(p, arr);
        return { mesaj: "Galeriye kaydedildi: " + ad };
    }
    var iid = klasorGarantile(arr, "Indirilenler");
    var dad = dosyaAdBenzersiz(arr, iid, temizAd(ek.ad, "ek.txt"), null);
    arr.push({ id: uid("f"), tur: ek.tur === "belge" ? "belge" : "txt", ad: dad, parent: iid, icerik: str(ek.icerik), ts: nowMs() });
    dosyalarYaz(p, arr);
    return { mesaj: "Indirilenler'e kaydedildi: " + dad };
}

// ek onizleme overlay
function cizEkBak(O, p, st, L, t) {
    var m = mailBul(benimKutu(p), st.ekbak);
    if (!m || !m.ek) return;
    var ek = m.ek;
    var w = Math.min(320, L.W - 30), h = Math.min(240, L.H - L.TB - L.DK - 12);
    var x = R((L.W - w) / 2), y = R((L.H - h) / 2);
    O.sh(x, y, w, h, 10);
    O.yr(x, y, w, h, t.cizgi);
    O.yr(x + 1, y + 1, w - 2, h - 2, t.pan);
    O.hit(x, y, w, h, "yok");
    O.i(ek.tur === "cizim" ? "image" : "file", x + 12, y + 11, t.vurgu2);
    O.tk(ek.ad, x + 22, y + 7, w - 50, t.yazi, 0);
    O.btn(x + w - 20, y + 4, 16, 14, "ovl_kapat", "", t, { ikon: "close", tip: "hayalet" });
    if (ek.tur === "cizim") {
        var s = Math.max(1, Math.floor(Math.min((w - 16) / CONFIG.tuvalW, (h - 50) / CONFIG.tuvalH)));
        tuvalCiz(O, ek.px, x + R((w - s * CONFIG.tuvalW) / 2), y + 24, s, false);
    } else {
        var sat = sar(ek.icerik, w - 16, 0), per = Math.floor((h - 50) / 10);
        var maxS = Math.max(0, Math.ceil(sat.length / per) - 1), sayfa = Math.min(st.ekbakSayfa || 0, maxS);
        O.yr(x + 4, y + 22, w - 8, h - 46, koyu(t.bg, 0.2));
        for (var i = 0; i < per; i++) { var li = sayfa * per + i; if (li >= sat.length) break; O.t(sat[li], x + 8, y + 26 + i * 10, t.yazi, 0); }
        if (maxS > 0) {
            O.btn(x + 6, y + h - 20, 16, 14, "ekbak_sayfa:-", "", t, { ikon: "move_up", kapali: sayfa <= 0 });
            O.btn(x + 24, y + h - 20, 16, 14, "ekbak_sayfa:+", "", t, { ikon: "move_down", kapali: sayfa >= maxS });
            O.t((sayfa + 1) + "/" + (maxS + 1), x + 46, y + h - 16, t.soluk, 0);
        }
    }
    if (!m.ekKaydedildi && (m.kutu === "gelen" || m.kutu === "arsiv")) O.btn(x + w - 74, y + h - 21, 68, 16, "posta_ekkaydet:" + m.id, "Kaydet", t, { tip: "ana", ikon: "save" });
}

// =====================================================================
//  DOSYALAR
// =====================================================================
function dosyaSec(p, st, f) {
    // onceki belgede kaydedilmemis degisiklik varsa kaydet
    if (st.dtaslak && st.dtaslak.id !== (f ? f.id : "")) {
        var arr = dosyalarAl(p), eski = dosyaBul(arr, st.dtaslak.id);
        if (eski && eski.icerik !== st.dtaslak.icerik) { eski.icerik = st.dtaslak.icerik; eski.ts = nowMs(); dosyalarYaz(p, arr); }
    }
    st.dsec = f ? f.id : "";
    if (f && (f.tur === "txt" || f.tur === "belge")) { st.dtaslak = { id: f.id, icerik: f.icerik }; tbKoy(st, "tb_dosya", f.icerik); }
    else st.dtaslak = null;
}
function dosyaAksiyon(c, p, st, tur, arg, ctx) {
    var arr = dosyalarAl(p);
    st.app = "dosya";
    kat(ctx, "app");
    if (tur === "dosya_yeni") { st.modal = { tur: "dosya_yeni", tur2: "txt" }; tbKoy(st, "tb_modal", "yeni.txt"); st.ovl = "modal"; kat(ctx, "ovl"); return; }
    if (tur === "dosya_git") {
        st.dk = arg; st.dsayfa = 0; dosyaSec(p, st, null);
        if (st.dara) tbKoy(st, "tb_dara", "");
        return;
    }
    if (tur === "dosya_yukari") { var k = dosyaBul(arr, st.dk); st.dk = k ? str(k.parent) : ""; st.dsayfa = 0; dosyaSec(p, st, null); return; }
    if (tur === "dosya_sayfa") { st.dsayfa = sayfaYon(st.dsayfa, arg); return; }
    if (tur === "dosya_ac") {
        var f = dosyaBul(arr, arg);
        if (!f) return;
        if (f.tur === "folder" && st.dsec === f.id) { st.dk = f.id; st.dsayfa = 0; dosyaSec(p, st, null); if (st.dara) tbKoy(st, "tb_dara", ""); return; }
        if (f.tur === "folder" && !st.dara) { st.dk = f.id; st.dsayfa = 0; dosyaSec(p, st, null); return; }
        dosyaSec(p, st, f);
        return;
    }
    if (tur === "dosya_kapat") { dosyaSec(p, st, null); return; }
    if (tur === "dosya_kaydet") {
        var f2 = dosyaBul(arr, st.dsec);
        if (!f2 || !st.dtaslak) return;
        f2.icerik = st.dtaslak.icerik; f2.ts = nowMs();
        dosyalarYaz(p, arr);
        bildir(ctx, st, "Kaydedildi: " + f2.ad, "iyi");
        return;
    }
    if (tur === "dosya_postala") {
        var f3 = dosyaBul(arr, arg);
        if (!f3) return;
        dosyaSec(p, st, st.dsec ? dosyaBul(arr, st.dsec) : null);
        appAc(p, st, "posta");
        yazAc(st, { konu: f3.ad }, "yeni");
        st.yaz.ekId = f3.tur === "cizim" ? "g:" + f3.galeriId : f3.id;
        kat(ctx, "ust");
        return;
    }
    if (tur === "dosya_ad") { var f4 = dosyaBul(arr, arg); if (f4) modalAc(st, "dosya_ad", f4.id, f4.ad); kat(ctx, "ovl"); return; }
    if (tur === "dosya_sil") { if (dosyaBul(arr, arg)) modalAc(st, "dosya_sil", arg, ""); kat(ctx, "ovl"); return; }
}

// =====================================================================
//  CIZIM + GALERI
// =====================================================================
function undoAl(p) { return hafizaAl("pcundo_" + lk(pName(p)), { u: [], r: [] }); }
function undoYaz(p, u) { hafizaYaz("pcundo_" + lk(pName(p)), u); }
function undoPush(p, px) { var u = undoAl(p); u.u.push(px); while (u.u.length > CONFIG.maxUndo) u.u.shift(); u.r = []; undoYaz(p, u); }

function cizimAksiyon(c, p, st, tur, arg, ctx) {
    var tv;
    if (tur === "cizim_px") {
        var g = st.geo;
        if (!g) return;
        var x = Math.floor((ctx.px - g[0]) / g[2]), y = Math.floor((ctx.py - g[1]) / g[2]);
        if (x < 0 || y < 0 || x >= CONFIG.tuvalW || y >= CONFIG.tuvalH) return;
        tv = tuvalAl(p);
        var alet = ctx.btn === 1 ? "silgi" : st.alet;
        var ri = alet === "silgi" ? 7 : st.renk;
        if (alet === "damla") { st.renk = pxAl(tv.px, x, y); if (st.renk < 0) st.renk = 0; kat(ctx, "app"); return; }
        var dz = tv.px.split("");
        if (alet === "cizgi" || alet === "kutu") {
            if (!st.bas) { st.bas = x + "," + y; kat(ctx, "tuval"); return; }
            var bp = st.bas.split(",");
            undoPush(p, tv.px);
            if (alet === "cizgi") cizgiBas(dz, Number(bp[0]), Number(bp[1]), x, y, ri, st.firca, st.ayna);
            else kutuBas(dz, Number(bp[0]), Number(bp[1]), x, y, ri, st.firca, st.ayna);
            st.bas = "";
        } else {
            undoPush(p, tv.px);
            if (alet === "doldur") doldurBas(dz, x, y, ri);
            else fircaBas(dz, x, y, ri, st.firca, st.ayna);
        }
        tv.px = dz.join("");
        tuvalYaz(p, tv);
        kat(ctx, "tuval");
        return;
    }
    if (tur === "cizim_alet") { st.alet = arg; st.bas = ""; kat(ctx, "app"); return; }
    if (tur === "cizim_boyut") { st.firca = clamp(Number(arg), 1, 3); kat(ctx, "app"); return; }
    if (tur === "cizim_ayna") { st.ayna = !st.ayna; kat(ctx, "app"); return; }
    if (tur === "cizim_renk") { st.renk = clamp(Number(arg), 0, PALET.length - 1); if (st.alet === "silgi" || st.alet === "damla") st.alet = "firca"; kat(ctx, "app"); return; }
    if (tur === "cizim_geri" || tur === "cizim_ileri") {
        var u = undoAl(p);
        var kaynak = tur === "cizim_geri" ? u.u : u.r, hedef = tur === "cizim_geri" ? u.r : u.u;
        if (!kaynak.length) { bildir(ctx, st, tur === "cizim_geri" ? "Geri alinacak adim yok." : "Ileri alinacak adim yok."); return; }
        tv = tuvalAl(p);
        hedef.push(tv.px);
        tv.px = kaynak.pop();
        undoYaz(p, u); tuvalYaz(p, tv);
        kat(ctx, "tuval");
        return;
    }
    if (tur === "cizim_temizle") { modalAc(st, "cizim_temizle", "", ""); kat(ctx, "ovl"); return; }
    if (tur === "cizim_kaydet") {
        if (!pxDolu(tuvalAl(p).px)) { bildir(ctx, st, "Tuval bos. Once bir seyler ciz.", "hata"); return; }
        modalAc(st, "cizim_kaydet", "", trim(st.baslik) || ("Cizim " + (galeriAl(p).length + 1)));
        kat(ctx, "ovl");
        return;
    }
    // galeri
    var gal = galeriAl(p);
    st.app = tur.indexOf("galeri") === 0 && tur !== "galeri_duzenle" ? "galeri" : st.app;
    kat(ctx, "app");
    if (tur === "galeri_sec") { st.gsec = arg; return; }
    if (tur === "galeri_kapat") { st.gsec = ""; return; }
    if (tur === "galeri_sayfa") { st.gsayfa = sayfaYon(st.gsayfa, arg); return; }
    if (tur === "galeri_duzenle") {
        var gi = galeriBul(gal, arg);
        if (!gi) return;
        tv = tuvalAl(p);
        undoPush(p, tv.px);
        tv.px = gi.px; tuvalYaz(p, tv);
        tbKoy(st, "tb_baslik", gi.ad);
        appAc(p, st, "cizim");
        kat(ctx, "ust");
        bildir(ctx, st, "Tuvale yuklendi: " + gi.ad);
        return;
    }
    if (tur === "galeri_postala") {
        var g2 = galeriBul(gal, arg);
        if (!g2) return;
        appAc(p, st, "posta");
        yazAc(st, { konu: g2.ad }, "yeni");
        st.yaz.ekId = "g:" + g2.id;
        kat(ctx, "ust");
        return;
    }
    if (tur === "galeri_ad") { var g3 = galeriBul(gal, arg); if (g3) modalAc(st, "galeri_ad", g3.id, g3.ad); kat(ctx, "ovl"); return; }
    if (tur === "galeri_sil") { if (galeriBul(gal, arg)) modalAc(st, "galeri_sil", arg, ""); kat(ctx, "ovl"); return; }
}

// =====================================================================
//  HABERLER
// =====================================================================
function haberAksiyon(c, p, st, tur, arg, ctx) {
    st.app = "haber";
    kat(ctx, "app");
    if (tur === "haber_kat") { st.hk = arg; st.hsec = ""; st.hsayfa = 0; st.hyaz = null; return; }
    if (tur === "haber_ac") {
        st.ovl = ""; st.hyaz = null; kat(ctx, "ovl", "ust");
        st.hsec = arg; st.hokuSayfa = 0;
        haberOkundu(p, arg);
        return;
    }
    if (tur === "haber_geri") { st.hsec = ""; return; }
    if (tur === "haber_sayfa") { st.hsayfa = sayfaYon(st.hsayfa, arg); return; }
    if (tur === "haber_okusayfa") { st.hokuSayfa = sayfaYon(st.hokuSayfa, arg); return; }
    if (tur === "haber_tumu") { haberTumu(p); kat(ctx, "ust"); bildir(ctx, st, "Tum haberler okundu.", "iyi"); return; }
    if (!yetkiliMi(p)) return;
    if (tur === "haber_katekle") { modalAc(st, "kategori_ekle", "", ""); kat(ctx, "ovl"); return; }
    if (tur === "haber_katsil") { if (kategoriVarMi(arg)) modalAc(st, "kategori_sil", kategoriVarMi(arg), ""); kat(ctx, "ovl"); return; }
    if (tur === "haber_yaz") { st.hyaz = { baslik: "", detay: "", kat: kategoriVarMi(st.hk) || "" }; tbKoy(st, "tb_hb", ""); tbKoy(st, "tb_hd", ""); return; }
    if (tur === "haber_vazgec") { st.hyaz = null; return; }
    if (tur === "haber_yazkat") { if (st.hyaz) st.hyaz.kat = arg; return; }
    if (tur === "haber_sil") { modalAc(st, "haber_sil", arg, ""); kat(ctx, "ovl"); return; }
    if (tur === "haber_yayinla") {
        var hy = st.hyaz;
        if (!hy || !trim(hy.baslik)) { bildir(ctx, st, "Baslik bos olamaz.", "hata"); return; }
        var id = haberYayinla(c, hy.kat, hy.baslik, hy.detay, pName(p));
        st.hyaz = null; st.hk = "Tumu"; st.hsec = id;
        haberOkundu(p, id);
        bildir(ctx, st, "Haber yayinlandi.", "iyi");
        return;
    }
}
function haberYayinla(c, kategori, baslik, detay, yazar) {
    var arr = haberleriAl();
    var kad = kategoriDuzelt(kategori);
    if (kad) { var kr = kategoriEkle(kad); if (kr.ok) kad = kr.ad; }
    var hb = { id: uid("n"), kategori: kad, baslik: trim(baslik).substring(0, 70), detay: trim(detay) || "Detay girilmedi.",
               yazar: yazar || "Sunucu", ts: nowMs() };
    arr.unshift(hb);
    while (arr.length > CONFIG.maxHaber) arr.pop();
    kaydet("pc_news_global", arr);
    var ps = oyuncuListesi();
    for (var i = 0; i < ps.length; i++) {
        var pl = ps[i];
        try {
            var ay = ayarlarAl(pl);
            if (ay.bildirim) pl.send("§a[Haber] §f" + hb.baslik);
            aksiyonBar(pl, "§aYeni haber: §f" + hb.baslik);
            canliGuncelle(c, pl, "Yeni haber: " + hb.baslik, { ust: 1, app: 1 });
        } catch (e) {}
    }
    return hb.id;
}

// =====================================================================
//  AYARLAR
// =====================================================================
function ayarAksiyon(c, p, st, tur, arg, ctx) {
    var ay = ayarlarAl(p);
    st.app = "ayar";
    kat(ctx, "app");
    if (tur === "ayar_sekme") {
        st.ak = arg;
        if (arg === "posta") { tbKoy(st, "tb_imza", ay.imza); tbKoy(st, "tb_oto", ay.otoMetin); }
        return;
    }
    if (tur === "ayar_ac") {
        if (typeof ay[arg] === "boolean") ay[arg] = !ay[arg];
        if (arg === "oto" && ay.oto) ay.otoMetin = trim(st.otoT) || ay.otoMetin || "Su an musait degilim, en kisa surede donecegim.";
        if (arg === "oto" && ay.oto && !trim(st.otoT)) tbKoy(st, "tb_oto", ay.otoMetin);
        ayarYaz(p, ay);
        kat(ctx, "ust");
        return;
    }
    if (tur === "ayar_tema") { ay.tema = clamp(Number(arg), 0, TEMALAR.length - 1); ayarYaz(p, ay); kat(ctx, "duvar", "ust", "ovl"); return; }
    if (tur === "ayar_duvar") { ay.duvar = clamp(Number(arg), 0, DUVARLAR.length - 1); ayarYaz(p, ay); kat(ctx, "duvar"); return; }
    if (tur === "ayar_postakaydet") {
        ay.imza = trim(st.imzaT).substring(0, 200);
        ay.otoMetin = trim(st.otoT).substring(0, 400);
        ayarYaz(p, ay);
        bildir(ctx, st, "Posta ayarlari kaydedildi.", "iyi");
        return;
    }
    if (tur === "ayar_sifirla") { modalAc(st, "veri_sifirla", "", ""); kat(ctx, "ovl"); return; }
}

// =====================================================================
//  HESAP MAKINESI
// =====================================================================
function hesapAksiyon(p, st, tur, arg, ctx) {
    var hs = st.hs || (st.hs = { ifade: "", sonuc: "", gecmis: [] });
    kat(ctx, "tuval");
    if (tur === "hesap_gecmis") { var g = hs.gecmis[Number(arg)]; if (g) { hs.ifade = String(g[1]); hs.sonuc = ""; hs.yeni = true; } return; }
    if (arg === "temizle") { hs.gecmis = []; kat(ctx, "app"); return; }
    if (arg === "c") { hs.ifade = ""; hs.sonuc = ""; hs.hata = false; return; }
    if (arg === "geri") { hs.ifade = hs.ifade.substring(0, hs.ifade.length - 1); hs.yeni = false; }
    else if (arg === "=") {
        try {
            var s = hesapla(hs.ifade);
            hs.gecmis.push([hs.ifade, String(s)]);
            while (hs.gecmis.length > 10) hs.gecmis.shift();
            hs.ifade = String(s); hs.sonuc = ""; hs.hata = false; hs.yeni = true;
            kat(ctx, "app");
        } catch (e) { hs.sonuc = String(e); hs.hata = true; }
        return;
    } else {
        var islem = "+-*/%".indexOf(arg) >= 0;
        if (hs.yeni && !islem) hs.ifade = "";
        hs.yeni = false;
        if (arg === "(" ) { var ac = (hs.ifade.match(/\(/g) || []).length, kp = (hs.ifade.match(/\)/g) || []).length; if (ac > kp && /[\d)%]$/.test(hs.ifade)) arg = ")"; }
        if (hs.ifade.length < 40) hs.ifade += arg;
    }
    hs.hata = false;
    try { hs.sonuc = hs.ifade && /[\d)%]$/.test(hs.ifade) && /[+\-*\/%]/.test(hs.ifade.substring(1)) ? String(hesapla(hs.ifade)) : ""; }
    catch (e2) { hs.sonuc = ""; }
}

// =====================================================================
//  MAYIN TARLASI
// =====================================================================
function mayinAksiyon(p, st, tur, arg, ctx) {
    var my = st.my;
    if (tur === "mayin_yeni") { st.my = mayinYeni(arg); kat(ctx, "app"); return; }
    if (tur === "mayin_bayrak") { my.bayrakMod = !my.bayrakMod; kat(ctx, "app"); return; }
    if (tur !== "mayin_hucre" || !st.geo) return;
    if (my.durum === "kazandi" || my.durum === "kaybetti") return;
    var x = Math.floor((ctx.px - st.geo[0]) / st.geo[2]), y = Math.floor((ctx.py - st.geo[1]) / st.geo[2]);
    if (x < 0 || y < 0 || x >= my.w || y >= my.h) return;
    var i = y * my.w + x;
    kat(ctx, "tuval");
    if (ctx.btn === 1 || my.bayrakMod) {
        if (my.acik.charAt(i) !== "1") my.bay = strSet(my.bay, i, my.bay.charAt(i) === "1" ? "0" : "1");
        return;
    }
    if (my.bay.charAt(i) === "1" || my.acik.charAt(i) === "1") return;
    if (my.durum === "hazir") { mayinYerlestir(my, x, y); my.durum = "oyun"; my.bas = nowMs(); }
    if (my.may.charAt(i) === "1") {
        my.acik = strSet(my.acik, i, "1");
        my.durum = "kaybetti"; my.bit = nowMs();
        sesZorla(p, "minecraft:entity.generic.explode", 0.3, 1.2);
        return;
    }
    mayinAc(my, x, y);
    if (mayinKazandiMi(my)) {
        my.durum = "kazandi"; my.bit = nowMs();
        var sn = Math.floor((my.bit - my.bas) / 1000);
        var ay = ayarlarAl(p);
        var rek = ay.mayinRekor[my.sev];
        if (!rek || sn < rek) { ay.mayinRekor[my.sev] = sn; ayarYaz(p, ay); bildir(ctx, st, "Yeni rekor: " + sn + " sn!", "iyi"); }
        kat(ctx, "app");
        sesZorla(p, "minecraft:entity.player.levelup", 0.4, 1.3);
    }
}

// =====================================================================
//  MODAL ONAY
// =====================================================================
function modalUygula(c, p, st, ctx) {
    var m = st.modal;
    if (!m) { st.ovl = ""; kat(ctx, "ovl"); return; }
    var tr = m.tur;
    var arr, gal, kutu, ben = lk(pName(p));
    st.ovl = ""; st.modal = null;
    hepsi(ctx);
    if (tr === "dosya_yeni") {
        arr = dosyalarAl(p);
        if (arr.length >= CONFIG.maxDosya) { bildir(ctx, st, "Dosya limiti dolu.", "hata"); return; }
        var t2 = m.tur2 || "txt";
        var ad = temizAd(m.ad, t2 === "klasor" ? "Yeni Klasor" : "yeni");
        if (t2 === "txt" && !/\.txt$/i.test(ad)) ad += ".txt";
        if (t2 === "belge" && !/\.belge$/i.test(ad)) ad += ".belge";
        ad = dosyaAdBenzersiz(arr, st.dk, ad, null);
        var nf = { id: uid("f"), tur: t2 === "klasor" ? "folder" : t2, ad: ad, parent: st.dk, icerik: "", ts: nowMs() };
        arr.push(nf);
        dosyalarYaz(p, arr);
        st.app = "dosya";
        dosyaSec(p, st, nf);
        bildir(ctx, st, (t2 === "klasor" ? "Klasor" : "Belge") + " olusturuldu: " + ad, "iyi");
    } else if (tr === "dosya_ad") {
        arr = dosyalarAl(p);
        var f = dosyaBul(arr, m.id);
        if (!f) return;
        var yad = temizAd(m.ad, f.ad);
        if (f.tur === "txt" && !/\.txt$/i.test(yad)) yad += ".txt";
        if (f.tur === "belge" && !/\.belge$/i.test(yad)) yad += ".belge";
        if (f.tur === "cizim" && !/\.cizim$/i.test(yad)) yad += ".cizim";
        f.ad = dosyaAdBenzersiz(arr, f.parent, yad, f.id);
        dosyalarYaz(p, arr);
        bildir(ctx, st, "Yeniden adlandirildi.", "iyi");
    } else if (tr === "dosya_sil") {
        arr = dosyalarAl(p);
        if (!dosyaBul(arr, m.id)) return;
        var r = dosyaSilRek(arr, m.id);
        dosyalarYaz(p, r.kalan);
        if (st.dsec && !dosyaBul(r.kalan, st.dsec)) { st.dtaslak = null; st.dsec = ""; }
        if (st.dk && !dosyaBul(r.kalan, st.dk)) st.dk = "";
        bildir(ctx, st, r.sayi + " oge silindi.");
    } else if (tr === "galeri_ad") {
        gal = galeriAl(p);
        var g = galeriBul(gal, m.id);
        if (!g) return;
        g.ad = galeriAdBenzersiz(gal, temizAd(m.ad, g.ad), g.id);
        galeriYaz(p, gal);
        bildir(ctx, st, "Cizim adlandirildi.", "iyi");
    } else if (tr === "galeri_sil") {
        gal = galeriAl(p);
        var gi = -1;
        for (var q = 0; q < gal.length; q++) if (gal[q].id === m.id) gi = q;
        if (gi < 0) return;
        gal.splice(gi, 1);
        galeriYaz(p, gal);
        arr = dosyalarAl(p);
        var kalan = [];
        for (var d = 0; d < arr.length; d++) if (!(arr[d].tur === "cizim" && arr[d].galeriId === m.id)) kalan.push(arr[d]);
        dosyalarYaz(p, kalan);
        if (st.gsec === m.id) st.gsec = "";
        bildir(ctx, st, "Cizim silindi.");
    } else if (tr === "cizim_kaydet") {
        gal = galeriAl(p);
        if (gal.length >= CONFIG.maxGaleri) { bildir(ctx, st, "Galeri dolu (" + CONFIG.maxGaleri + ").", "hata"); return; }
        var cad = galeriAdBenzersiz(gal, temizAd(m.ad, "Cizim"), null);
        var gid = uid("img");
        gal.unshift({ id: gid, ad: cad, px: tuvalAl(p).px, ts: nowMs() });
        galeriYaz(p, gal);
        arr = dosyalarAl(p);
        if (arr.length < CONFIG.maxDosya) {
            var rid = klasorGarantile(arr, "Resimler");
            arr.push({ id: uid("f"), tur: "cizim", ad: dosyaAdBenzersiz(arr, rid, kes(cad, 90) + ".cizim", null), parent: rid, icerik: "", galeriId: gid, ts: nowMs() });
            dosyalarYaz(p, arr);
        }
        tbKoy(st, "tb_baslik", cad);
        st.gsec = gid;
        bildir(ctx, st, "Galeriye kaydedildi: " + cad, "iyi");
    } else if (tr === "cizim_temizle") {
        var tv = tuvalAl(p);
        undoPush(p, tv.px);
        tv.px = bosPx(CONFIG.tuvalW, CONFIG.tuvalH);
        tuvalYaz(p, tv);
        st.bas = "";
        bildir(ctx, st, "Tuval temizlendi. Geri Al ile donebilirsin.");
    } else if (tr === "posta_bosalt") {
        kutu = benimKutu(p);
        var yeni = [], n = 0;
        for (var k = 0; k < kutu.length; k++) { if (kutu[k].kutu === "cop" && !korunmali(kutu[k])) n++; else yeni.push(kutu[k]); }
        kutuYaz(ben, yeni);
        ONB["pc_mail_" + ben] = yeni;
        st.psec = "";
        bildir(ctx, st, n + " posta kalici silindi.");
    } else if (tr === "posta_kalici") {
        kutu = benimKutu(p);
        var mi = mailIdx(kutu, m.id);
        if (mi >= 0 && !korunmali(kutu[mi])) { kutu.splice(mi, 1); kutuYaz(ben, kutu); }
        st.psec = "";
        bildir(ctx, st, "Posta kalici silindi.");
    } else if (tr === "kargo_iade") {
        kutu = benimKutu(p);
        var km = mailBul(kutu, m.id);
        if (!km || !km.kargo || km.kargo.alindi || km.kargo.iade || !km.kargo.nbt) return;
        var gonderen = rehberAd(km.kimL) || km.kim;
        var ok = sistemPostasi(c, gonderen, pName(p), "Iade: " + km.konu, pName(p) + " gonderdigin kargoyu iade etti.",
            { kargo: { nbt: km.kargo.nbt, ad: km.kargo.ad, adet: km.kargo.adet, alindi: false } });
        if (!ok) { bildir(ctx, st, "Gondericinin kutusu dolu, iade edilemedi.", "hata"); return; }
        km.kargo.iade = true; km.kargo.nbt = "";
        kutuYaz(ben, kutu);
        bildir(ctx, st, "Kargo iade edildi.", "iyi");
    } else if (tr === "kategori_ekle") {
        if (!yetkiliMi(p)) return;
        var kr = kategoriEkle(m.ad);
        if (kr.hata) { bildir(ctx, st, kr.hata, "hata"); return; }
        st.hk = kr.ad; st.hsec = ""; st.hsayfa = 0;
        if (st.hyaz) st.hyaz.kat = kr.ad;
        bildir(ctx, st, kr.vardi ? "Bu kategori zaten var." : "Kategori eklendi: " + kr.ad, "iyi");
    } else if (tr === "kategori_sil") {
        if (!yetkiliMi(p)) return;
        if (kategoriSil(m.id)) { if (lk(st.hk) === lk(m.id)) st.hk = "Tumu"; bildir(ctx, st, "Kategori silindi: " + m.id); }
    } else if (tr === "haber_sil") {
        if (!yetkiliMi(p)) return;
        var hb = haberleriAl(), yh = [];
        for (var h = 0; h < hb.length; h++) if (hb[h].id !== m.id) yh.push(hb[h]);
        kaydet("pc_news_global", yh);
        if (st.hsec === m.id) st.hsec = "";
        bildir(ctx, st, "Haber silindi.");
    } else if (tr === "veri_sifirla") {
        var anahtar = ["pc_files_", "pc_mail_", "pc_gallery_", "pc_paint_", "pc_tuval_", "pc_ayar_", "pc_news_okunan_", "pc_paint_undo_", "pc_paint_redo_"];
        for (var a = 0; a < anahtar.length; a++) sil(anahtar[a] + ben);
        hafizaYaz("pcundo_" + ben, { u: [], r: [] });
        var yd = yeniDurum();
        yd.ekran = st.ekran;
        for (var key in yd) if (yd.hasOwnProperty(key)) st[key] = yd[key];
        toast(st, "Tum veriler sifirlandi.", "iyi");
        ctx.yenidenAc = true;
    }
}

// =====================================================================
//  ARAYUZ DURUMU (bellekte)
// =====================================================================
var TB = {
    tb_para:  { max: 40 },  tb_rara: { max: 24 }, tb_dara: { max: 24 },
    tb_kime:  { max: 120 }, tb_konu: { max: 60 }, tb_mesaj: { alan: true },
    tb_dosya: { alan: true }, tb_baslik: { max: 28 }, tb_modal: { max: 40 },
    tb_imza:  { alan: true }, tb_oto: { alan: true }, tb_hb: { max: 70 }, tb_hd: { alan: true }
};
var KATMANLAR = ["g_duvar", "g_ust", "g_app", "g_tuval", "g_ovl"];

function yeniDurum() {
    return {
        app: "masaustu", ovl: "", menuX: 0, menuY: 0, modal: null,
        ekran: CONFIG.varsayilanEkran.slice(0), W: 0, H: 0,
        pk: "gelen", psec: "", psayfa: 0, pokuSayfa: 0, pfiltre: false, para: "", yaz: null,
        rara: "", rsayfa: 0, eksayfa: 0, ekbak: "", ekbakSayfa: 0,
        dk: "", dsec: "", dsayfa: 0, dara: "", dtaslak: null,
        alet: "firca", renk: 1, firca: 1, ayna: false, bas: "", baslik: "",
        gsec: "", gsayfa: 0,
        hk: "Tumu", hsec: "", hsayfa: 0, hokuSayfa: 0, hyaz: null,
        ak: "genel", imzaT: "", otoT: "",
        hs: { ifade: "", sonuc: "", gecmis: [] },
        my: mayinYeni("kolay"),
        toast: null, gecmis: [], tbd: {}, tbs: {}, tbYaz: {}, geo: null, perf: {}, acik: false, token: ""
    };
}
function durumAl(p) {
    var st = hafizaAl("pcui_" + lk(pName(p)), null);
    var d = yeniDurum();
    if (!st || typeof st !== "object") return d;
    for (var k in d) if (d.hasOwnProperty(k) && st[k] === undefined) st[k] = d[k];
    if (!uygulama(st.app) && st.app !== "masaustu") st.app = "masaustu";
    if (!st.tbYaz) st.tbYaz = {};
    return st;
}
function durumYaz(p, st) { hafizaYaz("pcui_" + lk(pName(p)), st); }

function toast(st, m, tip) {
    st.toast = { m: String(m), ts: nowMs(), tip: tip || "bilgi" };
    if (!st.gecmis) st.gecmis = [];
    st.gecmis.push({ m: String(m), ts: nowMs() });
    while (st.gecmis.length > 8) st.gecmis.shift();
}

// textbox <-> durum
function tbDeger(st, id) {
    switch (id) {
        case "tb_para": return st.para;
        case "tb_rara": return st.rara;
        case "tb_dara": return st.dara;
        case "tb_kime": return st.yaz ? st.yaz.kime : "";
        case "tb_konu": return st.yaz ? st.yaz.konu : "";
        case "tb_mesaj": return st.yaz ? st.yaz.icerik : "";
        case "tb_dosya": return st.dtaslak ? st.dtaslak.icerik : "";
        case "tb_baslik": return st.baslik;
        case "tb_modal": return st.modal ? str(st.modal.ad) : "";
        case "tb_imza": return st.imzaT;
        case "tb_oto": return st.otoT;
        case "tb_hb": return st.hyaz ? st.hyaz.baslik : "";
        case "tb_hd": return st.hyaz ? st.hyaz.detay : "";
    }
    return "";
}
function tbAta(st, id, v) {
    v = str(v);
    switch (id) {
        case "tb_para": st.para = v; break;
        case "tb_rara": st.rara = v; break;
        case "tb_dara": st.dara = v; break;
        case "tb_kime": if (st.yaz) st.yaz.kime = v; break;
        case "tb_konu": if (st.yaz) st.yaz.konu = v; break;
        case "tb_mesaj": if (st.yaz) st.yaz.icerik = v.substring(0, CONFIG.maxGovde + 500); break;
        case "tb_dosya": if (st.dtaslak) st.dtaslak.icerik = v.substring(0, 20000); break;
        case "tb_baslik": st.baslik = v; break;
        case "tb_modal": if (st.modal) st.modal.ad = v; break;
        case "tb_imza": st.imzaT = v.substring(0, 300); break;
        case "tb_oto": st.otoT = v.substring(0, 500); break;
        case "tb_hb": if (st.hyaz) st.hyaz.baslik = v; break;
        case "tb_hd": if (st.hyaz) st.hyaz.detay = v.substring(0, 3000); break;
    }
}
// programla yazi koy (bir sonraki cizimde textbox'a gonderilir)
function tbKoy(st, id, v) { st.tbYaz[id] = str(v); tbAta(st, id, v); }

// istemciden gelen yazilari duruma isle
function veriOku(st, uc) {
    var d = null, veri = {};
    try { d = uc.getData(); } catch (e) { return veri; }
    if (!d) return veri;
    var son = "";
    try { son = str(uc.getLast()); } catch (e1) {}
    for (var id in TB) {
        if (!TB.hasOwnProperty(id)) continue;
        var dv;
        try { if (!d.has(id)) continue; dv = str(d.getString(id)); } catch (e2) { continue; }
        veri[id] = dv;
        var kayit = st.tbs[id];
        if (kayit) {
            // kullanici henuz yazmadi -> sunucunun koydugu deger gecerli
            // (ama bu olay tam bu kutudan geldiyse kullanici yazmistir)
            if (dv === kayit.d && son !== id) continue;
            delete st.tbs[id];
        }
        if (dv !== tbDeger(st, id)) tbAta(st, id, dv);
    }
    return veri;
}

// =====================================================================
//  CIZIM MOTORU
//  kat: { duvar, ust, app, ovl, tuval } -> sadece istenen katmanlar yeniden
//  cizilir; canli modda yalnizca degisenler oyuncuya gonderilir.
// =====================================================================
var KOMP = null;   // arayuz acilirken builder bilesenleri

function komp(uc, id) {
    if (KOMP) return KOMP[id];
    try { return uc.get(id); } catch (e) { return null; }
}

function ciz(p, st, kat, uc, veri) {
    var bas = nowMs();
    var l = lk(pName(p));
    var ay = ayarlarAl(p);
    var t = TEMALAR[ay.tema];
    var L = yerlesim(st.W, st.H);
    var mem = hafizaAl("pchit_" + l, null);
    if (!mem || mem.W !== st.W || mem.H !== st.H) { mem = { W: st.W, H: st.H, hit: {}, tb: {} }; kat = { duvar: 1, ust: 1, app: 1, tuval: 1, ovl: 1 }; }
    if (kat.app) kat.tuval = 1;
    var toplam = 0, liste = [];
    var sira = ["duvar", "ust", "app", "tuval", "ovl"];
    for (var i = 0; i < sira.length; i++) {
        var ad = sira[i];
        if (!kat[ad]) continue;
        var c = komp(uc, "g_" + ad);
        if (!c) continue;
        try { c.removeAll(); } catch (e) {}
        var A = new Katman(c);
        A.W = L.W; A.H = L.H;
        try {
            if (ad === "duvar") cizDuvar(A, L.W, L.H, DUVARLAR[ay.duvar]);
            else if (ad === "ust") cizUst(A, p, st, L, t);
            else if (ad === "app") cizUygulama(A, p, st, L, t);
            else if (ad === "tuval") cizTuvalKatman(A, p, st, L, t);
            else if (ad === "ovl") cizOverlay(A, p, st, L, t);
        } catch (err) {
            A.t("Cizim hatasi (" + ad + "): " + err, 8, L.TB + 30 + i * 10, 0xffff5555, 0);
            try { mappet.getLogger().error("[AthenaOS] " + ad + ": " + err); } catch (e3) {}
        }
        mem.hit[ad] = A.hits;
        mem.tb[ad] = A.tbs;
        toplam += A.n;
        liste.push(ad);
    }
    tbUygula(p, st, mem, uc, veri, L);
    st.perf = { ms: nowMs() - bas, n: toplam, k: liste.join(",") };
    hafizaYaz("pchit_" + l, mem);
}

function cizUygulama(A, p, st, L, t) {
    if (st.app === "masaustu") { cizMasaustu(A, p, st, L, t); return; }
    cizPencere(A, st, L, t);
    A.r(L.cx - 1, L.cy - 1, L.cw + 2, L.ch + 2, koyu(t.pan, 0.15));
    if (st.app === "posta") cizPosta(A, p, st, L, t);
    else if (st.app === "dosya") cizDosyalar(A, p, st, L, t);
    else if (st.app === "cizim") cizCizim(A, p, st, L, t);
    else if (st.app === "galeri") cizGaleri(A, p, st, L, t);
    else if (st.app === "haber") cizHaber(A, p, st, L, t);
    else if (st.app === "ayar") cizAyar(A, p, st, L, t);
    else if (st.app === "hesap") cizHesap(A, p, st, L, t);
    else if (st.app === "mayin") cizMayin(A, p, st, L, t);
    else if (st.app === "bilgi") cizBilgi(A, p, st, L, t);
}
function cizTuvalKatman(T, p, st, L, t) {
    if (st.app === "cizim") cizCizimTuval(T, p, st, L, t);
    else if (st.app === "hesap") cizHesapEkran(T, p, st, L, t);
    else if (st.app === "mayin") cizMayinTarla(T, p, st, L, t);
}
function cizOverlay(O, p, st, L, t) {
    if (st.ovl) {
        O.hit(0, 0, L.W, L.H, "ovl_kapat");
        if (st.ovl === "modal" || st.ovl === "ek" || st.ovl === "ekbak") O.r(0, 0, L.W, L.H, 0x88050810);
        else O.r(0, 0, L.W, L.H, 0x33000000);
        if (st.ovl === "baslat") cizBaslat(O, p, st, L, t);
        else if (st.ovl === "bildirim") cizBildirimMerkezi(O, p, st, L, t);
        else if (st.ovl === "menu") cizMenu(O, p, st, L, t);
        else if (st.ovl === "modal") cizModal(O, p, st, L, t);
        else if (st.ovl === "ek") cizEkSec(O, p, st, L, t);
        else if (st.ovl === "ekbak") cizEkBak(O, p, st, L, t);
    }
    cizToast(O, st, L, t);
}

// textbox konum / gorunurluk / icerik
function tbUygula(p, st, mem, uc, veri, L) {
    var istek = {};
    var kaynak = st.ovl ? ["ovl"] : ["app", "tuval", "ovl"];
    for (var i = 0; i < kaynak.length; i++) {
        var a = mem.tb[kaynak[i]] || [];
        for (var j = 0; j < a.length; j++) istek[a[j][0]] = a[j];
    }
    var hw = Math.floor(L.W / 2), hh = Math.floor(L.H / 2);
    for (var id in TB) {
        if (!TB.hasOwnProperty(id)) continue;
        var c = komp(uc, id);
        if (!c) continue;
        var r = istek[id];
        var imza = r ? r[1] + "," + r[2] + "," + r[3] + "," + r[4] : "0";
        try {
            if (st.tbYaz && st.tbYaz.hasOwnProperty(id)) {
                c.label(st.tbYaz[id]);
                if (veri) st.tbs[id] = { v: st.tbYaz[id], d: veri[id] === undefined ? null : veri[id] };
                delete st.tbYaz[id];
            }
            if (st.tbd[id] === imza) continue;
            if (r) c.rx(0.5, r[1] - hw).ry(0.5, r[2] - hh).wh(r[3], r[4]).visible(true);
            else c.visible(false);
            st.tbd[id] = imza;
        } catch (e) {}
    }
}

// tiklanan noktadaki aksiyon (ust katmandan alta, son cizilenden ilke)
function aksiyonBul(st, mem, x, y) {
    var sira = st.ovl ? ["ovl"] : ["ovl", "tuval", "app", "ust"];
    for (var i = 0; i < sira.length; i++) {
        var a = mem.hit[sira[i]] || [];
        for (var j = a.length - 1; j >= 0; j--) {
            var h = a[j];
            if (x >= h[0] && y >= h[1] && x < h[0] + h[2] && y < h[1] + h[3]) return h[4];
        }
    }
    return "";
}

// =====================================================================
//  ARAYUZU AC
// =====================================================================
function uiAc(c, p) {
    var l = lk(pName(p));
    rehbereEkle(p);
    kutuHazirla(p);
    var st = durumAl(p);
    var ek = str(getStr("pc_ekran_" + l)).split(",");
    if (ek.length === 2 && Number(ek[0]) > 0) st.ekran = [Number(ek[0]), Number(ek[1])];
    var pb = panelBoyut(st.ekran);
    st.W = pb[0]; st.H = pb[1];
    st.tbd = {}; st.tbs = {}; st.tbYaz = {};
    st.acik = true;
    st.token = uid("t");
    if (st.ovl === "modal" || st.ovl === "ek" || st.ovl === "ekbak") st.ovl = "";
    else st.ovl = "";
    if (st.app === "ayar" && st.ak === "posta") { var ay0 = ayarlarAl(p); st.imzaT = ay0.imza; st.otoT = ay0.otoMetin; }
    if (st.dsec) {
        var f = dosyaBul(dosyalarAl(p), st.dsec);
        if (f && (f.tur === "txt" || f.tur === "belge")) { if (!st.dtaslak || st.dtaslak.id !== f.id) st.dtaslak = { id: f.id, icerik: f.icerik }; }
        else st.dtaslak = null;
    }

    var ui = mappet.createUI(c, "pcHandler").background();
    try { ui.transition("zoom", 200); } catch (e0) {}
    KOMP = {};
    for (var i = 0; i < KATMANLAR.length; i++) {
        var g = ui.graphics().id(KATMANLAR[i]);
        g.rxy(0.5, 0.5).wh(st.W, st.H).anchor(0.5);
        KOMP[KATMANLAR[i]] = g;
    }
    var tik = ui.click().id("pc_tik");
    tik.rxy(0, 0).rwh(1, 1);
    try { tik.updateDelay(0); } catch (e1) {}
    var ay = ayarlarAl(p);
    var yaziRenk = TEMALAR[ay.tema].yazi & 0xffffff;
    for (var id in TB) {
        if (!TB.hasOwnProperty(id)) continue;
        var v = tbDeger(st, id);
        var tb = TB[id].alan ? ui.textarea(v) : ui.textbox(v);
        tb.id(id);
        try { tb.noBackground(); } catch (e2) {}
        try { tb.color(yaziRenk); } catch (e3) {}
        if (!TB[id].alan) { try { tb.maxLength(TB[id].max || 40); } catch (e4) {} }
        try { tb.updateDelay(TB[id].alan ? 350 : 250); } catch (e5) {}
        tb.rxy(0.5, 0.5).wh(10, 10).visible(false);
        KOMP[id] = tb;
    }
    try {
        ciz(p, st, { duvar: 1, ust: 1, app: 1, tuval: 1, ovl: 1 }, null, null);
    } finally {
        KOMP = null;
    }
    durumYaz(p, st);
    p.openUI(ui);
    sesZorla(p, "minecraft:block.note.chime", 0.25, 1.6);
    try {
        var ad = pName(p), tok = st.token;
        c.scheduleScript(200, function (c2) { saatDongu(c2, ad, tok); });
    } catch (e6) {}
}

function yenidenAc(c, p) {
    var ad = pName(p);
    try { p.closeUI(); } catch (e) {}
    try {
        c.scheduleScript(2, function (c2) {
            try { basla(c2); var pl = c2.getServer().getPlayer(ad); if (pl) uiAc(c2, pl); } catch (e2) {}
        });
    } catch (e3) {}
}

// her 10 sn: dakika degistiyse saati guncelle
function saatDongu(c, ad, tok) {
    try {
        basla(c);
        var p = c.getServer().getPlayer(ad);
        if (!p) return;
        var st = durumAl(p);
        if (!st.acik || st.token !== tok) return;
        var uc = p.getUIContext();
        if (!uc || uc.isClosed() || !uc.get("pc_tik")) return;
        var dk = Math.floor(nowMs() / 60000);
        if (st.sonDakika !== dk) {
            st.sonDakika = dk;
            var kat = { ust: 1 };
            if (st.app === "masaustu") kat.app = 1;
            if (st.app === "mayin" && st.my && st.my.durum === "oyun") kat.tuval = 1;
            ciz(p, st, kat, uc, null);
            uc.sendToPlayer();
            durumYaz(p, st);
        }
        c.scheduleScript(200, function (c2) { saatDongu(c2, ad, tok); });
    } catch (e) {}
}

// toast'u ~4.5 sn sonra temizle
function toastPlanla(c, p, st) {
    try {
        var ad = pName(p), ts = st.toast ? st.toast.ts : 0;
        c.scheduleScript(92, function (c2) {
            try {
                basla(c2);
                var pl = c2.getServer().getPlayer(ad);
                if (!pl) return;
                var s2 = durumAl(pl);
                if (!s2.toast || s2.toast.ts !== ts) return;
                var uc = pl.getUIContext();
                s2.toast = null;
                durumYaz(pl, s2);
                if (!uc || uc.isClosed() || !uc.get("pc_tik")) return;
                ciz(pl, s2, { ovl: 1 }, uc, null);
                uc.sendToPlayer();
                durumYaz(pl, s2);
            } catch (e) {}
        });
    } catch (e2) {}
}

// baska bir oyuncuya canli bildirim (bilgisayari aciksa ekrani da guncellenir)
function postaBildir(c, hedefAd, kim, konu, kargo) {
    try {
        var pl = oyuncu(c, hedefAd);
        if (!pl) return;
        var ay = ayarlarAl(pl);
        if (ay.bildirim) pl.send("§b[Posta] §e" + kim + "§f: " + konu + (kargo ? " §6[Kargo]" : ""));
        aksiyonBar(pl, "§bYeni posta §7- §f" + kim);
        if (ay.ses) sesZorla(pl, "minecraft:entity.experience_orb.pickup", 0.45, 1.2);
        canliGuncelle(c, pl, "Yeni posta: " + kim, { ust: 1, app: 1 });
    } catch (e) {}
}
function canliGuncelle(c, pl, mesaj, kat) {
    try {
        var uc = pl.getUIContext();
        if (!uc || uc.isClosed() || !uc.get("pc_tik")) return;
        var st = durumAl(pl);
        if (!st.acik) return;
        if (mesaj) { toast(st, mesaj, "bilgi"); kat.ovl = 1; }
        if (kat.app && !(st.app === "posta" || st.app === "masaustu" || st.app === "haber")) delete kat.app;
        ciz(pl, st, kat, uc, null);
        uc.sendToPlayer();
        durumYaz(pl, st);
        if (mesaj) toastPlanla(c, pl, st);
    } catch (e) {}
}

// =====================================================================
//  UI HANDLER
// =====================================================================
function pcHandler(c) {
    try { pcHandlerIc(c); }
    catch (e) {
        try { c.getSubject().send("§c[AthenaOS] " + e); } catch (e2) {}
        try { mappet.getLogger().error("[AthenaOS] " + e); } catch (e3) {}
    }
}

function pcHandlerIc(c) {
    basla(c);
    var p = c.getSubject();
    if (!p) return;
    var uc = p.getUIContext();
    if (!uc) return;
    var st = durumAl(p);
    if (uc.isClosed()) { kapanis(p, st); return; }
    if (!uc.get("pc_tik")) return;

    var veri = veriOku(st, uc);
    var last = "";
    try { last = str(uc.getLast()); } catch (e) {}
    var ctx = { kat: {}, yenidenAc: false };

    if (last === "pc_tik") {
        var lst = null;
        try { lst = uc.getData().getList("pc_tik"); } catch (e1) {}
        if (!lst) { durumYaz(p, st); return; }
        var lx = Number(lst.getFloat(0)), ly = Number(lst.getFloat(1));
        var fx = Number(lst.getFloat(2)), fy = Number(lst.getFloat(3)), btn = Math.floor(Number(lst.getFloat(4)));
        // ekran olcumu
        if (fx > 0.0005 && fy > 0.0005 && lx >= 2 && ly >= 2) {
            var sw = R(lx / fx), sh = R(ly / fy);
            if (Math.abs(sw - st.ekran[0]) > 2 || Math.abs(sh - st.ekran[1]) > 2) {
                st.ekran = [sw, sh];
                setStr("pc_ekran_" + lk(pName(p)), sw + "," + sh);
                var pb = panelBoyut(st.ekran);
                if (pb[0] !== st.W || pb[1] !== st.H) ctx.yenidenAc = true;
            }
        }
        var sx = st.ekran[0], sy = st.ekran[1];
        var px = R(lx - (Math.floor(sx * 0.5) - Math.floor(st.W * 0.5)));
        var py = R(ly - (Math.floor(sy * 0.5) - Math.floor(st.H * 0.5)));
        ctx.px = px; ctx.py = py; ctx.btn = btn;
        var mem = hafizaAl("pchit_" + lk(pName(p)), null);
        if (!mem || mem.W !== st.W || mem.H !== st.H) {
            ciz(p, st, { duvar: 1, ust: 1, app: 1, ovl: 1 }, uc, veri);
            mem = hafizaAl("pchit_" + lk(pName(p)), null) || { hit: {} };
            ctx.kat = { duvar: 1, ust: 1, app: 1, ovl: 1 };
        }
        var act;
        if (px < 0 || py < 0 || px >= st.W || py >= st.H) act = st.ovl ? "ovl_kapat" : "";
        else act = aksiyonBul(st, mem, px, py);
        if (btn === 1 && act !== "cizim_px" && act !== "mayin_hucre") {
            if (st.ovl) act = "ovl_kapat";
            else if (px >= 0 && py >= 0 && px < st.W && py < st.H) act = "sagtik";
        }
        if (act && act !== "yok") aksiyon(c, p, st, act, ctx);
    } else if (last && TB[last]) {
        // yazarken canli guncellenen alanlar
        if (last === "tb_para" || last === "tb_dara" || last === "tb_rara") {
            if (last === "tb_para") st.psayfa = 0;
            if (last === "tb_dara") st.dsayfa = 0;
            if (last === "tb_rara") st.rsayfa = 0;
            ctx.kat.app = 1;
        } else if (last === "tb_kime" && st.yaz) {
            var son = lk(trim(str(st.yaz.kime).split(/[,;]/).pop()));
            if (son !== st.sonOneri) { st.sonOneri = son; ctx.kat.app = 1; }
        } else if (last === "tb_mesaj" && st.yaz) {
            // karakter sayaci her 100 karakterde bir yenilensin
            var b = Math.floor(str(st.yaz.icerik).length / 100);
            if (b !== st.sayacB) { st.sayacB = b; ctx.kat.app = 1; }
        }
    }

    if (ctx.yenidenAc) { durumYaz(p, st); yenidenAc(c, p); return; }
    var bos = true;
    for (var k in ctx.kat) if (ctx.kat.hasOwnProperty(k)) bos = false;
    if (!bos || st.tbYaz && Object.keys(st.tbYaz).length) {
        ciz(p, st, ctx.kat, uc, veri);
        uc.sendToPlayer();
    }
    durumYaz(p, st);
    if (ctx.toast) toastPlanla(c, p, st);
}

function kapanis(p, st) {
    st.acik = false;
    st.ovl = "";
    // yarim kalan postayi taslaga kaydet
    try {
        if (st.yaz && (trim(st.yaz.icerik) || trim(st.yaz.konu))) {
            taslakKaydet(p, st);
            st.yaz = null;
            aksiyonBar(p, "§7Yazdigin posta taslaklara kaydedildi.");
        }
    } catch (e) {}
    durumYaz(p, st);
}

// =====================================================================
//  GIRIS NOKTALARI
// =====================================================================
function main(c) {
    try {
        basla(c);
        var p = c.getSubject();
        if (!p || !p.isPlayer || !p.isPlayer()) { try { p = c.getPlayer(); } catch (e0) {} }
        if (!p) return;
        uiAc(c, p);
    } catch (e) {
        try { c.getSubject().send("§c[AthenaOS] Acilamadi: " + e); } catch (e2) {}
        try { mappet.getLogger().error("[AthenaOS] main: " + e); } catch (e3) {}
    }
}

// player_login tetikleyicisi
function giris(c) {
    try {
        basla(c);
        var p = c.getSubject();
        if (!p) return;
        rehbereEkle(p);
        kutuHazirla(p);
        var n = okunmamisSay(p), h = 0;
        try { h = okunmamisHaber(p); } catch (eh) {}
        if (n > 0 || h > 0) {
            var ad = pName(p);
            c.scheduleScript(60, function (c2) {
                try {
                    basla(c2);
                    var pl = c2.getServer().getPlayer(ad);
                    if (!pl) return;
                    var parca = [];
                    if (n > 0) parca.push("§e" + n + " §fokunmamis posta");
                    if (h > 0) parca.push("§e" + h + " §fyeni haber");
                    pl.send("§b[AthenaOS] §f" + parca.join("§7, §f") + " seni bekliyor.");
                    aksiyonBar(pl, "§bAthenaOS §7- §f" + parca.join(", ").replace(/§./g, ""));
                    sesZorla(pl, "minecraft:block.note.chime", 0.35, 1.4);
                } catch (e2) {}
            });
        }
    } catch (e) {
        try { mappet.getLogger().error("[AthenaOS] giris: " + e); } catch (e3) {}
    }
}

// /mp script exec <oyuncu> bilgisayar haberEkle {kategori:"Sehir",baslik:"...",detay:"..."}
function haberEkle(c) {
    try {
        basla(c);
        var kategori = arg(c, "kategori", ""), baslik = arg(c, "baslik", ""), detay = arg(c, "detay", "");
        var veri = arg(c, "veri", "");
        if (veri && !baslik) {
            var par = veri.split("|");
            if (par.length >= 3) { kategori = par[0]; baslik = par[1]; detay = par.slice(2).join("|"); }
            else if (par.length === 2) { baslik = par[0]; detay = par[1]; }
            else baslik = veri;
        }
        var p = null;
        try { p = c.getSubject(); } catch (e0) {}
        if (!trim(baslik)) { if (p) p.send("§cKullanim: haberEkle {kategori:\"Sehir\",baslik:\"...\",detay:\"...\"}"); return; }
        haberYayinla(c, kategori, baslik, detay, arg(c, "yazar", "Sunucu"));
        if (p) p.send("§a[AthenaOS] Haber yayinlandi: §f" + baslik);
    } catch (e) {
        try { mappet.getLogger().error("[AthenaOS] haberEkle: " + e); } catch (e3) {}
    }
}

// /mp script exec <oyuncu> bilgisayar postaDuyuru {kimden:"Belediye",konu:"...",mesaj:"..."}
function postaDuyuru(c) {
    try {
        basla(c);
        var kim = arg(c, "kimden", "Sunucu"), konu = arg(c, "konu", "Duyuru"), mesaj = arg(c, "mesaj", "");
        var p = null;
        try { p = c.getSubject(); } catch (e0) {}
        if (!trim(mesaj)) { if (p) p.send("§cKullanim: postaDuyuru {kimden:\"Belediye\",konu:\"...\",mesaj:\"...\"}"); return; }
        mesaj = mesaj.replace(/\\n/g, "\n");
        var liste = rehberListe(), n = 0;
        for (var i = 0; i < liste.length; i++) {
            if (sistemPostasi(c, liste[i].ad, kim, konu, mesaj, { duyuru: true })) n++;
        }
        if (p) p.send("§a[AthenaOS] Duyuru " + n + " kisiye gonderildi.");
    } catch (e) {
        try { mappet.getLogger().error("[AthenaOS] postaDuyuru: " + e); } catch (e3) {}
    }
}

// /mp script exec <oyuncu> bilgisayar postaSifirla {hedef:"OyuncuAdi"}
function postaSifirla(c) {
    try {
        basla(c);
        var p = null;
        try { p = c.getSubject(); } catch (e0) {}
        var hedef = arg(c, "hedef", "");
        if (!hedef) { if (p) p.send("§cKullanim: postaSifirla {hedef:\"OyuncuAdi\"}"); return; }
        sil("pc_mail_" + lk(hedef));
        if (p) p.send("§a[AthenaOS] " + hedef + " posta kutusu sifirlandi.");
    } catch (e) {
        try { mappet.getLogger().error("[AthenaOS] postaSifirla: " + e); } catch (e3) {}
    }
}

// /mp script exec <oyuncu> bilgisayar haberKategori {ekle:"Ekonomi"}  |  {sil:"Ekonomi"}  |  {} = liste
function haberKategori(c) {
    try {
        basla(c);
        var p = null;
        try { p = c.getSubject(); } catch (e0) {}
        var ekle = arg(c, "ekle", ""), sil0 = arg(c, "sil", "");
        var mesaj;
        if (ekle) { var r = kategoriEkle(ekle); mesaj = r.hata ? "\u00a7c" + r.hata : "\u00a7a[AthenaOS] Kategori " + (r.vardi ? "zaten var: " : "eklendi: ") + "\u00a7f" + r.ad; }
        else if (sil0) mesaj = kategoriSil(sil0) ? "\u00a7a[AthenaOS] Kategori silindi: \u00a7f" + sil0 : "\u00a7cBoyle bir kategori yok: " + sil0;
        else { var a = kategoriler(); mesaj = "\u00a7b[AthenaOS] Kategoriler (" + a.length + "): \u00a7f" + (a.length ? a.join(", ") : "-"); }
        if (p) p.send(mesaj);
    } catch (e) {
        try { mappet.getLogger().error("[AthenaOS] haberKategori: " + e); } catch (e3) {}
    }
}

// /mp script exec <oyuncu> bilgisayar yetkiliEkle {ad:"OyuncuAdi"}   (yetkiliSil ayni bicim, {} = liste)
function yetkiliEkle(c) { yetkiliDuzenle(c, true); }
function yetkiliSil(c) { yetkiliDuzenle(c, false); }
function yetkiliDuzenle(c, ekle) {
    try {
        basla(c);
        var p = null;
        try { p = c.getSubject(); } catch (e0) {}
        var ad = trim(arg(c, "ad", ""));
        var liste = yukle("pc_yetkililer", null);
        if (!diziMi(liste)) liste = [];
        if (ad) {
            var yeni = [], vardi = false;
            for (var i = 0; i < liste.length; i++) { if (lk(liste[i]) === lk(ad)) vardi = true; else yeni.push(liste[i]); }
            if (ekle) yeni.push(ad);
            kaydet("pc_yetkililer", yeni);
            liste = yeni;
            if (p) p.send(ekle ? "\u00a7a[AthenaOS] Yonetici eklendi: \u00a7f" + ad : (vardi ? "\u00a7a[AthenaOS] Yonetici silindi: \u00a7f" + ad : "\u00a7cListede yok: " + ad));
        }
        if (p) p.send("\u00a7b[AthenaOS] Yoneticiler: \u00a7f" + (CONFIG.yetkililer.concat(liste).join(", ") || "-"));
    } catch (e) {
        try { mappet.getLogger().error("[AthenaOS] yetkili: " + e); } catch (e3) {}
    }
}