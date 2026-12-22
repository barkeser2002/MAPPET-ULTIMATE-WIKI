# KezarAda.js — isCommandLike() (satır 699)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function isCommandLike(msg)
{
    var t = trimText(msg);
    return t.charAt(0) === "/" || t.charAt(0) === "!";
}
```
