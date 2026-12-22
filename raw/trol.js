// ==========================================
// TROL PANELİ - v1
// Mappet 0.9 / Minecraft 1.12.2
// ==========================================
//
// Scripti çalıştırınca önce HEDEF seçme ekranı açılır: oyuncunun ismini yaz
// (baş harfler yeter) ya da çevrimiçi listeden seç. Sonra renkli, sekmeli
// TROL PANELİ açılır. Panel, sen kapatana ya da "Hedefi Değiştir"e basana kadar
// açık kalır; trolleri arka arkaya basabilirsin.
//
// SEKMELER
//   HAREKET : Havaya Fırlat, Levitation, Havada Asılı, Yavaşlat, Dondur, Zıplat,
//             Hızlandır, Geri İt, Yanıma Işınla, Ona Işınlan
//   GÖRÜNTÜ : Kör Et, Bulantı, Parlat, Görünmez, Ekran Sarsıntısı, Dönen Kamera
//   SES     : Creeper, Patlama, Zombi, Hayalet, Kapı Vuruşu, Gök Gürültüsü,
//             Enderman, Wither
//   MESAJ   : Sahte OP, Sahte Ban Uyarısı, Sahte Sunucu Kapanıyor, Korku Mesajı,
//             + yazdığın özel mesajı title veya sohbet olarak gönder
//   EĞLENCE : Havai Fişek, Kalp, Notalar, Sahte Yıldırım, Hotbar Karıştır, Sahte Ateş
//
// "Efektleri Temizle": hedefteki tüm efektleri kaldırır ve çalışan trol
// döngülerini (hotbar karıştırma, kamera vb.) durdurur.
//
// GÜVENLİK / SINIRLAR
//   - Panel sadece YETKILILER listesindekiler içindir.
//   - Tüm trol efektleri geçicidir ve zarar vermez: hasar, öldürme, envanter silme,
//     gerçek ban/kick yoktur. Yüksekten düşmeye neden olan trollerde hedefe kısa
//     süreli hasar koruması (Resistance) verilir (GUVENLI_DUSUS).
//   - "Sahte" mesajlar sadece hedefe görünür, gerçekten bir şey yapmaz.
//   - Ekran Sarsıntısı / Dönen Kamera: oyuncunun bakış yönü istemciden de
//     güncellendiği için etki kısa süreli ve bazı kurulumlarda zayıf olabilir.

var YETKILILER = ["oyuncuadi"];     // paneli kullanabilecek oyuncular (büyük/küçük harf fark etmez)

var GUVENLI_DUSUS = true;       // true: düşme riski olan trollerde hedefe kısa hasar koruması
var SES_HACMI     = 5;          // ses trollerinde ses şiddeti (hedefin yanında çalar)

var K_HEDEF = "trol_hedef";     // OYUNCU state (panel sahibinde): seçili hedef adı
var K_SEKME = "trol_sekme";     // OYUNCU state: açık sekme
var K_DONGU = "trol_dongu";     // OYUNCU state: döngü sayacı (artırılınca eski döngüler durur)

// ---------------------------------------------------
//  TANIMLAR
// ---------------------------------------------------
var SEKMELER = [
    { id: "hareket", ad: "Hareket", renk: 0xD2691E, argb: 0xFFD2691E },
    { id: "goruntu", ad: "Görüntü", renk: 0x8E44AD, argb: 0xFF8E44AD },
    { id: "ses",     ad: "Ses",     renk: 0x2E86C1, argb: 0xFF2E86C1 },
    { id: "mesaj",   ad: "Mesaj",   renk: 0xC0392B, argb: 0xFFC0392B },
    { id: "eglence", ad: "Eğlence", renk: 0xD4A017, argb: 0xFFD4A017 }
];

