# KezarAda.js — normalizeCmd() (satır 690)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function normalizeCmd(s)
{
    return String(s || "")
        .replace(/\u0130/g, "i")
        .replace(/I/g, "i")
        .replace(/\u0131/g, "i")
        .toLowerCase();
}
```
