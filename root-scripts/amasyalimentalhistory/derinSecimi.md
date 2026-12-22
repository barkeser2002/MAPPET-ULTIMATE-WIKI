# amasyalimentalhistory.js — derinSecimi() (satır 848)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
// mh_derin: 0 = hiç seçilmedi (varsayılan "Derin"), 1..N = seçilen derinlik + 1
function derinSecimi(op)
{
    var d = Number(PS(op).getNumber("mh_derin"));

    return (d >= 1 && d <= AYAR.derinlikler.length) ? d - 1 : Math.min(1, AYAR.derinlikler.length - 1);
}
```