var TROLLER = [
    { k: "firlat",   ad: "Havaya Fırlat",    s: "hareket" },
    { k: "levit",    ad: "Levitation",       s: "hareket" },
    { k: "asili",    ad: "Havada Asılı",     s: "hareket" },
    { k: "yavas",    ad: "Yavaşlat",         s: "hareket" },
    { k: "dondur",   ad: "Dondur",           s: "hareket" },
    { k: "zipla",    ad: "Zıplat",           s: "hareket" },
    { k: "hizli",    ad: "Hızlandır",        s: "hareket" },
    { k: "geriit",   ad: "Geri İt",          s: "hareket" },
    { k: "yanima",   ad: "Yanıma Işınla",    s: "hareket" },
    { k: "ona",      ad: "Ona Işınlan",      s: "hareket" },

    { k: "kor",      ad: "Kör Et",           s: "goruntu" },
    { k: "bulanti",  ad: "Bulantı",          s: "goruntu" },
    { k: "parlat",   ad: "Parlat",           s: "goruntu" },
    { k: "gorunmez", ad: "Görünmez",         s: "goruntu" },
    { k: "sarsinti", ad: "Ekran Sarsıntısı", s: "goruntu" },
    { k: "kamera",   ad: "Dönen Kamera",     s: "goruntu" },

    { k: "s_creeper",  ad: "Creeper Sesi",   s: "ses" },
    { k: "s_patlama",  ad: "Patlama",        s: "ses" },
    { k: "s_zombi",    ad: "Zombi",          s: "ses" },
    { k: "s_hayalet",  ad: "Hayalet Çığlığı", s: "ses" },
    { k: "s_kapi",     ad: "Kapı Vuruşu",    s: "ses" },
    { k: "s_gok",      ad: "Gök Gürültüsü",  s: "ses" },
    { k: "s_enderman", ad: "Enderman",       s: "ses" },
    { k: "s_wither",   ad: "Wither",         s: "ses" },

    { k: "sahteop",   ad: "Sahte OP",              s: "mesaj" },
    { k: "sahteban",  ad: "Sahte Ban Uyarısı",     s: "mesaj" },
    { k: "kapanma",   ad: "Sunucu Kapanıyor",      s: "mesaj" },
    { k: "korku",     ad: "Korku Mesajı",          s: "mesaj" },

    { k: "havai",    ad: "Havai Fişek",      s: "eglence" },
    { k: "kalp",     ad: "Kalp Yağmuru",     s: "eglence" },
    { k: "nota",     ad: "Notalar",          s: "eglence" },
    { k: "yildirim", ad: "Sahte Yıldırım",   s: "eglence" },
    { k: "slot",     ad: "Hotbar Karıştır",  s: "eglence" },
    { k: "ates",     ad: "Sahte Ateş",       s: "eglence" }
];

// Ses trolleri: anahtar -> Minecraft ses adı
var SESLER = {
    s_creeper:  "entity.creeper.primed",
    s_patlama:  "entity.generic.explode",
    s_zombi:    "entity.zombie.ambient",
    s_hayalet:  "entity.ghast.scream",
    s_kapi:     "entity.zombie.attack_door_wood",
    s_gok:      "entity.lightning.thunder",
    s_enderman: "entity.endermen.scream",
    s_wither:   "entity.wither.spawn"
};

// ---------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------
function yetkiliMi(p)
{
    var ad = String(p.getName()).toLowerCase();

    for (var i = 0; i < YETKILILER.length; i++)
    {
        if (ad === String(YETKILILER[i]).toLowerCase()) return true;
    }

    return false;
}

function stOku(p, anahtar)
{
    var r = String(p.getStates().getString(anahtar));

    return (r === "null" || r === "undefined") ? "" : r;
}

function jsonKac(metin)
{
    return String(metin)
        .replace(/\\/g, "\\\\")
        .replace(/"/g, "\\\"")
        .replace(/[\r\n\t]+/g, " ");
}

function sekmeBul(id)
{
    for (var i = 0; i < SEKMELER.length; i++)
    {
        if (SEKMELER[i].id === id) return SEKMELER[i];
    }

    return SEKMELER[0];
}

// Çevrimiçi oyuncu isimleri (haric: listeden çıkarılacak isim)
function cevrimiciIsimler(c, haric)
{
    var out = [];
    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.length; i++)
    {
        var ad = String(liste[i].getName());

        if (ad !== haric) out.push(ad);
    }

    return out;
}

