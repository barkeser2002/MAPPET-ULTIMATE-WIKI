# codemanbilgisayar.js — kat() (satır 3229)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  AKSIYONLAR
//  ctx.kat: yeniden cizilecek katmanlar  { duvar, ust, app, tuval, ovl }
// =====================================================================
function kat(ctx) { for (var i = 1; i < arguments.length; i++) ctx.kat[arguments[i]] = 1; }
```
