# KlonlanmaLal.js — temizle() (satır 102)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function temizle(c) {
    var p = getPlayer(c);

    clearClones(c, true);
    if (p) p.send("\u00a7a[Klon] Klonlar temizlendi.");
}
```