// İsimden oyuncu bulur (harf farkı yok, baş harfler yeter).
// Dönüş: { ad } | { belirsiz: [...] } | null
function oyuncuBul(c, isim)
{
    var kucuk = String(isim).toLowerCase();

    if (kucuk === "") return null;

    var adlar = cevrimiciIsimler(c, "");
    var kismi = [];

    for (var i = 0; i < adlar.length; i++)
    {
        var k = adlar[i].toLowerCase();

        if (k === kucuk) return { ad: adlar[i] };
        if (k.indexOf(kucuk) === 0) kismi.push(adlar[i]);
    }

    if (kismi.length === 1) return { ad: kismi[0] };
    if (kismi.length > 1) return { belirsiz: kismi };

    return null;
}

function boyutNo(e)
{
    try { return e.getDimension(); } catch (err) { return null; }
}

// Durum yazısı (id: "durum") - başarılıysa yeşil, değilse kırmızı
function durumYaz(ctx, mesaj, basarili)
{
    try
    {
        var d = ctx.get("durum");

        d.label(mesaj);
        d.color(basarili ? 0x55FF55 : 0xFF5555);
    }
    catch (err) {}
}

// Komut kısayolları
function efekt(c, ad, id, sn, amp)
{
    c.executeCommand("/effect " + ad + " minecraft:" + id + " " + sn + " " + amp + " true");
}

function dusmeKorumasi(c, ad, sn)
{
    if (GUVENLI_DUSUS) efekt(c, ad, "resistance", sn, 4);
}

function titleGonder(c, ad, baslik, renk, altBaslik, altRenk)
{
    c.executeCommand("/title " + ad + " times 10 60 20");

    if (altBaslik)
    {
        c.executeCommand("/title " + ad + " subtitle {\"text\":\"" + jsonKac(altBaslik) + "\",\"color\":\"" + (altRenk || "white") + "\"}");
    }

    c.executeCommand("/title " + ad + " title {\"text\":\"" + jsonKac(baslik) + "\",\"color\":\"" + renk + "\"}");
}

function sesCal(c, q, ad, ses)
{
    var pp = q.getPosition();

    c.executeCommand("/playsound " + ses + " master " + ad + " " + pp.x.toFixed(2) + " " + pp.y.toFixed(2) + " " + pp.z.toFixed(2) + " " + SES_HACMI + " 1");
}

function parcacik(c, q, ad, tip, dx, dy, dz, hiz, adet, yukseklik)
{
    var pp = q.getPosition();

    c.executeCommand("/particle " + tip + " " + pp.x.toFixed(2) + " " + (pp.y + yukseklik).toFixed(2) + " " + pp.z.toFixed(2)
        + " " + dx + " " + dy + " " + dz + " " + hiz + " " + adet + " force");
}

// ---------------------------------------------------
//  GİRİŞ NOKTASI
// ---------------------------------------------------
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    if (!yetkiliMi(p))
    {
        p.send("§c[Trol] Bu paneli kullanma yetkin yok.");

        return;
    }

    hedefEkraniAc(c, p);
}

// ---------------------------------------------------
//  1) HEDEF SEÇME EKRANI
// ---------------------------------------------------
function panelCizimi(ui, sol, ust, w, h, baslik, vurgu)
{
    var g = ui.graphics();

    g.rx(0.5, sol).ry(0.5, ust).wh(w, h);

    g.shadow(0, 0, w, h, 0x99000000, 0x00000000, 14);
    g.rect(0, 0, w, h, vurgu);
    g.gradient(3, 3, w - 6, h - 6, 0xFF141414, 0xFF2A1040);

    g.rect(3, 3, w - 6, 32, 0xAA000000);
    g.rect(3, 35, w - 6, 1, vurgu);
    g.text(baslik, w / 2, 12, 0xFFD54A, 0.5, 0);

    return g;
}

