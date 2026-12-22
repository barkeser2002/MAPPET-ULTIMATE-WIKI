# zumrutpazariv2amasyali.js — timeLeft() (satır 104)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function timeLeft(ms)
{
    if (ms <= 0) return "bitti";

    var m = Math.floor(ms / 60000);
    var d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mi = m % 60;

    if (d > 0) return d + "g " + h + "sa";
    if (h > 0) return h + "sa " + mi + "dk";

    return Math.max(1, mi) + "dk";
}
```
