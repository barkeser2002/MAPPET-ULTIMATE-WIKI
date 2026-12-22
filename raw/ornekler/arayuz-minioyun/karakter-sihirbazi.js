// KARAKTER SİHİRBAZI - İleri/geri gidilebilen dört adımlı form: ad, sınıf, puanlar, özet.
// Kurulum: main fonksiyonunu bir tuşa, NPC'ye ya da player_login tetikleyicisine bağla.

var SINIFLAR = [
    { ad: "Savaşçı", acik: "Yakın dövüşte güçlü. Ağır zırh giyer.", puan: [6, 3, 1] },
    { ad: "Okçu",    acik: "Uzaktan vurur, çabuk hareket eder.",     puan: [3, 6, 1] },
    { ad: "Büyücü",  acik: "Büyü yapar, canı azdır.",                puan: [1, 3, 6] }
];
var OZELLIK = ["Güç", "Çeviklik", "Zekâ"];
var DAGIT = 5;                               // oyuncunun dağıtacağı ek puan
var W = 260, H = 180;

function oku(ad)
{
    var ham = mappet.get("sihirbaz." + ad);

    return ham ? JSON.parse(String(ham)) : { adim: 0, ad: "", soyad: "", sinif: 0, ek: [0, 0, 0] };
}

function yaz(ad, s) { mappet.set("sihirbaz." + ad, JSON.stringify(s)); }

function main(c)
{
    var p = c.getPlayer();                   // NPC'ye tıklanınca subject NPC'dir, bu yöntem oyuncuyu verir

    if (!p) return;
    if (p.getStates().getNumber("krk_var") === 1)
    {
        p.send("§7Karakterin: §f" + p.getStates().getString("krk_ad") + " §7(" + p.getStates().getString("krk_sinif") + ")");
        return;
    }

    ciz(c, p, oku(String(p.getName())));
}

function yer(b, x, y, w, h) { return b.rx(0.5, x - W / 2).ry(0.5, y - H / 2).wh(w, h); }

function kalanPuan(s) { return DAGIT - s.ek[0] - s.ek[1] - s.ek[2]; }

// Her adım menüyü baştan kurar; taslak bellekte durduğu için geri dönünce kaybolmaz
function ciz(c, p, s)
{
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5);
    var basliklar = ["Kimlik", "Sınıf", "Özellikler", "Özet"], i;

    g.rect(0, 0, W, H, 0xf0191d27);

    for (i = 0; i < 4; i++)                  // üstteki adım göstergesi
    {
        g.rect(10 + i * 61, 10, 57, 3, i <= s.adim ? 0xff4f8cff : 0xff333c4e);
        g.text(basliklar[i], 38 + i * 61, 17, i === s.adim ? 0xffffffff : 0xff7a8498, 0.5, 0);
    }

    if (s.adim === 0)
    {
        yer(ui.label("Ad").color(0xaab2c4), 30, 44, 90, 10);
        yer(ui.textbox(s.ad, 16).id("ad"), 30, 56, 200, 18);
        yer(ui.label("Soyad").color(0xaab2c4), 30, 84, 90, 10);
        yer(ui.textbox(s.soyad, 16).id("soyad"), 30, 96, 200, 18);
    }
    else if (s.adim === 1)
    {
        for (i = 0; i < SINIFLAR.length; i++)
        {
            yer(ui.button(SINIFLAR[i].ad).id("sinif_" + i), 16 + i * 77, 42, 74, 22)
                .background(i === s.sinif ? 0x2f6fde : 0x3a4252);
        }

        g.text(SINIFLAR[s.sinif].acik, W / 2, 80, 0xffd0d6e2, 0.5, 0);

        for (i = 0; i < 3; i++) cubuk(g, i, SINIFLAR[s.sinif].puan[i], 98);
    }
    else if (s.adim === 2)
    {
        g.text("Kalan puan: §e" + kalanPuan(s), W / 2, 40, 0xffffffff, 0.5, 0);

        for (i = 0; i < 3; i++)
        {
            cubuk(g, i, SINIFLAR[s.sinif].puan[i] + s.ek[i], 60);
            yer(ui.button("-").id("eksi_" + i), 210, 56 + i * 16, 14, 13).enabled(s.ek[i] > 0);
            yer(ui.button("+").id("arti_" + i), 228, 56 + i * 16, 14, 13).enabled(kalanPuan(s) > 0);
        }
    }
    else
    {
        g.text("§l" + s.ad + " " + s.soyad, W / 2, 48, 0xffffffff, 0.5, 0);
        g.text("§b" + SINIFLAR[s.sinif].ad, W / 2, 62, 0xffffffff, 0.5, 0);

        for (i = 0; i < 3; i++) cubuk(g, i, SINIFLAR[s.sinif].puan[i] + s.ek[i], 82);
    }

    yer(ui.label("").id("hata").color(0xff6b5e).labelAnchor(0.5, 0.5), 10, 134, W - 20, 12);
    yer(ui.button("Geri").id("geri").background(0x3a4252), 14, 152, 80, 20).enabled(s.adim > 0);
    yer(ui.button(s.adim === 3 ? "Oluştur" : "İleri").id("ileri").background(s.adim === 3 ? 0x2e7d32 : 0x2f6fde), 166, 152, 80, 20);

    yaz(String(p.getName()), s);
    p.openUI(ui, true);
}

