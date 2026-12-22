# KaranlikKollar.js — karistir() (satır 460)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
function karistir(a, b, g)
{
    var o = { px: [], py: [], pz: [], E: null };

    for (var i = 0; i < 4; i++)
    {
        o.px.push(a.px[i] + (b.px[i] - a.px[i]) * g);
        o.py.push(a.py[i] + (b.py[i] - a.py[i]) * g);
        o.pz.push(a.pz[i] + (b.pz[i] - a.pz[i]) * g);
    }

    return o;
}
```
