# codemanbilgisayar.js — okunanHaberler() (satır 760)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function okunanHaberler(p) {
    var a = yukle("pc_news_okunan_" + lk(pName(p)), null);
    return diziMi(a) ? a : [];
}
```