function hedefEkraniAc(c, p)
{
    var ui = mappet.createUI(c, "handler").background();
    var W = 340, H = 250, SOL = -170, UST = -125;

    var g = panelCizimi(ui, SOL, UST, W, H, "TROL PANELİ", 0xFFD4A017);

    g.text("Hedef oyuncunun ismini yaz ya da listeden seç", W / 2, 44, 0xF5E6C8, 0.5, 0);

    var isimler = cevrimiciIsimler(c, String(p.getName()));

    if (isimler.length > 0)
    {
        var liste = ui.stringList(isimler, 0);

        liste.id("hedef_liste");
        liste.background(0x88000000);
        liste.rx(0.5, SOL + 20).ry(0.5, UST + 62).wh(300, 80);
    }
    else
    {
        g.text("Çevrimiçi başka oyuncu yok, ismi elle yaz.", W / 2, 90, 0x999999, 0.5, 0);
    }

    var kutu = ui.textbox();

    kutu.id("hedef_ad");
    kutu.maxLength(16);
    kutu.updateDelay(100);
    kutu.tooltip("Oyuncu ismi (boşsa listedeki seçili oyuncu)", 0);
    kutu.rx(0.5, SOL + 20).ry(0.5, UST + 152).wh(300, 20);

    var durum = ui.label("");

    durum.id("durum");
    durum.rx(0.5, SOL + 20).ry(0.5, UST + 176).wh(300, 14);
    durum.labelAnchor(0.5, 0.5);

    var devam = ui.button("Devam");

    devam.id("hedef_sec");
    devam.background(0x2E8B57);
    devam.rx(0.5, SOL + 20).ry(0.5, UST + 198).wh(145, 24);

    var yenile = ui.button("Listeyi Yenile");

    yenile.id("yenile");
    yenile.background(0x2E5E8B);
    yenile.rx(0.5, SOL + 175).ry(0.5, UST + 198).wh(145, 24);

    p.openUI(ui, true);
}

function hedefSec(c, p, ctx)
{
    var data = ctx.getData();
    var yazilan = "";
    var secilen = "";

    try { yazilan = String(data.getString("hedef_ad")).trim(); } catch (err) {}

    try
    {
        if (data.has("hedef_liste")) secilen = String(data.getString("hedef_liste")).trim();
    }
    catch (err) {}

    var istenen = yazilan !== "" ? yazilan : secilen;

    if (istenen === "")
    {
        durumYaz(ctx, "Listeden bir oyuncu seç ya da ismini yaz.", false);

        return;
    }

    var sonuc = oyuncuBul(c, istenen);

    if (sonuc === null)
    {
        durumYaz(ctx, "'" + istenen + "' çevrimiçi değil.", false);

        return;
    }

    if (sonuc.belirsiz)
    {
        durumYaz(ctx, "Birden fazla uyuyor: " + sonuc.belirsiz.join(", "), false);

        return;
    }

    p.getStates().setString(K_HEDEF, sonuc.ad);

    if (stOku(p, K_SEKME) === "") p.getStates().setString(K_SEKME, SEKMELER[0].id);

    panelAc(c, p);
}

