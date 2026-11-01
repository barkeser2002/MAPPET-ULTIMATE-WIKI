# bariskeser_skills.js — eng_toggle() (satır 2734)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function eng_toggle(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, st = p.getStates(), flag = "bk_" + sk.k + "_on", idk = "bk_" + sk.k + "_id";
    var on = st.getNumber(flag) > 0, w = c.getWorld(), pp = p.getPosition();
    var eff = cf.effect || "resistance", amp = cf.amp || 5;
    if (on) {
        st.setNumber(flag, 0); st.setNumber(idk, st.getNumber(idk) + 1);
        try { p.executeCommand("effect @s " + eff + " 0"); } catch (e) {}
        p.sendTitleDurations(1, 18, 6); p.sendTitle("§7§l" + sk.f); p.sendSubtitle("§c§lKAPALI");
        w.playSound("minecraft:block.beacon.deactivate", pp.x, pp.y, pp.z, 1.2, 1);
        return;
    }
    var nid = st.getNumber(idk) + 1; st.setNumber(flag, 1); st.setNumber(idk, nid);
    p.sendTitleDurations(1, 22, 8); p.sendTitle(sk.col + "§l" + sk.f); p.sendSubtitle("§a§lAÇIK");
    w.playSound("minecraft:block.beacon.activate", pp.x, pp.y, pp.z, 1.5, 1.3);
    var myid = nid;
    function loop(ctx) {
        var pl = ctx.getPlayer(); if (!pl) return;
        var s = pl.getStates();
        if (s.getNumber(flag) <= 0) return;
        if (s.getNumber(idk) !== myid) return;
        try { pl.executeCommand("effect @s " + eff + " 3 " + amp + " true"); } catch (e) {}
        var po = pl.getPosition(), ww = ctx.getWorld();
        showHead(ww, po.x, po.y + 1.3, po.z, 1.0, 6);
        fx(ww, "endRod", po.x, po.y + 1, po.z, 4, 0.5, 0.9, 0.5, 0.01);
        ctx.scheduleScript(20, loop);
    }
    c.scheduleScript(1, loop);
}
```
