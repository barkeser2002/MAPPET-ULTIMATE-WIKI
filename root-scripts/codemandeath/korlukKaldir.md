# codemandeath.js — korlukKaldir() (satır 100)

[← codemandeath.js](index.md) · [← Master](../../wiki.md)

```javascript
function korlukKaldir(p) {
    var pt = korluk();
    if (!pt) return;
    try { if (p.hasPotion(pt)) p.removePotion(pt); } catch (e) {}
}
```
