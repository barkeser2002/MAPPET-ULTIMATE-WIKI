# bariskeser_skills.js — cast_rocket() (satır 1078)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function cast_rocket(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "rocket")) return;
    var w = c.getWorld(), pos = p.getPosition();
    title(p, "§6§lROKET", "§euç!");
    boom(w, pos.x, pos.y, pos.z, 2.5);
    fx(w, "flame",     pos.x, pos.y, pos.z, 40, 0.5, 0.2, 0.5, 0.1);
    fx(w, "largesmoke", pos.x, pos.y, pos.z, 40, 0.6, 0.2, 0.6, 0.05);

    try { p.setMotion(0, 1.9, 0); p.setFallDistance(0); } catch (e) {}
    var es = enemies(w, pos.x, pos.y + 1, pos.z, 5, p);
    for (var i = 0; i < es.length; i++) { es[i].addMotion(0, 1.0, 0); hurt(es[i], 6, p); es[i].setFallDistance(0); }
    var res = mappet.getPotion("resistance"); if (res) p.applyPotion(res, 100, 4, false);

    var t = 0;
    function nofall(ctx) {
        var pl = ctx.getPlayer(); if (!pl) return;
        pl.setFallDistance(0);
        var po = pl.getPosition(), ww = ctx.getWorld();
        showHead(ww, po.x, po.y + 1.0, po.z, 1.4, 2);
        fx(ww, "flame", po.x, po.y, po.z, 6, 0.2, 0.2, 0.2, 0.02);
        t++;
        if (t < 90 && !pl.isOnGround()) ctx.scheduleScript(1, nofall);
        else pl.setFallDistance(0);
    }
    c.scheduleScript(3, nofall);
}
```
