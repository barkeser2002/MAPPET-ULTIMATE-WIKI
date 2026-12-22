# KaranlikPortalPolat.js — tpEkraniAc() (satır 830)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Menüdeki "Oyuncuya Işınlan" ekranı
function tpEkraniAc(c, p)
{
    if (!oyuncuTpIzinli(c, p))
    {
        p.send("§c[Portal] Oyuncuya ışınlanma yetkin yok.");

        return;
    }

    var isimler = cevrimiciIsimler(c, String(p.getName()));
    var ui = mappet.createUI(c, "handler").background();

    krediYaz(ui);
    ortaYazi(ui, "Hangi oyuncuya ışınlanmak istiyorsun?", -100);

    if (isimler.length > 0)
    {
        var liste = ui.stringList(isimler, 0);

        liste.id("oyuncu_liste");
        liste.background(0x88000000);
        liste.rx(0.5, -150).ry(0.5, -76).wh(300, 84);
    }
    else
    {
        ortaYazi(ui, "Çevrimiçi başka oyuncu yok.", -40);
    }

    ortaYazi(ui, "Ya da ismini yaz:", 10);

    var ad = ui.textbox();

    ad.id("oyuncu_ad");
    ad.maxLength(32);
    ad.updateDelay(100);
    ad.rx(0.5, -150).ry(0.5, 32).wh(300, 20);

    ortaYazi(ui, "", 56, "durum");

    dugme(ui, "Portal Aç", "tp_ac", -150, 80, 145);
    dugme(ui, "Yenile", "tp_yenile", 5, 80, 145);
    dugme(ui, "Geri", "geri", -150, 104, 300);

    p.openUI(ui, true);
}
```
