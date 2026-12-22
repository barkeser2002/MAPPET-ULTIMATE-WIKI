# ezo2.js — yereDegdiMi() (satır 105)

[← ezo2.js](index.md) · [← Master](../../wiki.md)

```javascript
function yereDegdiMi(w, x, y, z) {
    try {
        var ay = Math.floor(y - 0.15);
        return !gecirgen(w.getBlock(Math.floor(x), ay, Math.floor(z)).getBlockId());
    } catch (e) {
        return false;
    }
}
```
