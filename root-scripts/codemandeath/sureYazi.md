# codemandeath.js — sureYazi() (satır 84)

[← codemandeath.js](index.md) · [← Master](../../wiki.md)

```javascript
function sureYazi(sn) {
    var t = Math.max(0, Math.ceil(sn));
    var dk = Math.floor(t / 60), s = t % 60;
    return (dk < 10 ? "0" : "") + dk + ":" + (s < 10 ? "0" : "") + s;
}
```
