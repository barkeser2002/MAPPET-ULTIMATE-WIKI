# evren.js — clean() (satır 76)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function clean(s, max)
{
    if (s === null || s === undefined) return "";

    var t = String(s).replace(/[\u00a7\r\n\t]/g, " ").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");

    return max ? t.substring(0, max) : t;
}
```
