// =====================================================================
//   ATHENA STORE  -  Aksesuar & Model Mağazası (Mappet Script)
//   Giriş fonksiyonu: main
//
//   KURULUM
//   1) Mappet Dashboard > Scripts bölümünde "athena_store" adında yeni bir
//      script aç (sonuna .js yazma) ve bu dosyanın tamamını yapıştır (UTF-8).
//   2) Mağazayı açmak için "main" fonksiyonunu bir komut / item / NPC / tuşa bağla.
//   3) İsteğe bağlı fonksiyonlar:
//        girisBildirimi : "Oyuncu girişi" tetikleyicisine bağla. Satıcı girince
//                         bekleyen talep sayısını söyler.
//        talepler       : Satıcının gelen "fiyat sorma" taleplerini listeler.
//        talepTemizle   : Talep listesini temizler.
//
//   MAĞAZA
//   * Sol listeden ürün seç, sağda büyük görselini ve açıklamasını gör.
//   * Üstteki sekmelerle Aksesuar / Büyük Model / Favoriler arasında gez.
//   * Ürünlerin fiyatı yazmaz. Her yerde şu not görünür:
//       "Fiyat Almak İçin SaticiAdi İle Görüşün"
//   * "SaticiAdi'a Haber Ver" düğmesi, ürünü soran oyuncunun adını satıcıya
//     iletir (çevrimiçiyse anında, değilse talep olarak kaydeder).
//
//   YENİ ÜRÜN / GÖRSEL EKLEME
//   * URUNLER listesine yeni bir satır ekle (id benzersiz olmalı).
//   * Görsel: gömülü piksel görseller en alttaki GORSELLER bölümünde durur.
//     Daha net görünüm için ürüne "url" yazabilirsin: Blockbuster açıksa
//     internet adresi (PNG), ya da kaynak paketi yolu
//     (örn: "athena:textures/store/pelerin.png") kullanılır. Hazır PNG
//     kırpmaları athena_gorseller klasöründe.
//   * 3D önizleme: ürüne "morf" olarak morph NBT yazarsan mağazada
//     "3D Önizleme" düğmesi çıkar (örn: '{Name:"blockbuster.fred"}').
// =====================================================================

// ---------------------------------------------------
//  AYARLAR
// ---------------------------------------------------
var SATICI = "SaticiAdi";                               // Fiyat soran oyuncuların haber verdiği kişi
var NOT_METNI = "Fiyat Almak İçin SaticiAdi İle Görüşün";
var TALEP_BUTONU = "SaticiAdi'a Haber Ver";
var TALEP_AKTIF = true;                              // false: haber verme düğmesi görünmez
var TALEP_BEKLEME_SN = 60;                           // Aynı oyuncunun iki talebi arası bekleme
var YONETICILER = [];                                // Satıcı dışında talepleri görebilecekler. Örn: ["oyuncuadi"]
var ACILIS_SESI = true;
var LOG = true;

// ---------------------------------------------------
//  SABİTLER
// ---------------------------------------------------
var S = "\u00a7";

var ST_SEC = "athena_sec";          // Oyuncu state: seçili ürün
var ST_KAT = "athena_kat";          // Oyuncu state: sekme (tum / Aksesuar / Büyük Model / fav)
var ST_FAV = "athena_fav";          // Oyuncu state: favoriler (JSON)
var ST_MOD = "athena_3d";           // Oyuncu state: 1 = 3D önizleme
var ST_MSG = "athena_msg";          // Oyuncu state: bir kerelik durum mesajı
var ST_SAYFA = "athena_sayfa";      // Oyuncu state: liste sayfası
var ST_TALEP = "athena_talep_son";  // Oyuncu state: son talep zamanı
var K_TALEP = "athena_talepler";    // Sunucu state: talep kayıtları (JSON)

var W = 440;
var H = 268;
var MARJ = 16;

// Renkler (ARGB)
function argb(a, rgb) { return (a * 16777216 + rgb) | 0; }

var ALTIN = argb(0xFF, 0xE8B84A);
var ALTIN_ORTA = argb(0xFF, 0xB88A2A);
var ALTIN_KOYU = argb(0xFF, 0x6B4E14);
var CAM = argb(0xFF, 0x3FD0C9);
var ARKA_A = argb(0xF4, 0x0B1226);
var ARKA_B = argb(0xF4, 0x03060F);

// ---------------------------------------------------
//  ÜRÜNLER
//  kat: "Aksesuar" veya "Büyük Model"   renk: ürün vurgu rengi (RGB)
//  url : (isteğe bağlı) net görsel adresi / kaynak yolu
//  morf: (isteğe bağlı) 3D önizleme için morph NBT
// ---------------------------------------------------
var URUNLER = [
    {
        id: "pelerin", ad: "Pelerin", kat: "Aksesuar", renk: 0xC0504D,
        acik: "Omuzlarından dökülen koyu kırmızı pelerin; gizemli ve asil bir duruş.",
        oz: ["Akıcı tasarım", "Koyu kırmızı", "Arkadan şık"],
        url: "", morf: ""
    },
    {
        id: "parlakgoz", ad: "Parlak Göz", kat: "Aksesuar", renk: 0xF2F2C8,
        acik: "Karanlıkta bile parlayan beyaz gözlerle ürkütücü bir bakış.",
        oz: ["Parlayan gözler", "Karanlıkta belirgin", "Etkileyici bakış"],
        url: "", morf: ""
    },
    {
        id: "boynuz", ad: "Boynuz", kat: "Aksesuar", renk: 0xD93A3A,
        acik: "Başına ateşli kırmızı boynuzlar ekler; şeytani ve gösterişli.",
        oz: ["Kırmızı boynuzlar", "Gösterişli", "Şeytani duruş"],
        url: "", morf: ""
    },
    {
        id: "kuyruk", ad: "Hareketli Kuyruk", kat: "Aksesuar", renk: 0xD8E6F2,
        acik: "Arkandan süzülen, hareket ettikçe sallanan akıcı bir kuyruk.",
        oz: ["Hareketli", "Akıcı animasyon", "Uzun kuyruk"],
        url: "", morf: ""
    },
    {
        id: "takmakol", ad: "Takma Kol", kat: "Aksesuar", renk: 0x4FA8FF,
        acik: "Omzuna eklenen mavi ışıklı mekanik ek kol; fütüristik bir görünüm.",
        oz: ["Ek kol", "Mavi ışık detayı", "Fütüristik"],
        url: "", morf: ""
    },
    {
        id: "sapka", ad: "Şapka", kat: "Aksesuar", renk: 0xF08A2E,
        acik: "Geniş siperli, amblem detaylı; karakterine zarafet katan şık bir şapka.",
        oz: ["Geniş siper", "Amblem detayı", "Zarif görünüm"],
        url: "", morf: ""
    },
    {
        id: "tavsan", ad: "Tavşan Maskesi", kat: "Aksesuar", renk: 0xF06AA8,
        acik: "Uzun pembe kulaklı, turuncu gözlü gizemli bir tavşan maskesi.",
        oz: ["Uzun kulaklar", "Turuncu gözler", "Gizemli bakış"],
        url: "", morf: ""
    },
    {
        id: "buyukmodel", ad: "Büyük Model", kat: "Büyük Model", renk: 0x3FA0E0,
        acik: "Ekrandan taşan dev boyutlu, çok parçalı, ürkütücü gülümsemeli özel model.",
        oz: ["Dev boyut", "Çok parçalı", "Özel tasarım"],
        url: "", morf: ""
    }
];

var KATEGORILER = ["Aksesuar", "Büyük Model"];

// ---------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------
function simdi() { return new Date().getTime(); }

function kucuk(s) { return String(s).toLowerCase(); }

function sinirla(v, a, b) { return Math.max(a, Math.min(b, v)); }

function kirp(s)
{
    if (s === undefined || s === null) return "";

    return String(s).replace(/^\s+|\s+$/g, "");
}

function kisalt(s, n)
{
    s = String(s);

    return s.length > n ? s.substring(0, n - 1) + "…" : s;
}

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

function metinOku(st, anahtar)
{
    var s = String(st.getString(anahtar));

    return (s === "null" || s === "undefined") ? "" : s;
}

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

function saticiMi(p)
{
    var ad = kucuk(p.getName());

    if (ad === kucuk(SATICI)) return true;

    for (var i = 0; i < YONETICILER.length; i++)
    {
        if (kucuk(YONETICILER[i]) === ad) return true;
    }

    return false;
}

