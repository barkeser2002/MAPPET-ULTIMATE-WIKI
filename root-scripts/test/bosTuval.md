# test.js — bosTuval() (satır 795)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  GALERI & CIZIM VERISI
// =====================================================================
function bosTuval() {
    var g = [];
    for (var y = 0; y < CONFIG.tuvalH; y++) {
        var row = [];
        for (var x = 0; x < CONFIG.tuvalW; x++) row.push(0xffffffff);
        g.push(row);
    }
    return g;
}
```
