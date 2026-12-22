# eldrixkorku.js — dongu() (satır 223)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// Hedef oyuncu için tekrarlayan döngü. İlk adım hemen çalışır.
// fn(adim, e, hedefOyuncu) false dönerse döngü durur.
function dongu(c, ad, aralik, adimSayisi, fn)
{
    var jeton = jetonOku(c, ad);
    var adim = function (e, i)
    {
        try
        {
            if (jetonOku(e, ad) !== jeton) return;

            var h = oyuncuBul(e, ad);

            if (h === null) return;
            if (fn(i, e, h) === false) return;

            if (i + 1 < adimSayisi)
            {
                e.scheduleScript(Math.max(1, Math.round(aralik)), function (e2) { adim(e2, i + 1); });
            }
        }
        catch (err)
        {
            hataBildir(e, "döngü", err);
        }
    };

    adim(c, 0);
}
```
