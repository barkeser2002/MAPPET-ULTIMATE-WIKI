# codemanskilltree.js — yoneticiMi() (satır 346)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function yoneticiMi(p) {
    var ad = adAl(p).toLowerCase();
    for (var i = 0; i < CFG.yoneticiler.length; i++) {
        if (String(CFG.yoneticiler[i]).toLowerCase() === ad) return true;
    }
    return false;
}
```
