# sez.js — geriDon() (satır 688)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function geriDon(ctx, S, kickle) {
    var w = null;
    try { w = ctx.getWorld(); } catch (e0) {}
    for (var i = 0; i < S.oyuncular.length; i++) {
        var o = S.oyuncular[i], pl = oyuncuAl(ctx, o.ad);
        if (!pl) continue;
        iksirKaldir(pl, "blindness");
        gameModeKoy(ctx, pl, o.gm);
        try { if (typeof pl.setVelocity === "function") pl.setVelocity(0, 0, 0); } catch (e1) {}
        try { pl.setPosition(o.x, o.y, o.z); pl.setRotations(o.pitch, o.yaw, o.yaw); } catch (e2) {}
        try { pl.closeUI(); } catch (e3) {}
    }
    muzikDurdur(S, ctx);
    if (S.atmosfer) {
        runCmd(ctx, "weather clear");
        runCmd(ctx, "time set 1000");
        runCmd(ctx, "gamerule doDaylightCycle true");
    }
    setStr("final_tok", "0");
    if (kickle) {
        for (var k = 0; k < S.oyuncular.length; k++) runCmd(ctx, "kick " + S.oyuncular[k].ad + " " + CONFIG.kickMesaj);
    }
}
```
