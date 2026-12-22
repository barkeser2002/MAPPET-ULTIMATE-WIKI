# ezo6.js — iksir() (satır 72)

[← ezo6.js](index.md) · [← Master](../../wiki.md)

```javascript
function iksir(e, ad, sure, seviye) {
    try { var pt = mappet.getPotion(ad); if (pt && e) e.applyPotion(pt, sure, seviye, false); } catch (ex) {}
}
```
