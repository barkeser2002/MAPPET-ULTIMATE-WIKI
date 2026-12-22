# athenarpmerkezi2.js — ago() (satır 181)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function ago(t)
{
    var m = Math.floor((nowMs() - t) / 60000);

    if (m < 1) return "az \u00f6nce";
    if (m < 60) return m + " dk";
    if (m < 1440) return Math.floor(m / 60) + " sa";

    return Math.floor(m / 1440) + " g\u00fcn";
}
```
