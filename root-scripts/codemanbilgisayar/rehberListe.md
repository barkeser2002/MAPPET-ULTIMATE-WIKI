# codemanbilgisayar.js — rehberListe() (satır 508)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function rehberListe() {
    var r = rehberAl(), out = [];
    for (var k in r) if (r.hasOwnProperty(k)) out.push({ l: k, ad: r[k][0], son: Number(r[k][1]) || 0 });
    return out;
}
```
