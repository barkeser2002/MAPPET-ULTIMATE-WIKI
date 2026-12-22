# spatial_interference.js — kodMesaji() (satır 514)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sohbet / action bar / başlık: sahte kod hataları
function kodMesaji(c, p, L, guclu)
{
    var ad = String(p.getName());
    var n = L >= 4 ? 3 : (L >= 2.5 ? 2 : 1);
    var i;

    for (i = 0; i < n; i++)
    {
        sonra(c, i * 3, function (e)
        {
            var pp = oyuncuBul(e, ad);

            if (pp === null) return;

            var t = sablonDoldur(rastgele(HATA_SABLONLARI));
            var uyari = (t.indexOf("WARN") === 0 || t.indexOf("INFO") === 0);

            try
            {
                if (Math.random() < 0.35 && L >= 2) t = t.substring(0, rint(10, Math.max(11, t.length - 4))) + S + "k" + bozukMetin(rint(3, 8)) + S + "r" + (uyari ? S + "e" : S + "c");

                pp.send(S + "8[" + (uyari ? S + "6WARN" : S + "4ERR") + S + "8] " + (uyari ? S + "e" : S + "c") + t);
            }
            catch (err) {}
        });
    }

    // action bar titremesi
    for (i = 0; i < 3; i++)
    {
        sonra(c, 2 + i * 3, function (e)
        {
            var pp = oyuncuBul(e, ad);

            if (pp === null) return;

            try { pp.sendActionBar(S + "c" + S + "k|" + S + "r" + S + "c SİNYAL BOZUK  " + S + "8" + bozukMetin(rint(6, 14)) + S + "c  " + S + "k|"); }
            catch (err) {}
        });
    }

    if (guclu === true || L >= 4.2)
    {
        sonra(c, 4, function (e)
        {
            var pp = oyuncuBul(e, ad);

            if (pp === null) return;

            try
            {
                pp.sendTitleDurations(0, 8, 6);
                pp.sendSubtitle(S + "7" + sablonDoldur("0x{hex}"));
                pp.sendTitle(S + "4" + S + "k|||" + S + "r " + S + "c" + S + "lHATA " + S + "4" + S + "k|||");
            }
            catch (err) {}
        });
    }
}
```
