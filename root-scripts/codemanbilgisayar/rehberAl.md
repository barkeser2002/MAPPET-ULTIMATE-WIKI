# codemanbilgisayar.js — rehberAl() (satır 489)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  REHBER (sunucudaki bilinen oyuncular)  pc_rehber = { lad: [Ad, sonGorulme] }
// =====================================================================
function rehberAl() {
    var r = yukle("pc_rehber", null);
    if (!r || typeof r !== "object" || diziMi(r)) { r = {}; ONB["pc_rehber"] = r; }
    return r;
}
```
