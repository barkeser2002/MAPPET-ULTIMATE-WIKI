# codemanbilgisayar.js — hafizaAl() (satır 403)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------- gecici bellek ----------
function hafizaAl(k, def) {
    try {
        var v = mappet.get(String(k));
        if (v === null || v === undefined) return def;
        return JSON.parse(String(v));
    } catch (e) { return def; }
}
```
