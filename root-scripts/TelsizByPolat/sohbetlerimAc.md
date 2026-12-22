# TelsizByPolat.js — sohbetlerimAc() (satır 413)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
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
```
