# amasyalimentalhistory.js — sureYaz() (satır 180)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function sureYaz(ms)
{
    var dk = Math.floor(Math.max(0, ms) / 60000);

    if (dk < 60) return dk + " dk";

    return Math.floor(dk / 60) + " sa " + (dk % 60) + " dk";
}
```
