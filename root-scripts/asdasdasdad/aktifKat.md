# asdasdasdad.js — aktifKat() (satır 651)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function aktifKat(p) {
    var k = metin(PS(p).getString("kr_kat"));
    for (var i = 0; i < KATEGORILER.length; i++) if (KATEGORILER[i][0] === k) return k;
    return KATEGORILER[0][0];
}
```
