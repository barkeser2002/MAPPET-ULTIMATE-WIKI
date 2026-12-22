# soldierboy.js — fmtTarih() (satır 112)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function fmtTarih(ts)
{
    var d = new Date(Number(ts));

    return ("0" + d.getDate()).slice(-2) + "." + ("0" + (d.getMonth() + 1)).slice(-2) + " " + ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2);
}
```
