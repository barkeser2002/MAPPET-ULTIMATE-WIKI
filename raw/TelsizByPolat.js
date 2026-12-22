// ==========================================
// Numara Tabanlı GUI Mesajlaşma (v4 - Kaydırma Çubuklu Sohbet)
// Mappet 0.9 / Minecraft 1.12.2
// ==========================================
//
// KURULUM: Bir item'e / tuşa / komuta bağlayın, fonksiyon adı "main".
// (GUI içindeki tüm tıklamaları aynı dosyadaki "handler" işler.)
//
// ÖZELLİKLER:
// - Uzun mesajlar (500 karaktere kadar), kutuda alt satıra sarılır.
// - Sohbet kutusu kaydırılabilir: sağ kenardaki çubuk ya da fare tekerleği ile
//   eski mesajlara bakılır. En yeni mesaj en üstte durur (kutu her açıldığında
//   ve yeni mesaj geldiğinde en yeni mesaj hemen görünür).
// - GRUP: Ana ekranın solüstünde "Grup Oluştur" (numaraları tek tek
//   Onayla'yla ekle, sonra "Grubu Oluştur"). Grup üyelerinin ana ekranında
//   sağüstte "Grup Gir" çıkar. Birden fazla grup varsa "Grup 1", "Grup 2"...
//   butonlarıyla geçiş yapılır. Grubu kuran kişinin grup ekranında "Yönet"
//   butonu vardır: üye ekle (numarayla) / üye at.
// - NUMARA GİZLEME: Ana ekranın altında "Numaramı Gizle / Göster". Gizliyken
//   mesajlarda ve sohbet başlığında numaranın yerine "Gizli" yazar.
// - SOHBETLERİM: Sana yazan biri numarasını gizlese de cevap verebilmen için
//   ana ekranda sohbet listesi (numarası gizliyse "Gizli" görünür).
//
// Üyelik ve mesaj kayıtları oyuncu ADIYLA tutulur (numara değişse de bozulmaz),
// numaralar sadece ekranda gösterilir. Her şey sunucu state'lerinde saklanır.

var YASAKLI_NUMARALAR = ["3131", "6969", "6900", "6996", "1488"]; // istediğinizi ekleyin
var MAKS_MESAJ_UZUNLUK = 500;    // tek mesajın en fazla karakteri
var MAKS_SAKLANAN_MESAJ = 100;   // bir sohbette saklanan son mesaj sayısı
var MAKS_KAYIT_KARAKTER = 28000; // bir sohbet kaydının toplam karakter sınırı (kayıt güvenliği)
var YENI_MESAJ_USTTE = true;     // true: en yeni mesaj üstte (kutu açılınca hemen görünür)
                                 // false: normal sıra (kutu en eski mesajdan açılır)
var MAKS_GRUP_UYE = 8;           // bir grupta kurucu dahil en fazla kişi
var MAKS_GRUP_SAYISI = 5;        // bir oyuncunun üye olabileceği en fazla grup
var MAKS_SOHBET_LISTESI = 8;     // Sohbetlerim'de gösterilen en fazla kişi

// ---------- Genel yardımcılar ----------

function sunucuDurum(c)
{
    return c.getServer().getStates();
}

function numaraGecerliMi(s)
{
    return /^[0-9]{4}$/.test(s);
}

function numaraAl(c, isim)
{
    return String(sunucuDurum(c).getString("wp_isim_" + isim));
}

function numaraSahibi(c, numara)
{
    return String(sunucuDurum(c).getString("wp_num_" + numara));
}

function gizliMi(c, isim)
{
    return sunucuDurum(c).getNumber("wp_gizli_" + isim) === 1;
}

// Ekranda başkasına gösterilecek etiket: numara ya da "Gizli"
function etiket(c, isim)
{
    if (gizliMi(c, isim))
    {
        return "Gizli";
    }

    var n = numaraAl(c, isim);

    return n === "" ? "?" : n;
}

function csvOku(c, anahtar)
{
    var s = String(sunucuDurum(c).getString(anahtar));

    return s === "" ? [] : s.split(",");
}

function csvYaz(c, anahtar, dizi)
{
    if (dizi.length === 0)
    {
        sunucuDurum(c).reset(anahtar);
    }
    else
    {
        sunucuDurum(c).setString(anahtar, dizi.join(","));
    }
}

