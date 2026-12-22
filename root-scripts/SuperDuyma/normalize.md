# SuperDuyma.js — normalize() (satır 160)

[← SuperDuyma.js](index.md) · [← Master](../../wiki.md)

```javascript
function normalize(s) {
    s = s.toLowerCase().replace(/\u0307/g, "");
    s = s.replace(/\u00e7/g, "c").replace(/\u011f/g, "g").replace(/\u0131/g, "i")
         .replace(/\u00f6/g, "o").replace(/\u015f/g, "s").replace(/\u00fc/g, "u");
    return s.trim();
}
```