function hataBildir(c, yer, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (satır " + err.lineNumber + ")" : "";

        c.getSubject().send(S + "c[Athena Store hatası @" + yer + "] " + S + "f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e2) {}
}

function logla(metin)
{
    if (!LOG) return;

    try { mappet.getLogger().info("[AthenaStore] " + metin); }
    catch (err) {}
}

function urunBul(id)
{
    for (var i = 0; i < URUNLER.length; i++)
    {
        if (URUNLER[i].id === id) return URUNLER[i];
    }

    return null;
}

// ---------------------------------------------------
//  OYUNCU DURUMU: favoriler, sekme, seçim
// ---------------------------------------------------
function favOku(p)
{
    var f = jsonOku(p.getStates(), ST_FAV, []);

    return (f instanceof Array) ? f : [];
}

function favMi(p, id)
{
    return favOku(p).indexOf(id) >= 0;
}

function favDegistir(p, id)
{
    var f = favOku(p);
    var i = f.indexOf(id);

    if (i >= 0) f.splice(i, 1);
    else f.push(id);

    jsonYaz(p.getStates(), ST_FAV, f);

    return i < 0;
}

// Sekmeye göre ürün listesi
function urunListesi(p, kat)
{
    var l = [];
    var fav = favOku(p);

    for (var i = 0; i < URUNLER.length; i++)
    {
        var u = URUNLER[i];

        if (kat === "tum" || (kat === "fav" && fav.indexOf(u.id) >= 0) || u.kat === kat) l.push(u);
    }

    return l;
}

function katSay(p, kat) { return urunListesi(p, kat).length; }

// ---------------------------------------------------
//  GÖRSEL ÇÖZME / ÇİZME
//  Görseller, renk paletli ve satır sıkıştırmalı (RLE) olarak GORSELLER içinde durur.
// ---------------------------------------------------
var PAL_KAR = "0123456789abcdefghijklmnopqrstuvwxyz";
var LEN_KAR = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

function renkInt(hex) { return (0xFF000000 | parseInt(hex, 16)) | 0; }

// img: {w, h, p: [hex...], d: "..."}  hucre: bir görsel pikselinin ekran boyutu
function gorselCiz(g, img, ox, oy, hucre)
{
    var pal = [];
    var i;

    for (i = 0; i < img.p.length; i++) pal.push(renkInt(img.p[i]));

    var d = img.d, x = 0, y = 0, w = img.w;

    for (i = 0; i < d.length; i += 2)
    {
        var ci = PAL_KAR.indexOf(d.charAt(i));
        var n = LEN_KAR.indexOf(d.charAt(i + 1)) + 1;

        g.rect(ox + x * hucre, oy + y * hucre, n * hucre, hucre, pal[ci]);
        x += n;

        if (x >= w)
        {
            x = 0;
            y++;
        }
    }
}

// Piksel desen çizimi: harf -> renk
function desenCiz(g, satirlar, pal, ox, oy, s)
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

// Baykuş (Athena'nın simgesi), 14x14
var BAYKUS = [
    ".GG........GG.",
    ".GGG......GGG.",
    ".GGGGGGGGGGGG.",
    "GGGGGGGGGGGGGG",
    "GGWWWWGGWWWWGG",
    "GGWKKWGGWKKWGG",
    "GGWWWWBBWWWWGG",
    "GGGGGGBBGGGGGG",
    "GGGDGGGGGGDGGG",
    ".GGDDGGGGDDGG.",
    ".GGGDDGGDDGGG.",
    "..GGGDDDDGGG..",
    "...GGGGGGGG...",
    "....BB..BB...."
];

// Piksel yazı tipi (5x7)
var HARFLER = {
    "A": ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
    "T": ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
    "H": ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
    "E": ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
    "N": ["10001", "11001", "10101", "10101", "10011", "10001", "10001"],
    "S": ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
    "O": ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
    "R": ["11110", "10001", "10001", "11110", "10100", "10010", "10001"]
};

function karistir(c1, c2, t)
{
    var r = Math.round(((c1 >> 16) & 255) * (1 - t) + ((c2 >> 16) & 255) * t);
    var g = Math.round(((c1 >> 8) & 255) * (1 - t) + ((c2 >> 8) & 255) * t);
    var b = Math.round((c1 & 255) * (1 - t) + (c2 & 255) * t);

    return argb(0xFF, (r << 16) | (g << 8) | b);
}

// Altın degrade + gölgeli piksel başlık
function pikselYazi(g, metin, x, y, s, ust, alt, golge)
{
    var cx = x;
    var i, r, c;

    for (i = 0; i < metin.length; i++)
    {
        var gl = HARFLER[metin.charAt(i)];

        if (gl === undefined)
        {
            cx += 4 * s;
            continue;
        }

        for (r = 0; r < 7; r++)
        {
            for (c = 0; c < 5; c++)
            {
                if (gl[r].charAt(c) === "1") g.rect(cx + c * s + 2, y + r * s + 2, s, s, golge);
            }
        }

        cx += 6 * s;
    }

    cx = x;

    for (i = 0; i < metin.length; i++)
    {
        var gl2 = HARFLER[metin.charAt(i)];

        if (gl2 === undefined)
        {
            cx += 4 * s;
            continue;
        }

        for (r = 0; r < 7; r++)
        {
            var renk = karistir(ust, alt, r / 6);
            var c0 = 0;

            while (c0 < 5)
            {
                if (gl2[r].charAt(c0) !== "1")
                {
                    c0++;
                    continue;
                }

                var c1 = c0;

                while (c1 < 5 && gl2[r].charAt(c1) === "1") c1++;

                g.rect(cx + c0 * s, y + r * s, (c1 - c0) * s, s, renk);
                c0 = c1;
            }
        }

        cx += 6 * s;
    }
}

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

// Sabit dekor: çerçeve, başlık, baykuş, paneller, not şeridi
function arkaPlan(ui, ssatici)
{
    var m = MARJ;
    var g = ui.graphics();
    var i;

    yer(g, -m, -m, W + 2 * m, H + 2 * m);

    // dış parıltı (altın + camgöbeği)
    g.shadow(m, m, W, H, argb(0x66, 0xE8B84A), argb(0, 0xE8B84A), m);
    g.shadow(m, m, W, H, argb(0x40, 0x3FD0C9), argb(0, 0x3FD0C9), 6);

    // gövde
    g.gradient(m, m, W, H, ARKA_A, ARKA_B);

    // çift altın çerçeve
    g.rect(m, m, W, 1, ALTIN);
    g.rect(m, m + H - 1, W, 1, ALTIN);
    g.rect(m, m, 1, H, ALTIN);
    g.rect(m + W - 1, m, 1, H, ALTIN);
    g.rect(m + 3, m + 3, W - 6, 1, ALTIN_KOYU);
    g.rect(m + 3, m + H - 4, W - 6, 1, ALTIN_KOYU);
    g.rect(m + 3, m + 3, 1, H - 6, ALTIN_KOYU);
    g.rect(m + W - 4, m + 3, 1, H - 6, ALTIN_KOYU);

    // köşe süsleri
    var kose = [[m, m], [m + W - 7, m], [m, m + H - 7], [m + W - 7, m + H - 7]];

    for (i = 0; i < 4; i++)
    {
        g.rect(kose[i][0], kose[i][1], 7, 7, ALTIN);
        g.rect(kose[i][0] + 2, kose[i][1] + 2, 3, 3, ARKA_B);
    }

    // başlık şeridi
    g.gradient(m + 4, m + 4, W - 8, 32, argb(0xFF, 0x1B2A55), argb(0xFF, 0x0B1226));
    g.rect(m + 4, m + 36, W - 8, 1, ALTIN);
    g.rect(m + 4, m + 37, W - 8, 1, ALTIN_KOYU);

    // Yunan "dentil" frizi
    for (i = m + 8; i < m + W - 12; i += 8)
    {
        g.rect(i, m + 39, 4, 2, ALTIN_KOYU);
    }

    // baykuş + piksel başlık
    desenCiz(g, BAYKUS, {
        G: ALTIN, D: ALTIN_ORTA, W: argb(0xFF, 0xFFFFFF), K: argb(0xFF, 0x101018), B: argb(0xFF, 0xF08A2E)
    }, m + 12, m + 7, 2);

    pikselYazi(g, "ATHENA STORE", m + 50, m + 9, 3, argb(0xFF, 0xFFE9A8), argb(0xFF, 0xD9A238), argb(0xFF, 0x2A1E06));
    g.text("AKSESUAR  &  MODEL  MAĞAZASI", m + 52, m + 33, argb(0xFF, 0x7FE8E2));

    // sol liste paneli ve sağ ürün paneli
    g.rect(m + 8, m + 62, 156, 150, argb(0x70, 0x000000));
    g.rect(m + 8, m + 62, 156, 1, ALTIN_ORTA);
    g.gradient(m + 168, m + 62, 264, 150, argb(0x70, 0x101B3A), argb(0x70, 0x04070F));
    g.rect(m + 168, m + 62, 264, 1, ALTIN_ORTA);

    // görsel çerçevesi
    g.rect(m + 172, m + 65, 142, 144, ALTIN_ORTA);
    g.rect(m + 173, m + 66, 140, 142, argb(0xFF, 0x05080F));

    // fiyat notu şeridi
    g.rect(m + 8, m + 216, 424, 20, ALTIN_ORTA);
    g.gradient(m + 9, m + 217, 422, 18, argb(0xFF, 0x3A2C0C), argb(0xFF, 0x1A1305));
    g.rect(m + 8, m + 216, 4, 20, ALTIN);
    g.rect(m + 428, m + 216, 4, 20, ALTIN);
}

// ---------------------------------------------------
//  MAĞAZA ARAYÜZÜ
// ---------------------------------------------------
function morfYap(nbt)
{
    try { return mappet.createMorph(nbt); }
    catch (err) { return null; }
}

function sekmeEtiketi(kod)
{
    if (kod === "tum") return "Tümü";
    if (kod === "fav") return "Favoriler";

    return kod;
}

function magazaAc(c)
{
    var p = c.getSubject();
    var st = p.getStates();
    var kat = metinOku(st, ST_KAT);

    if (kat === "") kat = "tum";

    var liste = urunListesi(p, kat);
    var secId = metinOku(st, ST_SEC);
    var idx = -1;
    var i;

    for (i = 0; i < liste.length; i++)
    {
        if (liste[i].id === secId) idx = i;
    }

    if (idx < 0 && liste.length > 0) idx = 0;

    var sec = idx >= 0 ? liste[idx] : null;

    if (sec !== null) st.setString(ST_SEC, sec.id);

    var satir = liste.length > 8 ? 7 : 8;
    var sayfaSay = Math.max(1, Math.ceil(liste.length / satir));
    var sayfa = sinirla(Number(st.getNumber(ST_SAYFA)), 0, sayfaSay - 1);

    st.setNumber(ST_SAYFA, sayfa);

    var msg = metinOku(st, ST_MSG);

    st.setString(ST_MSG, "");

    var ui = mappet.createUI(c, "magazaHandler").background().paused(false);

    arkaPlan(ui);

    // --- Başlık: kapat ---
    dugme(ui, "kapat_x", "×", 408, 8, 22, 20, argb(0xFF, 0x3A1418));

    // --- Sekmeler ---
    var sekmeler = [["tum", "k_tum", 56], ["Aksesuar", "k_aks", 72], ["Büyük Model", "k_buyuk", 90], ["fav", "k_fav", 76]];
    var sx = 8;

    for (i = 0; i < sekmeler.length; i++)
    {
        var kod = sekmeler[i][0];
        var aktif = (kod === kat);
        var yaz = (kod === "fav" ? "★ " : "") + sekmeEtiketi(kod) + " (" + katSay(p, kod) + ")";
        var kb = dugme(ui, sekmeler[i][1], aktif ? S + "e" + yaz : S + "7" + yaz, sx, 44, sekmeler[i][2], 16, aktif ? argb(0xFF, 0x7A5C14) : argb(0xFF, 0x16203D));

        kb.tooltip(sekmeEtiketi(kod), 0);
        sx += sekmeler[i][2] + 4;
    }

    // --- Satıcı durumu / bir kerelik mesaj ---
    var cevrimici = (oyuncuBul(c, SATICI) !== null);
    var durumMetni = msg !== "" ? msg : (cevrimici ? S + "a● " + S + "7" + SATICI + ": " + S + "aÇevrimiçi" : S + "8● " + SATICI + ": Çevrimdışı");

    etiket(ui, "durum", durumMetni, 320, 44, 112, 16, 0xFFFFFF, 0);

    // --- Ürün listesi ---
    if (liste.length === 0)
    {
        etiket(ui, null, S + "8Burada henüz ürün yok", 12, 120, 148, 12, 0xFFFFFF, 0.5);
        etiket(ui, null, S + "8Ürünleri ★ ile favorile", 12, 134, 148, 12, 0xFFFFFF, 0.5);
    }

    var bas = sayfa * satir;

    for (i = 0; i < satir && bas + i < liste.length; i++)
    {
        var u = liste[bas + i];
        var secili = (sec !== null && u.id === sec.id);
        var ry = 66 + i * 18;
        var rb = dugme(ui, "u_" + u.id, "", 10, ry, 152, 16, secili ? argb(0xFF, 0x6B5010) : argb(0xFF, 0x121B33));

        rb.tooltip(u.ad, 0);

        // ikon
        var gm = GORSELLER[u.id];
        var gi = ui.graphics();

        yer(gi, 12, ry + 1, 14, 14);

        if (gm !== undefined)
        {
            gorselCiz(gi, gm.i, 0, 0, 1);
        }
        else
        {
            gi.rect(argb(0xFF, 0x000000 | u.renk));
        }

        // vurgu çizgisi (ürün rengi)
        var gv = ui.graphics();

        yer(gv, 10, ry, 2, 16);
        gv.rect(argb(0xFF, u.renk));

        etiket(ui, null, (secili ? S + "e" + S + "l" : S + "f") + kisalt(u.ad, 16), 30, ry, 110, 16, 0xFFFFFF, 0);

        if (favMi(p, u.id)) etiket(ui, null, S + "e★", 146, ry, 14, 16, 0xFFFFFF, 0.5);
    }

    // sayfalama
    if (sayfaSay > 1)
    {
        var onc = dugme(ui, "pgPrev", "◄", 10, 194, 34, 14, argb(0xFF, 0x16203D));
        var snr = dugme(ui, "pgNext", "►", 128, 194, 34, 14, argb(0xFF, 0x16203D));

        onc.enabled(sayfa > 0);
        snr.enabled(sayfa < sayfaSay - 1);
        etiket(ui, null, S + "7Sayfa " + (sayfa + 1) + "/" + sayfaSay, 46, 194, 80, 14, 0xFFFFFF, 0.5);
    }

    // --- Ürün görseli (veya 3D önizleme) ---
    var mm = null;

    if (sec !== null && sec.morf !== "" && Number(st.getNumber(ST_MOD)) === 1) mm = morfYap(sec.morf);

    if (sec === null)
    {
        var bos = ui.graphics();

        yer(bos, 173, 66, 140, 142);
        desenCiz(bos, BAYKUS, {
            G: argb(0x55, 0xE8B84A), D: argb(0x55, 0xB88A2A), W: argb(0x66, 0xFFFFFF), K: argb(0x66, 0x101018), B: argb(0x55, 0xF08A2E)
        }, 14, 25, 8);

        etiket(ui, null, S + "6" + S + "lATHENA STORE", 322, 70, 110, 12, 0xFFFFFF, 0);
        etiket(ui, null, S + "7Soldan bir ürün seç ya da", 322, 92, 110, 10, 0xFFFFFF, 0);
        etiket(ui, null, S + "7sekmelerden gezin.", 322, 103, 110, 10, 0xFFFFFF, 0);
    }
    else
    {
        if (mm !== null)
        {
            var pv = ui.morph(mm);

            pv.position(0, 0.9, 0).rotation(-5, 24).distance(3.4).fov(40);
            yer(pv, 173, 66, 140, 142);
        }
        else
        {
            var gg = ui.graphics();
            var gor = GORSELLER[sec.id];

            yer(gg, 173, 66, 140, 142);

            if (sec.url !== "")
            {
                gg.image(sec.url, 0, 0, 140, 142);
            }
            else if (gor !== undefined)
            {
                gorselCiz(gg, gor.b, Math.floor((140 - gor.b.w * 2) / 2), Math.floor((142 - gor.b.h * 2) / 2), 2);
            }
            else
            {
                gg.rect(argb(0xFF, 0x0A0F1C));
                desenCiz(gg, BAYKUS, {
                    G: argb(0x55, 0xE8B84A), D: argb(0x55, 0xB88A2A), W: argb(0x66, 0xFFFFFF), K: argb(0x66, 0x101018), B: argb(0x55, 0xF08A2E)
                }, 14, 25, 8);
            }
        }

        // --- Ürün bilgileri ---
        etiket(ui, null, S + "6" + S + "l" + kisalt(sec.ad, 16), 322, 68, 110, 12, 0xFFFFFF, 0);
        etiket(ui, null, S + "3▸ " + sec.kat, 322, 81, 110, 10, 0xFFFFFF, 0);

        var acik = ui.text(S + "f" + sec.acik).id("acik");

        yer(acik, 322, 96, 110, 56);
        acik.color(0xC9D3EA, false);

        for (i = 0; i < sec.oz.length && i < 3; i++)
        {
            etiket(ui, null, S + "b◆ " + S + "7" + kisalt(sec.oz[i], 18), 322, 156 + i * 11, 110, 10, 0xFFFFFF, 0);
        }

        etiket(ui, null, S + "8" + (idx + 1) + " / " + liste.length, 322, 196, 110, 10, 0xFFFFFF, 0);
    }

    // --- Fiyat notu ---
    etiket(ui, "not", S + "6" + S + "lNOT  " + S + "8» " + S + "f" + NOT_METNI, 8, 216, 424, 20, 0xFFFFFF, 0.5);

    // --- Alt düğmeler ---
    var d1 = dugme(ui, "onceki", "◄", 8, 240, 24, 20, argb(0xFF, 0x16203D));
    var d2 = dugme(ui, "sonraki", "►", 34, 240, 24, 20, argb(0xFF, 0x16203D));

    d1.tooltip("Önceki ürün", 0);
    d2.tooltip("Sonraki ürün", 0);
    d1.enabled(liste.length > 1);
    d2.enabled(liste.length > 1);

    var fv = sec !== null && favMi(p, sec.id);
    var db = dugme(ui, "fav", fv ? S + "e★ Favoride" : S + "7★ Favori", 62, 240, 84, 20, fv ? argb(0xFF, 0x7A5C14) : argb(0xFF, 0x16203D));

    db.tooltip("Favorilere ekle / çıkar", 0);
    db.enabled(sec !== null);

    if (sec !== null && sec.morf !== "")
    {
        var d3 = dugme(ui, "m3d", mm !== null ? S + "bResim" : S + "b3D Önizleme", 150, 240, 80, 20, argb(0xFF, 0x14405A));

        d3.tooltip("Görsel ile 3D önizleme arasında geç", 0);
    }

    if (TALEP_AKTIF)
    {
        var d4 = dugme(ui, "talep", S + "a" + TALEP_BUTONU, 236, 240, 144, 20, argb(0xFF, 0x1F6B3F));

        d4.tooltip("Bu ürünün fiyatını sormak için satıcıya haber verir", 0);
        d4.enabled(sec !== null);
    }

    dugme(ui, "kapat", S + "7Kapat", 384, 240, 48, 20, argb(0xFF, 0x3A3A4A));

    p.openUI(ui);
}

// ---------------------------------------------------
//  OLAYLAR
// ---------------------------------------------------
function magazaHandler(c)
{
    try { magazaHandler_ic(c); }
    catch (err) { hataBildir(c, "magaza", err); }
}

function magazaHandler_ic(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx === null || ctx === undefined || ctx.isClosed()) return;

    var last = String(ctx.getLast());
    var st = p.getStates();
    var msg = null;
    var yeniden = true;
    var kat = metinOku(st, ST_KAT);

    if (kat === "") kat = "tum";

    if (last.indexOf("u_") === 0)
    {
        var u = urunBul(last.substring(2));

        if (u !== null)
        {
            st.setString(ST_SEC, u.id);
            st.setNumber(ST_MOD, 0);
        }
    }
    else if (last === "k_tum" || last === "k_aks" || last === "k_buyuk" || last === "k_fav")
    {
        var yeni = last === "k_tum" ? "tum" : (last === "k_aks" ? "Aksesuar" : (last === "k_buyuk" ? "Büyük Model" : "fav"));

        st.setString(ST_KAT, yeni);
        st.setNumber(ST_SAYFA, 0);
        st.setNumber(ST_MOD, 0);
    }
    else if (last === "onceki" || last === "sonraki")
    {
        var liste = urunListesi(p, kat);

        if (liste.length > 0)
        {
            var mevcut = metinOku(st, ST_SEC);
            var idx = 0;

            for (var i = 0; i < liste.length; i++)
            {
                if (liste[i].id === mevcut) idx = i;
            }

            idx = (idx + (last === "sonraki" ? 1 : -1) + liste.length) % liste.length;
            st.setString(ST_SEC, liste[idx].id);
            st.setNumber(ST_SAYFA, Math.floor(idx / (liste.length > 8 ? 7 : 8)));
            st.setNumber(ST_MOD, 0);
        }
    }
    else if (last === "pgPrev" || last === "pgNext")
    {
        st.setNumber(ST_SAYFA, Math.max(0, Number(st.getNumber(ST_SAYFA)) + (last === "pgNext" ? 1 : -1)));
    }
    else if (last === "fav")
    {
        var s1 = urunBul(metinOku(st, ST_SEC));

        if (s1 !== null)
        {
            var eklendi = favDegistir(p, s1.id);

            msg = eklendi ? S + "e★ " + S + "7Favorilere eklendi" : S + "7Favoriden çıkarıldı";

            try { p.playSound("minecraft:entity.experience_orb.pickup", Number(p.getPosition().x), Number(p.getPosition().y), Number(p.getPosition().z), 0.5, eklendi ? 1.6 : 0.8); } catch (e1) {}
        }
    }
    else if (last === "m3d")
    {
        st.setNumber(ST_MOD, Number(st.getNumber(ST_MOD)) === 1 ? 0 : 1);
    }
    else if (last === "talep")
    {
        var s2 = urunBul(metinOku(st, ST_SEC));

        if (s2 !== null) msg = talepGonder(c, p, s2);
    }
    else if (last === "kapat" || last === "kapat_x")
    {
        p.closeUI();

        return;
    }
    else
    {
        yeniden = false;
    }

    if (yeniden)
    {
        if (msg !== null) st.setString(ST_MSG, msg);

        magazaAc(c);
    }
}

// ---------------------------------------------------
//  TALEP (fiyat sorma) SİSTEMİ
// ---------------------------------------------------
function zamanOnce(t)
{
    var dk = Math.max(0, Math.round((simdi() - t) / 60000));

    if (dk < 1) return "az önce";
    if (dk < 60) return dk + " dk önce";

    return Math.floor(dk / 60) + " sa önce";
}

function talepGonder(c, p, urun)
{
    var st = p.getStates();
    var simdiMs = simdi();
    var bekle = TALEP_BEKLEME_SN * 1000;
    var son = Number(st.getNumber(ST_TALEP));

    if (simdiMs - son < bekle) return S + "eBiraz bekle: " + Math.ceil((bekle - (simdiMs - son)) / 1000) + " sn";

    st.setNumber(ST_TALEP, simdiMs);

    var sst = sunucuState(c);
    var kayit = jsonOku(sst, K_TALEP, []);

    kayit.push({ o: String(p.getName()), u: urun.ad, t: simdiMs });

    while (kayit.length > 60) kayit.shift();

    jsonYaz(sst, K_TALEP, kayit);

    var satici = oyuncuBul(c, SATICI);

    logla(p.getName() + " -> " + urun.ad + " fiyat sordu");

    if (satici !== null)
    {
        try
        {
            satici.send(S + "8" + S + "m                                        ");
            satici.send(S + "6" + S + "l[ATHENA STORE] " + S + "e" + p.getName() + S + "f, " + S + "b" + urun.ad + S + "f ürününün fiyatını soruyor.");
            satici.send(S + "8" + S + "m                                        ");
            satici.sendActionBar(S + "6★ " + S + "e" + p.getName() + S + "f → " + S + "b" + urun.ad);

            var sp = satici.getPosition();

            satici.playSound("minecraft:entity.player.levelup", Number(sp.x), Number(sp.y), Number(sp.z), 0.6, 1.4);
        }
        catch (err) {}

        return S + "a✔ " + S + "fSatıcıya haber verildi";
    }

    return S + "e" + SATICI + " çevrimdışı; talebin kaydedildi";
}

// Satıcının gelen talepleri görmesi
function talepler(c)
{
    try
    {
        var p = c.getSubject();

        if (!saticiMi(p))
        {
            p.send(S + "c[Athena Store] " + S + "fBu komutu kullanma yetkin yok.");

            return;
        }

        var kayit = jsonOku(sunucuState(c), K_TALEP, []);

        if (kayit.length === 0)
        {
            p.send(S + "6[Athena Store] " + S + "7Bekleyen talep yok.");

            return;
        }

        p.send(S + "6" + S + "l[ATHENA STORE] " + S + "7Gelen talepler (" + kayit.length + ")");

        for (var i = Math.max(0, kayit.length - 15); i < kayit.length; i++)
        {
            p.send(S + "8 • " + S + "e" + kayit[i].o + S + "f - " + S + "b" + kayit[i].u + S + "8 (" + zamanOnce(kayit[i].t) + ")");
        }
    }
    catch (err)
    {
        hataBildir(c, "talepler", err);
    }
}

function talepTemizle(c)
{
    try
    {
        var p = c.getSubject();

        if (!saticiMi(p))
        {
            p.send(S + "c[Athena Store] " + S + "fBu komutu kullanma yetkin yok.");

            return;
        }

        jsonYaz(sunucuState(c), K_TALEP, []);
        p.send(S + "6[Athena Store] " + S + "aTalep listesi temizlendi.");
    }
    catch (err)
    {
        hataBildir(c, "talepTemizle", err);
    }
}

// "Oyuncu girişi" tetikleyicisine bağla: satıcı girince bekleyen talepleri haber verir
function girisBildirimi(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer() || !saticiMi(p)) return;

        var n = jsonOku(sunucuState(c), K_TALEP, []).length;

        if (n > 0) p.send(S + "6" + S + "l[ATHENA STORE] " + S + "fBekleyen " + S + "e" + n + S + "f talep var. " + S + "7(talepler)");
    }
    catch (err)
    {
        hataBildir(c, "giris", err);
    }
}

// ---------------------------------------------------
//  GİRİŞ NOKTASI
// ---------------------------------------------------
function main(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        if (ACILIS_SESI)
        {
            try
            {
                var pos = p.getPosition();

                p.playSound("minecraft:block.enchantment_table.use", Number(pos.x), Number(pos.y), Number(pos.z), 0.6, 1.3);
            }
            catch (e1) {}
        }

        magazaAc(c);
    }
    catch (err)
    {
        hataBildir(c, "main", err);
    }
}

