# codemandeath.js — cikis() (satır 340)

[← codemandeath.js](index.md) · [← Master](../../wiki.md)

```javascript
function cikis(c) {
    ssAl(c);
    var p = oyuncuAl(c);
    if (!p) return;
    var h = AKTIF[ad(p)];
    if (h) {
        sSet(p, S_KALAN, Math.max(1, Math.ceil(h.kalanMs)));
        delete AKTIF[ad(p)];
    }
}
```
