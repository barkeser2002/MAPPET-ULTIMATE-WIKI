# codemanbilgisayar.js — cevrimiciMi() (satır 418)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function cevrimiciMi(ad) {
    try { return !!SERVER.getPlayer(String(ad)); } catch (e) { return false; }
}
```