function temizle(metin)
{
    return String(metin)
        .replace(/[\r\n]+/g, " ")
        .replace(/\u00a7/g, "")   // § karakteri
        .replace(/\[/g, "(")      // Mappet biçim kodu başlatıcısı
        .trim()
        .substring(0, MAKS_MESAJ_UZUNLUK);
}

// ---------- Mesaj kayıtları ----------

function satirlariOku(c, anahtar)
{
    var s = String(sunucuDurum(c).getString(anahtar));

    return s.length > 0 ? s.split("\n") : [];
}

function satirEkle(c, anahtar, isim, metin)
{
    var satirlar = satirlariOku(c, anahtar);

    satirlar.push(isim + "|" + metin);

    if (satirlar.length > MAKS_SAKLANAN_MESAJ)
    {
        satirlar = satirlar.slice(-MAKS_SAKLANAN_MESAJ);
    }

    // Kayıt çok büyürse en eski mesajları at (state kayıt sınırına takılmasın)
    while (satirlar.length > 1 && satirlar.join("\n").length > MAKS_KAYIT_KARAKTER)
    {
        satirlar.shift();
    }

    sunucuDurum(c).setString(anahtar, satirlar.join("\n"));

    return satirlar;
}

// Sohbeti ekranda gösterilecek yazıya çevirir. Tüm mesajlar yazıya girer,
// uzunluğu kaydırmalı kutu halleder.
function sohbetYazisi(c, satirlar, benimIsim)
{
    if (satirlar.length === 0)
    {
        return "[7Henüz mesaj yok. İlk mesajı sen yaz!";
    }

    var parcalar = [];

    for (var i = 0; i < satirlar.length; i++)
    {
        var idx = satirlar[i].indexOf("|");
        var kimden = satirlar[i].substring(0, idx);
        var metin = satirlar[i].substring(idx + 1);
        var ad = kimden === benimIsim ? "Sen" : etiket(c, kimden);

        parcalar.push((kimden === benimIsim ? "[a" : "[b") + ad + "[r: " + metin);
    }

    if (YENI_MESAJ_USTTE)
    {
        parcalar.reverse();
    }

    return parcalar.join("\n");
}

function ozelAnahtar(a, b)
{
    return a < b ? "wp_sohbet_" + a + ":" + b : "wp_sohbet_" + b + ":" + a;
}

function grupMesajAnahtar(gid)
{
    return "wp_gm_" + gid;
}

// Sohbetlerim listesinde ilgili kişiyi en başa al
function sohbetListesineEkle(c, sahip, partner)
{
    var anahtar = "wp_sohbetlerim_" + sahip;
    var liste = csvOku(c, anahtar);
    var yeni = [partner];

    for (var i = 0; i < liste.length; i++)
    {
        if (liste[i] !== partner)
        {
            yeni.push(liste[i]);
        }
    }

    csvYaz(c, anahtar, yeni.slice(0, MAKS_SOHBET_LISTESI));
}

// ---------- Grup kayıtları ----------

function grupUyeleri(c, gid)
{
    return csvOku(c, "wp_grup_" + gid + "_uyeler");
}

function grupSahibi(c, gid)
{
    return String(sunucuDurum(c).getString("wp_grup_" + gid + "_sahip"));
}

function gruplarim(c, isim)
{
    return csvOku(c, "wp_gruplarim_" + isim);
}

function grupUyesiMi(c, gid, isim)
{
    return grupUyeleri(c, gid).indexOf(isim) !== -1;
}

// Bu oyuncunun gözünden grubun adı: "Grup 1", "Grup 2"...
function grupAdi(c, isim, gid)
{
    var idx = gruplarim(c, isim).indexOf(String(gid));

    return "Grup " + (idx === -1 ? "?" : (idx + 1));
}

function gruba_ekle(c, gid, isim)
{
    var uyeler = grupUyeleri(c, gid);
    var benim = gruplarim(c, isim);

    if (uyeler.indexOf(isim) === -1)
    {
        uyeler.push(isim);
        csvYaz(c, "wp_grup_" + gid + "_uyeler", uyeler);
    }

    if (benim.indexOf(String(gid)) === -1)
    {
        benim.push(String(gid));
        csvYaz(c, "wp_gruplarim_" + isim, benim);
    }
}

function gruptan_cikar(c, gid, isim)
{
    var uyeler = grupUyeleri(c, gid).filter(function (u) { return u !== isim; });
    var benim = gruplarim(c, isim).filter(function (g) { return g !== String(gid); });

    csvYaz(c, "wp_grup_" + gid + "_uyeler", uyeler);
    csvYaz(c, "wp_gruplarim_" + isim, benim);
}

// ---------- UI yardımcıları ----------

function ortaYazi(ui, metin, y, id)
{
    var l = ui.label(metin);

    if (id)
    {
        l.id(id);
    }

    l.rx(0.5, -150).ry(0.5, y).wh(300, 20);
    l.labelAnchor(0.5, 0.5);

    return l;
}

function hataYazisi(ui, y)
{
    var h = ortaYazi(ui, "", y, "hata");

    h.color(0xff5555);

    return h;
}

function metinKutusu(ui, id, x, y, w, maxUzunluk)
{
    var t = ui.textbox();

    t.id(id);
    t.maxLength(maxUzunluk);
    t.updateDelay(100);
    t.rx(0.5, x).ry(0.5, y).wh(w, 20);

    return t;
}

function dugme(ui, metin, id, x, y, w)
{
    var b = ui.button(metin);

    b.id(id);
    b.rx(0.5, x).ry(0.5, y).wh(w, 20);

    return b;
}

// Kaydırma çubuklu sohbet kutusu: arkada yarı saydam zemin, üstünde
// kaydırılabilir bir sütun (fare tekerleği + sağ kenarda çubuk)
function sohbetKutusu(ui, metin)
{
    var arka = ui.graphics();

    arka.rx(0.5, -150).ry(0.5, -90).wh(300, 170);
    arka.rect(0, 0, 300, 170, 0x88000000);

    var kutu = ui.column(2, 4);

    kutu.getCurrent().scroll().rx(0.5, -150).ry(0.5, -90).wh(300, 170);
    kutu.text(metin).id("mesajlar");
}

// Sağ üst köşedeki grup geçiş butonları ("Grup 1", "Grup 2"...)
function grupGecisButonlari(c, ui, isim, aktifGid)
{
    var liste = gruplarim(c, isim).slice(0, MAKS_GRUP_SAYISI);
    var n = liste.length;

    for (var i = 0; i < n; i++)
    {
        var b = ui.button("Grup " + (i + 1));

        b.id("gec_" + liste[i]);
        b.rx(1, -(n - i) * 62).ry(0, 5).wh(60, 20);

        if (String(liste[i]) === String(aktifGid))
        {
            b.background(0x22aa22);
        }
    }
}

function durumKaydet(p, tur, karsi)
{
    var d = p.getStates();

    d.setString("wp_tur", tur);
    d.setString("wp_karsi", String(karsi));
    d.setNumber("wp_acik", 1);
}

// ---------- Ekranlar ----------

function numaraEkraniAc(c, p)
{
    var ui = mappet.createUI(c, "handler").background();

    ortaYazi(ui, "Kendi Numaranızı Oluşturun", -50);
    metinKutusu(ui, "numara", -60, -20, 120, 4).tooltip("4 haneli bir numara yazın");
    hataYazisi(ui, 5);
    dugme(ui, "Onayla", "numara_ok", -60, 30, 120);

    p.openUI(ui);
}

function anaYaziMetni(c, p)
{
    return "Numaran: " + numaraAl(c, p.getName()) + (gizliMi(c, p.getName()) ? " (Gizli)" : "");
}

function anaEkranAc(c, p)
{
    var isim = p.getName();
    var ui = mappet.createUI(c, "handler").background();

    // Sol üst: Grup Oluştur
    var go = ui.button("Grup Oluştur").id("grup_olustur");

    go.rx(0, 5).ry(0, 5).wh(95, 20);

    // Sağ üst: Grup Gir (sadece bir grubu olanlarda)
    if (gruplarim(c, isim).length > 0)
    {
        var gg = ui.button("Grup Gir").id("grup_gir");

        gg.rx(1, -100).ry(0, 5).wh(95, 20);
    }

    ortaYazi(ui, anaYaziMetni(c, p), -60, "numara_yazi");

    var b = ui.button("Birine Mesaj Yaz").id("ana_yaz");

    b.rxy(0.5, 0.5).wh(160, 24).anchor(0.5);

    dugme(ui, "Sohbetlerim", "sohbetlerim", -80, 22, 160);

    // Alt: Numara gizleme + numara değiştirme
    var gz = ui.button(gizliMi(c, isim) ? "Numaramı Göster" : "Numaramı Gizle").id("gizle");

    gz.rx(0.5, -70).ry(1, -30).wh(140, 20);

    var nd = ui.button("Numarayı Değiştir").id("numara_degis");

    nd.rx(0, 5).ry(1, -30).wh(110, 20);

    p.openUI(ui);
}

function kimeEkraniAc(c, p)
{
    var ui = mappet.createUI(c, "handler").background();

    ortaYazi(ui, "Kime Yazmak İstiyorsun?", -50);
    metinKutusu(ui, "hedef", -60, -20, 120, 4).tooltip("Karşı tarafın 4 haneli numarası");
    hataYazisi(ui, 5);
    dugme(ui, "Devam", "kime_ok", -60, 30, 120);
    dugme(ui, "Geri", "geri_ana", -60, 55, 120);

    p.openUI(ui);
}

function sohbetlerimAc(c, p)
{
    var liste = csvOku(c, "wp_sohbetlerim_" + p.getName());
    var ui = mappet.createUI(c, "handler").background();
    var gizliSayac = 0;

    ortaYazi(ui, "Sohbetlerim", -110);

    if (liste.length === 0)
    {
        ortaYazi(ui, "[7Henüz sohbetin yok.", -20);
    }

    for (var i = 0; i < liste.length; i++)
    {
        var ad = etiket(c, liste[i]);

        if (ad === "Gizli")
        {
            gizliSayac++;
            ad = "Gizli " + gizliSayac;
        }

        dugme(ui, ad, "sohbet_" + liste[i], -80, -85 + i * 22, 160);
    }

    dugme(ui, "Geri", "geri_ana", -80, 105, 160);

    p.openUI(ui);
}

function ozelSohbetAc(c, p, partner)
{
    var benim = p.getName();
    var ui = mappet.createUI(c, "handler").background();

    ortaYazi(ui, "Sohbet: " + etiket(c, partner), -112);

    sohbetKutusu(ui, sohbetYazisi(c, satirlariOku(c, ozelAnahtar(benim, partner)), benim));

    metinKutusu(ui, "mesaj", -150, 90, 220, MAKS_MESAJ_UZUNLUK);
    dugme(ui, "Gönder", "gonder", 75, 90, 75);
    dugme(ui, "Geri", "geri_ana", -150, 115, 80);

    durumKaydet(p, "ozel", partner);
    p.openUI(ui);
}

function grupOlusturAc(c, p)
{
    sunucuDurum(c).reset("wp_taslak_" + p.getName());

    var ui = mappet.createUI(c, "handler").background();

    ortaYazi(ui, "Grup Oluştur", -112);
    ortaYazi(ui, "Grup oluşturmak istediğin kişilerin numaralarını yaz", -60);
    metinKutusu(ui, "grup_no", -60, -35, 120, 4).tooltip("Tek tek yaz, her seferinde Onayla'ya bas");
    hataYazisi(ui, -10);
    dugme(ui, "Onayla", "grup_onayla", -60, 14, 120);

    var liste = ui.text("[7Eklenenler: henüz kimse yok").id("liste");

    liste.rx(0.5, -150).ry(0.5, 42).wh(300, 30);
    liste.textAnchor(0.5);

    dugme(ui, "Grubu Oluştur", "grup_kur", -60, 80, 120);
    dugme(ui, "Geri", "geri_ana", -60, 105, 120);

    p.openUI(ui);
}

function grupSecAc(c, p)
{
    var liste = gruplarim(c, p.getName());
    var ui = mappet.createUI(c, "handler").background();

    ortaYazi(ui, "Grup Seç", -110);

    for (var i = 0; i < liste.length; i++)
    {
        dugme(ui, "Grup " + (i + 1) + " (" + grupUyeleri(c, liste[i]).length + " üye)", "gec_" + liste[i], -80, -85 + i * 22, 160);
    }

    dugme(ui, "Geri", "geri_ana", -80, 105, 160);

    p.openUI(ui);
}

function grupSohbetAc(c, p, gid)
{
    var benim = p.getName();
    var ui = mappet.createUI(c, "handler").background();

    ortaYazi(ui, grupAdi(c, benim, gid) + "  (" + grupUyeleri(c, gid).length + " üye)", -112);
    grupGecisButonlari(c, ui, benim, gid);

    sohbetKutusu(ui, sohbetYazisi(c, satirlariOku(c, grupMesajAnahtar(gid)), benim));

    metinKutusu(ui, "mesaj", -150, 90, 220, MAKS_MESAJ_UZUNLUK);
    dugme(ui, "Gönder", "gonder", 75, 90, 75);
    dugme(ui, "Geri", "geri_ana", -150, 115, 80);

    // Sadece grubu kuran kişide: Yönet butonu
    if (grupSahibi(c, gid) === benim)
    {
        dugme(ui, "Yönet", "yonet", 70, 115, 80);
    }

    durumKaydet(p, "grup", gid);
    p.openUI(ui);
}

function grupYonetAc(c, p, gid)
{
    var uyeler = grupUyeleri(c, gid);
    var sahip = grupSahibi(c, gid);
    var ui = mappet.createUI(c, "handler").background();
    var gizliSayac = 0;

    ortaYazi(ui, grupAdi(c, p.getName(), gid) + " - Yönetim", -112);
    ortaYazi(ui, "Üye eklemek için numara yaz:", -88);
    metinKutusu(ui, "uye_no", -150, -66, 200, 4);
    dugme(ui, "Ekle", "uye_ekle", 55, -66, 95);
    hataYazisi(ui, -42);

    var sira = 0;

    for (var i = 0; i < uyeler.length; i++)
    {
        if (uyeler[i] === sahip)
        {
            continue;
        }

        var x = (sira % 2 === 0) ? -150 : 5;
        var y = -18 + Math.floor(sira / 2) * 22;
        var ad = etiket(c, uyeler[i]);

        // Numarasını gizleyen üyeler "Gizli 1", "Gizli 2"... diye görünür
        if (ad === "Gizli")
        {
            gizliSayac++;
            ad = "Gizli " + gizliSayac;
        }

        var l = ui.label(ad);

        l.rx(0.5, x).ry(0.5, y).wh(90, 20);
        l.labelAnchor(0, 0.5);

        dugme(ui, "At", "at_" + uyeler[i], x + 92, y, 55);

        sira++;
    }

    if (sira === 0)
    {
        ortaYazi(ui, "[7Grupta senden başka üye yok.", -10);
    }

    dugme(ui, "Geri", "geri_grup", -60, 85, 120);

    durumKaydet(p, "grup", gid);
    p.openUI(ui);
}

// ---------- Giriş noktası ----------

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer())
    {
        return;
    }

    if (numaraAl(c, p.getName()) === "")
    {
        numaraEkraniAc(c, p);
    }
    else
    {
        anaEkranAc(c, p);
    }
}

