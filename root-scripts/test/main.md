# test.js — main() (satır 4252)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  GIRIS NOKTASI
// =====================================================================
function main(c) {
    try {
        sunucuHazirla(c);
        var p = c.getSubject();
        if (!p) return;
        oyuncuHazirla(p);
        uiAc(c, p);
    } catch (e) {
        try { c.getSubject().send("§c[EzoicOS] " + e); } catch (e2) {}
    }
}
```
