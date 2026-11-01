# Grim2.js — isAcilCommand() (satır 473)

[← Grim2.js](index.md) · [← Master](../../wiki.md)

```javascript
function isAcilCommand(msg) {
    var s = lower(trim(msg));
    return s.indexOf("acil") === 0 || s.indexOf("a\u00e7\u0131l") === 0;
}
```
