// =====================================================================
//   SPATIAL INTERFERENCE SCREEN   v1.0   (Mappet Script)
//   Mekânsal Parazit Sistemi   -   Giriş fonksiyonu: main
//
//   Bir oyuncu tanımlı bir mekâna ayak bastığında ekranında parazitler,
//   değişik/tuhaf sesler ve kod hataları belirir. Mekâna ne kadar derine
//   girerse (merkeze yaklaştıkça) parazit o kadar şiddetlenir.
//
//   NE YAPAR?
//   * EKRAN PARAZİTİ : Kısa süreli tam ekran bozulmalar: statik, bant kayması,
//                      sahte hata terminali, "SİNYAL KAYBI" kutusu, kod yağmuru.
//   * SES            : Dijital statik çıtırtıları, uğultu, elektrik çarpması,
//                      tersine akan ses, portal uğultusu.
//   * KOD HATALARI   : Sohbette/action bar'da/başlıkta sahte hata mesajları
//                      (NullPointerException, SEGFAULT, "sinyal bütünlüğü %41" ...).
//   * TİTREME        : Kamera hafifçe sarsılır.   * BULANTI : isteğe bağlı.
//   * PARÇACIK       : Etrafta kıvılcım / portal parçacıkları.
//   * Mekâna girişte ve çıkışta özel efekt (başlık + ses + hata).
//
//   KURULUM
//   1) Mappet Dashboard > Scripts: "spatial_interference" adında yeni script aç,
//      bu dosyanın tamamını yapıştır (UTF-8).
//   2) YETKILILER listesine kendi adını yaz. "main" fonksiyonunu bir komut / item /
//      tuşa bağla: yönetim panelini açar. Panelden bölge oluştur, ayarla, test et.
//   3) (Önerilir) "baslat" fonksiyonunu "Oyuncu girişi" tetikleyicisine bağla:
//      sunucu yeniden başlasa bile sistem otomatik çalışmaya devam eder.
//   4) (İsteğe bağlı) Mappet'in kendi Bölge (Region) özelliğini kullanıyorsan:
//        bolgeGiris -> bölgenin "Giriş" tetikleyicisi
//        bolgeCikis -> bölgenin "Çıkış" tetikleyicisi
//      Bu bölgelerde REGION_VARSAYILAN ayarları uygulanır.
//
//   FONKSİYONLAR
//   main            Yönetim panelini açar (yetkililer)
//   baslat          Sistemi (döngüyü) çalıştırır; giriş tetikleyicisine bağla
//   bolgeGiris/Cikis Mappet Region tetikleyicileri için
//   siDurdur        ACİL DURDURMA: tüm efektleri keser, ekranları kapatır
//   parazitAyari    Oyuncunun kendi "hafif mod"unu açıp kapatır (ışığa duyarlılık)
//                   -> oyuncu komutuna bağlanabilir
//
//   SAĞLIK NOTU: Ekran parazitleri kısa, hızlı değişen görüntüler içerir. Işığa
//   duyarlı oyuncular için "parazitAyari" ile ekran efekti kapatılabilir; sunucu
//   genelinde HAFIF_MOD ve UI_PARAZIT ayarlarını kullanabilirsin.
// =====================================================================

// ---------------------------------------------------
//  AYARLAR
// ---------------------------------------------------
var YETKILILER = ["oyuncuadi"];         // Yönetim paneline erişenler (büyük/küçük harf fark etmez)
var UI_PARAZIT = true;              // Tam ekran parazit (UI) efekti açık mı? Kapalıysa sadece ses/kod/titreme
var HAFIF_MOD = false;              // true: ekran efektleri daha sönük ve daha yavaş
var ADIM_TICK = 4;                  // Konum kontrol sıklığı (tick). 4 = saniyede 5 kez
var MAKS_BOLGE = 40;
var LOG = true;

// Mappet Region tetikleyicileri için varsayılan ayarlar
var REGION_VARSAYILAN = {
    id: "region", ad: "Mappet Bölgesi", sid: 3, sik: 3,
    ekran: true, ses: true, kod: true, titre: true, bulanti: false, parc: true,
    giris: "SİNYAL KAYBI"
};

// Sahte hata mesajları. {n} sayı, {k} 1-9, {p} yüzde, {hex} sekizli onaltılık
var HATA_SABLONLARI = [
    "java.lang.NullPointerException: Cannot invoke \"Space.render()\" because \"sector{n}\" is null",
    "java.lang.StackOverflowError: reality.sync() -> reality.sync()",
    "SEGFAULT at 0x{hex} (spatial_buffer)",
    "KERNEL PANIC: evren senkronu kayıp (kod 0x{hex})",
    "HATA: uzay_tamponu taşması (sektör {n})",
    "CODE-MAN: sinyal bütünlüğü %{p}",
    "WARN: ghost_entity#{n} referansı yetim kaldı",
    "ERR_SIGNAL_LOST (0x{hex}) - yeniden deneniyor {k}/9",
    "Zaman damgası geriye gitti: -{n}ms",
    "reality.checksum() != expected [{hex} / {hex}]",
    "FATAL: mekan_dokusu çözümlenemedi (offset {n})",
    "ArrayIndexOutOfBoundsException: Index {n} out of bounds for length {k}",
    "WARN: render_pipeline gecikmesi {n}ms (eşik 50ms)",
    "INFO: parazit filtresi devre dışı (kanal {k})"
];

// ---------------------------------------------------
//  SABİTLER
// ---------------------------------------------------
var S = "\u00a7";

var K_VERI = "si_veri";             // Sunucu state: bölgeler + ayar
var P_NAV = "si_nav";               // Oyuncu state: panel durumu
var P_MUAF = "si_muaf";             // Oyuncu state: 1 = ekran efektlerini kapattı
var LOOP_KEY = "si_loop_id";
var HB_KEY = "si_hb";

// ---------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------
function simdi() { return new Date().getTime(); }

function kucuk(s) { return String(s).toLowerCase(); }

function sinirla(v, a, b) { return Math.max(a, Math.min(b, v)); }

function sayi(v, vars)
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

    return s.length > n ? s.substring(0, Math.max(1, n - 1)) + "…" : s;
}

function rint(a, b) { return Math.floor(a + Math.random() * (b - a + 1)); }

function rastgele(dizi) { return dizi[Math.floor(Math.random() * dizi.length)]; }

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

function argb(a, rgb) { return (Math.round(a) * 16777216 + rgb) | 0; }

function logla(metin)
{
    if (!LOG) return;

    try { mappet.getLogger().info("[SpatialInterference] " + metin); }
    catch (err) {}
}

