# asdasdasdad.js — oyuncuBul() (satır 52)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function oyuncuBul(c, ad) {
    var l = oyuncular(c);
    for (var i = 0; i < l.length; i++) if (lc(l[i].getName()) === lc(ad)) return l[i];
    return null;
}
```
