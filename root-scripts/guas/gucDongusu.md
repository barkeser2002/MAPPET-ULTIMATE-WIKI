# guas.js — gucDongusu() (satır 407)

[← guas.js](index.md) · [← Master](../../wiki.md)

```javascript
function gucDongusu(ctx, i) {
    if (GUC_DURUM.guc !== i) return;

    var pl = ctx.getServer().getPlayer(CONFIG.oyuncu);
    if (!pl) return;

    var uygulama = GUC_UYGULAMA[i];
    if (uygulama && uygulama.tikla) uygulama.tikla(pl);

    var aralik = (uygulama && uygulama.aralik) ? uygulama.aralik : 20;

    ctx.scheduleScript(aralik, function(ctx2) {
        gucDongusu(ctx2, i);
    });
}
```
