# KaranlikPortalPolat.js — duzenleAc() (satır 1323)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function duzenleAc(c, p)
{
    var ui = mappet.createUI(c, "handler").background();
    var yetkili = duzenleyebilirMi(c, p);

    krediYaz(ui);

    var benim = kisiselButonlar(p);
    var adlar = [];

    for (var b = 0; b < benim.length; b++) adlar.push(benim[b].ad);

    var liste = adlar.length > 0 ? adlar.join(", ") : "yok";

    if (liste.length > 44) liste = liste.substring(0, 43) + "…";

    ortaYazi(ui, "Kendi Butonların: " + liste, -106);
    ortaYazi(ui, "Buton ismi (örn. Test1)", -80);

    var ad = ui.textbox();

    ad.id("ad");
    ad.maxLength(16);
    ad.updateDelay(100);
    ad.rx(0.5, -150).ry(0.5, -62).wh(300, 20);

    ortaYazi(ui, "Komut (örn. /warp test1)", -36);

    var komut = ui.textbox();

    komut.id("komut");
    komut.maxLength(200);
    komut.updateDelay(100);
    komut.rx(0.5, -150).ry(0.5, -18).wh(300, 20);

    // Sadece yetkililer: butonu herkese göster (sunucu yetkisiyle çalışan GENEL buton)
    if (yetkili)
    {
        var g = ui.toggle("Herkese göster (genel buton)", false).id("genel");

        g.rx(0.5, -150).ry(0.5, 6).wh(300, 20);
    }

    ortaYazi(ui, "", 30, "durum");

    dugme(ui, "Kaydet", "kaydet", -150, 54, 145);
    dugme(ui, "Sil", "sil", 5, 54, 145);
    dugme(ui, "Geri", "geri", -150, 78, 300);
    dugme(ui, "Resmi Düzenle", "resim", -150, 102, 300);

    p.openUI(ui);
}
```
