# KaranlikPortalPolat.js — menuAc() (satır 1084)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  EKRANLAR
// ---------------------------------------------------
function menuAc(c, p)
{
    var hedefler = hedefleriAl(c, p);
    var ui = mappet.createUI(c, "handler").background();

    krediYaz(ui);
    ortaYazi(ui, "Hangi evrene gitmek istiyorsun?", -78);

    for (var i = 0; i < hedefler.length; i++)
    {
        var x = (i % 2 === 0) ? -150 : 5;
        var y = -52 + Math.floor(i / 2) * 24;

        dugme(ui, hedefler[i].ad, "h_" + i, x, y, 145);
    }

    // Oyuncuya ışınlan butonu: hedef butonların altında
    if (oyuncuTpIzinli(c, p))
    {
        var satirSayisi = Math.ceil(hedefler.length / 2);

        dugme(ui, "Oyuncuya Işınlan", "tp_menu", -150, -52 + satirSayisi * 24 + 4, 300);
    }

    // Düzenle: herkes görür (herkes kendi butonlarını ve resmini ayarlar)
    {
        var d = ui.button("Düzenle").id("duzenle");

        d.rx(0, 5).ry(0.5, -10).wh(70, 20);
    }

    // Yetkiler butonu: sadece sahip görür
    if (sahipMi(c, p))
    {
        var y = ui.button("Yetkiler").id("yetkiler");

        y.rx(0, 5).ry(0.5, 14).wh(70, 20);
    }

    p.openUI(ui);
}
```
