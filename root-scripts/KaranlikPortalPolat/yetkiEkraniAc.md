# KaranlikPortalPolat.js — yetkiEkraniAc() (satır 1151)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function yetkiEkraniAc(c, p)
{
    if (!sahipMi(c, p)) return;

    var isimler = cevrimiciIsimler(c, String(p.getName()));
    var ui = mappet.createUI(c, "handler").background();

    krediYaz(ui);
    ortaYazi(ui, "Yetki Yönetimi", -112);

    var t = ui.text(yetkiMetni(c));

    t.rx(0.5, -150).ry(0.5, -94).wh(300, 44);

    if (isimler.length > 0)
    {
        var liste = ui.stringList(isimler, 0);

        liste.id("yetki_liste");
        liste.background(0x88000000);
        liste.rx(0.5, -150).ry(0.5, -46).wh(300, 60);
    }
    else
    {
        ortaYazi(ui, "Çevrimiçi başka oyuncu yok, ismi elle yaz.", -26);
    }

    var ad = ui.textbox();

    ad.id("yetki_ad");
    ad.maxLength(16);
    ad.updateDelay(100);
    ad.tooltip("Oyuncu ismi (boşsa listedeki seçili oyuncu)", 0);
    ad.rx(0.5, -150).ry(0.5, 18).wh(300, 20);

    var t1 = ui.toggle("Düzenle yetkisi", true).id("t_duzenle");

    t1.rx(0.5, -150).ry(0.5, 42).wh(145, 20);

    var t2 = ui.toggle("Işınlanma yetkisi", true).id("t_tp");

    t2.rx(0.5, 5).ry(0.5, 42).wh(145, 20);

    ortaYazi(ui, "", 66, "durum");

    dugme(ui, "Yetki Ver", "yetki_ver", -150, 88, 145);
    dugme(ui, "Yetkiyi Al", "yetki_al", 5, 88, 145);
    dugme(ui, "Geri", "geri", -150, 112, 300);

    p.openUI(ui, true);
}
```
