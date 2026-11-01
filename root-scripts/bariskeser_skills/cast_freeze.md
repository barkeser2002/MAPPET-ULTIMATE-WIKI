# bariskeser_skills.js — cast_freeze() (satır 836)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cast_freeze-2.md)

```javascript
function cast_freeze(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "freeze")) return;
    var w = c.getWorld(), pos = p.getPosition();
    title(p, "§b§lDONMA", "§fbuz!");
    w.playSound("minecraft:block.glass.break", pos.x, pos.y, pos.z, 2, 0.6);
    w.playSound("minecraft:entity.elder_guardian.curse", pos.x, pos.y, pos.z, 1, 1.8);

    var slow = mappet.getPotion("slowness"), weak = mappet.getPotion("weakness"), fatg = mappet.getPotion("mining_fatigue");
    var es = enemies(w, pos.x, pos.y + 1, pos.z, 8, p);
    var frozen = [];
    for (var i = 0; i < es.length; i++) {
        var e = es[i], ep = e.getPosition();
        try { e.lockPosition(ep.x, ep.y, ep.z); var frot = e.getRotations(); e.lockRotation(frot.y, frot.x, frot.z); } catch (err) {}
        e.setMotion(0, 0, 0);
        if (slow) e.applyPotion(slow, 80, 250, false);
        if (weak) e.applyPotion(weak, 80, 5, false);
        if (fatg) e.applyPotion(fatg, 80, 5, false);
        frozen.push(e);
    }

    var t = 0, DUR = 70;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        for (var i = 0; i < frozen.length; i++) {
            var e = frozen[i]; if (!e) continue;
            var ep; try { ep = e.getPosition(); } catch (er) { continue; }
            showHead(ww, ep.x, ep.y + e.getHeight() + 0.3, ep.z, 1.2, 2);
            fx(ww, "endRod", ep.x, ep.y + 1, ep.z, 8, 0.4, 0.6, 0.4, 0.01);
            fx(ww, "cloud",  ep.x, ep.y + 1, ep.z, 5, 0.3, 0.5, 0.3, 0.01);
            e.setMotion(0, -0.02, 0);
            if (t % 12 === 0) hurt(e, 3, caster);
        }
        t++;
        if (t >= DUR) {
```
