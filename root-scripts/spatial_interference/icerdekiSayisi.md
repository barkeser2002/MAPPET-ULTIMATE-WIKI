# spatial_interference.js — icerdekiSayisi() (satır 1245)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function icerdekiSayisi(c)
{
    var n = 0;
    var l = tumOyuncular(c);

    for (var i = 0; i < l.length; i++)
    {
        if (icerdeOku(String(l[i].getName())) !== "") n++;
    }

    return n;
}
```
