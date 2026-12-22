# SuperDuyma.js — sahipMi() (satır 76)

[← SuperDuyma.js](index.md) · [← Master](../../wiki.md)

```javascript
function sahipMi(p) {
    var ad = "";
    try { ad = p.getName(); } catch (e) {}
    for (var i = 0; i < DUYMA.SAHIPLER.length; i++) {
        if (DUYMA.SAHIPLER[i] === ad) return true;
    }
    return false;
}
```
