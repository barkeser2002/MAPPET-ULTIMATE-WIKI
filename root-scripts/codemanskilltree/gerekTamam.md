# codemanskilltree.js — gerekTamam() (satır 568)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  ISTATISTIK & EFEKTLER
// =====================================================================
function gerekTamam(n, v) {
    for (var i = 0; i < n.ata.length; i++) if (!v.acik[n.ata[i]]) return false;
    return true;
}
```
