# amasyalimentalhistory.js — metin() (satır 117)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function metin(v)
{
    var s = (v === null || v === undefined) ? "" : String(v);

    return (s === "null" || s === "undefined") ? "" : s;
}
```
