# codemanbilgisayar.js — ayniGun() (satır 268)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function ayniGun(a, b) {
    var x = new Date(Number(a)), y = new Date(Number(b));
    return x.getFullYear() === y.getFullYear() && x.getMonth() === y.getMonth() && x.getDate() === y.getDate();
}
```
