# evren.js — ago() (satır 65)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function ago(ts)
{
    var s = Math.floor((now() - Number(ts)) / 1000);

    if (s < 45) return "az \u00f6nce";
    if (s < 3600) return Math.max(1, Math.floor(s / 60)) + " dk \u00f6nce";
    if (s < 86400) return Math.floor(s / 3600) + " sa \u00f6nce";

    return Math.floor(s / 86400) + " g\u00fcn \u00f6nce";
}
```