// ---------------------------------------------------
//  2) TROL PANELİ
// ---------------------------------------------------
function panelAc(c, p)
{
    var hedefAd = stOku(p, K_HEDEF);

    if (hedefAd === "")
    {
        hedefEkraniAc(c, p);

        return;
    }

    var sekmeId = stOku(p, K_SEKME);
    var sekme = sekmeBul(sekmeId);
    var ui = mappet.createUI(c, "handler").background();
    var W = 360, H = 300, SOL = -180, UST = -150;

    var g = panelCizimi(ui, SOL, UST, W, H, "TROL PANELİ", sekme.argb);

    g.text("Hedef: " + hedefAd, W / 2, 40, 0xFFFFFF, 0.5, 0);

    // Sekme çubuğu: aktif sekmenin altına renkli çizgi
    for (var i = 0; i < SEKMELER.length; i++)
    {
        var sx = 10 + i * 69;
        var s = SEKMELER[i];

        if (s.id === sekme.id) g.rect(sx, 71, 66, 3, s.argb);

        var tb = ui.button(s.ad);

        tb.id("sek_" + s.id);
        tb.background(s.renk);
        tb.rx(0.5, SOL + sx).ry(0.5, UST + 52).wh(66, 18);
    }

    // Gövde: bu sekmenin trol butonları (2 sütun)
    var sira = 0;

    for (var t = 0; t < TROLLER.length; t++)
    {
        if (TROLLER[t].s !== sekme.id) continue;

        var col = sira % 2;
        var row = Math.floor(sira / 2);
        var b = ui.button(TROLLER[t].ad);

        b.id("t_" + TROLLER[t].k);
        b.background(sekme.renk);
        b.rx(0.5, SOL + 14 + col * 172).ry(0.5, UST + 82 + row * 26).wh(160, 22);

        sira++;
    }

    // Mesaj sekmesi: özel mesaj kutusu
    if (sekme.id === "mesaj")
    {
        g.text("Özel mesaj:", 14, 146, 0xF5E6C8, 0, 0);

        var kutu = ui.textbox();

        kutu.id("ozel_metin");
        kutu.maxLength(100);
        kutu.updateDelay(100);
        kutu.rx(0.5, SOL + 14).ry(0.5, UST + 160).wh(332, 20);

        var bt = ui.button("Title Gönder");

        bt.id("ozel_title");
        bt.background(sekme.renk);
        bt.rx(0.5, SOL + 14).ry(0.5, UST + 186).wh(160, 22);

        var bc = ui.button("Sohbete Gönder");

        bc.id("ozel_chat");
        bc.background(sekme.renk);
        bc.rx(0.5, SOL + 186).ry(0.5, UST + 186).wh(160, 22);
    }

    // Durum yazısı
    var durum = ui.label("");

    durum.id("durum");
    durum.rx(0.5, SOL + 14).ry(0.5, UST + 232).wh(332, 14);
    durum.labelAnchor(0.5, 0.5);

    // Alt çubuk
    var temizle = ui.button("Efektleri Temizle");

    temizle.id("temizle");
    temizle.background(0x2E8B57);
    temizle.rx(0.5, SOL + 14).ry(0.5, UST + 262).wh(112, 24);

    var degis = ui.button("Hedefi Değiştir");

    degis.id("hedef_degis");
    degis.background(0x2E5E8B);
    degis.rx(0.5, SOL + 134).ry(0.5, UST + 262).wh(112, 24);

    var kapat = ui.button("Kapat");

    kapat.id("kapat");
    kapat.background(0x8B1A1A);
    kapat.rx(0.5, SOL + 254).ry(0.5, UST + 262).wh(92, 24);

    p.openUI(ui, true);
}

// ---------------------------------------------------
//  TIKLAMALAR
// ---------------------------------------------------
function handler(c)
{
    var p = c.getSubject();

    if (!p) return;

    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    if (!yetkiliMi(p)) return;

    var son = String(ctx.getLast());

    try
    {
        if (son === "hedef_sec")        { hedefSec(c, p, ctx); }
        else if (son === "yenile")      { hedefEkraniAc(c, p); }
        else if (son === "hedef_degis") { hedefEkraniAc(c, p); }
        else if (son === "kapat")       { p.closeUI(); }
        else if (son === "temizle")     { temizle(c, p, ctx); }
        else if (son.indexOf("sek_") === 0)
        {
            p.getStates().setString(K_SEKME, son.substring(4));
            panelAc(c, p);
        }
        else if (son === "ozel_title" || son === "ozel_chat") { ozelMesaj(c, p, ctx, son === "ozel_title"); }
        else if (son.indexOf("t_") === 0) { trolUygula(c, p, ctx, son.substring(2)); }
    }
    catch (err)
    {
        mappet.getLogger().error("trol paneli hata (" + son + "): " + err);
        durumYaz(ctx, "Bir hata oluştu (sunucu loguna bakın).", false);
    }
}

// Hedef oyuncuyu (çevrimiçi mi diye) alır; yoksa durum yazısı verir
function hedefAl(c, p, ctx)
{
    var ad = stOku(p, K_HEDEF);
    var q = ad === "" ? null : c.getServer().getPlayer(ad);

    if (!q)
    {
        durumYaz(ctx, (ad === "" ? "Hedef seçilmedi." : ad + " çevrimdışı."), false);

        return null;
    }

    return q;
}

