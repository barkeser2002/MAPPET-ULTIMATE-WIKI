# codemandeath.js — isinla() (satır 109)

[← codemandeath.js](index.md) · [← Master](../../wiki.md)

```javascript
function isinla(p, x, y, z, dim) {
    try { if (dim !== undefined && dim !== null && boyut(p) !== dim) p.setDimension(dim); } catch (e0) {}
    try { p.setPosition(x, y, z); } catch (e1) {
        try { p.executeCommand("tp @s " + x.toFixed(2) + " " + y.toFixed(2) + " " + z.toFixed(2)); } catch (e2) {}
    }
    try { p.setMotion(0, 0, 0); } catch (e3) {}
    try { p.setFallDistance(0); } catch (e4) {}
}
```
