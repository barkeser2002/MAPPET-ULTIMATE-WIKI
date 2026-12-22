# KezarAda.js — trimText() (satır 900)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function trimText(s)
{
    return String(s || "").replace(/^\s+|\s+$/g, "");
}
```
