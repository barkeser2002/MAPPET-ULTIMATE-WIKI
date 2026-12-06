# codemankasilma.js — sureYazi() (satır 84)

[← codemankasilma.js](index.md) · [← Master](../../wiki.md)

```javascript
function sureYazi(sn) {
    sn = Math.max(0, Math.floor(sn));
    var s = sn % 60;
    return Math.floor(sn / 60) + "dk " + (s < 10 ? "0" : "") + s + "sn";
}
```
