# codemanskilltree.js — stEkranOku() (satır 557)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function stEkranOku(p) {
    var s = sStr(p.getStates(), ST.ekran, "");
    var parca = s.split(",");
    if (parca.length !== 2) return null;
    var w = Number(parca[0]), h = Number(parca[1]);
    return (w > 100 && h > 100) ? { w: w, h: h } : null;
}
```
