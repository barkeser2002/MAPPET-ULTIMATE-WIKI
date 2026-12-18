# doom.js — etiketYenile() (satır 2851)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// HUD ve paneldeki tus harflerini gercek tuslara gore gunceller (elle yazilan harflere dokunmaz)
function etiketYenile(plan)
{
    for (var i = 0; i < YET.length; i++)
    {
        if (YET[i].harfElle) continue;

        var kod = plan[YET[i].fn];

        YET[i].harf = kod === undefined ? "" : tusEtiket(kod);
    }
}
```