// ---------------------------------------------------
//  GÖRSELLER (gömülü piksel görseller: b = büyük görsel, i = liste ikonu)
//  Bir görseli değiştirmek istersen ürüne "url" yazman yeterli.
// ---------------------------------------------------
var GORSELLER = {
    "pelerin": {
        b: { w: 58, h: 72, p: ["81A084", "008F98", "5A7B57", "0F7C7B", "537452", "4B714F", "2F715D", "5B6B4D", "486B4B", "476949", "456748", "446547", "3A644B", "835644", "6E5141", "406043", "435842", "3D5D40", "3B573C", "30503A", "673925", "38353C", "203527", "1B2B1F", "2D2185", "311956", "1F142B", "1D0003"], d: [
            "iBaA4A2AjAmAjBlAkMlArAmAbAhAfAiAfA5AlBmAnAlAgAjBhA5A2A4AjAmAhAaAiA5AiBgAkEnAmAjAiA5AjAiAjBgAkAlAkAnAkBmAkBlAkA",
            "mAkBrBhAjAiBlA4AiEfAjDaA9AjAiAjA8A4A5AiA8AgBbAkCmAjB5A2AjDmAnAkBnAkBnAkAnAkBnAkBnAmAhAiBhAfA5AbB5A8AiA9BjBiA2A",
            "4AjChA5A8AiAaAiAgA8A2AiAkAhAjAmAhAiAjAiAjA4AgAmBlAiAnBlEmAlAmAjAiAhCfA5AhA5AaA5A9AjAbA9AiAjBhAmAjAiAjAiA8AfAjA",
            "fB4A5A8AaAgAjBiA8BjB5AfAjAhAfAbAfB5AhAbB5B8B5A4A5E2A8A5AfA5A8AiA8AiAjBfA8AiAjBfAaBfAiAhB4BbA9BiAjBfBjAfBhAjAiA",
            "bAiA8B9C8AfBhA9AfA8AfAbAfAhAfA9AfBiAhAiAjAhBjBiAfAjBfAbAfDaA9A8BfA8A9AjC9AbAiA5AjAiAhA9AfAhA4A5AhA5A8A9ArQiAaA",
            "iAmAjAbA5AjA5A4AjChAfAiBbAfA9A5A8AiBjAhAfAjA8AfAiAjAiB5A2A5AfAbA4A5ArPnAjA8AbAjBhAfAmAhAfAaAjBiAfAhAiAaAiA9A8B",
            "jAaAjAiAaAhA8AjAiAhAjAhAfA4A9C5A8ArQjA5AiAjBhA8AhA4AiAjAhAaAhAbA5AhBbA8B9AaAjBhA5AfA2AiAjAhAfAbA8BhBaA9BrPnAiA",
            "hA4AhAmAiAaAiA4AbAjAiAfAhAfBiBhAbA8A5AhAjBhA4A5A2AjBfAhAfAhAbB9AiA9A8ArBdLeArAnAbAjA8AiAjAfAiA8AfAmAbAiB8A5AaC",
            "hAbA8B5A9AjAbA9A4BjA9A2AhAfAhAaB2AfA8AaArBdC0DdB0AdCrAnAjBhA5AjAhB5A9AjBfA4A5B9A8A4A5BaA9AiA2B5AbA5BbB5AhAiAaA",
            "hAiAaA9A8BdOeBiAjB9AjB4A8AjC9A8A9AbA9A8A9AaA9A5BfA5BjA8A4AbAjAiA8AjAfA5A2AhAbA8A5BdK0AdEjBiA8AjAfA2AhAjBmAiA8A",
            "5AaA8A5AaA5BaA8AjB8BhA8AhAjAhC9A8A2AfAhAaA5BdB0EdC0EdBjCiA5AiA2AiAjCfA9A5A8C9A5B9AbA5AhA5BhAbAhAjBhAaA5A2A8A9A",
            "hAbA5A8AdA0FdC0EdBcAjBhA5AbA2AiAjAiAjAhA5AaA9AaAbA8B9AaA9A9AjAfA8AhAfCiAfAiAaA2A9A8A9B4A8AdB0DdAkC0EkAeA5AhAjB",
            "8A5AjDiAaA8A5CbA8AaAbA9A5A4AiAjA8AhAiAbAaAfA9AaAbAaAbAiAfA8A9A8AdFkDdCkD5AjAhAjAiA2AfAjC8BbA5C8AfA5BfA9A8A5AiA",
            "9AhAiAbA9AfAhA8A9A8AaAjAfA2A5A8AdDeBkEeBdBkB8AbAjC4AjAmAjBfA4AbA9B5A9A8BbA9A5AiA5AiAbAiCfBiCaA9AbAiA2A5AfAdDkI",
            "dAkC5AgAmAgB7AjAbBhAjA5BaB8AaA5AaB9AbAbA9AjAfAiAfAjAiAaAiAhAfAgAiAgAmA2AgAnAkQjA6A1DjA8A5A8AbA4AbA9A5B2A5A9A5A",
            "9AaA9AfAbA4AiAhBiAbAhAfAhA1E3ArAkQ1GbA4A9A5B8AaAbA4A8A5A9AfA9A5AaAjAfA9AfAiAfAiA8A5AfAcA1G3A1A6AkKeA3A1H6AbA5E",
            "bA5AaA5A8A9A5AbA5AhAfA4AaAiAfAiA9AfAbAjA1J6AcAkH3B1E3D6AbA2AaAbA8A5BfAaA5AaA9A5AfA5AaA5AbB8AiAjAiBfAjA3LkBeAkE",
            "3F1B3B1A3AbA8A5B9A8BbBfAbAfA9A5AaAhBjAiAhAiBaA5AfAjA3D1B3G6AkD3B1D3B1B3A1B3AbB8AbA8AfA8AaA8A5AbA9BbAbA8AfAhA8A",
            "4A5AbA9A8A9A6A1B3B1A3IkClA3B1D3B1C3A1A3AbBfB9A8A4A5A8AbB5AbA9AbAfA9A4A9AbA4AbA8AfA9A6A3D1B3B1D3H1K3AgA5A4A8B5A",
            "4B5A9A8A4AbA5AfAbA8A5AaB8AfAaA5AbA6A3B1E3B1C3H1C3B1E3B5AbA9A5AbA5A4AhA9CbAfA8AbA8C5A8A9AfAhA5A4A6A3B1C3D1E3D1E",
            "3C1C3B6AbAfA5AbB9A4A2AbA9A2A5A9A5AbA4AbAfA5BbA8A5B7A6A3B1D3C1E3D1B3D6B5A7AeAdCbAfAaA8A2A5B8AbBaAfBbA5A4A5A9A8A",
            "9AbAfA9A5A9AeAdAeA7C8A6AjA3D1D3B1A3EdH4A5AfA9AaAfAbAfAaB8A5A4AfAfA9A2A8A9A4AfB2AbBeAdGjA3D1C3C1B3CjAeAdCeBdB4A",
            "9AbBfBbA9A8B9AaAbAaAbA8B5A4AaA9AbA5A4A8AeAdAeCdAeAdAmA3D1B3D1B3CjAkAdCeBdB7AfB5A9A8A4A8A9A2A5BbAaA5A2A4A8A5A8A",
            "bAfA5BbAeAdAeBdDmA3D1B3D1B3CjAkAeBdAeBdBgA8A9A2B8AfA8A5DaA4A4A8A5B8A5AaA5A2A9AfAdBeBdBeBnA3B1C3E1B3CjAkAeBdBeA",
            "dB9AaA8AhAbA4A9A5A2A9AhAaA9AaA5B8AbA8A2A5AfAhAbAfAdBeBdBeAkAnA3B1C3E1B3CjAkAeBdE7AhAbAaA5AhAfB9A5A2AfAbA2A8A4A",
            "2A4B8AfB8A5AgAdFeAkAnA3B1C3E1A3DjAkAeBdE7A8A5A4A5AiAhA9AhAfAaA9CiB9A4A9AiA9A5AfAcA7AdFeAkArA3B1C3E1C3BmAkAeBdE",
            "7A5A4A8AhAbA8A4A5B8AiA8AaA4B5AbAaA8AbA8B5A7AdFeAkArA1E3E1A3A1A3BmAkAeAdFeAcA8A9AfBaAfBaA4A2A5A8AbA9AaB4A5AbA5B",
            "9AgAdGkArA3G1F3BmAkAdGeA5A9AfA8A4AaA8C4A2A4AfA8A5AbA5A2A5AaAhAfAcAeAdGkArA3JoA3A1A3BmArAeAdAeBdCeAhAaAbB5A8A9A",
            "8A5AbAhA8AbAfAaA4AfCbCaAeAdDeBdAkArAoJpAoA1A3BmArAdBeBdBeB5A4A8AfA4B9AhBbAaAbAaAfA4B5AhAaA5AhA8A5AeAdCeCdArBoM",
            "3A1AmArAeDdBeB8AhAiA4AaAhAfAbBfAaBfA5A2A8B5A8A2B5AaAeCdAeCdArBoLpAoA3AmArAkAeC2A7A9AaA8BfA4A5A8AhAaA4AfAaA5AfA",
            "fB9AbC5A4A9A8A7AeDkBeArBoOpArC5AaA4AaAbA4A5A8A9A5A4A9A5BaA4A2A8AfAfA4A5C8AfA5A4A8A4A2AaA5AaArEoOqArC8A9A5AaAhA",
            "2A9AhA4A5AaA5A9AiAaA4A5B4AfAbA4B9AbA5A2A5AaAbAaA5A4A8ArEoOqArC8A5AaB8AfAbA5AfAhB5A2AhAbA8AaA4A2AhAfA5A2BbAaA9A",
            "hAfAbA5B2AiArEoOqArCaA2A5B9A4BbC5BbA5BfA8A5AbAaA4A2AaA8A4A2A4AhA8A5A9A5BjArEoOqArCfA4AbAfAbA9A5AbA9A2A5A8A5C8A",
            "aAhAfA4AfA8A5DfAbCfA4A2AiArEoOqArC8A2A8AhAfAbA4A5BhBiA5BfA8B5B5A8A4A5AaB8A2A9AiAfAaAbA8AnArEoOqArCbB5A2A4A5AaB",
            "fAaA9B5C9A5A8AbAbBaA5A9AiA9A2AaAfA9A2B5AnArEoOqArCiAfB8A2BhAaA2A5A8AbAaA4AbAhA4A8AfA5AfB2A4A8A5A8AaA8BfB5AnArE",
            "oOqArCgAbAhAbA5A4AbB9AbAaAhB2BbB9A4A5A4A8AfB8A2A9AhBaA4A5A4ArFoCpBoEpCoBqArCgAaAfA5C4A2A5BbBhAfAbA5A8A9A5AfAaA",
            "5A4A8A5BbAfAbAfAhA5A2ArFpAoNqArCjAaAfAhAfAaB9A4A5AfAbA8BbA2B5BbAfB5A2AaA5A2A4A2A8AbA4A8ArFpAoNqArCiA5AaAbA9A2A",
            "4AhAbB5A4A5A9AhA8A4A5B5AbAaA5A8A9AbA8AhAiAbA8A2BrFoOqArCmA5D2B4A2A4A5A9AfChAaAfB8BhAiA2BbAhAiAfA5AbAhAbArDnBpA",
            "oNlAnCjA4B5A9A4A2A4A5D9AhBfA2BbA4BhB4A5AbA5BbAfA5A4AjArAnBmBnApAoNqAnAmChAbAfB5A4AbAfA5A4C2B8A5A2A5AbAfB8A5A8A",
            "9A5A4AhB2BiAnAmBnAmAnApAoNmAnEjAfA9A5A2A5B9AaAiAfA2A5AhA9A5AbAbA8B9A5A2BbA9A5B9AbAnBmAnBmBpAoNmAnEmA9AhAfAbA8A",
            "5A8A9AbAfA8A4A2A4AjAiA4CbA9A4A5A8A4B5A8AaAmBjAnBmAnApAoBpAlCgHmAnEmAbBfB9A2C4A5A2BaAfChAjA9A4ChAiAfBaA8AiAnGlA",
            "gNmAnFiA8A9AaA9A5B4B2A5AhBjAiAhAhCfA2BiBbAaA8BiAnGlAgHlFmAnAmDnAjA5A8AhCfAaAbA5A8A9AaAbA9A4A5AbAhAbA8AfAiA9A2A",
            "bAjA4A2AmAnCmBnAmAlBmDnGmAnBmEfA2DhAjAhB4A2CfAhA9A9A2B9AbA5C4AbAhAaA2AjAnAmDnCmBnBmCnAmCnBmBnDiA5B4A8AaB8AfAhA",
            "fAbChBfA8A4BfAbA4BfAbA5BaBhAmDnEmBnCmAnCmDnDmAbBfBhBfAbA8A2A5A8AbAiAaA8A9A5A8AbAfBaAfAiAaA2D4A5AjAmAnBmJnEmAnD",
            "mAiAaA5AfAiAfAbB9A5A2C4A8A5A2A4A5A4A9BhAiAhB4A2A4A5A9AhA5A2AjAnBmBnBmBnBmDnBmCnBjAfAiA9A2A5AfAbA5B2BhDaB5A4A2A",
            "4AaA5A2DaBfBhAiAbA5A9AjAmAnDmBnDmGjA5A2A5AiAaA2B5A4A2DfAhAaBfBaA8A8AbAhA9A5A4A2A4AbBfEbAfBaAfAjAmFnBmBnBjA8A9A",
            "aA8AaA9A8A5A2A4AfAbA8B5BaAbA5A4A9AfA9A4A"
        ].join("") },
        i: { w: 14, h: 14, p: ["0299A0", "00858E", "047E83", "507151", "5D654C", "476B4D", "0B6E71", "82594A", "7A4935", "5D4B3C", "31444A", "31298F", "312588", "2C112E"], d: [
            "5A0B6A9A8D9A1A0B5A5A2A0B1A6A8BaA1C2A5A5A2D1A6AaA1E5A5A2A1E2A1B2B6A5A3A4C6A2A1A2A1A2A4A7B4A3A7B8A6A1A2B1A2A9A7B",
            "4A4A7B9A6A0A2B1A2A9A7B4A4A7B9A6A1A2A1B2A9A7B4A4A7B9AcAbD6A9A7B4A3A4A9AdAcAbAcAbBcAdA9A3B5A3AdBcAbDcAdA9A3A5A5A",
            "3AdBcAbDcAdA9A3B5A3AdBcAbAcAbAcBdB3B5A3AdBcAbAcAbAcBdAaA3B"
        ].join("") }
    },
    "parlakgoz": {
        b: { w: 58, h: 72, p: ["9EAE96", "009CA4", "587D5B", "007E87", "007C84", "617455", "477050", "00787F", "007078", "76654D", "47694A", "446648", "436346", "406245", "3E5C41", "355F45", "006A70", "7D5444", "7E4E3D", "724D3D", "5F4A38", "3A573C", "384E35", "324D34", "21493D", "683622", "3D3030", "402036", "2A2084", "2A2081", "2A207F", "381534", "21323F", "1E1213", "210105", "110100"], d: [
            "lAnBlAmApAqEpBqCpBqCxAqBxCmAlAnBeAnAqAbA6AlAnAaAqAdAmAlAeAlAnEdAaAnBlAmAlAbAnDqGpBqDpAqAxAqAxApBxCmAdAnBeAlAmA",
            "6BlAnA6AdAaAeB6AdAlAnCaA2BlAnBlAwAdAnAlAcAnAqAxAqApAqDxAqBpAxAqBpAqAxBqAxAoBnAbAlCeA6AbAlAbAdAcAaAcAmAnAbAaAlA",
            "nAlAnAeAaAeAmAnAwAnAeAcAeAwAdA2AeAwBqBeAqBxAqAmAqBmAqDmAqAnAeAlBeAlBeAlAaA6AmA2A6AlA2AcAnBdAaAlBnAwAnBwBlAdAlA",
            "wAeAnAcA6AnBlA6AnAcAeAlBaAfAnAbAdAeAaAbAcAdAfAdAbBcBdAbAaAbAcAaA6AnAaAlAmA2AeAlAeA2AlAnBeAlA2BeBnCmAeAlA2AaAnC",
            "eAdAeAcAbB2A6AeAbAdAaA2B6B2A6B2A6A2B6E2AdA2A6AdA2AaAlAnBmAnDlAnEeA2AdAbAnBdAnBbAeAnAdA6AdAnAbBcA6AdAqAnBqAmAnA",
            "mBnBmAnFqAnAqBmAqAnB6AaAnAeAnBaAbAnBeAaAcAwAlAdAnAlCcAaAmAeAdA2A6AmA6AaAcA6AmAzAyAzUlAnAaAdAwAnAeAlA2AaAmAlA2A",
            "6AmAnBbAcAnCdAlB6CcAeAdAbAaA6AmAzAxAyAxEyCzFxCyBxAdAwAcAeAnCwAmAnAwAnAeAlAdAlAnAbAlBeAnAwAnAeAlA2AaBdAlAbA6A2A",
            "mAzAxAyTzAnB2A6AlAeAmAlA2A6AmAdAcAeAbAlBdAwAnAeBnAlBmA2AbAaA6AbBcA6AmAzAxAyAxAyAxLyBxAyBzAnB6AnAwAnAwBeBlAbA2A",
            "nAwBeA6AlAnBeAcBaAbBdAnAlAbAaAbA6AmAzAyAzJyEzEyAlAnAeA6BlAnAwAdAeAmAeA2AbAnBeA2AmBnAlAdAnAcBbA6AeAmAlAmAcA6AmA",
            "zBqAkApDkDpAkDpCxAyBeAdAmA6A2AwAlAeA2AlBbAnBmAeAnAaAnBcAaAlAcAeAnAeAlAdA2AbAnA6BmAyAzAkA0A9B0F9A0DhB9AxAyAxAeA",
            "mAwAlAdAnBwAnAwAaA2AnBlA6AlAaAnB2BmAdAeAlA6AdB2AaAlAaA6AnAzBpA9NhCxAzAyAnAwAlB6A2AwAnA2AnAbA2AlAeAnBbAaBlA6AbA",
            "cAlBdBnAlAcAdAbAaAbAcAjAkAhA9IhB9CiAhBpClAnAmAnBbAlAmAaBbAlAwAnBlAaAbAdAnAcAaAmAnAlAaAdAbAnAdAbAcAaAbA5A9ChF9B",
            "hC9CiEhAdAlAnAwAeA6AxAwAnA2AaAlAeAnBeAbAlAnB6AbAnAlAaAbA2BnAdAaAbAaB5AhB9IhBiA9ChCiClAwAlAeAaAcAlAdA2A6AmAnAmA",
            "nAwBlAnAmAlAeBnAlAdAeA2BmAeAcB6AfA5A9AhA0GiAhA9C0GiA9AlAnAmAnAwAnA2AnAlA2AlAwAnCeBlAnBlAmAbA6C2AdAcAnAlAdAaB5A",
            "9AiA0GiAhA9C0GhA9AbAlAnBlAaA2AnA6A2AlAnAdAeAnBdAlAnAlAnAeBmA6A2AdAcAaAdAcAdA6AfA5A9AiA0GiAhA9C0GiA9A6AnE6AeA2A",
            "cAeAnAwAnCeAeBcAnAeBnA6A2AbBaBeAaA6BaAiApA9A0E9AxApCqA0FjApB6BeAnCbA2AnAwBnAmAnAlAeAaAdAcAlBbAeAlAaA6AeAaAnAlA",
            "6AbAaAbAkAiFhBpAqApCqAhCpF6AdAnAlAeAnAlA2BeAlAnAmAlAeAbAdAdAcAbAcB6AbAeBlBnAeAcAbAdA6AaAiBhA9AhB9BjApEhA9BiCpC",
            "6AlAnAeAnAwAnAbA2AnAmAnAwBdA6BcAbAeAmAnAdAbA6AaA6AeAnAlA6A2AbBaAiAjBpAiApNjApCeA6AaAnBlBbA2AwAnBeAnBcA6AeBcAlA",
            "nAeAnAmAbAdA6AdAnAdA2AcAlAeAiAjAiCpLiCpC6AaAbAqAmAcAlAaA6AwAcAaAlAeAwAnA6AmAnAbAlAnAlBcBnAeAcAqAlA2AeAfAqAiAjA",
            "iCpLiCpCqAbAxAnAbA6AgA8AnAxA6BdAaAnAcA6AmBaAlAnAbAnAcAbAnAfBxAmA2AqAxAyApWxA3A1GxAeA6AbA6AaA6BlAnAbAlB6AnAfA1G",
            "4AwAyApW1A3A1HlA2AdAcA6AaBeAnAaBbA6AnAbA1G7A8AoAmAeAfAkApPaA6B1JfAcAbA6AaA2AaAeAnAbC6AmAfA1M3ApMkAgAoA1G3A4A8A",
            "gCfAlAeA2AbAdBlAnAbAeAmAbAmAoAgA7A3A1B3A1D7AgC8A3AmApAqApAjApFoA3A7AgC8C7A4A7B4A8A7AgAcAdA2AaAlAcAlAnAlAmAnAeA",
            "mAoA8AgE8BgB8AgC8A4AqApCiAjApEmA7AgA8B7A4B3C7C4A3A8AmAaAcAaA6BmAnAlAeAdAlAmAoA7A8A7C4A3B4A7B8AgA8B4AgAoBpEqA8A",
            "gA8A3A4B3B8B7A3B4A7A4A3B7AcAlAeA6AcAbAdAlAcA6A2AbAeAgA3B4A7B4B3A8C7C4D3AqApDqA3A8A4A3E8AgA7A3B4A7A4B3A7AaAcAdA",
            "bAeBbAeAcAeAcAlAcAgA3A4A7C4B3AgB8A7E8AgA8ApEqA7A8A7A3D4A8B4A3E7A4A7AaAeAcAeAlAcA2AcBbAlAbA5AgA3A4A7C4B3A8C3A4D",
            "7B4A8B7A8C4A7A4A3M4CmAlA6BaBbAmAcA6AaAlBgA3A7A4G3A7A4A3D4A7B8DgA8A7B4A3M7A8A7A6AbAaA6A2AcAbBeBaA6AkAgA3A7A4F3B",
            "gA7A3D4A7B8CgB8A4C3B4A3A8AgA4A8A3B4B3A7A8A7AeAaAlAnAcAbAbAlC6A2AkAgA7AgA4F8A4AgA7A3A4A3E8CgB8A3G7AgA8B3E4A8AgA",
            "bAeB2AbAeAbB6BcA6AkAgA4A8A3E4AgA8AgA4A3G8CgB8A3E7A3A8AgA7A8C6B9AhBiAaAlBaBbAdAbAeA6BbAeAoAgB4A3A4B3A7A8A4AoA7A",
            "4A7B8A7A3B4A7BgB8A3B8AgC8AgApAhAiFhCcAdAbAlB6AcAeB6AaA6AeAiIkA9AwAgE8A3EgB8A3B8AgC8AgApAhGjAhAiA5A2AaAbAeAcAdA",
            "lA2BlAdAcAiAhHiBwA8BgC8A3B4CgB8A3B7A8BgA7AgApA9AhDkBjAhBaAbAeBcBeAlAbAcBbAmAiAhAjDhDiAwA8AgD8A3B7CgB8A3B4A7A4A",
            "gA7AgApA9AhDjAkAjAhAiA9A2A6AlAbAcAaAcB2B6AeAiAhAjAkBjAhDiAxA7AgD8A3B4CgC3B4A7BgA7AgApAhEjAkAjAhBjAnAmAlAaA6AdA",
            "lAeAaAcAbAkAiAhAjAkBjAhDiAwA7AgB8B7A3B8C7A8A7A3B4A7BgA7AgApAjAkAjAhBjAkBhBkAbA6AbA6A2AdB2BdAfAkAhBjAkBjAhBjBpA",
            "xA7AgA8A3EgC4A7A4A3B4A7BgA7AgApAjAkAjAhBjAkAjAhBkAdA6AdAeBaB6AbAdA6AkAhBjAkBjAhBkAjApAxA4AgA8A3EgC7C3B4A7BgA7A",
            "gAyAkAjBhHlAmAcA6AlA6AlAnAeBfAkAhBjDhAjAkAhApAxA4AgA8A3EgC7C3B4A7BgA7AgAyAkAjBhHdBeAlAaAeAlAaA2A6AfAkAhGjAkAhA",
            "pAxA4AgA8A3EgC7C3B4A7BgA7AgAyAkAjAkAhH6AeAbA6B6BlBcA6AjAhGjAkAhAyAzA3AgA8A3EgC7C3EgA7AoAyAkAjAkAhH6DaAdBcAeCjA",
            "hGjAkAhAyAzA3HgC7C3EgA7AoAyApAjAkAhHeAaA6AbBbAdAbAcAaA6AjAhGjAkAhAyAzA3HgB8A4A7A4D3BgA7AoAyAkAhAjAhHlBbCcA2A6C",
            "dAjAhGjAkAhAyAzA7B8AgA8CgA7C3A4B7B4A3A4AgA4AoAyAkAhJ5A6AaAcAlAdAlAeAcAfAmAiAhJzB8BgA8E4A3E4A7A3B4AgA4AoAyAqAhD",
            "jAhEcAdAeBcAeAlAeB6AeAiAhJzBgA8AgGtAuAsBtAuBgA3A4AgA4AoAyAqAhBjAkBhEkAnAdAbAdAcCdBmAiAhDjDhBzBuAsAtAsEtDsAuC8A",
            "1A3AgA3AoAyAqAhBjAkBhCjBkA6B2AaAcAeAlAaA6AlAiAhDjAkBjAhApAzBtAsAuAtHuAsAuCgD4AoAyAqAhAjBkBhCjBkA6AbAmAeAaAlAcA",
            "6AdAlAiAjBhBjAkAjBhApAzBsBuAtJsCuC8A3AoAyBjFiAhAkBcAlBnAlA2BaAbAfAlAjAkAjAhBjAkCjApAzBsBuAtKuAsAuCgA8AwAyAzAkA",
            "pAkC2B6BbB6BbAcA2BdAbA6AaApAkAjAhBjBhB9AqAzBtAsAuAtNuAsAtAsAvAyD6AdB2BdAeAcAdA6BbAdAeAcA6AcAlAaA2A6AlAbA6AaAyF",
            "zAsBuAtNsAtAuAsAvAyDaA6AcAeClA2B6AnAcA6AcA6B2A6B2BbB6AaAzEyAzAtAsAuAtPuAsAxAyDqA6AdA6A2AcAmAeAbAdAeAdA6A6A2BeA",
            "bAeAlAcA6DyBzByBzAtAsAuAtPuAsAxAyDqA6AcAeAlAcA6AcAlAeAaBeAcAaAcAlCeAaAbA6A2AmAzAyAzByBzAsBuAtPuAsAxAyDqA2B6AaB",
            "6B2BcAdAlA6AcAlAeAaC2A6AcA2AqAzAyAzByBzAsBuAtPuAsAxAyDqA6AaDlAeA6BdB6A2BeBaBcAdAaAdA6AnAzAyAzByBzAsBuAtPuAsAxA",
            "yDqA6BcAlAeAbAcAaBcAlAbA6AdBbAdAcAeAlA2CnAzAyAzByBzAsBuAtPuAsAxAyDqA2CmAlAeB6A2AaAbAcAaAeBlBdAbBdAeA2AxAzAyAzA",
            "yCzAsBuAtPuAsAxAyDqA6EcAlAdBaA6B6A2BmAnAeBdAaAdByAzAyAzAyCzAsBuAtPuAsAxAyDxA6AmAeA2D6AdAeAmAlA6BaAeAdAaB2B6AdA",
            "xAyBzAyCzAuAsAuAtPuAsAxAyDxAdAeBbB6A2A6AeB2B"
        ].join("") },
        i: { w: 14, h: 14, p: ["D5CAC2", "00A1AA", "857C66", "008189", "877058", "4C7050", "3B6952", "7A543B", "78462E", "3F5F47", "3A513C", "723D29", "433C24", "352211"], d: [
            "9B5J9B5BaAcI9AaA5BdJ9B9A5AdBcFdB9A5A5BdA8A2A4A2A4CbAdAaA9A5B4B2A4C2A4A7BaA9A9A5A4A0C4A2A0C7A9AaA5B7A2A0B8B0B2A",
            "7A9AaA5B7B8AbD8AbA7A9AaA5A9AbA8BbD8BbA6A3A1A3AaA9AbA8BbA8B7A6A1B1D6AbA8AbB9A3B1A3A3E6AbB9A3E3F6B3F"
        ].join("") }
    },
    "boynuz": {
        b: { w: 58, h: 72, p: ["779982", "00929B", "5C7C5A", "007D86", "597654", "4D724F", "19736B", "606A4E", "486B4B", "466949", "456648", "436547", "426245", "31634F", "805947", "7E4F3C", "455B40", "5F4935", "3C5B3F", "385339", "2D4C39", "633724", "760402", "433225", "410B0F", "2A2D58", "2C2188", "231338"], d: [
            "oAkAiAkAjAkAiA8D5A8J5A8AiBjBiEkCnAkBiAcA4AkBnBkAiAcAiAjAiA5AjAkAjBnAkAcA5AkAiCjBiBjCiBjBiBjCkArAkBnBkAjAkBnFkA",
            "jA5BiAnAjB5AbAkBbAjAkAjAkAnAlAkAbA8AiAjAkBnBkAiAkDjAkAnAkAiBnAkAnOoAnAkB4AjBkAiA4A5AcAjAiBkAiA5AfAlAiA5AjAkBnE",
            "kAnChAnKlAnAgAnBgAhAlAnAlAnCkCdAiBkA5AiBjAkAiAjAcA8AkAhBbA8AkBiAhBlBoBlGnClCnB8BgBhAgB7AkAnBoAnDlA7AcAiA5AjAkB",
            "jAcAjAgAaAiAjAfA5AjCkAlAhAmEnAhAlAhBlAhAlAfAlCoAnA4AjDbA8AaAnEmEbA5AkAjAcAjAnAcB4AiAkAnAfA2AcAkBjAkAnAmEnClBnC",
            "lBnBoAjA9AiAjBiAgA7AnFoAmD2BiAkDiAbA9AjAgAjAfA8AjCkAjAhAoCmAoAhAnClAnClBhAnAoAnA8AiAbAgBcA4AjAnBoAnAjAoDmAjA5A",
            "kBjBcAjA5A4AkAjAhAgA2A9AkBjAkAnAoAmBoBnDlBnCoAlAnAoBiAjAkAbAkAiA2AaAnAgAjAgAcAoBmAoB2BiAkCjA5B8AiA8AiAcAjAkAjC",
            "9AgAmAoDnAlAnEoAnBlAnAoBiBkAiAkAjA8AcAkA5A8AjAdAoEiAkBjAkAjAcA8B9AiAgAjAgA5AjBiAjAaAgAoGnAoTnAhAnAhAoE4AjAkAjA",
            "cAkAjA8A5AiAjAiAcA8AjAkB9A2AkBoAmBoAmEoSmGoB5AkAjAkB5A8AaAcAiAjAiAcAaA5AkA5AbAkAcAiAoEmDoSmEoDaAkBcA5AjBcAiAcA",
            "iAbAcAaAbAkA8AbAjAiAjAmAoBmFoSmGoAmAhAjAiA2AiAjBiBcAiAcAaAbA8AkAiA9AiAjAnAmAoAmGoBnGlEnCoBmIhAkBiA9AbAjBiDjAiA",
            "9AiA5AjAkAdAlAmBoCmDoBeC0EeC0AeCoBmDoCmBlAdA9BkBiBjAiBcAiAbAaAiA5A9AkAjAlAmAoEmCoBeF0AeHoBmCoEmBdAcA2AjAkBbAiB",
            "bA5AiAcA2A5A4AaAjBnAoIeOfAeAfAeAoInAiAbAjBcAkBiCbAiAjA8A2BiAkA4A5AcAnAoGeNfAlAfBeAoHkAjAiA2AkBcAiB5A8BaBbA8A9A",
            "5BkA5AaAbBiAnAoEeB0CpA7AeE7ApA0CeBoEnAcAjAbA8AcA5AkAjAkAbA5B8A5A8AaA5AaA5A8A9AjAaA9AjB8A5AiAnAoCeB0CqBeEqB0CeB",
            "oDnAcA5AkB5A2AiAkBiA8A5C8B5B5BaAjAkA9AcAkAaA8A2A5AcAoCeB0CqBeEqB0CeBoCkAiA8A5AkAbA2AaAjAiAkBiA8A5AaB9CiA9AcAjB",
            "iAjAcA5AcA4A8AiAjBhAfBeElEeCfBlBhAkAnAjBkAiA5AiA4AaAkCjAcA9A5B9B5AaAiAcAiAjCcA9A5A2A8BbAiA8BfBeElAnAlAnAlAeCfB",
            "lBgAdA9AjAkAjA8A5AjA2A8AkAiAjAkAcA8B5A8A5A8BiAcBiAcAjAbAjAcA2A8B5A9A8BfGlEfElBgA5A9AjAkBjA5BcAjAkCjAbA5A9AaA9A",
            "aAbA8AjAiAbA9AcAiAbAiA5B9BcA9A8A4AfElJfBlBgA5BcAkAjB5A4AiAkBiAjAcA5D4A5AbA8AjAiAbA9AcAiA9A5AgCjB8A2AgAlBfBlKfB",
            "lBhAgA7AkAiAdA6AdA4A5AjBkB5A8AbA9A8B5A8AbAjBiA9AbAjAiAdA1A6D2BgAlS6A1G2AiAkAjBkAcA4A9AbA8AaA5A8AaAjDcAiAjA3A1H",
            "lQhAlA1IjB8AcAjAkA8A5A8AcA8BbA9AjAcAiAjAaAcAjA6A1KlAhAlIhAgAdA1I3BkAgA5AaAbAiA5A8B9A5AaA5BjAcBjA9AiAgA6A3B1G3D",
            "kAlBfBlDkA3MkAgA5A8AaA8A4A8AcAaA8A5CiBaAjA9B4A6A3I6B3BjAlBfBlDkA3MdAgA5A8B5A8B5AcAbA5A9A5AiBaAjA9AbA5A6A3N6BlD",
            "dA3N1AdA8AiA8A2A5AaA5B9BaA9A5AaA9AiAjAcAiAgA3A1A3N6AlDdA3O6A5BaA4AaAbAaA5B9AiAaA5AbAiAjBiC3Q6D3P6A8AcB8A5B8CaA",
            "9AbAcAiAaAcAiAbA5A4A3k6A4A8AcA9BcA8AcA9A8A9A8A5A5CaD3k6A2A9AbBcAbB8A5B9A8BcB4AbB5AaA3b6A3B1A3A1A3CdAaAcAaA4A5A",
            "8A5B8A2A4A5A9A8A5BcB9AbA3E1B3B6A3R6BdB7BeCfAbA5A8A9A4A5AbA4BbAcA8AaA5AbAaAcBaA2AeD7EkA3RhAeIbAcA8AcAaBiA9A5BbA",
            "cAaA4A8A9B5CeIkA3RnAeDfCeB8BjA9A5AbA4A5A8A5BbB8A9BaAcA5A8AeBfBeEkA3RnAeDfAhAfAeBbAaA8AbAiA5B8A9AcCaA4A5A9AcA4A",
            "5AgAeBfAhAeEkA3RnAeDfAhAfAeB9A5B9AcAaAbAcAaAbAaA5A9A5AaAcAiA4A5A7AeBfAhAeDfAkA3RnAfBeBfAhAfAeB8A5BcAaAbAcBbAaA",
            "8B5A8A9A8AcAaA2A7AeBfAhAeChAfAkA3RnAhAfAeCfAeCaAbAcAiA9A5A9A5CbA5A2A5AbAcB4A8A7AeBfBeBfAhAeA6A3RnAhAfBeFcB5A9A",
            "5A2B5AiA9A5B8A5BaA5A2A9AhAeFfAhAfAdA3RnAhAfBeFgAiA5A8BiA8A4AaA5B4AcA4A5A8AiBcA7AeFfBhAdA3RnAlAfBeF7AbAiAbAaAbB",
            "cC5A4A5A8AiAcB5B7AeFfB7AdA3A1A3PnAlAfBeF7A8AaAbA5A2BjAiAbAiAcA9AcAiA8A9AcB7AeFfAhA7AdA3RnAlAeH7A2A4A5A2A8AiBbA",
            "5A8A9AbA9BaCcAfAeGfA7AdA3I1B3GnAlAeHgAiAaA4A5BiA9A5AcA9A8A5A5AcA8A4A5A8AeI7AdA3L6A3EnAlAeBfBeD7AcA9A5BbAcBbAaA",
            "bAiA9A8A9AiAcA9AbAeEfBeB7AkAqLpB1A3CjAlAeBfBeCfA7A5A4A5A9AbA4BbAaA5C8A9AcAbAcBeDfAhAfAeB7AkAqN6B3B8AlAeAfCeBfA",
            "hA7A5AjAbA9AcA9A5A9AaA9AaA8AiAbBcA9AaAfBeBfAhAfCaAkAqNpB3B5AhBfCeDhAbA5CbAaA2A5A8AiBcA5A4AbB5A8AfBeBfDhA5AdAqP",
            "6B5B7BgAaBiA8A5AbAcA8AcAjA5A4AcAiAbBaAbAbA5A2A5A9AaAgC7EhA4AdAqRcAbAcA9A8AiB5BaA8BaBiA9A4A5A9AjAiA5AaA9B5B9A5A",
            "bAjAbA8A5BcAbB5AdAqRcAaA5A4BaB2A5AbAaB5A4A8A9A4A5A9A5B4A5A9AcAbA4A5AaA2BaA8A5A9AcA5CkAqRiA9A2A5B8A9A8A9AiA8A2A",
            "5AiA8A5A8A9A5AaAbAcB9A8A2BcA5A9A8A5D8A4A5AaAkAqR9AbC9BaA5BcBaAcAbA9BaAbA4BjAcA5AcAiAbA9AiC9A8A5C2B4A5AkAqR5A9A",
            "iAcB5A4A9AcA5D8AcAjAiB5A2AbAcAaA5A4A5AiAbA5A8A5A8AcA9AiA5A2A8BkAqRbA9A4AaAjAaA5CbB5BcA9A8A5A2A5AbA5A4A9A5A2A4A",
            "8CbAcA5A4A8BbAcAiAcAkAqR5B2A8AjAbA4A9AiAbAaA5BcB5BaA9A5D8BbAaAcBaAbA9A5A2A4A5B8BkAqR9AcAiBcA5A2A5AiAcB8A5CcAiC",
            "5BcA9AcA5A0A2AjAiAbA9A5AcAiA9A4A8AcAaAkAqRiBjAiA9AaAbA8A2A4B8AaA9AbAaA9C5DiA9A5A9AcA8B2B9AiA4A2A8AaAbAkAqRiA5A",
            "2BcBiAcA5B2A4AiA8A2B8BaA9A8AaAcA5B8A9B8A9AiBaA8A2C5AcAjAqLpAqApAqCbA9A4A5B8AiBcB5BiAcA4A5AbAcAjAcA2BcA5A2A8AiA",
            "cB8A4A5A8AbAiAcB8A2A9AqCpCqFpAqEiBbAaA5A8AcAbA5A4A2B4A5AbAcAaA9AiB8A9A8A5BiBcD5A2A8A9AcAiA5A2AaAqR5B2BaA9AiEcA",
            "5B2B9AcAbAaAbAaA5A5C4A2B9AbAaA9AcBbB5BjAqR8A5A2A4AcB9BbB4B9AbB9AaAbA8A5A8AiA8AbA5A4AbAiBcA5A2A5AbA8A5B9AkArAqR",
            "kAjAiAaA5A2A8AaAbAcA5A2A8AcAaA9A5A4A5A9AaAcAbA5AiD9A8A5D9AiAkAnBrAqRrBkAcAiB5D2C4A5A4A5A8A9AiAcAbAaA"
        ].join("") },
        i: { w: 14, h: 14, p: ["588B84", "00949D", "008087", "966552", "506444", "247066", "3E5944", "734433", "663925", "434832", "473725", "69170E", "6F0000", "371A0E"], d: [
            "9EaB9BaB9A6BcAbA7A8C9A4B9AaAbB4AcAbAaA8AaB9A6A4A6BaAcA4AcBbAdG8AbAcA9AcCdGcCaAdAcBaA3EaAcC8AaAdB3GdBaA6A4A6AdA",
            "3A0A7A3B0A3AdA6A4B4C7A3A7A8A7C4A9A4B5C8E7B1C6A1C2A6A7C6A2A1C5A2E6A8A6A2E5A2F5A2A1A2B1A2A5A2K5B4A"
        ].join("") }
    },
    "kuyruk": {
        b: { w: 58, h: 72, p: ["D7E0F0", "B5C3D6", "A3AFC0", "94A3B4", "85939E", "747E88", "577F5A", "507754", "5D6F69", "4B714E", "496E4C", "476B4A", "466A48", "456748", "446647", "416547", "4A5E53", "416244", "406143", "3F5D42", "3C5C3F", "3B583C", "365439", "314F35", "523724", "344134", "29412C", "213023", "3C2616", "1C271C", "281B11", "020202"], d: [
            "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",
            "5AgBlA5ErAvAbAaBfA9AcAdAbAlBjAlAmAlAkAnCqBnAqAnArAsAuAsAeAbAhA9A2A3A5A4A2A8AgA8A5A4A2A3D2A4A5A8B5EgAvAiAdA9AdA",
            "cAiAlAkBjAcAlAnBjAkAnAlAnAqAnAmAqBuBsAjB9AaA8D4A8A5B4A3A2A3C2A3C4A5B8DgAvAaAdAhA7A9AeAjAhAkAjAeAiAmAnBkAlAmAnD",
            "mAlAqAuAsAfA7BnAvBpAgB8A2A3G4A3B2AgArA5B4B2A5AtA9AjAiAaAcAhAdAbAmAlAiBkAjAlAhAeAlAkAlAmAqAnCuAsAbAeAaAnA5AgAvA",
            "rAgArAvArA8A4A1A2B5A4A2CvB1A0A1C3AkA9BaA7A9AfA7AcAeAjAmAjBfAlBaAhAkBmAlAmAkBqAuA9AaAbAeA2A8AvAtApArAvAtApBgCrA",
            "tArApAtBrA4A2A3B2A4AiAhA7A9AhAlAhAeA7BdAkAiBlCjBiAlAnAlAiAkAnBqA7AlAdAqAvE8BrAvJpAgA3A2B3B5AbA7BhAlAhA9BhAkAlA",
            "jAhAjAlAjAlAmBiAeBiAfAnAqAnAkAaAhA7ApCgAtAvA3A4AgAvC5A4B1A5AvAtA8A5D8A5A8AmAaBdAlAdAhAjAdAkAeBiAcA9AfAmAdAfAkA",
            "nAmAkBlAnAlAkAeAaAlA8A1B0ApAvA2B8AvC4A0DgApA4A3A8D5A8AaA9AeAjA9AcAeAbAeAdBiAcAiAkAiAjAiAhAkAmBkAjAlAnAlBdAbA9A",
            "jAtCvB8A3A5A8ArAvApA0D1AgA3B4A2A1A2A0A4AkAhAeAfA9AcAeA9AfBeA9AeAhAeAnAkAhAnAlAiAbAhAjAlBdAiAbB9AnAvEpA3A5A8ApA",
            "vApA3A0D4A5B2A3A4A5B7AiAaA9AjA9A7AaAkAeA7AjA7A6AeAcAjB7AhBdBkAmAhAlBeAbAlAmAeA6BbAeA6AmA5BgBpAgA5A1A0C1ArApAfA",
            "mAnAiAbAmAaBlAaBjAhCfAcAaAdAaAiAkA9AdAjAlA7AeAnAdAbAiBdA7BaAhBdAjB9AqAvBpA8A5A4A5A4A0A2A1A0AvBbAjAiAfAbBeAhAlA",
            "9A7AbAlAkAdAaA7AaAlAfAdAeAjAkAiAlAjAeAkAhAlAnAaB7A9A7AeAiAjAaAjAiAgAvBtAlA8A4A3A8B1A0B1AvA7AiA7BeBaA7AcAbA7AaA",
            "cA9A7AaAeA7AkAlAiAjAhAdAlAhA7AdAeAhAdAhB9AkA7A9AbAeAhAiAfAcAgAvCtAgA5A2A5AgA1A0C3AkAbAdAfAkA6A7AlAdA9AaBdAhBfA",
            "eAbA7A6AlAdA6A7AcB7AhAlAbA9AdAfAaAdA7AeAjAaAbAaA7A6BtArApAgA8A4A2A3A5B0D5AnAhAfAcA7A9AkAfBjAaA9AmAfAdAjA7A6AfA",
            "iBaAcAbAiBeAdA6A7AmAdA9A9AeAbA7A6AjAfA7AhBpAlA8A5B3B2A3A8A4A0D6AkAiAjAaA7B9AbA6A7AjAlAkAaA9EdBeAkAiAeAjAhB7A9A",
            "bAhAdAeAhAlBiBhAaAkAgA8A3G4A8A2A0C1AmAcAjAiAdAaA7BhAkAlAhAaA7AaAeAiAjAlAiAfAhAkAfAdAfAiAhA9A7A6A7AkA7A6AdAeAdA",
            "bAeB9A8A5A2D3B2A1A3A5A1A0A1A0A5AcA6AaAnAlAjA9A7BjAeAaAkBjAkBaAbAhAaA7A9AlAjAaAhBkAiAdAiAcAbAkAbA9A6A9AkA7A5B4A",
            "5B4A3A2A5ArAtAgA5A2A0C5AlAbAeAiAkAeAfAiAlAkAiAeAbA7AbAhAbAhAcA9B6AaAhA7A6BjAlAkA6BbAeA6A7AjAbAmArA3A5AvC8A2B8A",
            "vBpA8B0DdAmAeA9A6A7AaAiA9A7AbAcAeAjAhA9AdAbA9AdAkAhAeBfAhAkAhAdAfA7A9AhAeA6AdAqArAtArA3A4A8A5A4A3C2A1C4A5B0D6A",
            "9A7AjBkAeAaA7AiB7AaAiAhAcA7AfAhAeAiAmAeAdAlAkAiAfA9AjAkAlAjAcAqAtArAtApA3B4A3A5A4A2B5ApArAtA2A5AgA4A0D6AcAkAfA",
            "aAiBbAaBiAfA7AaAbA6B7ClAhA6AaAcA6ChAeA9BqAtDqA2A5AvC8A2B8AvBtA2A5AtA8A4A0C1AlAfA9A7AeAfA6A7AeAkAlAaAbAkA7A6AbA",
            "cAbAcAfA7A6AhAcBbA6CmAtArCtArA3A4A8A4B3A2A3A2A1B2B5AtAqA8A4A0C2A7AeAlAhAaAiBbAdAfAbAaC9CkAhA6A7AeAiB7A9AjAcBrA",
            "tArAtArBtA4A2A3A4A5A3A2B5AtArApA2A5AtBqA8A4A1A0C7AqAeA6AeAlBkAhAiAkA7A6AkAeA6AaAeAbAeBdAeA6BdAeBrAtF3A4AvC8A2B",
            "8AvApB2A5AtArAtApA8A5A1A0C8AnA9A7BkAnAeA9A6BaAiAkAdAeA9AdAiAfAiAlAmAhAjAkAbAqAtBrBtB3A2A5A4A3A2C3A2A3C8AtCrAqA",
            "gA5A2A0C3AcAaAjAdA7B6AeAiA7AcAnAkAdAjAlAbAeAlAiA7A9AhAiBqAtF8A5B8AgAjBpAqBtBrDtArAtArAgA8A3A0C1AaAcA9AdAhAlAeA",
            "9A7B6A7AlAhA7CiAeA6BdAhAlBrAtArAtBrAtLrEtBmAcA6A8A4A0C2AeAlAhBeCcAbA7A9AlAhA6B7A9AcAeBiAhAfA9AmAtDrBtArCtCqArA",
            "tDrBtBlAhAlAkAdA8A5A2A0B1A5AnAmA7A9AiAbA6AaAkAhAjAcAbAeAbAeBdAeA9A7AhAdAmAtFrAqAtFrBtEqAhAbAaAiAkAaA8B3A0C3AnA",
            "kA9AbAaA6BaAbAiAjBhAfAjAkAhAaA7A9AmAjA6AeArAtCrBtArBtIqAbA7AbA9B7BcAiAjAgA5A1A0B2A7AnAhAcAmAkA9BbAaA9AbAlAjA9A",
            "eAhAfAaA6AbAlAdA9AmArBtEqArAtDrAqBdA7AaA9AdAhA7A6AeAiAhB8B4A0C3AbA5A3AiAnAmAjAkAiAhAiAjAeAdAdAcAiAlAaA7AbAdAeA",
            "fAbAjAqArCqBrAqAnAkA6A9AmAjAaAeAhAiAkAiAfAeB6B7B8A5A2A0C1A0B4AmBdBhBcAhAkAiBeAhA6BaAdAiBeAbAeAfAhAfAbA9A6B9A7A",
            "6AaAlAeA6AaAlAhAdA9A6AbAmAlAjBlAeA9A8A5A1A0E1A5AiAeA9B7A9AkAjBbAaA7BdBiAjAlAkAeBiAeA7C9AhAiAkAjAkAbA6A7AlAkAlA",
            "hAaA9BdAkCeA7AcAgA8A1A0E5AkAjA9A6CbAhAeAaAeAkAlAmAkAeAdA9AdAlAjAbAaA6A7BaAjAkAnAlAdAcA9CbAeCdAaAbAeBhAdA7BcAdA",
            "5A1A0DgAnA6A9AlAjAaBlAeA9B7AaAfAeBhAiAhAkAfA9AbAeAbA9AdAlAjAhBbAeAlAfA6C7AeAhAnAmAdCeBdAbA9A8A5A4A0D8AfAbAhAeA",
            "hBkAfAeA6BbAiAdBiAlAiAeAbA7AeAmAjAaAeAmAfA6BkAjAkAiAaA9A6BiAhA6B9AbAeAhAaA9AiAlA7A8C3B2BhAfAdAbAiAlAjC6BjAmAeA",
            "bAjAmAdA7AcAfAjAlAiAdBeAaA6BbAdAlAkAiB7BjAlA7A6AcAdAhAkA9A6AeAlAkAhA9A8AgAmAdA7AcAiAhAeAhAlAhA9AdAnAlBkA9B7A9A",
            "aBiAkAeAdAeAdAfAjAfA9CaAkBhAiAaA9AkAlAhAeAhAiAkAnA9A5A6AdAcAdAcA7B9B6B7A6CfAbAeAhAmAlAiAhA7A9A7A6AcAdAjAlAdA9A",
            "dAeAjAmAlAkAiAbAcAhAeA7B6DaAiAeAbAfAkAjAhAeAdCcA9BbAhA6B7A9A7BaAcAjAkBiAfAbA7DhBeBjAkAjAiAdAbA9A7BbBjAiAfBdB9A",
            "7A9BaAfBhAiAkAjAbAaAbCaAhAmAaA6A7AhCfA"
        ].join("") },
        i: { w: 14, h: 14, p: ["C9D0DD", "919FA5", "808B93", "65806C", "57765D", "4E7350", "4C714E", "4F6D53", "4A6B4D", "486B4A", "46694A", "456748", "426045", "324336"], d: [
            "7A3AdA2B3A9A8A6AaBbAcB2A0A1A2B3AaA5A8A6BbC3A0BdA6A8B6A8A5A8B9A8A1A2A0A1AcA5CaA5B8C1B2A0A3AcA5A6AaA6A9A8A6A8A1A",
            "2A7A1A0A3AbA7A6C5A6A8A1A2A3A4A1A0A4AcA5A8A6A4A5B1A2B8AdA1A0A3AbA8A5A6A8A6AcBdD2A0A2AcA8A4A6A5AdE6AaA3A0A1A5A6A",
            "bA8AdBcB5A9A5A9A8A1A0B2AbA4B8A9A5A6B8AaAbA3A0B3AaB6A5AcA4A5B8A5A8A4A2A3AaB8A5AaA6A5BaA8A5A6AbA5A"
        ].join("") }
    },
    "takmakol": {
        b: { w: 58, h: 72, p: ["BDCADC", "9EA8B6", "8F9AA8", "668B86", "667B74", "537956", "4E7451", "487256", "536D5B", "496E4D", "486D4B", "476B4A", "466849", "456748", "446747", "436446", "515A5C", "426245", "416144", "3F6043", "3E5D41", "3D5B3F", "385942", "365338", "3C463D", "2E4332", "273B2D", "1E3020", "1A2322", "0C120E", "000700", "000000"], d: [
            "jAbAcBnAeA9AcAhAbAdAmAnAkAlAnBbA5AkApBnAdAfAoDfAcAiAhBlAnAfAoA6AoAnAoCrApAoArAoAkApAcA5AbAhAfApAjAeAfAjAhAjA6A",
            "5AbAfAcAkApAnAkAlAnApAnBpAnAkApAlAaAbAaB6A9AfAnAcAhAkAlA9AlAfAkAoBgAoDlApAnAqAnA5AdAnA5AlAnAcAkAnAcAfA9A5AcA6B",
            "fAlA5AlApAnBeAfAnApAnA6AcAfAbAdAfAbAaAjBfAjAlBjBcAfAoBcAoDmApDbApAqAdAnApAkAlA9AhAaA9BeA6AcAnApA6AnAlAnApAnBpA",
            "lAfAlApAiAkAeA9AaAeAnAfAlBkAnApAnAlAnAbAaA9AaAbAhAoAqAnAkClA5AkAnAkAnAkAfA9AnA9AfAbAjAdAhApAnA5AkA9ApAnAfAiApA",
            "6AaAlA4B3AmAuArA8B4A8AsAvAgA1A4BdAeAbAaA9AaA9BlAnAbApBqAbAlAfA9AiAjAcA5AfAcBfAlAhAlBpAfAnAfAnApAjAnD8A0C4AvAsA",
            "3B1BsAvA4A0CgAlA9AcAdA9AbA6AfApBnClAnBfA9A9AfA6AaAkAhBlBjAlAjAnApA6AnAqAhAiAhA5AlApA0A2AgArAvAuAoApBoAuAvAsAgA",
            "3A0AoAkAaAdAeA5A9AdBnApAjAlBiAnB5B6A9AhA6AeAkAlAhAfAhAiAnCjAdApAlAiAlAcAnAoA0A4AvLgA0AoAeAaA6A9A6AlAkA9AkAlAfA",
            "pAqApAnAkAbA6A6A5AcAaAcAlBkAjAlBnClAbApAjAnAcBpAsAgAsAvCtA4AgAoAgAtAvCsAgAsA9AcAfAhA6AeAkAbAjAlAqApAlAnBpAbA5A",
            "bA9AhAnAcAnClCnApBnAfBnAlAcAdAnAuAvEsA0DqAvEuA6AfAbAcB9AlAhAlBnDkAlA5BfAcAeAjAeAjAlCfBnAkBpAnAfApA5A9AnAlAtAvA",
            "sAgAsAvAtA4C3AsAvAsAgAsAvAtAaAiAbAiAlApBlAnDpBnBpAqAkAhAlAfAnAjAhAlAhA9AdAnDkAfAnA5AlApAnAtAvA8A0A4AvH4A0A4AvA",
            "sA6AcAbAdAeAnAlA6AlAnApAnAkAjAnApAfAnAiAkAlAbAkA9AcAlDnCpBhAlA5AjAqAkAtAvAgA0A4AtBvAuBvAsAtA4A0AgAvAsA6A9A6AeA",
            "kApAbA4AnBjApAqApBfAkAnAfAjAdAcBlCeBfBnCpAcAfA9AlApAnAtAvAgA0C1AvD1A0CgAvAtA6A9A6AlAnAqAjA6AqBpAnBpEbAdBbAcD6A",
            "9B6AdAlAnApAnA5AlApBkAtAvAgA0C2AvD2A0CgAvAtA9AeAdApBlA5BlAnApAnBlAnAkAbAlAdAeAfAbAaAeA5AdAfAbA9A6AjApBnApAaA9A",
            "pAnBuAvBtAuAvAtA1C0AqAvAuAtAvBtAaAfA9AkAnAqAiA6ApAnAdAnBcApAlApBhA6AcAiAfAeA9AaA9AjA9AbAhAnAfAnApAbAcAqAlAbAuA",
            "vEtA0DsAvEtA5AeAcAhAcAnAlAdAlBfA9AjAlApAnBpAaAfAeAbA6A9AeAbA9BhB9AcA9AnAjAeApAqAjAlAqAgB2AoAvAuAqDuAvAoA2AgBrA",
            "nA6A5AcA6AcAlAnA4A6AnApBdAlA6AjAlA5AeAdAfAaAhAiAfBcAiAcAjA9AjAnAbA9AgA8A2A3A8A4A3A0AgAvHgA0A3BgAvAuAnAeAiAbApA",
            "qA9AnAqAnB9AnBlB5AbAlA6A9AkAcAdAaA6BfB9AcA9AeA2A0F1A4B2HgA4A1A0AoAsAoAvAtAnAqAnAkBbA9AnApAiAnAkC5AlAnAfBaA9AcA",
            "dAeAdAjA6BhB8A3A0GgA4A0H3AgA1A0AoAtAqAvBnAiApBqAcA5ApAnA9AlBpAkA5AfAnAfAhA9AcAjAdAfAcAiAfA9AcAeA8A2C1A0ErAuAgA",
            "1A3A4B2A4AtAvAtA1AgAvBsAgAkAqAnBpAdA9AnAlBpAnApAjA6AnApAjAdA9AbAcB9CdA9BbA8A1B2A1A0FgAvAtAvAoA4A0AgAvAtApA2AoA",
            "vA2A0B4ApAiBnA5BqBlAfAbAcAfAkAnAqApA9A6AjAaA9BcA6AdAkAbAaA4A3B1B0C1A0B4AvBtApAoAqAgA1C2AqAvA3AgAtAqAkBlAqBpAiA",
            "nAlAnAlA4AaA5AfAmAlAfAaAbAfA9A6A9CdAfAlA7A3B2A1F2A4B2A0AtAvBoA1A3AgAsAvEqAlAqApAkAnAlA5AnApAlAeA6AlAlApAqBjAdA",
            "9A6A5AcAaBeA9A6AlA3C2A1A0A1D2B1A2A1AgB2B3AoAsAvAuBtAqAgAfAiAkAnApBlA5AiAjAaAdA5AlA6AcAnBpAlAcAeAcAaAfAdAbB6AcA",
            "7A3B2B1EgAsAoAgA3A2A1A0A2AgArAtAvAsAoAqAoA4A8AlApBnApB9AnApAlAbA5AkAbAnApAnAqAjA6AeAfAhBcAfAeAfA9AcAgA3A2F1AsA",
            "vAqAoB3A1B4AtBuAvAsAoBgA1A3AlAnBiAlCkAjAbAdAjAlAnAhApBnAiAfAcAfAiA6CaAdA6AcAgA4A3A2E1AtAvD3A1B4AuBvBoA4AgAoA1A",
            "3AfBnBqBpAnApAcAnAqApA5BnAlApAqAnAcBjBfA6AfAbA6AbA8A4B2D1A2AvE3A1B4AvCsCvB2BkAlAnAqAnDqAdA6AnAlA9BqBnCeA9A6AhA",
            "iAdAjAdA9A8AgA4B2D1A3AvE3A1BgAvCoAtAvAtAgA1A3AnApBnAdAiAcAjAnAjAlAqApAeA5AnAlApAnAlAdA9A6AfBhAlAdAaA8AgA4B2D1A",
            "2AvE3A1BgAvAtAqA8A4A2A0B1A2AjAcAfAcAeAlA9BpAhAlAqAnAdA5AqApDlAdA5AjB6B9AeA8AgA4B2D1A2AqAsAvC3A1BgAvAgA4A3B2AgA",
            "tA3A1AbBdA6AaAfA9AhAnAcAnApA9AlAeApAnAlAkAlA6AbAlAcAaA6B5AfAgA4C2D1A4AqApAsAtAvA3A1BgAvAgA3A1AoAvBuA2A1AkA5AfA",
            "kA9AaAeAiAnAlApB9AkAjAcA6A9AjBbAcAlA9AdBnAfAjAgA4C2D1A4BgAqAsAvA3A1BgAvA8A2A1AgAqA4A1B2AnA9AdA9A6A5AeAfAlBpBdA",
            "aA6AhAeA5AaA9AcA6AcAjAhAcA9A5AlAgA4C2D1A4A3B2ApAvA3A1B4AoA2A1A0A2A3CgAoA5A6AhAkAhA6BlAaA6AfAhAcAbAlAkAbAhAfAdB",
            "iBaAjAlAcAaA2BgA4A3A1A2C1AgA2A1BgAsA2A1C0A2A3AgA4AsAvAqBsAiAaA6AbAjAiAjA9A6AfAeA6A9AfAhAfAcB9AcB9A6AdAjAbA6AeA",
            "2A3AgA4A3A1A2C1A4A2A1IsAvBgAsAvAgAqAvAlA9A5A9AfAbAeA9A5C9AcAfAaAkBjA6AaAeAhA6AaAeAcAlAcA4AgA2A4A3A1A2E1B2A3A4A",
            "3A2A0A1BtBqAoAtAvA4ApAvAjAiAhAcA6AlA6A9AeA6BdA6AfAeA5A6AnA5BlAfAdA9AcAfAeA8A3C2A3A2C1B3AsAtAvAqAgDsAvBtAoAtAvB",
            "1AgAvA6AiBjAlAaA9AhAlAhA9AaAbA5AaAiAlAhA9B6A5BjAdA5AfA8A3BgA2A3A1A0D1AvCtBvEqAgA1AoAvAtA3AdA6B9A5A9AjAdAcAfAkA",
            "cAjBeA6AiAlA5A6AhAlAjAcA5A9B6AeA8A3E0E1AqAtAvHgA3A1A4AnA9AbAlAbAeA6BbBfCiAcAjAhAbAcAeAiA6A9BfAjAcAdAaA9A6AaA8A",
            "3C1A2A1A0A1DgApAoAtAvDqA4A2A1A0A8AlAfA5AeAdBeAfAkAlAjA9AeA6A5A6AhA6AeAfAiAbA5AcAhBjAhA5A9AhAaA5A3AgA3A1A3A2A1E",
            "3A4A8AqBtAvB4A0A1A3AsApAiA6BaA5A6AfAcBfAcA9AkA6AhAcAfAhAfAjAcA9BcAbA9BaA5C6A9A3A2C3A2A1D2A3A2B1A0AsAuAoA2A1A2A",
            "gAvApA6AaAiAhA6AbB9AaA9AeAcA9BiAfAiAlA9AlAjAdA9BlA9A6AfAdA5AdAeAaA4A2A3C2A1H2A1A2A1A0A1A4AoAtAvAnA6AiAkAjAcA6A",
            "cAeA5AaAjAdB5B6A5A9A9AjAiAlAkAbA9AaAkAeA6A9AdAkAeA5A3C4A2EgApB3A2A1A2CqAvDnA6AiAaA9AfAhA5A9AiAdA9A5AaAcA5BcAdA",
            "dA9BhAaAcAbA6AeAfA5AcAiA6A5AlA4A2A3A4A2A1A0B1AvBtAgAqAtAgA3A4AsAvD5AiAdA5AcAhAnA9A5AeAaAcAbAaAfA6A9AaA5A6A9AeA",
            "5B6B9B5CbA9BbA5A2B0C2BgAvFqAsAvCuAqAgA5A9AfAaAfAcAhAlAkAfA6A5A6BfA5BkAhA5BdAkAlAhAcA6BaA9A5A9AhAeAfAkA1B4AgAnB",
            "4BsAvHtAqAgA4B9A5A9A6A5BjAfA9AeAlA5A9AhAeA5A9BkAaA9AlAjAfAbA5AbAhBeAbAiAlAiAjAeA3AgAmAkAeA9A3BoAvCtAsAvCsAgA2A",
            "gAvAnAkAbA9AhAiAdA6BiAfAlAkA5AeAjAfA5BbA6A9AlAaA9AiAhA5C6C9AkAiAeA6A5A9AkAcA3B4AqAgBoApAsAoA3A1A0BoAvAhAdA6A5A",
            "bA9A5A6AfAkBlA9A5BaBdAcA6A5BfAiBfAcAfBdB5AaAkAlBiAcA5AfAnAfA3AoB2A4B3A2A0B1A4AoAvCeA9AcA5C9AbA6A5A6A5BjA9AaAlA",
            "iAaAbAaAbA9A5AlBfAaA5AbAlA5DjAfAbAlAnAjA9A4ApAvAtB0A1A2AgAsAvBsAvAsAgA9A5A9AhA9BkAcA6AaAlA6AaAfA9AnAlAcAhAcAdA",
            "iA5BhAjAbA9BiAfA9A6A9AdA5BfAkA6AaApA3AgAvCpAtAuAvC4A1AvAqA3ApAjAeAhAcA5B9AdAhBlAbA5BiAjAkA6AcAeAlAhAbAdAcBdB6A",
            "9AbAkAjAlAeA5AaAnBqArA4A3AtAvCsA3AsAvBgC2A1ArBqAlAfAeAbAeA6A5B6A5BfAnBhA5A5B9B5A6AjBlAiAfA9A5AbAfAiAfAaAcArAsB",
            "qAoApAgAsApAvA4A0AsAvD3A2A1ArAsBrAiAjAlAkA6A5D6AhAfAiAeA9AfAlAfB6BlBdA6AhAfAbBiAdA6BpArBsArA3AvAoA4AgAsApAvCtA",
            "gA2B1BqAsCqAfAbAdAkAlAkAhAiA9A5ClB6A5A9AcA6C5B6AfAjA5B9A6AdAqAsArD3AgAoA2CqAsA4A2A1B2A1CrAsArBsArAcAbAfA6AlAnA",
            "lAjA9AeAlAnAfAlBdA5A6AjAbA5AhAnAkAaAcAhAfAeAjAqArDqAgB2A1B2A1A0A1A4AsAvB1CrEsAlA5CbAhAbAfAeAdA9AdAaAaAdB9AbA6B",
            "lCkAcAdAjAhAjAnArEqA4AvAgA1C3AqAvCoA3A1A2A4AsArAqCrAnA6A9AfAlAhAiAeA5B6AeB6AfAjAiAlA5B9AaAcA9AhAnA5A4A6ApAsArE",
            "mAgAoA1CoAvAoA3A1B4AoArEsArBpAcAkAlBjAeA6BlCfAaA9A6AiAnAdA6AfAlAaA5AdAjAcAaAeAnArApAqAsBrAsAgA3A1F3AoArAsBrAsB",
            "rDsApAcA6AfAlAdA6A5BaAlAfA9AhAeA5A9AjAiAbA9A5BkAfA6A5AbAaA9AqArBsBrBsAgA1B2A4AoArAsArLnAlA5BaA9A5B6A9AcAeA6AfA",
            "bAkAlAiAdA9AcA6A5A6A9A6A9AcAdBpAsBrFgAoArAsArEsBrGlA5AnAhA5BfAlAkAiAhAlAaA5A5A9AhA9A5BdAhA9A6AfAnAlAjAhAcAaA9A",
            "pAsArCqApArAtAsArBpAqAsArAqArEqBrApA5A6AeAcA9A5AbAkAbA4A5AnAlA9AhAnA5B9AlAeA5A6A5BnAlAfAeAfAlA5A3AlAsArIqBrEqB",
            "rBqAmAdAfAiAkA6A5A6AfAcAeA6A5A9AcAdA5A4A5AcAiAnAlC5BkAnAaA5AfAnAdA6AeApArDsArAqBrDsArEsArAkA5A6A5A6AlAeA5AaAfA",
            "bAfAkAiAdAfAcA5AaAhAiAjAlAjAlBfAeAhAeA6A9AbAcAdAfA6B9AhAnArAtAsArBsArEsBrAqAlA6A5AcAdA6A5A9BhAlAhAfAjAlAnAkAfA",
            "9A6AkAeAdB9BaA6BfAaA5BfAkA6A5DfAbA5A6ApAqBrDqArAqAnAlAdA6A9B5BlAjA6A9AaA6A9AcAfAlAkA5A4A5A6A6CeAkAfB6A5BiAjAcA",
            "bAjAlAaA5B9AbAkAlAeAbAhAjAfAdAjAbA5AkAnAcAaAcA5A6AlAjA5BhAlAkAjAfAdAkAcA9AiAlA6A5A9AlAhAbA9AhAlAiA9BbAcAjBhAjA",
            "kAjAhA5A6AfAjAkAlAkAfAeAdAbAiAlA9A6AdA5BiAlAcAhAcA5BaA9AlAnAhAbAjAnAfA5BaAdBcAfA"
        ].join("") },
        i: { w: 14, h: 14, p: ["A8AFBA", "8995A5", "7A848C", "69747F", "53775D", "4E714F", "44715F", "556C5D", "5A636E", "456548", "44524F", "343F3D", "282D30", "0D0F11"], d: [
            "5A9A4A0B2A8A3A8A1AcB9B5B3A0CaA3A8BbAaA9B5B6A1A0A1A3AaA3AbAcAaA9AaA5B6A2A0A3AdA1A3AdAbA3A9AbA5B7A2A0A8AdA3A8AcA",
            "aA2A9B5B7A2A0A2AcA3B2A8A3A5B9A5A3A2A1EaAbB9A5A5B3A1A0A2AdAcAdAaAbA9A5B5A4A3A1A0A1A8AdA8A2A9A5B9A5B2A1A0A3B1A8A",
            "dA9A5C4A9A4A2BcAdBcAaA5D5C9A7AaA8CcA5A4A5B5C9AaAcD3AaA9A5B5B9AcAbA3A8AaA8A1AcAbA5B"
        ].join("") }
    },
    "sapka": {
        b: { w: 54, h: 72, p: ["D2D5D4", "CAB69E", "BEA088", "8D9984", "AD804F", "5F865F", "537E57", "4E7552", "816F3F", "4A6F4D", "486D4B", "456A49", "456849", "436647", "714826", "4D3625", "426445", "453E32", "406244", "3F6042", "3E503B", "395A3D", "365439", "344A34", "2C452E", "232E1E", "1C1F0F", "130C02"], d: [
            "rCqArGqDrAqApAqArDqArAqApAqFrDqArFqApAfAqArAqBpBrAqBrHqBrBqArAqAoBrEqApAfApAqCrAqArEqArEpAhAoAnAhBoAnAfArArCqB",
            "rEqArBqBrApAfBqArDqAfBpAqApAfApAqArDqApArEfAeAfBeAfBeAfArArAqArAqArEqBrAqArCqAfAqB1A0K7ArDqBrEfHpArAqBrFqDpAqA",
            "rAqBhAoAqA0E1A4A0E5ArAqBrApAqArEpAfGpAqAqBrAqBrCqCpAoAqAoAqApAlAnAlA0B1B0A2A4A0E5ApAoBnBqArEoAmAoBpAoBkAoAnAqB",
            "rAqBrDpCfAqApCfC0B2A4BeB4B0C8AqAfAqAfBqArEfGeAfBrIeAfBeAfFeA0B1A4A1A4B1A4A1A0B3AqAfBkAhBpBrCfCpAfFrIfDqBfE0C4A",
            "0A1A4A0A1A2A0B3ArAfAjAlAkBnAmArCkBfAqAkBfDrIfDqCpBfB0C1A4C1A4A2A0B5AqAnAgAlBmAjAqArCoAbAnAoAbAlAkAhAnAhArIjClB",
            "jBiAgAjAcA0D1A4B2A4A1A0B3AlA9AiAmAjAlAaApArCoAlAgAjAiAgA9DrApAoBcAoArBqA6A7AdAbA9AaDbAaA0E2A4A2A4A0C3AjA9AgAlA",
            "dAlBdBjAaA6AjAaAgAnAgAaAgAjAiArApAmA6AiAlAqArAnAlAoAnAgAaEdA7A0D1A4C1A0C3AnAjAlC9AmAnAoAnAdAlAmAbAiAoAmBoBpArC",
            "pA7AbAoApA7AjAmAjAgAjAgAjAlAjBgA0D2A4A2A0E5AqApBoBlA9AoBlA6AmAoAjAmAnBfDrBqAoAlAjAmAlAdAnAoAnAoBnAlAoBnAoA4LeA",
            "pAfBpAoBdAlAnAbAjAlAmAlAnAmAkAeCfArAqAnCgAbAjBoAnAfBqBpAfD4E2A4FeApAfCoBlA9AlA9AnAoAnAjAnAgAlAeBfBrApCmAlA7BnA",
            "oBfA8C3B2A1A0G1A3H5B7AgAjA9A7AnBlAhAlAjAiAoAeDrBqAoApAmB9AoA6A0P1A3A2C3F2B3DoAnBlA7AlAhAkAeAfBrBqAmApAnAlA5AoA",
            "5A0J1B3D5B3J2B3A1A3AoAnAlA9BnAkAgAhBfArCoAlAoAlAiAoA5A1A3F5A8A4N8A7A5D3DnBjA9AaAlAgAnAkAcAkApCqAnBjAdAoAmAjAoA",
            "pAqAfAkAfAhAeA4N8A7AkCoAnAgAmAoBlA9AdAiAmAlAgA9AcAaApAgA6AnAmAoAlAdAnAgAlBmAjAlAmAnAlAgA4N8AdAnAjBnAoAjAlAoAjB",
            "lAgAjAmAlAjA6AaAdAoAnA9AoAnBmAjAnAaAnAmAlAaAlAbA7AjA7A4G2A1B2A4C8AiAnAiAjAoAnAdAmB7AmAoAmAjBiAdAbAgBoAmA6AnAjA",
            "mAoAcAmAjAmBnAlAiA7A9AjA9A4G2A1B2A4C8AlAoAcAdAnBbAmAlAiAlAmBlAjAmAlAiAjAaAlAnAgAdAlAnBgAbAcAoAmAlBjA7AaAiAcA4E",
            "2A1F2A4A8AlAnAlAdAmAoAjAlAaA9AoAmAjAlAjAiAlAjBaA9AgAnA7AnAoAmA6BaAnAlAiAdAaBgAmA9A2B1A4AfA3A1C9A5A0A1A2A8AmAiA",
            "mAbAmAnAgAlAgAmAlAnAmAlAjAdAmAlAcAbAiAmAnAlA7AlAjAcA7AdAnA6AgAiAlAiAaAbA7A1B0A3AqA5A1CqAoA0B1A3AmAlAoAlAcAoAlB",
            "9AoAnAjAiAcBiAjAlBbAaAmAoB6A5AbAdAaAbAlAbAlAmAdAiAlAiA6A1D3A1D2B1C3AmAlAnB9AoAcA7AjAoAnAdA7AaA9AbA9BbAaAdAoAlB",
            "iAdAlA9BmAnAcAmAjA9A6AlAjA6A1N3AmAlAnAlAbAnAbA7AnBoAlAaAbAdBaAcAbBbAlAgA7AoA9BjAgAmAnAlAiA7AbBiAlA6A1N3AmAlAmA",
            "oAlAiAdA7AoAnBlAbAaAbAaAdAbA9AaAcAlAmA7AmAdA9AlAjAlAmAlBgA6AdAbAlA6A1F2C1E3AoAlAoBmAgAaAcAnBoAlAaBgAbB9BbAbAgA",
            "jA5AjAmAbAlBdAjCcA7AdAiAjA5A1N2A8A5CaAcAaAoAnBlAbA9AaA9AdAgAbAgAaAaBjAdAaAmAdAlBdAiAlAgA5A3E1N2A4C3BbA7AnBoAgA",
            "bAgAaA9BgAbA9AiAbAaAcAnAdAmAjAmBlAiAmB5A3D6B3A5A8A2A1D4EeA4B5C6AbAoAjAlAnA9AbAgAcA9AdAbAgAdAbA9AmBaAmAjAlBnAiA",
            "lAmA6A5C6AbA9A5AcAgA3A2D4A8A4A8A4AeB8A5C6AmB7AgAmAaBdAaAdAaBdAbAbBaAbAlAdA7AlAiAmAgAjAiA6A5DbA9A5A9B2G4C8AeA4A",
            "5C6AmB7AcA9A7AdAgAaB7AbAgAbAbAgA9AdAmB9AlCgAaAgA6A5A6B5A9B5A9B2G4C8B4A5C6AaAiAbAaA9AdA9AdAiA9AbA7AgAdAcAaAdAbB",
            "9BgAiAmAlC5EgA9A5A6BaA8A2C4AeA4CeAbA5C6B9AaAjA7AaAiA9A7AdAiAaAbB9AgB7AaAjBnAlBnAlAjB5EjAaA5A6A5A7A5A3C4D8BkA6A",
            "7BcAgBaAgB9AaCgAiDbAaBcAdAgAiAlAdA9AgAdA7AgAkAgA9AcAgAkAbA6A5DgC8A4C6BhAkAcA9A8A9AgA7AdAiAgAjBgAaAbBgAbA9AbAaB",
            "gAjAbA9AiA9AaAgC3C5A8AkAgA6A5D7A6A5A4B5A6A5A6A8A3C2A3AiAaAjAaA7AbA9B6A7AdB7AiAiA7AdAgAiAbAaAiAbAiAjAbA7A2D1A9A",
            "dA6A5D6A5B8A4A6B5A6A8A2D3AgAjAbBaAdB7AdCbBdAiAbAcAjA9AbAdAaAdAcAiAdA5A2EgAiA6A5L6A8A2EaAdAiAjAaAiAdA9A7AaAiA9A",
            "bAdAbAdAgAaA7AgAdAaAgBbB7A2E7AbA5M7A8A2E9AiA9AgAjAaA7AdBgBdAgBcA7AiAjA9A6AgA9AcAjA7AgA7A2EjAiA5C6B5H7A8A2EiAdA",
            "7AbAiAdAjAgBbAcAdAbAaA7AgAiBaAcAaAbAgAjA9B5A2ElB5C6B5B6A5E7A8A2EgB7AiBdAgAaA9AdA6A9AaAjAdA9AbA7A6A9BaAiAgA7AiA",
            "5A2EcAbA5C7A6A5B6A5D6A7A8A3A2D5AiAjAdAbA6A7AdAaA9DbAgAjAcA7AcAbAgA7A9AdA9AlA5A2EcAmAlA5B6A5C6A5DmAiA8A2E6AjAiA",
            "aAdAlA9AbB7AbAlAdAcAdAiAjA9A6A7A9BgAjAbAjA5A2C1A3AdAmAoAdA6AgAmAiAlAmAjAmAoBqAmA5A2E6AdBjAdA7AgAlAjAiAaA7AiAbA",
            "7BjAlAiA9AaAlAjAdAiAjA3A1A2B1A3A7AoArMoA5A2E7AaA7CgAlAiA9AiAgBjAdAdBbA7AaAiBbAgAaAbAiA3A1A2B1A2A7AgAlAjD6B9A7B",
            "6A5B7B2E6AmAjAaBjAlAbAgAiA7BdAbA9A7AaAgAdAgA6AaAiAdAbAlA3A1A2B1A3AmA6A5F6A7A5B6B5A7AcA2D1A5AjA7A9AiB9AgAdAbB7A",
            "6AaAdAjAaAiA9AdAaAgAiAjAiAlA3A1A2B1A3AmA9A5AkAfHqAhA5A6AbA3A2B3B5A7AcAiAaAiA7A9AbAgAbAjAiAcAaBjAiA6AcAlAiAgAjA",
            "9AlA3A1A2C3AlA9A6AhAfKgA7A9A7A9AiAlA6AjAgA9AdBaBcAjBgAdAgAdAaAbA7A9AcAbAaA6A9AaAjBaA9AjA7A9A7AkAfMkAaAgAiAjBcA",
            "aAcAgBmA9A7AgAlAdBlAbAgAdA7AdAjAdAgCbA9AdA9AjAiAbBgAiA7AhAfMhAiA6BbAdA6AdB7A9AbA9A7AbAaA9AbA9A7AdA9A7AjA7A6A9A",
            "bAgA9A6AbA9A6A9BaAgA7AaAhAfMhAgA9AaBdA9AjAgA7AlAdA7AdA9AdAlAbA6A7AaAdAgAjAlA9A7AaAjAbA9AjBgA9B7A6B9AhAfMjAaAlA",
            "jAbA9AcAbBcAaAiAlB9A7AlAbAdA9A6A9A7AiA9A7AdA7A6BjAdAbAaAbAgAjA7BdAhAfMjAaA6AlAiA9AbAdB7AdAiAbA7A9AbA7AaAiAbAiA",
            "aA6BjA9BaA7A9AiBgAjA9A7BaAgAiAhAfMgA9BjAgA5AjAlAiA9AaAdBjB7A9AcAbAgAdA7A6A9AdA7AcAgAiA6A9AmAiAaBiA9A6AdAcAhAfB",
            "eBfEeBfBkAlAmAiAbA9A7B9AbAaAbAiC9AbAcB9AaAaA9AdAlAdA6AcAjA7AbAdAbAaA7AjA6BaAjApAfMkAbA5A7AjAlAgA9A6AdAjA6A7AbA",
            "iAaA7AjA9BjAiAgA7A9AcAbB7A9AjAiAcAbAgAdAbA9A7BhAfMkAgAbAaBjAgAdA6A9AdAaAgBmAbA5AgAiAdA7AaAlAjAbA9AcAdA7AdAjAgA",
            "iAdA7A9AiAmAjA5AlAhIkBhBdA9A6A9AgAjBiAbA9A7CjD9A7AbAaAjAdBjAgA6A9AaA6A7BdAgA9AiB9BdAoAhAkDhCkDhAlAaA7AbAiAdAiA",
            "jA7A9AjAdBcAaA9AiAbA5A7BbAaA9AgBcA9AgAiAlBdA9A6A9BjAoApBhAkDhAkAhAkEpBmAaAbAaBcA6BaA9CbAiAjBiAgAdA7AgA7A9AmAaA",
            "6AcAiAjAdAbAjAlAdAnAqApChAkDhAkAhAkEpAqApAoAlA7BgA7A6A7A9AaBdAlC6BiAbAiAbAiAjAaAbAjA9A7AlAdA5A9AoApEhAkDhCkDhA",
            "pAqApClAjBbA7AiAgA7C6BaA9A6AaAaBgAaAdAaA6A7AdAbAaAbA7AnAqApEhBkChCkChBpFlAgAbA7A9AbAdAjAlAbA9AiAdAgAjA9A6A7A9B",
            "cA7A9AbA7BcAaAoApAoApDhAkDhCkEpDqApAlAiAlAjAaA6A7A9AgAbA6BaAmAlAaAiAnAlAaA6BlAmAjAiAbAiApAqBpDkMpEqAnAbAdBaA7A",
            "6D7AdAmAlBgBiAlB7BlAjAbAgAbAaApGkEhGoApFoAbAcAlBjAgAbA9BiBlAiAaA"
        ].join("") },
        i: { w: 14, h: 14, p: ["D9C9BE", "CAB19F", "C4A280", "8F9D84", "D3813B", "A57D4C", "668463", "627159", "59654C", "456648", "405F43", "45543E", "403E2C", "292313"], d: [
            "dDcAbA8CcAdDdD7A0A1A2A0A7AdDdAcBdA7A0A4B0A6AcAbAdBcAbBcA6A0A2A4A0A3AaA9AcAdAaB9AaA6A0A2A4A0A6AcAaB9AaAbB8A5A4A",
            "2B4A5AbAaA9AaA7A0C1C3F8A9A8BaA5A4E9B8AaAaAbA9B5A4B1A2A5AaC9A9D2A3B2A3A2AaB9AaA9AaA9AaA2A0A1C2AaAbA9AbAaB6A7A2A",
            "1D2A5A6A9AbAaA9A6D1A2A4A5B6A9AaAaA9A6B7B3A2A5B7A6A9B"
        ].join("") }
    },
    "tavsan": {
        b: { w: 54, h: 72, p: ["B6BFC8", "B1ABA8", "A0978A", "5E8B62", "6C7A5C", "507753", "4B724F", "5E6C4E", "486D4B", "476949", "446848", "446647", "426446", "9F4967", "5A3D29", "474B3E", "4B2D1B", "406143", "3E5D41", "3D4A36", "365439", "314A32", "293826", "1D2B1A", "1B1E0E", "0B1A0B", "1B0C00", "090A02"], d: [
            "pDnBpAnApBnApBoAnBpAoApBnApArApAnBpAoAnApAnBpDnAqEpAnBpBnAoBpCnApBrBpBrApDrCpCnApArApEoApBoApAnApAoApAnAmAoAqE",
            "oAnApCnApBnApBnApBrApArBpArGpArAfA0AfArApErApBrCpC2A1AnAqEnBoApBnBoApArApAnApDrApArEpAoApBrAfA1BmArAqCrAnApCnA",
            "oBrA3A1A2AoAqEoAnAgApBnBpDnApCrApBrDpDoArA6A1B2AqDrAnBoBnBrAjA1CnArAqDnAmBrApArAoAnArAqArAqApGrBpArAoApBoArA4A",
            "1AdB7ArAqArAnAgBoBnAqAnAdC1AjArAqDgAjBeBgAeAgArAqCpGrBpArAnApBoBdEqBrAoAgBoBgAqAfAdDfAqEgAeAgAeBgAeAgAqBrAqAoA",
            "pCrApBrCpAoArAoBrA7AdDnArAqAoAgAoCgAqA4AdDfArAqDgGoArCqApCoArCpArAoAnAoAnAlAnArAfAdD9ApAoAmAlAjAlAkAjAkA2AdDlA",
            "qEjAkAlAmAlBjAlAmDpCoApAoApBrApBnBmApAmAnAdD4AjAnAmAgAmAgAjAgAfAdD4AgAqEjAeAgBmAgAeAgAjAeBgAoApBoApAqDrAgGdEeA",
            "gDeBgA7AdD4AgAoAqDeCgCeFgAqArAqFrAeDoAgB7AdD7AoAgF4AdDbAjAlAkAqArAqAgLgAqDrAqCrAgDoCfAdD7AoBnAgCjAdD4AkBaAlArB",
            "qA9AjAmAlAhAjGaAqErAqBrAlAiAjCiBbA2AdC2AhAbAaCcA3AdD4AkAiAbAlArBqAlAhB8AhA8A6F9AnAqDmAqBrAkA5B6B8A6AaA4AdD5AbA",
            "8CcA4AdD5AkAiBaAcAhAcAkB9AkB6AcAhBbAhAkAaAnArAoAkAhA8AmAqBiA8AkAiA8A9A8AbA4AdD4AaA8A9A8B4AdDcAiA8AiAlAmAlAbA5A",
            "iA6AlBkAlAmBlAmB8AoAqBoAhA8AbAoAmAaAlAkAiBcAhAkA6AdD2AkAmAlAmAkA2AdC4AnAlAiA6AlAgAlA9AlBhAlAkAgAeBgBeBlAqDnAaA",
            "cAlAiA9AlBmBlBmB2AdB2A7AnBgBmA2AdB2A7AgAmBiAhAlAhA6AiAkAiAkAcAeCgAeCnAoAqBlAkAlA6AcBkAlAeBgBeC7A2AdB7AgCjAlAdC",
            "4AgBlBkA8AkA9AlBjAiAhAiAjAeFgAqArAqAlAmAlAbA5AaAlBeGgAdD7A2A1A3A4AdCgCjAkAlA8A5AiAlBjAbA9AlAeGgAoArAqAoAmBkAbA",
            "8AlCeAgBeBgB2A0A1A0G1A0A4AoAgAjAkC5AiAlAkBbAaAjAfAeAgAeBgBgAoAqBoAkAmAlA9A8AlAkAlAeBgBeAgAeA0F1A0E1AmAjAiAkAlA",
            "kA5AiAlBhA6AaAiAfCeBgBgAoArAqArAnAkAlAcAkAlBbAjAgE7A0L1A6AkAcAiAlAiBlAkAlAiA6AiCbA9AhAeCgAqAnAlAkAmAkAlAhAkAlA",
            "8AiAmAlAkBlB2A0M3AlAhAkAlAiAhAlBhAbAcAkBhA5A8A9AbAfBkAoAqAlA5AkAlBbAiAaAiAkAiA8AkA9AaB1A0M3AmA8AkAlAiBkA6AkBiB",
            "hAcA8AcBaA8A9AiAkAmAlA5AkBlAcAiAkAhAkBiAhA5AcA5A0A1B0H1B0A2AmA6AkAlAiBlA9AiAkBiChB8B9B9A6AiAlA8AiAhAlAiAcAaAkD",
            "cA5AiA4A0A2AdB2A0E2AdB0BlA9AiAlAkAcB9AlAiCcAiAhB8A9B8A8CcAkA6AlBhA5BiAlAhAcA9A8AkA2A0B1B0F1A2C0A6AkA6AlAiBcAiA",
            "kAlAiBbAiAkAbA9A8A9B8A9AcAhAkAiAcAlAiA5BlAaA9AcAiAcA8A1A0K3A0A4A2A4AmA9AkBiA6AlAkAiA9A8AaAcAhAiA8A6A8AaA6A9BkA",
            "lB5BcA9A6AiAbAcAkAaAkAiA1A0K2A4B2A4AmAbAiAkA5AcAlB8A6A8B6B8B9A8BbAcA6AkBiAcAbAiA6AbAlAhAiB6B2A0H2A1D2C0A5AiC5A",
            "lChA6AaB9AaA8A9A8AbAiA8CcAkA5AkA5A8AhAiAlAkAiA6A9A3A0I1F2A1A0A2AlA8AhA5AlChA8E5A8AbA8AhAaA9BbAkA6AkAbAaAiEcA5A",
            "cA3A0H1G0A2AkAlAaA8AiAlCaA8A9BbA8AbAaA8AcAiA8AaA9A8AiA5AcAkAcAkAbBiAbA9AbAiAlA2A0F1H0A5AmAlAkA5AkAlBcA8A9A6BbB",
            "9AbA8AkAlA6A8A9A8A9AiAaAiAhAkAiAaAiAhB5A6AaA1A0F4AmA2A1C0C2A4A3AlA5AkAlBiA6AcAbA8AaB8AcA8AiAlA6BaA8AcAlAbAkAiA",
            "kBiAhAkB3A2B1F0D1A2B1C2C5AhAlA8AhAkA6A8AbA8AaA8AbAaA9BiA6AaAcA8A9AcC9AiCcAiB3GfA2A1DdF4A3CiAlA5A9B5AcAaA8A6A8A",
            "cA9AaAcA9AaA9BhA6A8AkAiA8AkAiB8BkA5A3A5C3BfA4A2EdE4A3C6AbB6B9A6AcA8A9A6AcA9BiAkA9AaAhA8A9A8AbA9A8AhAiChAkA5A3A",
            "5B3CfA2A1A2C1A2AdD4A3B5A8A6AbA6BcA6BhA9BbA8AcAaAkA6AaAiAcA6BhAiAkAhAkBhBlA6A3A5A3D5A4B2B1AdE3D5AaA8AbAcA6A9AaA",
            "9AcBhAcA8BcAiA8BbA6A9AaAcAhAiA8A9AcA8BhA8A3G7B2CdC4B7D9AhA5A8AhBcAbA6B8AbA9AaAbBlA9A6AbA6A8AaB8BbA6AcAaAbA6AiA",
            "7CfA5B3C7CdC4A5A7E8AbAcA8A5A9A6A5B8AbA6AhA6A8AiA8AbAiA6AbAiA9AcAaA8A9AiAbA8AkA7A4D5B3C5B3AdA4A5A3B2C1A2AaAhA9A",
            "bA8AbA9A6AhAcA8A9B6AbAiA9A5A6AhA8AhA8AcA8A6AbA9A6A5AkA4A1A2C3A5A3F4B3C1B2A1A4AhA8AcAhA9B6A8BhA9BcBbA5AbA6A8BaA",
            "bA5A8AaA6AbB6A9AiA4A2D4A5A3K1B2A1A4AhAaA8A9AhA8A9AcAhAbB8A9AcA8A9AbAcAbA6AbAiA8A5A9A6AhAaA5A9AkA4A1A2C3M1B2A1A",
            "4AkAhA6AaAcAhAiAaB6B9AcAaA9AbAhA9A6A8AaA9A5A8A6AbAcB5A6AhA4A2D3D5A3H2A1A2A1A4AhA8AhAcAaA5A8B9A5B8AcA5A8A9AiA9B",
            "cA9A5A6A8B6AbA6A8AbAiA4A2D3C5B3B5A3E2A1C4AhA6AiA6A9AaA6AcA6A5AiAaA9BhAbAbAhAcAhAiA6A5A6A8A5AcAhAbAcAkA4A2C1A4A",
            "aA3B5A3FaAbA2A1C4AaA8AcAiAbA8AhAiAbA8A6AbAaA5A9A8A6A8AcA5A8AiAbA5A8AiAhA9AbA5A8A7A2C1A9AmA5B8BcAiAaAiAkAnAlA1D",
            "4AiA5B6A5A6AiAbA9AcAbAcA9AhAbA8AbA8AcA9AaA8A6AbAcA9B8AbA5A6A4A1A2B1AlArEpBrBpBlA1D4AcAhAiA8A5AhB8AcAaA6A9A8A6A",
            "hAaA5A8AbA5A6AbA9AcA5A8AcA8AbBhA7A1A2B1A7AhA6B8A3B5A3E1D4AiA8A6BaAbA8AcA8A9A5B8AiAhAaAbB5AiA8AcA6AaA8AbAhAiAhA",
            "bAiA4A1A2C3B4D7DfA3B1D4AhA5A6AcA8AcA5A8AaA9AcAhAaAiA5A9A8AbAaA6AcAiA5A6AiA9AbB9AhAcA4A1A2B1A3BgI9A4A1A2C4AaA6A",
            "hA6AhA8BaAhAiAhAbAcB8A5A8A6BbA8B6AaA8B5A8AbAiAhA5A4B5A3AbAeAgAeBgCeCgBaAiAbAkAcA6AaAbA9AiA6A5AiB6AhA9AaAhA6BbA",
            "6A5A6BhA6AbBcA9A6A8BcA8AcAiAcA8AgBeCgCeCgBhA5B9A6BhA5A6A9A6B9A8A9A6A5AcAiBbAaAcA6A8AcAhA5B9AhA5A6AcA6E5AaAgBeC",
            "gEeAgAeAaAbAaA9BaAcA8AhAcAaAhA5AhAiA6A8A5BhAiAcAhA9A8AcAiA6CaA9AiBbA8C5BaAgBeBgFeAgAjA8AhAiA8A6A9A8A6BcAiA9A6A",
            "8AaAcA8A6A9BbA5A6AiA6A5A8A6AaA8A5A6AcA8A9A8A6AbA9AcAhAgLjA6A5AiAbA5AhB6A8AcA6A8A9A6A5AbAcAhAiAcA9AcA6B5A3A9A6B",
            "aA9A5AbAiAcAbA6C9AcAgDeAgCeBgBjAcAkAiA6A5AbB8A6A9AhAiAcA5AaA9B8AcA6A9AhA9AbA5A6AcA9A5AcAhA3AaAhA6A3AiA8A5AbAiA",
            "gBeCgCeCgAjAcA5A8AiB6A5BiA5A6A9AbA6AaAbA5AiAbA8A6AcA8AbAcA6A8AcA5A8A6A8AcAaBbB6A5BaAgBeCgCeCgAjAaA6B9AiAcA5BhA",
            "6A9AcAkA5BiAaA6BaA5A6AcA5AcAiA8A6AaAbA5AcAiBcA6BhAkAbA3AjAgAeCgCeAjBmAfA9A5A8AcAhAbAaA8A5A6A8AhCaA6A9A8A6AhA5A",
            "cAiBhAcAhB5A6B5B6AhA6A9AhA9A6AaAmAfDjCfE8A5A8AbBiAbA5AhAbA8AaA8A9AhA5B6AbA6A5A8C9A6AaAcA8A6AbAcAkAhA9A5B6AaAkA",
            "nAmAfKmAnAlA9A8A6A8A6A3A5A6CbAhAiAcAaAcA6A5A6AhA8A3A6A8A5AiAhA5A8AhB9AcAiAbAiAnCmAfKmAoAnAmAiA5A8AbA5B6C8AiB8A",
            "3AbAcAbA5A5A8A6AbAhAcAhA9BcA6A8AkA5BlAnDmAfKmAoAnBmAkAhAcA5A8AcA6B8A5BcA5A6AbA9A8A6A5AbA6A8CbA5BbA8A6BhAnAmAnB",
            "mBfDjCfDmAnDmAbAcA8A6BaAhAiA8ChAiAhAbA9AbA5B6A5AbA6A8A6A9AaA6B8AkAnAmAnCmAfKmAnDmAcAhAiAbA5C8A5A3A9AiBbAcAiA5A",
            "9AbBiAkAiA5A3AkBhAbA8AmAoAnDmAfKmAnEkA9AhB8A6A5B6AhAkAiAhA5C6BbB9AbAiA9AaAkA6BkA5A9AnCmAnAmAjDmGnBmCnAiA5A6BiA",
            "kAiA8A6B9AhA5A8AiA8A8BiAcA9A5BcA6C8AiA5A6AnBmCnMmAnClA8A5ChAiB9A6A5AaAiAhAcC"
        ].join("") },
        i: { w: 14, h: 14, p: ["B8BFCD", "AAB1BC", "A29B9B", "657F6E", "8E6673", "4A6B4E", "426345", "3F5D40", "A94D76", "694846", "464130", "3B5239", "303120", "1F1D0D"], d: [
            "dB7A3AdEcA2AcAdBdB9A8AaAdAcBdA9A8AcAdBdBaA8A9AdAcBaA8BcAdAcAcBaA8BaC9A8A4AcAdAcAaC4A8AaAcAaA9A8A4A7AdB5C4A8A3A",
            "5B4A8A5A6AbB7C5A8A4AcAbA8BaA7AbA5AbAaC8A4A3B8A9AcA7A5A7AbAaC2A0D3AbA7A6AbA6AbB5A0A1C0A1A6A7C7A6A5A3A2B0B2B5AbA",
            "6B6A5A7A2A0D2B3AbA6A7A7A6A3A1A0B1C2B6A5AbA6A5B2A0A1B2B1A3A7A5AbA"
        ].join("") }
    },
    "buyukmodel": {
        b: { w: 68, h: 68, p: ["9C888B", "786C72", "545C60", "3C5963", "096ACB", "32586C", "385661", "54524C", "38545D", "38545A", "38525B", "36525B", "365259", "374F58", "35515A", "344E57", "274F6A", "334E55", "574748", "354B55", "334D56", "334A53", "2F4951", "10477C", "2E464D", "2C424A", "5E312C", "383349", "661820", "3F161F", "1F3658", "24373E", "242848", "181326"], d: [
            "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",
            "sEqDsA2A5B6AgAwAxAwAbAcAmApBfA3BoAaA6ArAtA5BmAiAaA3AlAmAkAcB8AlA3A8A3BkAfAjAkA3B8AlA3A9AlAfAwAuAwA5A1AsEqAsAqB",
            "sAqBsA1A5AwAgA5AfAcApAvCpBmAdAoAkAlA8AdArA3AhAmAdAlA8AfAbAeAbAfA8AlAkA3A6AkAfAlAkAlA8A3AkAfAlBwAuAjA5AdAwAtAsA",
            "qDsBqBsAqBsArAwA5BwAuApAoBmAvApBmAlA3A8A3A8AeAbA8A6BhAeA8AdA3C6AcAkBeAmAkA8A6AbA3ApAbAkAfAwDrAtDxAtAqAsGqAsAxA",
            "tCrBwD3AlApAfA6AoA8AfAbAdAmAlAaA3AcAlA3AcA8A8A3BkA6A8AkAbB8DkA8A6A9A6ApAwDtCrAiAtAxBrA3A2BrAxBtFwEcBbAoA3BcAlA",
            "fBaA3AeAfA8AlBeAbA6AbAkAlA6AcAkAmAaA8AkAlAjAbA6AjAlAwFtC0C1HiA0CtCwElA6AfAhA3AbA3AfAlAeAhA3A6AfA3B8BfA6A3AbAfA",
            "6AkCaA3A6AbA3BeAwGuAtC0EuA0CgA0EtBxAuAwGmA3AfA8BmA8AlB3ClA9A3BbA6AfAlA3AfAcA6B3AcA3A8BfAwHxAtB1A0E1A5B1A0D1AxA",
            "tAxAwHjA3B8A3BeA8AmAbAkBoA8AeA6AaA3BkApA6A3AbA8A3A6BeA5AlAwBxAkApAwAxBwAtBrA1A0E2A1A0E2AtBwEfAwCdAfAlA3B8AbA8A",
            "dAfAjA3A8AfA8B8AlA3A8AbA3AjAwBvArDwAtAwAbA3AeAxBpAfAvAxAwB3A1A0CrA2A0C2ArAwArBjAwAxBvA3ApAwAxArAmA9AbA6BoAeA3A",
            "mAlA8BoAfA8A6AkAfAkA3ApAwCxAjAdBwBtArAeA6A3AoAfA6BkApBwBuB3A1A3B2ArAjArAjAaA6BcA3AoAvAoAmA3ArAtAwBrBiAvAxAwApA",
            "lAjAmAbA6AoA6A3AbA3AmAwExAaArBwBxAwA8AkA8A3B8C6AbApAlA5BoAlAaAoAvA5BlAdAaA9AcA8A6B3AfAbA6AvAtArAwAmAlAaAvAxAwC",
            "mA9AfAdAkA8A8AaA8ArAwCxAwAvArAjBrAwApA8A3AfA3AfAkA3C8BbAcAhA9A3BcA3AhA8AcAoA6A8BaA8AlBoAlA3A8ApAwBtArBiAwAxAwD",
            "fA6AbAdAmAfAbA3AjAwBpAvAdA3A6B3B8BmA6AbAdAlA8B3A6AlA6BjAkB3AaAoA3B8AfAbAeA8BdA6AeAhA6A3BoAbA6AvAfAdBoBwAxAwDoA",
            "fBoA8AmA5ArAtAwA3B6A8CbAlB8AmA6A3BfA8BaAlB6AbAkAjAbA3AlAkAlA3C9A8BeA6A3BbA3AeB6A8B9AcA8AbAoA6AbAoBwBrAcAfA6A8A",
            "8A0A5ArAsArA3AkAcA3ApAbBlAcA6C8A3AkAlA3CkA6AkC8AlAdA3AkAlA3AdAlB8AbAcA3AbA8A3A6BkAhAfApAkAaAbAfAdAkAhA6AwAtAqA",
            "6ApAlAfAlA2BeArAaA6AmBaAcAfA3AbA3AlA3A8C6AmAfA8BoA3BlAcAdAfAkAfAeAdA3B8AlA6A3AbA6A3A8AfAlAdAlAoA3AlAbA8B6AlA6A",
            "bA6AoAsArAgA0A3AfA3AoA8AcA5A6AbAfA3A8A6AaB3A8A3B6AbAkA3AkA3A6A3AkAlAoA3BlAjAlA3AaAoAhAbB8AfA6A3A8AmA8AlAkA8FlA",
            "bAmApAfAlAfAjAqApA5A1AaAlA8A6A3AjA3A6AfB6AlAmA3CkAfA3AkA6BfAbAfAeA8A3AkAmA3A6AmAfAkA3AaAkA3A8A6AdAmAeAcA6AmAkA",
            "8A6A8AfAdA8AbAmAfAkA6AmBpA8AeAmAcAdAvAmA8A8A3AkA3BbA3AeA6AfA3A8AoAlBcA8A6AfA8A3AoAdA3AoA6AaA3A6A3AmAbAlAbA8B3B",
            "6AkAfA3AcA3B8A3AeAlA3AeAaAoAkB3A8AlAmBpAbA6A3AmAoAeA8A8BmAfA6AdAjA6A8AbA3AjAfA6A8BbAdA3AaA8AfBbAfAbAmA8AmA3A6A",
            "8AmAdAbA8BbA8A3B8AfAdAhAbA8A3A8AbA6BfA3A8AfCmChA8AaApAjAmApA"
        ].join("") },
        i: { w: 14, h: 14, p: ["66564C", "444857", "324953", "32474B", "185095", "284A5E", "2E4850", "2E444C", "4F3F45", "334147", "4B3336", "482331", "273E4E", "252D44"], d: [
            "dCcA7A3A5B3A6A7A2B7AdBcA7A9A5A4B5A3A2DcA7B3A5A4D5A3A2A7A6A7B6A9A1BaAdA1A0A3A2C7B6A8AbA1C8A0A8A6A2B7AcA6AbB8AaB",
            "8AaB6A3A2A7B6AbA4B5B4A5AaA6A7A2A6A3A2AcA5A4A1A4B5AcA5A3A2A6A8A0A5AdA5A4BcAdA5A0A8A6A7A1A0AaAbB9AaAbAdAaA0A1A6A",
            "9A2AcAdBaDdAcA2A1A9A3A7A3AdAcAbCaAcAdA7A3A1A2B6AdAbA8A0B8AdAcA2CcA9AdC1DdB9A7B"
        ].join("") }
    }
};