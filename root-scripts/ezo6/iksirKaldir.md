# ezo6.js — iksirKaldir() (satır 76)

[← ezo6.js](index.md) · [← Master](../../wiki.md)

```javascript
function iksirKaldir(e, ad) {
    try { var pt = mappet.getPotion(ad); if (pt && e && e.hasPotion(pt)) e.removePotion(pt); } catch (ex) {}
}
```
