# codemanskilltree.js — morphHpOku() (satır 506)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function morphHpOku(m, tag) {
    try {
        if (tag && tag.has("Settings")) {
            var se = tag.getCompound("Settings");
            if (se.has("HP")) { var v = Number(se.getInt("HP")); if (v > 0) return v; }
        }
    } catch (e) {}
    try { var h = Number(m.settings.health); if (h > 0) return h; } catch (e2) {}
    return 20;
}
```
