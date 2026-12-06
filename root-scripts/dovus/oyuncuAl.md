# dovus.js — oyuncuAl() (satır 69)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function oyuncuAl(ctx, ad) {
    try { var srv = ctx.getServer(); if (srv && ad) { var pl = srv.getPlayer(ad); if (pl) return pl; } } catch (e) {}
    try { var sb = ctx.getSubject(); if (sb && pName(sb) === ad) return sb; } catch (e2) {}
    return null;
}
```
