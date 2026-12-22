# eldrixkorku.js — etkiliKaydet() (satır 2388)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  HEDEF ÇÖZÜMLEME ve DURDURMA
// ---------------------------------------------------
function etkiliKaydet(c, ad)
{
    try
    {
        var st = sunucuState(c);
        var l = jsonOku(st, K_ETKILI, []);

        for (var i = 0; i < l.length; i++)
        {
            if (kucuk(l[i]) === kucuk(ad)) return;
        }

        l.push(ad);
        jsonYaz(st, K_ETKILI, l);
    }
    catch (err) {}
}
```
