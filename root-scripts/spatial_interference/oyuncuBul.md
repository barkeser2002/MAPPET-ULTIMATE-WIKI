# spatial_interference.js — oyuncuBul() (satır 177)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function oyuncuBul(c, ad)
{
    var h = kucuk(kirp(ad));

    if (h === "") return null;

    var l = tumOyuncular(c);

    for (var i = 0; i < l.length; i++)
    {
        if (kucuk(l[i].getName()) === h) return l[i];
    }

    return null;
}
```
