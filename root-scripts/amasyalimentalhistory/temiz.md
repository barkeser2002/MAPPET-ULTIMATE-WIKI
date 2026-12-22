# amasyalimentalhistory.js — temiz() (satır 140)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function temiz(s, n)
{
    s = metin(s).replace(/\u00a7./g, "").replace(/\[/g, "(").replace(/\]/g, ")").replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");

    return n ? s.substring(0, n) : s;
}
```
