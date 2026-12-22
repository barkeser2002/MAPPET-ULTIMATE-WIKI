# sez.js — herkesiAl() (satır 676)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  YÖNETMEN
// =====================================================================
function herkesiAl(c, w) {
    var out = [], L = null, i;
    try { L = c.getServer().getAllPlayers(); } catch (e) {}
    if (!L) { try { L = w.getPlayers(); } catch (e2) {} }
    if (!L) return out;
    try {
        var n = (typeof L.size === "function") ? L.size() : L.length;
        for (i = 0; i < n; i++) out.push(typeof L.get === "function" ? L.get(i) : L[i]);
    } catch (e3) {}
    return out;
}
```
