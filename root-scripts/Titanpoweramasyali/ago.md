# Titanpoweramasyali.js — ago() (satır 66)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function ago(t)
{
    var s = Math.floor((nowMs() - t) / 1000);

    if (s < 5) return "az \u00f6nce";
    if (s < 60) return s + " sn \u00f6nce";
    if (s < 3600) return Math.floor(s / 60) + " dk \u00f6nce";
    if (s < 86400) return Math.floor(s / 3600) + " sa \u00f6nce";

    return Math.floor(s / 86400) + " g\u00fcn \u00f6nce";
}
```
