# eldrixkorku.js — durdurHepsi() (satır 2499)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// Çalışan tüm döngüleri iptal eder, sesleri keser, iksirleri, kilitleri ve sahte ekranları temizler.
// (Önceden gönderilmiş sahte morphlar kendi süreleri dolunca kendiliğinden kaybolur.)
function durdurHepsi(c, panelGeri)
{
    var ben = c.getSubject();
    var benAd = (ben !== null && ben !== undefined) ? kucuk(ben.getName()) : "";
    var st = sunucuState(c);
    var etkili = jsonOku(st, K_ETKILI, []);
    var l = tumOyuncular(c);
    var benSahne = false;
    var i, j;

    for (i = 0; i < l.length; i++)
    {
        var ad = String(l[i].getName());

        jetonArtir(c, ad);

        var listede = false;

        for (j = 0; j < etkili.length; j++)
        {
            if (kucuk(etkili[j]) === kucuk(ad)) listede = true;
        }

        if (!listede) continue;

        try { l[i].stopAllSounds(); } catch (e1) {}

        for (j = 0; j < DURDUR_IKSIRLER.length; j++)
        {
            try
            {
                var pt = mappet.getPotion(DURDUR_IKSIRLER[j]);

                if (pt) l[i].removePotion(pt);
            }
            catch (e2) {}
        }

        kilitKaldir(l[i]);

        try
        {
            var ps = l[i].getStates();
            var acikti = (Number(ps.getNumber(K_SAHNE_ACIK)) === 1);

            ps.setNumber(K_KILIT, 0);
            ps.setNumber(K_SAHNE_ACIK, 0);
            ps.setNumber(K_SAHNE, Number(ps.getNumber(K_SAHNE)) + 1);

            if (acikti)
            {
                l[i].closeUI();

                if (kucuk(ad) === benAd) benSahne = true;
            }
        }
        catch (e3) {}
    }

    jsonYaz(st, K_ETKILI, []);

    if (benSahne && panelGeri === true) panelAc(c);

    return l.length;
}
```
