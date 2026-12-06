# codemanskilltree.js — giris() (satır 2098)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function giris(c) {
    donguBaslat(c);
    var p = c.getSubject();
    if (!oyuncuMu(p)) return;
    hazirla(c, p);
    bakimOyuncu(c, p, true);
}
```
