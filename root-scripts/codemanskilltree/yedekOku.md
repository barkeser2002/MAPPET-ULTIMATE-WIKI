# codemanskilltree.js — yedekOku() (satır 421)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
// Giris noktalarinda cagrilir. Sadece gerekirse yazar.
function yedekOku(ss, u) {
    if (!ss || !u || !ss.has(SS_YEDEK + u)) return null;
    try {
        var y = JSON.parse(ss.getString(SS_YEDEK + u));
        return (y && typeof y === "object") ? y : null;
    } catch (e) { return null; }
}
```
