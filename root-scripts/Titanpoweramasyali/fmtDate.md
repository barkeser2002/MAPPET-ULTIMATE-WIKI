# Titanpoweramasyali.js — fmtDate() (satır 59)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function fmtDate(ms)
{
    var d = new Date(ms);

    return two(d.getDate()) + "." + two(d.getMonth() + 1) + " " + two(d.getHours()) + ":" + two(d.getMinutes()) + ":" + two(d.getSeconds());
}
```
