# zumrutpazariv2amasyali.js — ago() (satır 93)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function ago(t)
{
    var m = Math.floor((new Date().getTime() - t) / 60000);

    if (m < 1) return "az \u00f6nce";
    if (m < 60) return m + " dk \u00f6nce";
    if (m < 1440) return Math.floor(m / 60) + " sa \u00f6nce";

    return Math.floor(m / 1440) + " g\u00fcn \u00f6nce";
}
```
