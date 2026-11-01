# Lal2.js — isKaplaCommand() (satır 473)

[← Lal2.js](index.md) · [← Master](../../wiki.md)

```javascript
function isKaplaCommand(msg) {
    var s = lower(trim(msg));
    if (s.charAt(0) === "!") s = trim(s.substring(1));
    return s.indexOf("kapla") === 0;
}
```
