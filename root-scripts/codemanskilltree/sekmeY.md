# codemanskilltree.js — sekmeY() (satır 375)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sekme butonunun y'si: HARITA en altta, IADE'nin hemen ustunde durur
function sekmeY(L, s) {
    if (SEKMELER[s] === "harita") {
        // KADIM'in hemen alti ile IADE'nin ustu arasinin ortasi
        var normal = L.ly + s * (L.sekH + 1) + 4, alt = L.ly + L.lh - L.iadeH - 4 - L.sekH;
        return Math.round((normal + alt) / 2);
    }
    return L.ly + s * (L.sekH + 1);
}
```