// ---------- GUI tıklamaları ----------

function handler(c)
{
    var p = c.getSubject();

    if (!p)
    {
        return;
    }

    var ctx = p.getUIContext();

    if (!ctx)
    {
        return;
    }

    if (ctx.isClosed())
    {
        p.getStates().setNumber("wp_acik", 0);
        return;
    }

    var son = String(ctx.getLast());

    try
    {
        if (son === "numara_ok")        { numaraOnayla(c, p, ctx); }
        else if (son === "ana_yaz")     { kimeEkraniAc(c, p); }
        else if (son === "numara_degis") { numaraEkraniAc(c, p); }
        else if (son === "kime_ok")     { kimeOnayla(c, p, ctx); }
        else if (son === "geri_ana")
        {
            p.getStates().setNumber("wp_acik", 0);
            anaEkranAc(c, p);
        }
        else if (son === "gizle")       { gizleDegistir(c, p, ctx); }
        else if (son === "sohbetlerim") { sohbetlerimAc(c, p); }
        else if (son.indexOf("sohbet_") === 0)
        {
            ozelSohbetAc(c, p, son.substring(7));
        }
        else if (son === "gonder")      { mesajGonder(c, p, ctx); }
        else if (son === "grup_olustur") { grupOlusturAc(c, p); }
        else if (son === "grup_onayla") { grupTaslagaEkle(c, p, ctx); }
        else if (son === "grup_kur")    { grupKur(c, p, ctx); }
        else if (son === "grup_gir")
        {
            var liste = gruplarim(c, p.getName());

            if (liste.length === 1)
            {
                grupSohbetAc(c, p, liste[0]);
            }
            else if (liste.length > 1)
            {
                grupSecAc(c, p);
            }
        }
        else if (son.indexOf("gec_") === 0)
        {
            var gid = son.substring(4);

            if (grupUyesiMi(c, gid, p.getName()))
            {
                grupSohbetAc(c, p, gid);
            }
            else
            {
                p.send("§c[Grup] Bu grubun üyesi değilsin.");
                anaEkranAc(c, p);
            }
        }
        else if (son === "yonet")       { yonetAc(c, p); }
        else if (son === "geri_grup")
        {
            var g1 = String(p.getStates().getString("wp_karsi"));

            if (grupUyesiMi(c, g1, p.getName())) { grupSohbetAc(c, p, g1); } else { anaEkranAc(c, p); }
        }
        else if (son === "uye_ekle")    { uyeEkle(c, p, ctx); }
        else if (son.indexOf("at_") === 0) { uyeAt(c, p, son.substring(3)); }
    }
    catch (e)
    {
        mappet.getLogger().error("numara_mesaj handler hata (" + son + "): " + e);
        p.send("§c[Mesaj] Bir hata oluştu (sunucu loguna bakın).");
    }
}

