# evren.js — fmtDate() (satır 58)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function fmtDate(ts)
{
    var d = new Date(Number(ts));

    return pad2(d.getDate()) + "." + pad2(d.getMonth() + 1) + " " + pad2(d.getHours()) + ":" + pad2(d.getMinutes());
}
```
