# codemanskilltree.js — efektleriKaldir() (satır 657)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function efektleriKaldir(p) {
    canAyarla(p, 0);
    for (var i = 0; i < MODLAR.length; i++) { try { p.removeModifier(MODLAR[i]); } catch (e) {} }
    for (var j = 0; j < IKSIRLER.length; j++) iksirSil(p, IKSIRLER[j][0]);
    var ck = onbellekOku(p);
    ck.i = {};
    onbellekYaz(p, ck);
}
```
