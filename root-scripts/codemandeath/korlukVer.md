# codemandeath.js — korlukVer() (satır 95)

[← codemandeath.js](index.md) · [← Master](../../wiki.md)

```javascript
function korlukVer(p, sn) {
    var pt = korluk();
    if (!pt) return;
    try { p.applyPotion(pt, Math.max(40, Math.ceil(sn) * 20 + 40), HAPIS_CFG.korlukAmplifier, false); } catch (e) {}
}
```
