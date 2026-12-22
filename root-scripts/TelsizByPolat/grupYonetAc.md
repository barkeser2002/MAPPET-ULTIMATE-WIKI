# TelsizByPolat.js — grupYonetAc() (satır 525)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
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
```