// ---------- Numara ----------

function numaraOnayla(c, p, ctx)
{
    var girilen = String(ctx.getData().getString("numara")).trim();
    var hata = ctx.get("hata");

    if (!numaraGecerliMi(girilen))
    {
        hata.label("Numara tam olarak 4 rakamdan oluşmalı.");
        return;
    }

    if (YASAKLI_NUMARALAR.indexOf(girilen) !== -1)
    {
        hata.label("Bu numara kullanılamaz, başka bir numara seç.");
        return;
    }

    var sahip = numaraSahibi(c, girilen);

    if (sahip !== "" && sahip !== p.getName())
    {
        hata.label("Bu numara başkası tarafından kullanılıyor.");
        return;
    }

    var g = sunucuDurum(c);
    var eski = numaraAl(c, p.getName());

    if (eski !== "" && eski !== girilen)
    {
        g.reset("wp_num_" + eski);
    }

    g.setString("wp_num_" + girilen, p.getName());
    g.setString("wp_isim_" + p.getName(), girilen);

    p.send("§a[Mesaj] Numaran: " + girilen);
    anaEkranAc(c, p);
}

function gizleDegistir(c, p, ctx)
{
    var isim = p.getName();
    var yeni = gizliMi(c, isim) ? 0 : 1;

    sunucuDurum(c).setNumber("wp_gizli_" + isim, yeni);

    ctx.get("gizle").label(yeni === 1 ? "Numaramı Göster" : "Numaramı Gizle");
    ctx.get("numara_yazi").label(anaYaziMetni(c, p));
}