function temizle(c, p, ctx)
{
    var q = hedefAl(c, p, ctx);

    if (!q) return;

    var ad = String(q.getName());

    // Çalışan döngüleri durdur (sayaç artınca eski döngüler kendini sonlandırır)
    p.getStates().setNumber(K_DONGU, p.getStates().getNumber(K_DONGU) + 1);
    c.executeCommand("/effect " + ad + " clear");

    durumYaz(ctx, ad + " için efektler temizlendi.", true);
}

function ozelMesaj(c, p, ctx, titleMi)
{
    var q = hedefAl(c, p, ctx);

    if (!q) return;

    var metin = "";

    try { metin = String(ctx.getData().getString("ozel_metin")).trim(); } catch (err) {}

    if (metin === "")
    {
        durumYaz(ctx, "Önce bir mesaj yaz.", false);

        return;
    }

    var ad = String(q.getName());

    if (titleMi) titleGonder(c, ad, metin, "white");
    else         q.send("§f" + metin);

    durumYaz(ctx, ad + " oyuncusuna gönderildi.", true);
}

// ---------------------------------------------------
//  TROLLER
// ---------------------------------------------------
function trolAdi(k)
{
    for (var i = 0; i < TROLLER.length; i++)
    {
        if (TROLLER[i].k === k) return TROLLER[i].ad;
    }

    return k;
}

// kim oyuncusunu hedefP oyuncusunun yanına taşır (boyut farklıysa boyutu da değiştirir)
function isinla(c, kimAd, hedefAdi)
{
    var kim = c.getServer().getPlayer(kimAd);
    var hedef = c.getServer().getPlayer(hedefAdi);

    if (!kim || !hedef) return;

    var tp = hedef.getPosition();
    var bK = boyutNo(kim);
    var bH = boyutNo(hedef);

    if (bK !== null && bH !== null && bK !== bH)
    {
        kim.setDimension(bH);

        c.scheduleScript(3, function (ctx)
        {
            var k2 = ctx.getServer().getPlayer(kimAd);
            var h2 = ctx.getServer().getPlayer(hedefAdi);

            if (!k2 || !h2) return;

            var hp = h2.getPosition();

            k2.setPosition(hp.x, hp.y, hp.z);
        });
    }
    else
    {
        kim.setPosition(tp.x, tp.y, tp.z);
    }
}