function hataBildir(c, yer, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (satır " + err.lineNumber + ")" : "";

        c.getSubject().send(S + "c[Spatial Interference hatası @" + yer + "] " + S + "f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e2) {}

    logla("HATA @" + yer + ": " + err);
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
    var h = kucuk(kirp(ad));

    if (h === "") return null;

    var l = tumOyuncular(c);

    for (var i = 0; i < l.length; i++)
    {
        if (kucuk(l[i].getName()) === h) return l[i];
    }

    return null;
}

function yetkiliMi(p)
{
    var ad = kucuk(p.getName());

    for (var i = 0; i < YETKILILER.length; i++)
    {
        if (kucuk(YETKILILER[i]) === ad) return true;
    }

    return false;
}

function jsonOku(st, anahtar, vars)
{
    try
    {
        if (!st.has(anahtar)) return vars;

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

// Bir kez, "tick" sonra çalıştırır (tick <= 0 ise hemen)
function sonra(c, tick, fn)
{
    tick = Math.round(tick);

    if (tick <= 0)
    {
        try { fn(c); } catch (err) { logla("sonra hata: " + err); }

        return;
    }

    c.scheduleScript(tick, function (e)
    {
        try { fn(e); } catch (err) { logla("sonra hata: " + err); }
    });
}

// ---------------------------------------------------
//  VERİ: bölgeler (sunucu state'inde tek JSON)
//  Bölge: id, ad, dim, sek ("kure" | "kutu"), x, y, z, r (küre yarıçapı),
//         hx, hy, hz (kutu yarı boyutları), aktif, sid (şiddet 1-5), sik (sıklık 1-5),
//         ekran, ses, kod, titre, bulanti, parc, giris (giriş başlığı)
// ---------------------------------------------------
function veriOku(c)
{
    var v = jsonOku(c.getServer().getStates(), K_VERI, null);

    if (v === null || typeof v !== "object") v = {};

    if (!(v.zonlar instanceof Array)) v.zonlar = [];
    if (v.sayac === undefined) v.sayac = 0;
    if (v.ayar === undefined || v.ayar === null) v.ayar = {};
    if (v.ayar.hafif === undefined) v.ayar.hafif = HAFIF_MOD;
    if (v.ayar.ui === undefined) v.ayar.ui = UI_PARAZIT;

    return v;
}

function veriYaz(c, v) { c.getServer().getStates().setString(K_VERI, JSON.stringify(v)); }

function bolgeBul(v, id)
{
    for (var i = 0; i < v.zonlar.length; i++)
    {
        if (v.zonlar[i].id === id) return v.zonlar[i];
    }

    return null;
}

function bolgeOlustur(c, v, p)
{
    if (v.zonlar.length >= MAKS_BOLGE) return null;

    var pos = p.getPosition();

    v.sayac += 1;

    var z = {
        id: "z" + v.sayac,
        ad: "Bölge " + v.sayac,
        dim: Number(p.getDimension()),
        sek: "kure",
        x: Math.round(Number(pos.x)),
        y: Math.round(Number(pos.y)),
        z: Math.round(Number(pos.z)),
        r: 8, hx: 8, hy: 6, hz: 8,
        aktif: true, sid: 3, sik: 3,
        ekran: true, ses: true, kod: true, titre: true, bulanti: false, parc: true,
        giris: "SİNYAL KAYBI"
    };

    v.zonlar.push(z);

    return z;
}

// ---------------------------------------------------
//  BÖLGE ALGILAMA
//  Dönüş: -1 = dışarıda, 0..1 = içeride (1: tam merkez, 0: kenar)
// ---------------------------------------------------
function bolgeYakinlik(z, pos, dim)
{
    if (Number(dim) !== Number(z.dim)) return -1;

    var dx = Number(pos.x) - z.x;
    var dy = Number(pos.y) + 0.9 - z.y;
    var dz = Number(pos.z) - z.z;

    if (z.sek === "kutu")
    {
        var m = Math.max(Math.abs(dx) / Math.max(0.5, z.hx), Math.abs(dy) / Math.max(0.5, z.hy), Math.abs(dz) / Math.max(0.5, z.hz));

        return m <= 1 ? 1 - m : -1;
    }

    var d = Math.sqrt(dx * dx + dy * dy + dz * dz) / Math.max(0.5, z.r);

    return d <= 1 ? 1 - d : -1;
}

function siddetHesapla(z, yakin) { return sinirla(z.sid * (0.45 + 0.55 * yakin), 0.5, 5); }

// Oyuncunun içinde bulunduğu en şiddetli bölge: { z, y, L } veya null
function enIyiBolge(p, zonlar, regionVar)
{
    var pos = p.getPosition();
    var dim = Number(p.getDimension());
    var best = null;

    for (var i = 0; i < zonlar.length; i++)
    {
        var y = bolgeYakinlik(zonlar[i], pos, dim);

        if (y < 0) continue;

        var L = siddetHesapla(zonlar[i], y);

        if (best === null || L > best.L) best = { z: zonlar[i], y: y, L: L };
    }

    if (best === null && regionVar) best = { z: REGION_VARSAYILAN, y: 1, L: REGION_VARSAYILAN.sid };

    return best;
}

// ---------------------------------------------------
//  İÇERİK ÜRETİCİLER: hata satırları, bozuk metin
// ---------------------------------------------------
function hex(n)
{
    var h = "0123456789ABCDEF";
    var s = "";

    for (var i = 0; i < n; i++) s += h.charAt(Math.floor(Math.random() * 16));

    return s;
}

function sablonDoldur(t)
{
    return String(t)
        .replace(/\{n\}/g, function () { return String(rint(1, 999)); })
        .replace(/\{k\}/g, function () { return String(rint(1, 9)); })
        .replace(/\{p\}/g, function () { return String(rint(5, 95)); })
        .replace(/\{hex\}/g, function () { return hex(8); });
}

function bozukMetin(uzunluk)
{
    var k = "#@%&*<>/\\|0123456789ABCDEF";
    var s = "";

    for (var i = 0; i < uzunluk; i++) s += k.charAt(Math.floor(Math.random() * k.length));

    return s;
}

// Tohumlu (her karede aynı çıkan) üretim: UI terminali kareden kareye tutarlı kalsın diye
function sablonDoldurR(t, r)
{
    var h = "0123456789ABCDEF";

    return String(t)
        .replace(/\{n\}/g, function () { return String(1 + Math.floor(r() * 999)); })
        .replace(/\{k\}/g, function () { return String(1 + Math.floor(r() * 9)); })
        .replace(/\{p\}/g, function () { return String(5 + Math.floor(r() * 90)); })
        .replace(/\{hex\}/g, function ()
        {
            var o = "";

            for (var i = 0; i < 8; i++) o += h.charAt(Math.floor(r() * 16));

            return o;
        });
}

function bozukMetinR(r, uzunluk)
{
    var k = "#@%&*<>/\\|0123456789ABCDEF";
    var s = "";

    for (var i = 0; i < uzunluk; i++) s += k.charAt(Math.floor(r() * k.length));

    return s;
}

// UI terminali için satırlar: { t: metin, renk: RGB }
function kodSatirlariR(r, n)
{
    var l = [];

    for (var i = 0; i < n; i++)
    {
        var t = sablonDoldurR(HATA_SABLONLARI[Math.floor(r() * HATA_SABLONLARI.length)], r);
        var renk = 0xFF5555;

        if (t.indexOf("WARN") === 0) renk = 0xFFD34E;
        else if (t.indexOf("INFO") === 0 || t.indexOf("CODE-MAN") === 0) renk = 0x55FF99;

        if (r() < 0.15) t = bozukMetinR(r, 12 + Math.floor(r() * 18));

        l.push({ t: kisalt(t, 58), renk: renk });
    }

    return l;
}

// ---------------------------------------------------
//  OYUNCU-ÖZEL EFEKTLER (sadece o oyuncuya gider)
// ---------------------------------------------------
function yakinNokta(p, yaricap)
{
    var pos = p.getPosition();

    return {
        x: Number(pos.x) + (Math.random() - 0.5) * 2 * yaricap,
        y: Number(pos.y) + 0.5 + Math.random() * 1.5,
        z: Number(pos.z) + (Math.random() - 0.5) * 2 * yaricap
    };
}

function sesCal(p, id, vol, pitch, yaricap)
{
    try
    {
        var n = yakinNokta(p, yaricap === undefined ? 1.5 : yaricap);

        p.playSound(id, n.x, n.y, n.z, vol, pitch);
    }
    catch (err) {}
}

// Çeşitli tuhaf ses desenleri
function sesParazit(c, p, L, guclu)
{
    var ad = String(p.getName());
    var tur = rastgele(L >= 3 ? ["statik", "vizilti", "zap", "portal", "ters", "fisilti"] : ["statik", "vizilti", "zap", "ters"]);
    var vol = sinirla(0.25 + L * 0.12, 0.2, 0.9);
    var i;

    function cal(tick, id, v, pitch)
    {
        sonra(c, tick, function (e)
        {
            var pp = oyuncuBul(e, ad);

            if (pp !== null) sesCal(pp, id, v, pitch);
        });
    }

    if (tur === "statik")
    {
        var n = 5 + Math.round(L * 2);

        for (i = 0; i < n; i++) cal(rint(0, 7), "minecraft:block.note.snare", vol * 0.7, 1.5 + Math.random() * 0.5);
    }
    else if (tur === "vizilti")
    {
        cal(0, "minecraft:block.note.bass", vol * 1.4, 0.5);
        cal(3, "minecraft:block.note.bass", vol * 1.2, 0.6);
        cal(5, "minecraft:block.redstone_torch.burnout", vol, 0.8);
    }
    else if (tur === "zap")
    {
        cal(0, "minecraft:entity.guardian.attack", vol * 0.7, 1.6 + Math.random() * 0.4);

        for (i = 0; i < 4; i++) cal(rint(1, 6), "minecraft:ui.button.click", vol, 1.2 + Math.random() * 0.8);
    }
    else if (tur === "portal")
    {
        cal(0, "minecraft:block.portal.ambient", vol * 1.3, 0.5);
        cal(8, "minecraft:block.portal.ambient", vol, 0.7);
    }
    else if (tur === "ters")
    {
        for (i = 0; i < 5; i++) cal(i * 2, "minecraft:entity.experience_orb.pickup", vol * 0.8, 1.6 - i * 0.22);
    }
    else
    {
        cal(0, "minecraft:ambient.cave", vol * 1.3, 0.7 + Math.random() * 0.4);
        cal(6, "minecraft:block.note.snare", vol * 0.6, 0.6);
    }

    if (guclu === true) cal(10, "minecraft:entity.elder_guardian.curse", 0.45, 1.4);
}

// Sohbet / action bar / başlık: sahte kod hataları
function kodMesaji(c, p, L, guclu)
{
    var ad = String(p.getName());
    var n = L >= 4 ? 3 : (L >= 2.5 ? 2 : 1);
    var i;

    for (i = 0; i < n; i++)
    {
        sonra(c, i * 3, function (e)
        {
            var pp = oyuncuBul(e, ad);

            if (pp === null) return;

            var t = sablonDoldur(rastgele(HATA_SABLONLARI));
            var uyari = (t.indexOf("WARN") === 0 || t.indexOf("INFO") === 0);

            try
            {
                if (Math.random() < 0.35 && L >= 2) t = t.substring(0, rint(10, Math.max(11, t.length - 4))) + S + "k" + bozukMetin(rint(3, 8)) + S + "r" + (uyari ? S + "e" : S + "c");

                pp.send(S + "8[" + (uyari ? S + "6WARN" : S + "4ERR") + S + "8] " + (uyari ? S + "e" : S + "c") + t);
            }
            catch (err) {}
        });
    }

    // action bar titremesi
    for (i = 0; i < 3; i++)
    {
        sonra(c, 2 + i * 3, function (e)
        {
            var pp = oyuncuBul(e, ad);

            if (pp === null) return;

            try { pp.sendActionBar(S + "c" + S + "k|" + S + "r" + S + "c SİNYAL BOZUK  " + S + "8" + bozukMetin(rint(6, 14)) + S + "c  " + S + "k|"); }
            catch (err) {}
        });
    }

    if (guclu === true || L >= 4.2)
    {
        sonra(c, 4, function (e)
        {
            var pp = oyuncuBul(e, ad);

            if (pp === null) return;

            try
            {
                pp.sendTitleDurations(0, 8, 6);
                pp.sendSubtitle(S + "7" + sablonDoldur("0x{hex}"));
                pp.sendTitle(S + "4" + S + "k|||" + S + "r " + S + "c" + S + "lHATA " + S + "4" + S + "k|||");
            }
            catch (err) {}
        });
    }
}

// Kamera titremesi
function titreme(c, p, L)
{
    var ad = String(p.getName());
    var adim = 4 + Math.round(L * 2);
    var amp = 0.5 + L * 0.45;

    function dur(i)
    {
        if (i >= adim) return;

        var pp = oyuncuBul(c, ad);

        if (pp === null) return;

        try
        {
            pp.setRotations(
                Number(pp.getPitch()) + (Math.random() - 0.5) * amp,
                Number(pp.getYaw()) + (Math.random() - 0.5) * amp * 1.4,
                Number(pp.getYawHead()) + (Math.random() - 0.5) * amp * 1.4
            );
        }
        catch (err) {}

        sonra(c, 1, function () { dur(i + 1); });
    }

    dur(0);
}

function bulanti(p, saniye)
{
    try
    {
        var pt = mappet.getPotion("nausea");

        if (pt) p.applyPotion(pt, Math.round(saniye * 20), 0, false);
    }
    catch (err) {}
}

function parcacikPatlat(p, L)
{
    try
    {
        var dunya = p.getWorld();
        var n = 2 + Math.round(L * 2);
        var tipler = ["crit", "portal", "smoke"];

        for (var i = 0; i < 3; i++)
        {
            var tip = mappet.getParticleType(rastgele(tipler));
            var pt = yakinNokta(p, 2);

            if (tip !== null && tip !== undefined) dunya.spawnParticles(p, tip, true, pt.x, pt.y, pt.z, n, 0.2, 0.3, 0.2, 0.3);
        }
    }
    catch (err) {}
}

// ---------------------------------------------------
//  GİRİŞ / ÇIKIŞ
// ---------------------------------------------------
function muafMi(p)
{
    try { return Number(p.getStates().getNumber(P_MUAF)) === 1; }
    catch (err) { return false; }
}

function girisEfekti(c, p, best, ayar)
{
    var z = best.z;
    var L = Math.max(best.L, 3);

    try
    {
        p.sendTitleDurations(4, 28, 10);
        p.sendSubtitle(S + "7SPATIAL INTERFERENCE" + S + "8  •  " + S + "c" + kisalt(z.ad, 22));
        p.sendTitle(S + "b" + S + "l" + (z.giris !== "" ? z.giris : "PARAZİT ALGILANDI"));
    }
    catch (err) {}

    if (z.ses) sesParazit(c, p, L, true);
    if (z.kod) kodMesaji(c, p, L, true);
    if (z.titre && !muafMi(p)) titreme(c, p, L);
    if (z.bulanti) bulanti(p, 4 + L);
    if (z.parc) parcacikPatlat(p, L);
    if (z.ekran && ayar.ui && !muafMi(p)) ekranParazit(c, p, L, ayar.hafif, false);

    logla(p.getName() + " girdi: " + z.ad);
}

function cikisEfekti(c, p, zid)
{
    try
    {
        p.sendActionBar(S + "a✔ SİNYAL YENİDEN BAĞLANDI");

        var pos = p.getPosition();

        p.playSound("minecraft:block.note.pling", Number(pos.x), Number(pos.y), Number(pos.z), 0.5, 1.6);
    }
    catch (err) {}

    logla(p.getName() + " çıktı: " + zid);
}

// ---------------------------------------------------
//  ZAMANLAYICILAR (bellekte; sunucu yeniden başlayınca sıfırlanır)
// ---------------------------------------------------
function aralikSn(L, sik, yavas, hizli)
{
    var t = sinirla((L - 0.5) / 4.5, 0, 1);
    var taban = yavas + (hizli - yavas) * t;
    var f = (6 - sinirla(sik, 1, 5)) / 3;

    return [Math.max(0.4, taban * f * 0.7), Math.max(0.8, taban * f * 1.3)];
}

// Zamanı gelmişse true döner ve bir sonraki zamanı kurar
function vakit(ad, tur, simdiMs, aralik)
{
    var k = "si_t_" + ad + "_" + tur;
    var n = Number(mappet.get(k));
    var sonraki = simdiMs + (aralik[0] + Math.random() * (aralik[1] - aralik[0])) * 1000;

    if (isNaN(n) || n === 0)
    {
        mappet.set(k, String(sonraki));

        return false;
    }

    if (simdiMs < n) return false;

    mappet.set(k, String(sonraki));

    return true;
}

function zamanlayicilariSifirla(ad)
{
    var turler = ["ekran", "ses", "kod", "titre", "parc", "bul"];

    for (var i = 0; i < turler.length; i++) mappet.set("si_t_" + ad + "_" + turler[i], "0");
}

function icerdeOku(ad)
{
    var s = String(mappet.get("si_in_" + ad));

    return (s === "null" || s === "undefined") ? "" : s;
}

function oyuncuIsle(c, p, zonlar, simdiMs, ayar)
{
    var ad = String(p.getName());
    var regionVar = (String(mappet.get("si_reg_" + ad)) === "1");
    var best = enIyiBolge(p, zonlar, regionVar);
    var onceki = icerdeOku(ad);

    if (best === null)
    {
        if (onceki !== "")
        {
            mappet.set("si_in_" + ad, "");
            cikisEfekti(c, p, onceki);
        }

        return false;
    }

    var z = best.z;

    if (onceki !== z.id)
    {
        mappet.set("si_in_" + ad, z.id);
        zamanlayicilariSifirla(ad);
        girisEfekti(c, p, best, ayar);

        return true;
    }

    var L = best.L;
    var muaf = muafMi(p);

    if (z.ekran && ayar.ui && !muaf && vakit(ad, "ekran", simdiMs, aralikSn(L, z.sik, 16, 4))) ekranParazit(c, p, L, ayar.hafif, false);
    if (z.ses && vakit(ad, "ses", simdiMs, aralikSn(L, z.sik, 9, 1.6))) sesParazit(c, p, L, false);
    if (z.kod && vakit(ad, "kod", simdiMs, aralikSn(L, z.sik, 20, 5))) kodMesaji(c, p, L, false);
    if (z.titre && !muaf && L >= 1.5 && vakit(ad, "titre", simdiMs, aralikSn(L, z.sik, 24, 7))) titreme(c, p, L);
    if (z.parc && vakit(ad, "parc", simdiMs, aralikSn(L, z.sik, 1.2, 0.25))) parcacikPatlat(p, L);
    if (z.bulanti && L >= 2.5 && vakit(ad, "bul", simdiMs, aralikSn(L, z.sik, 45, 18))) bulanti(p, 5);

    return true;
}

// ---------------------------------------------------
//  ANA DÖNGÜ
// ---------------------------------------------------
function ensureLoop(c)
{
    var now = simdi();
    var hb = Number(mappet.get(HB_KEY));

    if (!isNaN(hb) && hb > 0 && now - hb < 3000) return;

    var id = Number(mappet.get(LOOP_KEY));

    if (isNaN(id)) id = 0;

    id++;

    mappet.set(LOOP_KEY, String(id));
    mappet.set(HB_KEY, String(now));
    c.setValue("siid", id);
    c.scheduleScript("siLoop", ADIM_TICK);
}

function dongaCalisiyor()
{
    var hb = Number(mappet.get(HB_KEY));

    return !isNaN(hb) && hb > 0 && simdi() - hb < 3000;
}

function siLoop(c)
{
    if (Number(c.getValue("siid")) !== Number(mappet.get(LOOP_KEY))) return;

    var next = ADIM_TICK;
    var devam = true;

    try
    {
        var now = simdi();

        mappet.set(HB_KEY, String(now));

        var veri = veriOku(c);
        var zonlar = [];
        var i;

        for (i = 0; i < veri.zonlar.length; i++)
        {
            if (veri.zonlar[i].aktif) zonlar.push(veri.zonlar[i]);
        }

        var players = tumOyuncular(c);
        var biriIcerde = false;
        var regionVar = false;

        for (i = 0; i < players.length; i++)
        {
            try
            {
                if (String(mappet.get("si_reg_" + String(players[i].getName()))) === "1") regionVar = true;

                if (oyuncuIsle(c, players[i], zonlar, now, veri.ayar)) biriIcerde = true;
            }
            catch (perr)
            {
                logla("oyuncuIsle hata: " + perr);
            }
        }

        // Yapacak iş kalmadıysa döngüyü uyut (yeni bölge / giriş gelince yeniden başlar)
        devam = (zonlar.length > 0 || regionVar || biriIcerde);
    }
    catch (err)
    {
        logla("siLoop hata: " + err);
        next = 20;
    }

    if (!devam)
    {
        mappet.set(HB_KEY, "0");

        return;
    }

    try { c.scheduleScript("siLoop", next); }
    catch (e2) {}
}

// ---------------------------------------------------
//  EKRAN PARAZİTİ (tam ekran UI kareleri)
//  Kısa serpiştirilmiş kareler halinde açılır, hemen kapanır. ESC her zaman çalışır.
//  Kapatma güvenceye alınmıştır; en kötü ihtimalle birkaç tick içinde ekran kapanır.
// ---------------------------------------------------
function tamGrafik(ui)
{
    var g = ui.graphics();

    g.rx(0).ry(0).rw(1).rh(1);

    return g;
}

function parazitKare(ui, tur, i, n, tohum, L, hafif)
{
    var r = rng(tohum + i * 977);
    var a = hafif ? 0.6 : 1;
    var renkler = [0x00F5FF, 0xFF2BD6, 0xB8C4D0, 0x3BFF8A, 0xFF3B3B];
    var k, g, l;

    // hafif karartı + tarama çizgileri
    tamGrafik(ui).rect(argb(0x34 * a, 0x000000));

    if (!hafif || i % 2 === 0)
    {
        var sc = tamGrafik(ui);

        for (k = 0; k < 600; k += 4) sc.rect(0, k, 2400, 1, argb(0x26 * a, 0x000000));
    }

    if (tur === "statik")
    {
        var adet = 24 + Math.round(L * 6);

        for (k = 0; k < adet; k++)
        {
            g = ui.graphics();
            g.rx(r()).ry(r()).wh(6 + Math.floor(r() * 54), 1 + Math.floor(r() * 4));
            g.rect(argb((0x50 + Math.floor(r() * 0x60)) * a, renkler[Math.floor(r() * renkler.length)]));
        }
    }
    else if (tur === "bant")
    {
        var bant = 3 + Math.round(L);

        for (k = 0; k < bant; k++)
        {
            g = ui.graphics();
            g.rx(0).ry(r()).rw(1).h(2 + Math.floor(r() * 12));
            g.rect(argb((0x40 + Math.floor(r() * 0x50)) * a, renkler[Math.floor(r() * 3)]));
        }

        g = ui.graphics();
        g.rx(r() * 0.3).ry(r()).rw(0.5 + r() * 0.4).h(10 + Math.floor(r() * 20));
        g.rect(argb(0x30 * a, 0x00F5FF));
    }
    else if (tur === "terminal")
    {
        var sayiSatir = Math.min(9, 3 + i * 2 + Math.round(L));
        var satirlar = kodSatirlariR(rng(tohum), sayiSatir);
        var pw = 310, ph = 16 + sayiSatir * 11;

        g = ui.graphics();
        g.rx(0.03).ry(0.06).wh(pw, ph);
        g.rect(argb(0xDC * a, 0x02060A));
        g.rect(0, 0, pw, 1, argb(0xFF, 0x00F5FF));
        g.rect(0, ph - 1, pw, 1, argb(0xFF, 0x00F5FF));
        g.rect(0, 0, 1, ph, argb(0xFF, 0x00F5FF));
        g.rect(pw - 1, 0, 1, ph, argb(0xFF, 0x00F5FF));

        l = ui.label("SPATIAL_INTERFERENCE.exe  -  stderr");
        l.rx(0.03, 5).ry(0.06, 3).wh(pw - 8, 10);
        l.color(0x00F5FF);

        for (k = 0; k < satirlar.length; k++)
        {
            l = ui.label(satirlar[k].t);
            l.rx(0.03, 5).ry(0.06, 15 + k * 11).wh(pw - 8, 10);
            l.color(satirlar[k].renk);
        }
    }
    else if (tur === "sinyal")
    {
        var kirmizi = (i % 2 === 0) ? 0xFF3B3B : 0x7A1A1A;

        g = ui.graphics();
        g.rx(0.5).ry(0.5).wh(220, 52).anchor(0.5);
        g.rect(argb(0xE6 * a, 0x000000));
        g.rect(0, 0, 220, 1, argb(0xFF, kirmizi));
        g.rect(0, 51, 220, 1, argb(0xFF, kirmizi));
        g.rect(0, 0, 1, 52, argb(0xFF, kirmizi));
        g.rect(219, 0, 1, 52, argb(0xFF, kirmizi));

        l = ui.label(i % 2 === 0 ? "SİNYAL KAYBI" : "NO SIGNAL");
        l.rx(0.5).ry(0.5, -10).wh(220, 12).anchor(0.5);
        l.labelAnchor(0.5);
        l.color(0xFF4444);

        l = ui.label("ERR_0x" + sablonDoldurR("{hex}", r));
        l.rx(0.5).ry(0.5, 8).wh(220, 10).anchor(0.5);
        l.labelAnchor(0.5);
        l.color(0x8A8A8A);

        for (k = 0; k < 8; k++)
        {
            g = ui.graphics();
            g.rx(r()).ry(r()).wh(10 + Math.floor(r() * 40), 1 + Math.floor(r() * 3));
            g.rect(argb(0x70 * a, renkler[Math.floor(r() * renkler.length)]));
        }
    }
    else
    {
        var sutun = 10 + Math.round(L * 2);
        var harf = "01ABCDEF#@%&*<>/|";

        for (k = 0; k < sutun; k++)
        {
            var uzun = 6 + Math.floor(r() * 8);
            var metin = "";

            for (var j = 0; j < uzun; j++) metin += harf.charAt(Math.floor(r() * harf.length)) + (j < uzun - 1 ? "\n" : "");

            var t = ui.text(metin);

            t.rx(k / sutun + r() * 0.02).ry(r() * 0.35).wh(10, uzun * 9);
            t.color(0x2BFF7A, false);
        }
    }
}

// Boş işleyici (parazit ekranında düğme yok)
function siEkranHandler(c) {}

// Hedef oyuncuda kısa bir parazit ekranı oynatır.
// geriPanel: true ise (test) bitince yönetim paneli geri açılır.
function ekranParazit(c, p, L, hafif, geriPanel)
{
    var ad = String(p.getName());
    var simdiMs = simdi();
    var until = Number(mappet.get("si_ui_" + ad));

    if (!isNaN(until) && until > simdiMs) return;

    // Başka bir UI açıksa (panel vb.) dokunma. Test için istisna.
    if (geriPanel !== true)
    {
        try
        {
            var cx = p.getUIContext();

            if (cx !== null && cx !== undefined && !cx.isClosed()) return;
        }
        catch (err) {}
    }

    var tur = rastgele(["statik", "bant", "terminal", "sinyal", "kod"]);
    var kareTick = hafif ? 3 : 2;
    var n = 2 + Math.floor(L / 2);
    var no = (Number(mappet.get("si_uino_" + ad)) || 0) + 1;
    var tohum = rint(1, 1000000);

    mappet.set("si_uino_" + ad, String(no));
    mappet.set("si_ui_" + ad, String(simdiMs + (n + 1) * kareTick * 50 + 300));

    function kapat()
    {
        var pp = oyuncuBul(c, ad);

        if (pp === null || Number(mappet.get("si_uino_" + ad)) !== no) return;

        try { pp.closeUI(); } catch (e1) {}

        mappet.set("si_ui_" + ad, "0");

        if (geriPanel === true) panelAc(c);
    }

    function kare(i)
    {
        var pp = oyuncuBul(c, ad);

        if (pp === null || Number(mappet.get("si_uino_" + ad)) !== no) return;

        var ui = mappet.createUI(c, "siEkranHandler").paused(false);

        parazitKare(ui, tur, i, n, tohum, L, hafif);
        pp.openUI(ui);

        if (i + 1 < n) sonra(c, kareTick, function () { kare(i + 1); });
        else sonra(c, kareTick, kapat);
    }

    kare(0);

    // Yedek kapatıcı: hiçbir durumda ekran açık kalmasın
    sonra(c, (n + 3) * kareTick + 6, function ()
    {
        var pp = oyuncuBul(c, ad);

        if (pp === null || Number(mappet.get("si_uino_" + ad)) !== no || Number(mappet.get("si_ui_" + ad)) === 0) return;

        try { pp.closeUI(); } catch (e2) {}

        mappet.set("si_ui_" + ad, "0");

        if (geriPanel === true) panelAc(c);
    });
}

// ---------------------------------------------------
//  YÖNETİM PANELİ - altyapı
// ---------------------------------------------------
var W = 440;
var H = 264;
var MARJ = 16;
var CYAN = argb(0xFF, 0x00F5FF);
var MAGENTA = argb(0xFF, 0xFF2BD6);
var ZEMIN_A = argb(0xF4, 0x05080D);
var ZEMIN_B = argb(0xF4, 0x010204);

function navVars() { return { sel: "", pg: 0, onay: "", mesaj: "", v: {} }; }

function navOku(p)
{
    var v = navVars();
    var o = jsonOku(p.getStates(), P_NAV, null);

    if (o === null || typeof o !== "object") return v;

    for (var k in v)
    {
        if (o[k] === undefined || o[k] === null) o[k] = v[k];
    }

    return o;
}

function navYaz(p, nav) { p.getStates().setString(P_NAV, JSON.stringify(nav)); }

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

function metin(ui, icerik, x, y, w, h, renk)
{
    var t = ui.text(icerik);

    yer(t, x, y, w, h);
    t.color(renk === undefined ? 0xA7B3C2 : renk, false);

    return t;
}

function dugme(ui, id, yazi, x, y, w, h, arka, ipucu)
{
    var b = ui.button(yazi).id(id);

    yer(b, x, y, w, h);
    b.background(arka);

    if (ipucu) b.tooltip(ipucu, 0);

    return b;
}

function girdi(X, id, x, y, w, h, maks)
{
    var d = X.nav.v[id];
    var tb = X.ui.textbox(d === undefined ? "" : String(d), maks || 40).id(id);

    tb.updateDelay(100);
    yer(tb, x, y, w, h);

    return tb;
}

function tpad(X, id, x, y, w, h, min, max, tam, vars)
{
    var d = X.nav.v[id];
    var t = X.ui.trackpad(sayi(d, vars)).id(id);

    if (tam) t.limit(min, max, true);
    else t.limit(min, max);

    t.updateDelay(100);
    t.amplitudes(Math.max(0.05, (max - min) / 160));
    t.increment(tam ? 1 : 0.5);
    yer(t, x, y, w, h);

    return t;
}

function anahtar(X, id, yazi, x, y, w, h, ipucu)
{
    var t = X.ui.toggle(yazi, X.nav.v[id] === true).id(id);

    yer(t, x, y, w, h);

    if (ipucu) t.tooltip(ipucu, 0);

    return t;
}

// Piksel yazı tipi (5x7)
var HARFLER = {
    "S": ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
    "P": ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
    "A": ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
    "T": ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
    "I": ["01110", "00100", "00100", "00100", "00100", "00100", "01110"],
    "L": ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
    "N": ["10001", "11001", "10101", "10101", "10011", "10001", "10001"],
    "E": ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
    "R": ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
    "F": ["11111", "10000", "10000", "11110", "10000", "10000", "10000"],
    "C": ["01111", "10000", "10000", "10000", "10000", "10000", "01111"]
};

function pikselYazi(g, yazi, x, y, s, renk)
{
    var cx = x;

    for (var i = 0; i < yazi.length; i++)
    {
        var gl = HARFLER[yazi.charAt(i)];

        if (gl === undefined)
        {
            cx += 4 * s;
            continue;
        }

        for (var r = 0; r < 7; r++)
        {
            var c0 = 0;

            while (c0 < 5)
            {
                if (gl[r].charAt(c0) !== "1")
                {
                    c0++;
                    continue;
                }

                var c1 = c0;

                while (c1 < 5 && gl[r].charAt(c1) === "1") c1++;

                g.rect(cx + c0 * s, y + r * s, (c1 - c0) * s, s, renk);
                c0 = c1;
            }
        }

        cx += 6 * s;
    }
}

function dimAdi(d)
{
    d = Number(d);

    if (d === 0) return "Ana Dünya";
    if (d === -1) return "Nether";
    if (d === 1) return "End";

    return "Boyut " + d;
}

function icerdekiSayisi(c)
{
    var n = 0;
    var l = tumOyuncular(c);

    for (var i = 0; i < l.length; i++)
    {
        if (icerdeOku(String(l[i].getName())) !== "") n++;
    }

    return n;
}

// Çerçeve, başlık, tarama çizgileri
function kabuk(X)
{
    var ui = X.ui;
    var m = MARJ;
    var g = ui.graphics();
    var i;

    yer(g, -m, -m, W + 2 * m, H + 2 * m);

    g.shadow(m, m, W, H, argb(0x66, 0x00F5FF), argb(0, 0x00F5FF), m);
    g.shadow(m, m, W, H, argb(0x44, 0xFF2BD6), argb(0, 0xFF2BD6), 6);
    g.gradient(m, m, W, H, ZEMIN_A, ZEMIN_B);

    // çerçeve
    g.rect(m, m, W, 1, CYAN);
    g.rect(m, m + H - 1, W, 1, CYAN);
    g.rect(m, m, 1, H, CYAN);
    g.rect(m + W - 1, m, 1, H, CYAN);
    g.rect(m + 3, m + 3, W - 6, 1, argb(0x55, 0xFF2BD6));
    g.rect(m + 3, m + H - 4, W - 6, 1, argb(0x55, 0xFF2BD6));

    // köşe işaretleri
    var kose = [[m, m], [m + W - 10, m], [m, m + H - 10], [m + W - 10, m + H - 10]];

    for (i = 0; i < 4; i++)
    {
        g.rect(kose[i][0], kose[i][1], 10, 2, MAGENTA);
        g.rect(kose[i][0], kose[i][1], 2, 10, MAGENTA);
    }

    // başlık şeridi
    g.gradient(m + 4, m + 4, W - 8, 30, argb(0xFF, 0x0B1A26), argb(0xFF, 0x050A10));
    g.rect(m + 4, m + 34, W - 8, 1, CYAN);

    // bozuk bantlar (sabit tohum: her seferinde aynı)
    var r = rng(4242);

    for (i = 0; i < 10; i++)
    {
        g.rect(m + 8 + Math.floor(r() * (W - 60)), m + 6 + Math.floor(r() * 24), 8 + Math.floor(r() * 40), 1 + Math.floor(r() * 2), argb(0x44, i % 2 === 0 ? 0x00F5FF : 0xFF2BD6));
    }

    // kromatik sapmalı başlık
    var bas = "SPATIAL INTERFERENCE";

    pikselYazi(g, bas, m + 11, m + 9, 2, argb(0xFF, 0xFF2BD6));
    pikselYazi(g, bas, m + 13, m + 9, 2, argb(0xFF, 0x00F5FF));
    pikselYazi(g, bas, m + 12, m + 9, 2, argb(0xFF, 0xFFFFFF));
    g.text("SCREEN", m + 258, m + 17, argb(0xFF, 0x00F5FF));

    // tarama çizgileri (gövde)
    for (i = m + 38; i < m + H - 6; i += 3) g.rect(m + 5, i, W - 10, 1, argb(0x0C, 0xFFFFFF));

    // sağ üst: durum
    var calisiyor = dongaCalisiyor();
    var aktifBolge = 0;

    for (i = 0; i < X.veri.zonlar.length; i++)
    {
        if (X.veri.zonlar[i].aktif) aktifBolge++;
    }

    etiket(ui, null, (calisiyor ? S + "a● ÇALIŞIYOR" : S + "c○ UYKUDA") + S + "8  •  " + S + "7Aktif bölge: " + S + "f" + aktifBolge + S + "8  •  " + S + "7İçeride: " + S + "e" + icerdekiSayisi(X.c), 262, 8, 172, 12, 0xFFFFFF, 1);
    dugme(ui, "b_kapat", "×", 410, 21, 22, 12, argb(0xFF, 0x4A1A24), "Paneli kapat").enabled(true);
}

// ---------------------------------------------------
//  YÖNETİM PANELİ - form <-> bölge
// ---------------------------------------------------
function bolgedenForm(z, nav)
{
    var v = nav.v;

    v._z = z.id;
    v.i_ad = z.ad;
    v.g_aktif = z.aktif === true;
    v.t_r = z.r;
    v.t_hx = z.hx;
    v.t_hy = z.hy;
    v.t_hz = z.hz;
    v.t_sid = z.sid;
    v.t_sik = z.sik;
    v.g_ekran = z.ekran === true;
    v.g_ses = z.ses === true;
    v.g_kod = z.kod === true;
    v.g_titre = z.titre === true;
    v.g_bulanti = z.bulanti === true;
    v.g_parc = z.parc === true;
    v.i_giris = z.giris;
}

function formdanBolge(z, v)
{
    var ad = kirp(String(v.i_ad === undefined ? z.ad : v.i_ad));

    z.ad = ad !== "" ? ad.substring(0, 24) : z.ad;
    z.aktif = v.g_aktif === true;
    z.r = sinirla(Math.round(sayi(v.t_r, z.r)), 1, 200);
    z.hx = sinirla(Math.round(sayi(v.t_hx, z.hx)), 1, 200);
    z.hy = sinirla(Math.round(sayi(v.t_hy, z.hy)), 1, 100);
    z.hz = sinirla(Math.round(sayi(v.t_hz, z.hz)), 1, 200);
    z.sid = sinirla(Math.round(sayi(v.t_sid, z.sid)), 1, 5);
    z.sik = sinirla(Math.round(sayi(v.t_sik, z.sik)), 1, 5);
    z.ekran = v.g_ekran === true;
    z.ses = v.g_ses === true;
    z.kod = v.g_kod === true;
    z.titre = v.g_titre === true;
    z.bulanti = v.g_bulanti === true;
    z.parc = v.g_parc === true;
    z.giris = String(v.i_giris === undefined ? z.giris : v.i_giris).substring(0, 28);
}

// Arayüzdeki tüm giriş değerlerini nav.v içine alır (i_ metin, t_ sayı, g_ anahtar)
function topla(nav, data)
{
    var it = data.keys().iterator();

    while (it.hasNext())
    {
        var k = String(it.next());
        var on = k.substring(0, 2);

        if (on === "i_") nav.v[k] = String(data.getString(k));
        else if (on === "t_") nav.v[k] = Number(data.getDouble(k));
        else if (on === "g_") nav.v[k] = (data.getBoolean(k) === true);
    }
}

// ---------------------------------------------------
//  YÖNETİM PANELİ - sayfa
// ---------------------------------------------------
function panelAc(c)
{
    var p = c.getSubject();
    var nav = navOku(p);
    var veri = veriOku(c);
    var X = { c: c, p: p, nav: nav, veri: veri };
    var ui = mappet.createUI(c, "panelHandler").background().paused(false);
    var i;

    X.ui = ui;

    var z = bolgeBul(veri, nav.sel);

    if (z === null && veri.zonlar.length > 0) z = veri.zonlar[0];
    if (z !== null && nav.v._z !== z.id) bolgedenForm(z, nav);

    nav.sel = z !== null ? z.id : "";

    kabuk(X);

    var g = ui.graphics();

    yer(g, 0, 0, W, H);

    // ---- sol: bölge listesi ----
    g.rect(8, 40, 144, 174, argb(0x66, 0x000000));
    g.rect(8, 40, 144, 1, argb(0x88, 0x00F5FF));
    etiket(ui, null, S + "b" + S + "lBÖLGELER " + S + "8(" + veri.zonlar.length + "/" + MAKS_BOLGE + ")", 12, 42, 136, 10, 0xFFFFFF, 0);

    var sayfaBoyut = 8;
    var toplamSayfa = Math.max(1, Math.ceil(veri.zonlar.length / sayfaBoyut));

    nav.pg = sinirla(nav.pg, 0, toplamSayfa - 1);

    for (i = 0; i < sayfaBoyut; i++)
    {
        var idx = nav.pg * sayfaBoyut + i;

        if (idx >= veri.zonlar.length) break;

        var zz = veri.zonlar[idx];
        var secili = (z !== null && zz.id === z.id);
        var ry = 54 + i * 18;

        dugme(ui, "b_z" + i, "", 10, ry, 140, 16, secili ? argb(0xFF, 0x0B3A4A) : argb(0xFF, 0x0B1420));
        etiket(ui, null, (zz.aktif ? S + "a● " : S + "c○ ") + (secili ? S + "f" + S + "l" : S + "f") + kisalt(zz.ad, 15) + S + "8 " + (zz.sek === "kutu" ? "kutu" : "küre"), 14, ry, 134, 16, 0xFFFFFF, 0);
    }

    if (toplamSayfa > 1)
    {
        var o = dugme(ui, "b_onc", "◄", 10, 198, 24, 14, argb(0xFF, 0x0B1420));
        var s = dugme(ui, "b_snr", "►", 126, 198, 24, 14, argb(0xFF, 0x0B1420));

        o.enabled(nav.pg > 0);
        s.enabled(nav.pg < toplamSayfa - 1);
        etiket(ui, null, S + "7" + (nav.pg + 1) + "/" + toplamSayfa, 36, 198, 88, 14, 0xFFFFFF, 0.5);
    }

    dugme(ui, "b_yeni", S + "b+ Yeni Bölge (Buradan)", 8, 218, 144, 18, argb(0xFF, 0x0B5A4A), "Bulunduğun konumda yeni bir parazit bölgesi oluşturur");

    // ---- sağ: form ----
    g.rect(158, 40, 274, 196, argb(0x44, 0x000000));
    g.rect(158, 40, 274, 1, argb(0x88, 0xFF2BD6));

    if (z === null)
    {
        etiket(ui, null, S + "7Henüz bölge yok.", 164, 70, 262, 12, 0xFFFFFF, 0);
        metin(ui, S + "8Bir mekânın içinde dururken soldaki '+ Yeni Bölge' düğmesine bas. Bölge bulunduğun konumda oluşur; sonra boyutunu, şiddetini ve efektlerini buradan ayarlarsın. 'Sınırı Göster' ile bölgenin sınırını parçacıklarla görürsün, 'Test Et' ile efekti kendi üzerinde denersin.", 164, 86, 262, 70);
    }
    else
    {
        var kutu = (z.sek === "kutu");

        etiket(ui, null, S + "7Ad", 162, 44, 20, 16, 0xFFFFFF, 0);
        girdi(X, "i_ad", 182, 44, 108, 16, 24);
        anahtar(X, "g_aktif", "Aktif", 294, 44, 64, 16, "Bölgeyi aç / kapat");
        dugme(ui, "b_sekil", S + "7Şekil: " + S + "e" + (kutu ? "Kutu" : "Küre"), 362, 44, 66, 16, argb(0xFF, 0x240B2E), "Küre ya da kutu şeklinde bölge");

        dugme(ui, "b_merkez", S + "b◎ Merkezi Buraya Al", 162, 64, 118, 16, argb(0xFF, 0x0B3A4A), "Bölgenin merkezini bulunduğun konuma taşır");
        dugme(ui, "b_sinir", S + "d▣ Sınırı Göster", 284, 64, 80, 16, argb(0xFF, 0x3A0B3A), "Sınırı parçacıklarla gösterir (sadece sen görürsün)");
        dugme(ui, "b_test", S + "e⚡ Test Et", 368, 64, 60, 16, argb(0xFF, 0x4A3A0B), "Efektleri kendi üzerinde dene");

        etiket(ui, null, S + "7Merkez: " + S + "f" + z.x + ", " + z.y + ", " + z.z + S + "8  •  " + S + "7" + dimAdi(z.dim), 162, 84, 266, 10, 0xFFFFFF, 0);

        etiket(ui, null, S + "7" + (kutu ? "Yarı-X" : "Yarıçap"), 162, 98, 56, 14, 0xFFFFFF, 0);
        tpad(X, kutu ? "t_hx" : "t_r", 220, 98, 208, 14, 1, 120, true, kutu ? z.hx : z.r);

        if (kutu)
        {
            etiket(ui, null, S + "7Yarı-Y", 162, 114, 56, 14, 0xFFFFFF, 0);
            tpad(X, "t_hy", 220, 114, 208, 14, 1, 60, true, z.hy);
            etiket(ui, null, S + "7Yarı-Z", 162, 130, 56, 14, 0xFFFFFF, 0);
            tpad(X, "t_hz", 220, 130, 208, 14, 1, 120, true, z.hz);
        }
        else
        {
            etiket(ui, null, S + "8Küre: merkeze yaklaştıkça parazit şiddetlenir.", 162, 116, 266, 10, 0xFFFFFF, 0);
        }

        etiket(ui, null, S + "7Şiddet", 162, 148, 40, 14, 0xFFFFFF, 0);
        tpad(X, "t_sid", 204, 148, 84, 14, 1, 5, true, z.sid);
        etiket(ui, null, S + "7Sıklık", 294, 148, 40, 14, 0xFFFFFF, 0);
        tpad(X, "t_sik", 336, 148, 92, 14, 1, 5, true, z.sik);

        anahtar(X, "g_ekran", "Ekran parazit", 162, 166, 88, 14, "Tam ekran parazit kareleri");
        anahtar(X, "g_ses", "Ses", 254, 166, 84, 14, "Tuhaf sesler");
        anahtar(X, "g_kod", "Kod hatası", 342, 166, 86, 14, "Sahte hata mesajları");
        anahtar(X, "g_titre", "Titreme", 162, 182, 88, 14, "Kamera sarsıntısı");
        anahtar(X, "g_bulanti", "Bulantı", 254, 182, 84, 14, "Hafif bulantı efekti");
        anahtar(X, "g_parc", "Parçacık", 342, 182, 86, 14, "Etrafta kıvılcımlar");

        etiket(ui, null, S + "7Giriş başlığı", 162, 200, 62, 16, 0xFFFFFF, 0);
        girdi(X, "i_giris", 228, 200, 200, 16, 28);

        dugme(ui, "b_kaydet", S + "aKaydet", 162, 218, 90, 16, argb(0xFF, 0x0B5A2A), "Değişiklikler her düğmeye basışta otomatik kaydedilir");
        dugme(ui, "b_sil", nav.onay === "sil:" + z.id ? S + "cEmin misin? Tekrar bas" : S + "cBölgeyi Sil", 256, 218, 172, 16, nav.onay === "sil:" + z.id ? argb(0xFF, 0x7A1A1A) : argb(0xFF, 0x3A1218));
    }

    // ---- alt çubuk ----
    var msg = String(nav.mesaj || "");

    nav.mesaj = "";

    etiket(ui, "durum", msg !== "" ? msg : S + "8Parazit sistemi hazır.", 8, 244, 148, 14, 0xFFFFFF, 0);
    dugme(ui, "b_ui", S + "7Ekran Efekti: " + (veri.ayar.ui ? S + "aAçık" : S + "cKapalı"), 160, 242, 108, 16, argb(0xFF, 0x0B1420), "Tüm sunucuda tam ekran parazitini aç / kapat");
    dugme(ui, "b_hafif", S + "7Hafif Mod: " + (veri.ayar.hafif ? S + "aAçık" : S + "8Kapalı"), 272, 242, 96, 16, argb(0xFF, 0x0B1420), "Ekran efektlerini daha sönük ve yavaş yapar");
    dugme(ui, "b_acil", S + "c⛔ ACİL DURDUR", 372, 242, 60, 16, argb(0xFF, 0x5A1018), "Tüm bölgeleri kapatır ve ekranları temizler");

    navYaz(p, nav);
    p.openUI(ui, true);
}

// Bölge sınırını sadece bu oyuncuya parçacıkla gösterir
function sinirNoktalari(z)
{
    var pts = [];
    var a, i;

    if (z.sek === "kutu")
    {
        var kenarlar = [
            [z.hx, z.hy, z.hz, 0], [z.hx, z.hy, z.hz, 1], [z.hx, z.hy, z.hz, 2]
        ];
        var sx = [-1, 1];

        for (var ax = 0; ax < 3; ax++)
        {
            var uzun = ax === 0 ? z.hx : (ax === 1 ? z.hy : z.hz);
            var adim = Math.max(1, Math.ceil(uzun * 2 / 18));

            for (var s1 = 0; s1 < 2; s1++)
            {
                for (var s2 = 0; s2 < 2; s2++)
                {
                    for (var t = -uzun; t <= uzun; t += adim)
                    {
                        if (ax === 0) pts.push([t, sx[s1] * z.hy, sx[s2] * z.hz]);
                        else if (ax === 1) pts.push([sx[s1] * z.hx, t, sx[s2] * z.hz]);
                        else pts.push([sx[s1] * z.hx, sx[s2] * z.hy, t]);
                    }
                }
            }
        }

        return pts;
    }

    for (a = 0; a < 360; a += 10)
    {
        var rad = a * Math.PI / 180;

        pts.push([Math.cos(rad) * z.r, 0, Math.sin(rad) * z.r]);
        pts.push([Math.cos(rad) * z.r, Math.sin(rad) * z.r, 0]);
        pts.push([0, Math.cos(rad) * z.r, Math.sin(rad) * z.r]);
    }

    return pts;
}

function sinirGoster(c, p, zid)
{
    var ad = String(p.getName());
    var veri = veriOku(c);
    var z = bolgeBul(veri, zid);

    if (z === null) return S + "cBölge bulunamadı.";
    if (Number(p.getDimension()) !== Number(z.dim)) return S + "cBölge başka bir boyutta (" + dimAdi(z.dim) + ").";

    var pts = sinirNoktalari(z);

    function patlat(k)
    {
        var pp = oyuncuBul(c, ad);

        if (pp === null || k >= 8) return;

        try
        {
            var tip = mappet.getParticleType("endRod");
            var dunya = pp.getWorld();

            for (var i = 0; i < pts.length; i++)
            {
                dunya.spawnParticles(pp, tip, true, z.x + pts[i][0], z.y + pts[i][1], z.z + pts[i][2], 1, 0, 0, 0, 0);
            }
        }
        catch (err) {}

        sonra(c, 8, function () { patlat(k + 1); });
    }

    patlat(0);

    return S + "dSınır gösteriliyor (" + pts.length + " nokta)";
}

// Efektleri kendi üzerinde dener
function testEt(c, p, zid)
{
    var veri = veriOku(c);
    var z = bolgeBul(veri, zid);

    if (z === null) return;

    var L = sinirla(z.sid, 1, 5);

    if (z.ses) sesParazit(c, p, L, true);
    if (z.kod) kodMesaji(c, p, L, true);
    if (z.titre) titreme(c, p, L);
    if (z.parc) parcacikPatlat(p, L);
    if (z.bulanti) bulanti(p, 3);
    if (z.ekran) ekranParazit(c, p, L, veri.ayar.hafif, true);
}

function panelHandler(c)
{
    try { panelHandler_ic(c); }
    catch (err) { hataBildir(c, "panel", err); }
}

function panelHandler_ic(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx === null || ctx === undefined || ctx.isClosed()) return;

    if (!yetkiliMi(p))
    {
        p.closeUI();

        return;
    }

    var last = String(ctx.getLast());
    var nav = navOku(p);
    var veri = veriOku(c);
    var msg = null;
    var yeniden = true;

    topla(nav, ctx.getData());

    var z = bolgeBul(veri, nav.sel);

    // Formdaki değerleri seçili bölgeye işle (silme hariç)
    if (z !== null && last !== "b_sil" && nav.v._z === z.id) formdanBolge(z, nav.v);

    if (/^b_z\d$/.test(last))
    {
        var hedef = veri.zonlar[nav.pg * 8 + parseInt(last.substring(3), 10)];

        if (hedef !== undefined)
        {
            nav.sel = hedef.id;
            nav.onay = "";
            bolgedenForm(hedef, nav);
        }
    }
    else if (last === "b_onc" || last === "b_snr")
    {
        nav.pg = Math.max(0, nav.pg + (last === "b_snr" ? 1 : -1));
    }
    else if (last === "b_yeni")
    {
        var nz = bolgeOlustur(c, veri, p);

        if (nz === null) msg = S + "cEn fazla " + MAKS_BOLGE + " bölge olabilir.";
        else
        {
            nav.sel = nz.id;
            nav.onay = "";
            bolgedenForm(nz, nav);
            nav.pg = Math.floor((veri.zonlar.length - 1) / 8);
            msg = S + "aBölge oluşturuldu: merkez = konumun";
        }
    }
    else if (last === "b_sil" && z !== null)
    {
        if (nav.onay !== "sil:" + z.id)
        {
            nav.onay = "sil:" + z.id;
            msg = S + "eSilmek için tekrar bas.";
        }
        else
        {
            veri.zonlar = veri.zonlar.filter(function (x) { return x.id !== z.id; });
            nav.sel = "";
            nav.onay = "";
            msg = S + "7Bölge silindi.";
        }
    }
    else if (last === "b_merkez" && z !== null)
    {
        var pos = p.getPosition();

        z.x = Math.round(Number(pos.x));
        z.y = Math.round(Number(pos.y));
        z.z = Math.round(Number(pos.z));
        z.dim = Number(p.getDimension());
        msg = S + "aMerkez güncellendi.";
    }
    else if (last === "b_sekil" && z !== null)
    {
        z.sek = (z.sek === "kutu") ? "kure" : "kutu";
    }
    else if (last === "b_sinir" && z !== null)
    {
        msg = sinirGoster(c, p, z.id);
    }
    else if (last === "b_test" && z !== null)
    {
        var zid = z.id;

        sonra(c, 3, function (e) { testEt(e, p, zid); });
        msg = S + "e⚡ Test çalışıyor...";
    }
    else if (last === "b_ui")
    {
        veri.ayar.ui = !veri.ayar.ui;
    }
    else if (last === "b_hafif")
    {
        veri.ayar.hafif = !veri.ayar.hafif;
    }
    else if (last === "b_acil")
    {
        veriYaz(c, veri);
        siDurdur(c);
        veri = veriOku(c);
        nav.v._z = "";
        msg = S + "cACİL DURDURMA: tüm bölgeler kapatıldı.";
    }
    else if (last === "b_kapat")
    {
        veriYaz(c, veri);
        navYaz(p, nav);
        p.closeUI();

        return;
    }
    else if (last === "b_kaydet")
    {
        msg = S + "aKaydedildi.";
    }
    else
    {
        yeniden = false;
    }

    veriYaz(c, veri);
    ensureLoop(c);
    navYaz(p, nav);

    if (yeniden)
    {
        if (msg !== null)
        {
            nav.mesaj = msg;
            navYaz(p, nav);
        }

        panelAc(c);
    }
    else if (msg !== null)
    {
        var dl = ctx.get("durum");

        if (dl !== null) dl.label(msg);
    }
}

// ---------------------------------------------------
//  GİRİŞ NOKTALARI
// ---------------------------------------------------
function main(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        if (!yetkiliMi(p))
        {
            p.send(S + "c[Spatial Interference] " + S + "fBu panele erişim yetkin yok.");

            return;
        }

        ensureLoop(c);
        panelAc(c);
    }
    catch (err)
    {
        hataBildir(c, "main", err);
    }
}

// "Oyuncu girişi" tetikleyicisine bağla: sistemi (döngüyü) ayakta tutar
function baslat(c)
{
    try { ensureLoop(c); }
    catch (err) { hataBildir(c, "baslat", err); }
}

// Mappet Region tetikleyicileri (isteğe bağlı)
function bolgeGiris(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        mappet.set("si_reg_" + String(p.getName()), "1");
        ensureLoop(c);
    }
    catch (err)
    {
        hataBildir(c, "bolgeGiris", err);
    }
}

