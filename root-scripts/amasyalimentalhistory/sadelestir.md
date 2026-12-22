# amasyalimentalhistory.js — sadelestir() (satır 126)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function sadelestir(s)
{
    s = trKucuk(s).replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i").replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u");

    return s.replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
}
```
