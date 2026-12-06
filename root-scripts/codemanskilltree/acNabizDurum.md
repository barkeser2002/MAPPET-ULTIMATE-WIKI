# codemanskilltree.js — acNabizDurum() (satır 1437)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
// Nabiz atan AC yazisi (fork animasyonu: pulse, dongulu). Gorunurluk/yazi canli guncellenir.
function acNabizDurum(v) {
    var n = BYID[v.sec] || BYID.kok;
    if (v.acik[n.id] || !gerekTamam(n, v) || v.puan < n.mal) return null;
    return "AC  (" + n.mal + " PUAN)";
}
```
