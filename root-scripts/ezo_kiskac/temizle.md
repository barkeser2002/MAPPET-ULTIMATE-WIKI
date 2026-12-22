# ezo_kiskac.js — temizle() (satır 606)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  TEMİZLİK
// =====================================================================
function temizle(ctx, ad, h, token) {
    try { iksirKaldir(h, "slowness"); iksirKaldir(h, "weakness"); } catch (e) {}
    try { h.setFallDistance(0); } catch (e2) {}
    var pl = ctx.getServer().getPlayer(ad);
    if (pl) {
        var ps = pl.getStates();
        if (Number(ps.getNumber("yt_tok")) === token) ps.setNumber("yt_aktif", 0);
        poseDurdur(pl);
    }
}
```
