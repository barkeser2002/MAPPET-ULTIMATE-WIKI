# eldrixkorku.js — iksirVer() (satır 1547)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  EFEKT: ETKİ (iksir / kilit / sarsıntı / bakış)
//  Etkiler süre boyunca korunur: iksirler yenilenir, kilitler süre
//  bitince (veya DURDUR ile) kalkar.
// ---------------------------------------------------
function iksirVer(h, ad, tick, amp)
{
    try
    {
        var pt = mappet.getPotion(ad);

        if (pt) h.applyPotion(pt, Math.round(tick), Math.round(amp), false);
    }
    catch (err) {}
}
```
