# npcherobrinewhitegoku.js — squadStat() (satır 953)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function squadStat(data, field) {
    var defaults = field === "hp" ? CFG.can : CFG.hasar;
    var stored = data.stats && data.stats[field];
    if (typeof stored !== "number" || !isFinite(stored)) return defaults;
    return Math.max(1, Math.min(field === "hp" ? 200 : 40, Math.round(stored)));
}
```