// ---------- Özel mesaj ----------

function kimeOnayla(c, p, ctx)
{
    var girilen = String(ctx.getData().getString("hedef")).trim();
    var hata = ctx.get("hata");

    if (!numaraGecerliMi(girilen))
    {
        hata.label("Numara tam olarak 4 rakamdan oluşmalı.");
        return;
    }

    var partner = numaraSahibi(c, girilen);

    if (partner === "")
    {
        hata.label("Bu numara kayıtlı değil.");
        return;
    }

    if (partner === p.getName())
    {
        hata.label("Kendi numarana yazamazsın.");
        return;
    }

    ozelSohbetAc(c, p, partner);
}

function mesajGonder(c, p, ctx)
{
    var durum = p.getStates();
    var tur = String(durum.getString("wp_tur"));
    var karsi = String(durum.getString("wp_karsi"));

    if (karsi === "")
    {
        return;
    }

    durum.setNumber("wp_acik", 1);

    var metin = temizle(ctx.getData().getString("mesaj"));

    if (metin === "")
    {
        return;
    }

    if (tur === "grup")
    {
        grupMesajGonder(c, p, ctx, karsi, metin);
    }
    else
    {
        ozelMesajGonder(c, p, ctx, karsi, metin);
    }
}

function kutuyuTemizle(ctx)
{
    ctx.get("mesaj").label("");
    ctx.getData().setString("mesaj", "");
}

