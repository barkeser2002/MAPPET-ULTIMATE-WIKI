# Ae.js — normalize() (satır 157)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function normalize(value)
{
    var s = trim(value);
    s = s.replace(/\u0130/g, "I");
    s = s.toLowerCase();
    s = s.replace(/\u00e7/g, "c");
    s = s.replace(/\u011f/g, "g");
    s = s.replace(/\u0131/g, "i");
    s = s.replace(/\u00f6/g, "o");
    s = s.replace(/\u015f/g, "s");
    s = s.replace(/\u00fc/g, "u");
    return trim(s);
}
```
