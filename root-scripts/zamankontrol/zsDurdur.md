# zamankontrol.js — zsDurdur() (satır 2213)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function zsDurdur(c)
{
    try
    {
        var p = yetkiliOyuncu(c);

        if (!p) return;

        var sure = DURDUR_SURELERI[Math.min(ayarSayi(p, "zs_sure", 0), DURDUR_SURELERI.length - 1)];

        bildir(p, "Zaman durduruldu (" + zamaniDurdur(c, p, sure[1]) + " varlık)");
    }
    catch (err) { hataGoster(c, "zsDurdur", err); }
}
```