function ozelMesajGonder(c, p, ctx, partner, metin)
{
    var benim = p.getName();
    var satirlar = satirEkle(c, ozelAnahtar(benim, partner), benim, metin);

    sohbetListesineEkle(c, benim, partner);
    sohbetListesineEkle(c, partner, benim);

    ctx.get("mesajlar").label(sohbetYazisi(c, satirlar, benim));
    kutuyuTemizle(ctx);

    var alici = c.getServer().getPlayer(partner);

    if (!alici)
    {
        return; // çevrimdışı: mesaj kayıtlı, açınca görecek
    }

    var canli = false;

    try
    {
        var ad = alici.getStates();
        var actx = alici.getUIContext();

        if (actx && ad.getNumber("wp_acik") === 1 && String(ad.getString("wp_tur")) === "ozel"
            && String(ad.getString("wp_karsi")) === benim && actx.get("mesajlar"))
        {
            actx.get("mesajlar").label(sohbetYazisi(c, satirlar, partner));
            actx.sendToPlayer();
            canli = true;
        }
    }
    catch (e)
    {
        mappet.getLogger().error("numara_mesaj canli guncelleme hata: " + e);
    }

    if (!canli)
    {
        alici.send("§a[Mesaj] §f" + etiket(c, benim) + " §asana yazdı: §f" + metin + " §7(Sohbetlerim'den cevap verebilirsin)");
    }
}

