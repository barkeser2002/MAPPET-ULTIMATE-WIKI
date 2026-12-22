# athenastore.js — kirp() (satır 142)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

```javascript
function kirp(s)
{
    if (s === undefined || s === null) return "";

    return String(s).replace(/^\s+|\s+$/g, "");
}
```
