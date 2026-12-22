# eldrixkorku.js — iksirSurdur() (satır 1559)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// İksiri verir ve süre boyunca her saniye kontrol edip (süt vb. ile silindiyse) yeniler
function iksirSurdur(c, h, ad, sureTick, amp)
{
    var oyuncuAd = String(h.getName());
    var bitis = simdi() + sureTick * 50;

    iksirVer(h, ad, sureTick, amp);

    var adimlar = Math.floor(sureTick / 20);

    if (adimlar < 1) return;

    dongu(c, oyuncuAd, 20, adimlar + 1, function (i, e, hh)
    {
        if (i === 0) return true;

        var kalan = Math.round((bitis - simdi()) / 50);

        if (kalan <= 0) return false;

        try
        {
            var pt = mappet.getPotion(ad);

            if (pt && !hh.hasPotion(pt)) hh.applyPotion(pt, kalan, Math.round(amp), false);
        }
        catch (err) {}

        return true;
    });
}
```