// ---------- Grup ----------

function grupTaslagaEkle(c, p, ctx)
{
    var girilen = String(ctx.getData().getString("grup_no")).trim();
    var hata = ctx.get("hata");

    if (!numaraGecerliMi(girilen))
    {
        hata.label("Numara tam olarak 4 rakamdan oluşmalı.");
        return;
    }

    var kisi = numaraSahibi(c, girilen);

    if (kisi === "")
    {
        hata.label("Bu numara kayıtlı değil.");
        return;
    }

    if (kisi === p.getName())
    {
        hata.label("Kendini zaten eklemene gerek yok.");
        return;
    }

    var taslak = csvOku(c, "wp_taslak_" + p.getName());

    if (taslak.indexOf(kisi) !== -1)
    {
        hata.label("Bu numara zaten eklendi.");
        return;
    }

    if (taslak.length + 1 >= MAKS_GRUP_UYE)
    {
        hata.label("Grup en fazla " + MAKS_GRUP_UYE + " kişi olabilir.");
        return;
    }

    if (gruplarim(c, kisi).length >= MAKS_GRUP_SAYISI)
    {
        hata.label("Bu kişi en fazla " + MAKS_GRUP_SAYISI + " gruba üye olabilir.");
        return;
    }

    taslak.push(kisi);
    csvYaz(c, "wp_taslak_" + p.getName(), taslak);

    hata.label("");
    ctx.get("grup_no").label("");
    ctx.getData().setString("grup_no", "");
    ctx.get("liste").label("Eklenenler: " + taslak.map(function (k) { return numaraAl(c, k); }).join(", "));
}

function grupKur(c, p, ctx)
{
    var benim = p.getName();
    var taslak = csvOku(c, "wp_taslak_" + benim);

    if (taslak.length === 0)
    {
        ctx.get("hata").label("Önce en az bir numara ekle (Onayla).");
        return;
    }

    if (gruplarim(c, benim).length >= MAKS_GRUP_SAYISI)
    {
        ctx.get("hata").label("En fazla " + MAKS_GRUP_SAYISI + " gruba üye olabilirsin.");
        return;
    }

    var g = sunucuDurum(c);
    var gid = Math.floor(g.getNumber("wp_grup_sayac")) + 1;

    g.setNumber("wp_grup_sayac", gid);
    g.setString("wp_grup_" + gid + "_sahip", benim);

    gruba_ekle(c, gid, benim);

    for (var i = 0; i < taslak.length; i++)
    {
        gruba_ekle(c, gid, taslak[i]);

        var uye = c.getServer().getPlayer(taslak[i]);

        if (uye)
        {
            uye.send("§a[Grup] " + etiket(c, benim) + " seni bir gruba ekledi: " + grupAdi(c, taslak[i], gid) + " (ana ekranda sağüstteki Grup Gir)");
        }
    }

    sunucuDurum(c).reset("wp_taslak_" + benim);
    p.send("§a[Grup] Grup oluşturuldu: " + grupAdi(c, benim, gid));
    grupSohbetAc(c, p, String(gid));
}

