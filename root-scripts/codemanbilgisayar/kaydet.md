# codemanbilgisayar.js — kaydet() (satır 391)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function kaydet(k, v) {
    ONB[k] = v;
    YAZILDI[k] = 1;
    try { setStr(k, JSON.stringify(v)); } catch (e) {}
}
```
