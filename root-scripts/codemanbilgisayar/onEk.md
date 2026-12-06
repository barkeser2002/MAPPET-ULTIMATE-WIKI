# codemanbilgisayar.js — onEk() (satır 3344)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function onEk(on, konu) {
    konu = str(konu);
    var l = lk(konu);
    if (l.indexOf(lk(on)) === 0) return konu;
    return (on + konu).substring(0, 60);
}
```
