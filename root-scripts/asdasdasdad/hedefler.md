# asdasdasdad.js — hedefler() (satır 716)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function hedefler(c, p, herkes) {
    var a = [];
    if (herkes) {
        var l = oyuncular(c);
        for (var i = 0; i < l.length; i++) if (lc(l[i].getName()) !== lc(p.getName())) a.push(l[i]);
    } else {
        var ad = secilenOyuncu(c, p);
        var h = ad === "" ? null : oyuncuBul(c, ad);
        if (h !== null) a.push(h);
    }
    return a;
}
```
