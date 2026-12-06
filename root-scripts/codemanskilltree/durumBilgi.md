# codemanskilltree.js — durumBilgi() (satır 1049)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function durumBilgi(n, v) {
    if (v.acik[n.id]) return ["ACIK", TEMA.yesil];
    if (!gerekTamam(n, v)) return ["KILITLI", TEMA.parlak];
    if (v.puan < n.mal) return ["PUAN YETMIYOR", TEMA.altin];
    return ["ACILABILIR", TEMA.altin2];
}
```
