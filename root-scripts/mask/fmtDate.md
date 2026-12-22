# mask.js — fmtDate() (satır 79)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function fmtDate(ms)
{
    var d = new Date(ms);

    return two(d.getDate()) + "." + two(d.getMonth() + 1) + " " + two(d.getHours()) + ":" + two(d.getMinutes());
}
```
