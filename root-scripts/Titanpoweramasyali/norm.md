# Titanpoweramasyali.js — norm() (satır 52)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function norm(s)
{
    return String(s).replace(/\u0130/g, "i").replace(/I/g, "i").toLowerCase()
        .replace(/\u0131/g, "i").replace(/\u011f/g, "g").replace(/\u00fc/g, "u")
        .replace(/\u015f/g, "s").replace(/\u00f6/g, "o").replace(/\u00e7/g, "c").replace(/[\s_\-]/g, "");
}
```
