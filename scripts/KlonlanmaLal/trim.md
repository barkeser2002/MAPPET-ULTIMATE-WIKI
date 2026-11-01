# KlonlanmaLal.js — trim() (satır 741)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function trim(s) {
    return String(s || "").replace(/^\s+|\s+$/g, "");
}
```
