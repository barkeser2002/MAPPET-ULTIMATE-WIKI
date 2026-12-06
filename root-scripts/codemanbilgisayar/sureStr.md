# codemanbilgisayar.js — sureStr() (satır 288)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function sureStr(ms) {
    var s = Math.floor(ms / 1000);
    if (s < 60) return "az once";
    if (s < 3600) return Math.floor(s / 60) + " dk once";
    if (s < 86400) return Math.floor(s / 3600) + " saat once";
    return Math.floor(s / 86400) + " gun once";
}
```
