# TelekinesiLal.js — normalize() (satır 712)

[← TelekinesiLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function normalize(s) {
    return lower(trim(s))
        .replace(/\u0131/g, "i")
        .replace(/\u0130/g, "i")
        .replace(/\u015f/g, "s")
        .replace(/\u015e/g, "s")
        .replace(/\u00e7/g, "c")
        .replace(/\u00c7/g, "c")
        .replace(/\u011f/g, "g")
        .replace(/\u011e/g, "g")
        .replace(/\u00fc/g, "u")
        .replace(/\u00dc/g, "u")
        .replace(/\u00f6/g, "o")
        .replace(/\u00d6/g, "o");
}
```
