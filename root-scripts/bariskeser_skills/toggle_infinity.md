# bariskeser_skills.js — toggle_infinity() (satır 922)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function toggle_infinity(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "infinity")) return;
    var st = p.getStates(), on = st.getNumber("bk_inf") > 0;
    var w = c.getWorld(), pp = p.getPosition();

    if (on) {
        st.setNumber("bk_inf", 0);
        st.setNumber("bk_inf_id", st.getNumber("bk_inf_id") + 1);
        try { p.executeCommand("effect @s resistance 0"); } catch (e) {}
        p.sendTitleDurations(1, 18, 6); p.sendTitle("§7§lSONSUZLUK"); p.sendSubtitle("§c§lKAPALI");
        w.playSound("minecraft:block.beacon.deactivate", pp.x, pp.y, pp.z, 1.2, 1);
        return;
    }
    var nid = st.getNumber("bk_inf_id") + 1;
    st.setNumber("bk_inf", 1); st.setNumber("bk_inf_id", nid);
    p.sendTitleDurations(1, 22, 8); p.sendTitle("§b§lSONSUZLUK"); p.sendSubtitle("§a§lAÇIK");
    w.playSound("minecraft:block.beacon.activate", pp.x, pp.y, pp.z, 1.5, 1.3);

    var infId = nid;
    function loop(ctx) {
        var pl = ctx.getPlayer(); if (!pl) return;
        var s = pl.getStates();
        if (s.getNumber("bk_inf") <= 0) return;
        if (s.getNumber("bk_inf_id") !== infId) return;
        try { pl.executeCommand("effect @s resistance 3 5 true"); } catch (e) {}
        var po = pl.getPosition(), ww = ctx.getWorld();
        showHead(ww, po.x, po.y + 1.3, po.z, 1.0, 6);
        fx(ww, "endRod", po.x, po.y + 1, po.z, 4, 0.5, 0.9, 0.5, 0.01);
        fx(ww, "enchantmenttable", po.x, po.y + 1, po.z, 6, 0.5, 0.9, 0.5, 0.6);
        ctx.scheduleScript(20, loop);
    }
    c.scheduleScript(1, loop);
}
```
