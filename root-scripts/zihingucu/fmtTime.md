# zihingucu.js — fmtTime() (satır 145)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function fmtTime(ticks)
{
    var s = Math.max(0, Math.ceil(ticks / 20)), m = Math.floor(s / 60), r = s % 60;

    return (m < 10 ? "0" : "") + m + ":" + (r < 10 ? "0" : "") + r;
}
```
