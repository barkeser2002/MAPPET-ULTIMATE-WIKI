# codemanskilltree.js — main() (satır 2089)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  GIRIS NOKTALARI
// =====================================================================
function main(c) {
    var p = c.getSubject();
    if (!oyuncuMu(p)) { try { c.send("\u00a74\u2620 [KANLI AYIN] \u00a7cBu ayin yalnizca fanilere aciktir."); } catch (e) {} return; }
    donguBaslat(c);
    hazirla(c, p);
    bakimOyuncu(c, p, true);
    ac(c, p, true);
}
```
