# satranc.js — aiHamle() (satır 242)

[← satranc.js](index.md) · [← Master](../../wiki.md)

```javascript
function aiHamle(tahta, enPasant)
{
    var enIyi = null;
    var enIyiPuan = -99999;

    for (var i = 0; i < 64; i++)
    {
        if (tahta[i] === "" || tahta[i].charAt(0) !== "S") continue;
        var hamleler = gecerliHamleler(tahta, i, enPasant);
        for (var j = 0; j < hamleler.length; j++)
        {
            var yeniTahta = hamleYap(tahta, i, hamleler[j]);
            var puan = tahtaPuani(yeniTahta);

            // rakip en iyi cevabına bak (2. seviye)
            var rakipEnKotu = 99999;
            for (var k = 0; k < 64; k++)
            {
                if (yeniTahta[k] === "" || yeniTahta[k].charAt(0) !== "B") continue;
                var rakipH = gecerliHamleler(yeniTahta, k, -1);
                for (var l = 0; l < rakipH.length; l++)
                {
                    var rakipTahta = hamleYap(yeniTahta, k, rakipH[l]);
                    var rakipPuan = tahtaPuani(rakipTahta);
                    if (rakipPuan < rakipEnKotu) rakipEnKotu = rakipPuan;
                }
            }
            if (rakipEnKotu !== 99999) puan = rakipEnKotu;

            if (puan > enIyiPuan)
            {
                enIyiPuan = puan;
                enIyi = { den: i, e: hamleler[j] };
            }
        }
    }
    return enIyi;
}
```
