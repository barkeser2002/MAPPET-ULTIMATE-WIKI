# sez.js — muafMi() (satır 145)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  HERKESE GİDEN KOMUTLAR (selector tabanlı)
// =====================================================================
function muafMi(ad) {
    for (var i = 0; i < CONFIG.muaf.length; i++) if (lk(CONFIG.muaf[i]) === lk(ad)) return true;
    return false;
}
```
