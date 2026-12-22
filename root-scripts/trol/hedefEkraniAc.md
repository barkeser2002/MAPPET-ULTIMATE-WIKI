# trol.js — hedefEkraniAc() (satır 282)

[← trol.js](index.md) · [← Master](../../wiki.md)

```javascript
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
```