function cubuk(g, i, puan, y)
{
    g.text(OZELLIK[i], 20, y + i * 16, 0xffaab2c4);
    g.rect(80, y + i * 16, 110, 8, 0xff2a3142);
    g.rect(80, y + i * 16, puan * 10, 8, [0xffe5564f, 0xff45c97a, 0xff4f8cff][i]);
    g.text(String(puan), 194, y + i * 16, 0xffffffff);
}

function temizAd(t)
{
    t = String(t).replace(/[^A-Za-zÇĞİÖŞÜçğıöşü]/g, "");

    // "i" harfinin büyüğü Türkçede "İ"dir, toUpperCase "I" verir
    return (t.charAt(0) === "i" ? "İ" : t.charAt(0).toUpperCase()) + t.substring(1, 16);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed() || p.getStates().getNumber("krk_var") === 1) return;      // karakter bir kez kurulur

    var son = String(ctx.getLast() || ""), s = oku(String(p.getName()));

    if (s.adim === 0)                        // yazılanı her çağrıda taslağa al
    {
        s.ad = temizAd(ctx.getData().getString("ad"));
        s.soyad = temizAd(ctx.getData().getString("soyad"));
        yaz(String(p.getName()), s);
    }

    var sira = Number(son.substring(son.indexOf("_") + 1));

    if (son.indexOf("sinif_") === 0) { s.sinif = sira; s.ek = [0, 0, 0]; }
    else if (son.indexOf("arti_") === 0 && kalanPuan(s) > 0) s.ek[sira]++;
    else if (son.indexOf("eksi_") === 0 && s.ek[sira] > 0) s.ek[sira]--;
    else if (son === "geri" && s.adim > 0) s.adim--;
    else if (son === "ileri")
    {
        if (s.adim === 0 && (s.ad.length < 2 || s.soyad.length < 2)) { ctx.get("hata").label("Ad ve soyad en az 2 harf olmalı."); return; }
        if (s.adim === 2 && kalanPuan(s) > 0) { ctx.get("hata").label("Dağıtılmamış " + kalanPuan(s) + " puanın var."); return; }
        if (s.adim === 3) { bitir(p, s); return; }

        s.adim++;
    }
    else return;                             // yazı kutusu: menüyü yeniden kurma

    ciz(c, p, s);
}

function bitir(p, s)
{
    var st = p.getStates();

    st.setString("krk_ad", s.ad + " " + s.soyad);
    st.setString("krk_sinif", SINIFLAR[s.sinif].ad);

    for (var i = 0; i < 3; i++) st.setNumber("krk_puan_" + i, SINIFLAR[s.sinif].puan[i] + s.ek[i]);

    st.setNumber("krk_var", 1);
    mappet.set("sihirbaz." + p.getName(), null);
    p.closeUI();
    p.sendTitleDurations(10, 50, 10);
    p.sendTitle("§b" + s.ad + " " + s.soyad);
    p.sendSubtitle("§7" + SINIFLAR[s.sinif].ad + " olarak yola çıktın");
}