function grupMesajGonder(c, p, ctx, gid, metin)
{
    var benim = p.getName();

    if (!grupUyesiMi(c, gid, benim))
    {
        p.send("§c[Grup] Artık bu grubun üyesi değilsin.");
        anaEkranAc(c, p);
        return;
    }

    var satirlar = satirEkle(c, grupMesajAnahtar(gid), benim, metin);

    ctx.get("mesajlar").label(sohbetYazisi(c, satirlar, benim));
    kutuyuTemizle(ctx);

    var uyeler = grupUyeleri(c, gid);

    for (var i = 0; i < uyeler.length; i++)
    {
        if (uyeler[i] === benim)
        {
            continue;
        }

        var alici = c.getServer().getPlayer(uyeler[i]);

        if (!alici)
        {
            continue;
        }

        var canli = false;

        try
        {
            var ad = alici.getStates();
            var actx = alici.getUIContext();

            if (actx && ad.getNumber("wp_acik") === 1 && String(ad.getString("wp_tur")) === "grup"
                && String(ad.getString("wp_karsi")) === String(gid) && actx.get("mesajlar"))
            {
                actx.get("mesajlar").label(sohbetYazisi(c, satirlar, uyeler[i]));
                actx.sendToPlayer();
                canli = true;
            }
        }
        catch (e)
        {
            mappet.getLogger().error("numara_mesaj grup canli guncelleme hata: " + e);
        }

        if (!canli)
        {
            alici.send("§a[" + grupAdi(c, uyeler[i], gid) + "] §f" + etiket(c, benim) + "§a: §f" + metin);
        }
    }
}

function yonetAc(c, p)
{
    var gid = String(p.getStates().getString("wp_karsi"));

    if (grupSahibi(c, gid) !== p.getName())
    {
        p.send("§c[Grup] Sadece grubu kuran kişi yönetebilir.");
        return;
    }

    grupYonetAc(c, p, gid);
}

function uyeEkle(c, p, ctx)
{
    var gid = String(p.getStates().getString("wp_karsi"));
    var hata = ctx.get("hata");

    if (grupSahibi(c, gid) !== p.getName())
    {
        hata.label("Sadece grubu kuran kişi üye ekleyebilir.");
        return;
    }

    var girilen = String(ctx.getData().getString("uye_no")).trim();

    if (!numaraGecerliMi(girilen))
    {
        hata.label("Numara tam olarak 4 rakamdan oluşmalı.");
        return;
    }

    var kisi = numaraSahibi(c, girilen);

    if (kisi === "")
    {
        hata.label("Bu numara kayıtlı değil.");
        return;
    }

    if (grupUyesiMi(c, gid, kisi))
    {
        hata.label("Bu kişi zaten grupta.");
        return;
    }

    if (grupUyeleri(c, gid).length >= MAKS_GRUP_UYE)
    {
        hata.label("Grup en fazla " + MAKS_GRUP_UYE + " kişi olabilir.");
        return;
    }

    if (gruplarim(c, kisi).length >= MAKS_GRUP_SAYISI)
    {
        hata.label("Bu kişi en fazla " + MAKS_GRUP_SAYISI + " gruba üye olabilir.");
        return;
    }

    gruba_ekle(c, gid, kisi);

    var uye = c.getServer().getPlayer(kisi);

    if (uye)
    {
        uye.send("§a[Grup] " + etiket(c, p.getName()) + " seni bir gruba ekledi: " + grupAdi(c, kisi, gid));
    }

    grupYonetAc(c, p, gid);
}

function uyeAt(c, p, atilacak)
{
    var gid = String(p.getStates().getString("wp_karsi"));

    if (grupSahibi(c, gid) !== p.getName() || atilacak === p.getName() || !grupUyesiMi(c, gid, atilacak))
    {
        return;
    }

    var adi = grupAdi(c, atilacak, gid);

    gruptan_cikar(c, gid, atilacak);

    var uye = c.getServer().getPlayer(atilacak);

    if (uye)
    {
        uye.send("§c[Grup] " + adi + " grubundan çıkarıldın.");
    }

    grupYonetAc(c, p, gid);
}