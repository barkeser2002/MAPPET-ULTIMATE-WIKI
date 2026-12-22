# sez.js — oyuncuAl() (satır 82)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function oyuncuAl(ctx, ad) {
    try {
        if (ctx && typeof ctx.getServer === "function") {
            var srv = ctx.getServer();
            if (srv && typeof srv.getPlayer === "function" && ad) { var pl = srv.getPlayer(ad); if (pl) return pl; }
        }
    } catch (e2) {}
    try {
        if (ctx && typeof ctx.getSubject === "function") {
            var sb = ctx.getSubject();
            if (sb && pName(sb) === ad) return sb;
        }
    } catch (e1) {}
    return null;
}
```
