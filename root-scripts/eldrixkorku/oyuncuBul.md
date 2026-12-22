# eldrixkorku.js — oyuncuBul() (satır 145)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function oyuncuBul(c, ad)
{
    var hedef = kucuk(kirp(ad));

    if (hedef === "") return null;

    var l = tumOyuncular(c);

    for (var i = 0; i < l.length; i++)
    {
        if (kucuk(l[i].getName()) === hedef) return l[i];
    }

    return null;
}
```