function trolUygula(c, p, ctx, k)
{
    var q = hedefAl(c, p, ctx);

    if (!q) return;

    var ad = String(q.getName());
    var pAd = String(p.getName());

    // ----- SES -----
    if (SESLER[k] !== undefined)
    {
        sesCal(c, q, ad, SESLER[k]);
    }
    else
    {
        switch (k)
        {
            // ----- HAREKET -----
            case "firlat":
                q.addMotion((Math.random() - 0.5) * 0.6, 1.5, (Math.random() - 0.5) * 0.6);
                dusmeKorumasi(c, ad, 10);
                break;

            case "levit":
                efekt(c, ad, "levitation", 5, 2);
                dusmeKorumasi(c, ad, 12);
                break;

            case "asili":
                efekt(c, ad, "levitation", 8, 255);   // 255 = havada asılı kalır
                dusmeKorumasi(c, ad, 12);
                break;

            case "yavas":
                efekt(c, ad, "slowness", 10, 3);
                break;

            case "dondur":
                efekt(c, ad, "slowness", 5, 6);
                efekt(c, ad, "jump_boost", 5, 128);   // 128 = zıplayamaz
                break;

            case "zipla":
                efekt(c, ad, "jump_boost", 10, 8);
                dusmeKorumasi(c, ad, 14);
                break;

            case "hizli":
                efekt(c, ad, "speed", 10, 6);
                break;

            case "geriit":
                var pp = p.getPosition();
                var qp = q.getPosition();
                var dx = qp.x - pp.x;
                var dz = qp.z - pp.z;
                var m = Math.sqrt(dx * dx + dz * dz);

                if (m < 0.05) { dx = 1; dz = 0; m = 1; }

                q.addMotion(dx / m * 1.8, 0.6, dz / m * 1.8);
                dusmeKorumasi(c, ad, 8);
                break;

            case "yanima":
                isinla(c, ad, pAd);
                break;

            case "ona":
                isinla(c, pAd, ad);
                break;

            // ----- GÖRÜNTÜ -----
            case "kor":      efekt(c, ad, "blindness", 8, 0); break;
            case "bulanti":  efekt(c, ad, "nausea", 10, 4); break;
            case "parlat":   efekt(c, ad, "glowing", 15, 0); break;
            case "gorunmez": efekt(c, ad, "invisibility", 15, 0); break;

            case "sarsinti":
                dongu(c, p, q, 12, 1, function (qq, i)
                {
                    var r = qq.getRotations();

                    qq.setRotations(r.x + (Math.random() - 0.5) * 12, r.y + (Math.random() - 0.5) * 12, r.z + (Math.random() - 0.5) * 12);
                });
                break;

            case "kamera":
                dongu(c, p, q, 40, 1, function (qq, i)
                {
                    var r = qq.getRotations();

                    qq.setRotations(r.x, r.y + 18, r.z + 18);
                });
                break;

            // ----- MESAJ -----
            case "sahteop":
                q.send("§7§o[Server: Opped " + ad + "]");
                q.send("§e§oYou are now op!");
                break;

            case "sahteban":
                titleGonder(c, ad, "Hile Tespit Edildi!", "dark_red", "5 saniye içinde banlanacaksın", "red");
                q.send("§c[AntiCheat] §fŞüpheli hareket tespit edildi. Hesabın incelemeye alındı.");
                break;

            case "kapanma":
                titleGonder(c, ad, "Sunucu 10 saniye içinde kapanıyor!", "red", "Lütfen oyunu kaydedin", "yellow");
                q.send("§c[Server] §fSunucu 10 saniye içinde yeniden başlatılacak.");
                break;

            case "korku":
                titleGonder(c, ad, "ARKANA BAK", "dark_red");
                sesCal(c, q, ad, "entity.zombie.ambient");
                break;

            // ----- EĞLENCE -----
            case "havai":
                parcacik(c, q, ad, "fireworksSpark", 1, 1, 1, 0.2, 200, 1.5);
                sesCal(c, q, ad, "entity.firework.large_blast");
                sesCal(c, q, ad, "entity.firework.twinkle");
                break;

            case "kalp":
                parcacik(c, q, ad, "heart", 0.8, 0.8, 0.8, 0, 30, 1.2);
                break;

            case "nota":
                parcacik(c, q, ad, "note", 0.8, 0.8, 0.8, 1, 25, 1.2);
                break;

            case "yildirim":
                sesCal(c, q, ad, "entity.lightning.thunder");
                parcacik(c, q, ad, "explode", 0.3, 1, 0.3, 0.1, 40, 1);
                break;

            case "slot":
                dongu(c, p, q, 50, 4, function (qq, i)
                {
                    qq.setHotbarIndex(Math.floor(Math.random() * 9));
                });
                break;

            case "ates":
                dongu(c, p, q, 12, 5, function (qq, i)
                {
                    parcacik(c, qq, ad, "flame", 0.3, 0.5, 0.3, 0.02, 25, 0.8);
                });
                break;

            default:
                durumYaz(ctx, "Bilinmeyen trol: " + k, false);

                return;
        }
    }

    durumYaz(ctx, trolAdi(k) + " → " + ad, true);
}

// Tekrarlayan troller: tekrar sayısı kadar, her aralik tick'te bir adim calistirir.
// "Efektleri Temizle" (sayaç artışı) ya da hedef çıkışı döngüyü durdurur.
function dongu(c, p, q, tekrar, aralik, adim)
{
    var st = p.getStates();
    var id = st.getNumber(K_DONGU);
    var qAd = String(q.getName());

    function tur(ctx, i)
    {
        if (i >= tekrar) return;
        if (st.getNumber(K_DONGU) !== id) return;

        var qq = ctx.getServer().getPlayer(qAd);

        if (!qq) return;

        try { adim(qq, i); } catch (err) { return; }

        ctx.scheduleScript(aralik, function (ctx2) { tur(ctx2, i + 1); });
    }

    tur(c, 0);
}