function bolgeCikis(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        mappet.set("si_reg_" + String(p.getName()), "0");
    }
    catch (err)
    {
        hataBildir(c, "bolgeCikis", err);
    }
}

// ACİL DURDURMA: tüm bölgeleri kapatır, döngüyü durdurur, ekranları kapatır
function siDurdur(c)
{
    try
    {
        var veri = veriOku(c);
        var i;

        for (i = 0; i < veri.zonlar.length; i++) veri.zonlar[i].aktif = false;

        veriYaz(c, veri);

        var id = Number(mappet.get(LOOP_KEY));

        mappet.set(LOOP_KEY, String((isNaN(id) ? 0 : id) + 1));
        mappet.set(HB_KEY, "0");

        var l = tumOyuncular(c);
        var ben = c.getSubject();
        var benAd = (ben !== null && ben !== undefined) ? kucuk(ben.getName()) : "";

        for (i = 0; i < l.length; i++)
        {
            var ad = String(l[i].getName());
            var ui = Number(mappet.get("si_ui_" + ad));

            mappet.set("si_uino_" + ad, String((Number(mappet.get("si_uino_" + ad)) || 0) + 1));
            mappet.set("si_in_" + ad, "");
            mappet.set("si_reg_" + ad, "0");

            // Parazit ekranı açıksa kapat (yönetim paneli açık olan kişinin paneline dokunma)
            if (!isNaN(ui) && ui > simdi() && kucuk(ad) !== benAd)
            {
                try { l[i].closeUI(); } catch (e1) {}
            }

            mappet.set("si_ui_" + ad, "0");
        }

        if (ben !== null && ben !== undefined) ben.send(S + "c[Spatial Interference] " + S + "fTüm bölgeler kapatıldı, efektler durduruldu.");
    }
    catch (err)
    {
        hataBildir(c, "siDurdur", err);
    }
}

// Oyuncunun kendi "hafif mod"u: ekran efektlerini ve titremeyi kapatır (ışığa duyarlılık)
function parazitAyari(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var st = p.getStates();
        var yeni = Number(st.getNumber(P_MUAF)) === 1 ? 0 : 1;

        st.setNumber(P_MUAF, yeni);
        p.send(S + "b[Spatial Interference] " + S + "f" + (yeni === 1 ? "Ekran parazitleri senin için " + S + "ckapatıldı" + S + "f (sadece ses ve mesajlar kalır)." : "Ekran parazitleri tekrar " + S + "aaçıldı" + S + "f."));
    }
    catch (err)
    {
        hataBildir(c, "parazitAyari", err);
    }
}