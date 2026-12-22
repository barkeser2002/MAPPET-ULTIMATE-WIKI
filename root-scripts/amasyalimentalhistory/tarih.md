# amasyalimentalhistory.js — tarih() (satır 162)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function tarih(t)
{
    var d = new Date(t);

    return p2(d.getDate()) + "." + p2(d.getMonth() + 1) + "." + d.getFullYear() + " " + p2(d.getHours()) + ":" + p2(d.getMinutes());
}
```
