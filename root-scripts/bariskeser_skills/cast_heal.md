# bariskeser_skills.js — cast_heal() (satır 960)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function cast_heal(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "heal")) return;
    var w = c.getWorld(), pos = p.getPosition();
    title(p, "§a§lŞİFA", "§2yenilen");
    w.playSound("minecraft:entity.player.levelup", pos.x, pos.y, pos.z, 1, 1.4);

    try { p.setHp(p.getMaxHp()); } catch (e) {}
    var reg = mappet.getPotion("regeneration"), abs = mappet.getPotion("absorption");
    if (reg) p.applyPotion(reg, 120, 1, false);
    if (abs) p.applyPotion(abs, 300, 1, false);

    var t = 0;
    function loop(ctx) {
        var ww = ctx.getWorld(), pl = ctx.getPlayer(); if (!pl) return;
        if (t >= 20) return;
        var po = pl.getPosition(), aa = t * 0.6;
        showHead(ww, po.x + Math.cos(aa) * 1.2, po.y + 1 + Math.sin(t * 0.4) * 0.3, po.z + Math.sin(aa) * 1.2, 1.0, 2);
        fx(ww, "heart",         po.x, po.y + 1.2, po.z, 3, 0.5, 0.6, 0.5, 0.0);
        fx(ww, "happyVillager", po.x, po.y + 1.0, po.z, 6, 0.5, 0.6, 0.5, 0.1);
        fx(ww, "endRod",        po.x, po.y + 0.2, po.z, 6, 0.5, 0.2, 0.5, 0.05);
        t++; ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}
```
