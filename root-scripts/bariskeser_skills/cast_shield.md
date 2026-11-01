# bariskeser_skills.js — cast_shield() (satır 1313)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cast_shield-2.md)

```javascript
function cast_shield(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "shield")) return;
    var st = p.getStates(), nid = st.getNumber("bk_shield_id") + 1;
    st.setNumber("bk_shield_id", nid);
    var pos = p.getPosition();
    title(p, "§b§lKAFA KALKANI", "§3savunma");
    c.getWorld().playSound("minecraft:block.beacon.activate", pos.x, pos.y, pos.z, 1.5, 1.2);

    var res = mappet.getPotion("resistance"), t = 0, DUR = 120, sid = nid, gen0 = bkGen(p);
    function loop(ctx) {
        var pl = ctx.getPlayer(); if (!pl) return;
        if (pl.getStates().getNumber("bk_shield_id") !== sid) return;
        if (pl.getStates().getNumber("bk_gen") !== gen0) return;
        if (t >= DUR) return;
        var po = pl.getPosition(), ww = ctx.getWorld(), cy = po.y + 1.0;
        if (res) pl.applyPotion(res, 15, 2, false);
        for (var k = 0; k < 8; k++) {
            var a = t * 0.2 + (k / 8) * Math.PI * 2;
            showHead(ww, po.x + Math.cos(a) * 1.8, cy + Math.sin(t * 0.15 + k) * 0.8, po.z + Math.sin(a) * 1.8, 1.1, 2);
        }
        fx(ww, "endRod", po.x, cy, po.z, 4, 0.8, 0.8, 0.8, 0.01);
        var es = enemies(ww, po.x, cy, po.z, 2.4, pl);
        for (var i = 0; i < es.length; i++) {
            var ep = es[i].getPosition();
            var dx = ep.x - po.x, dz = ep.z - po.z, d = Math.sqrt(dx * dx + dz * dz) || 0.01;
            es[i].addMotion((dx / d) * 1.2, 0.3, (dz / d) * 1.2);
            hurt(es[i], 4, pl);
        }
        if (t % 20 === 0) ww.playSound("minecraft:block.beacon.ambient", po.x, po.y, po.z, 0.5, 1.4);
        t++; ctx.scheduleScript(2, loop);
    }
```
