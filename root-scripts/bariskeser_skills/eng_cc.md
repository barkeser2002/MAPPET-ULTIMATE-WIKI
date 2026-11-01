# bariskeser_skills.js — eng_cc() (satır 2524)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](eng_cc-2.md)

```javascript
function eng_cc(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, w = c.getWorld(), pos = p.getPosition();
    etitle(p, sk);
    if (cf.snd) w.playSound(cf.snd, pos.x, pos.y, pos.z, 2, 1.0);
    var es = enemies(w, pos.x, pos.y + 1, pos.z, cf.radius || 8, p);
    var pots = [];
    if (cf.potions) for (var pi = 0; pi < cf.potions.length; pi++) { var pp = mappet.getPotion(cf.potions[pi]); if (pp) pots.push(pp); }
    if (cf.type === "launch") {
        for (var i = 0; i < es.length; i++) { var ep = es[i].getPosition(); es[i].setMotion(0, cf.power || 1.3, 0); es[i].setFallDistance(0); hurt(es[i], cf.dmg || 6, p); showHead(w, ep.x, ep.y + 2, ep.z, 1.2, 3); }
        return;
    }
    if (cf.type === "slam") {
        for (var i2 = 0; i2 < es.length; i2++) { es[i2].setMotion(0, -3, 0); es[i2].setFallDistance(0); hurt(es[i2], cf.dmg || 16, p); }
        return;
    }
    var locked = [];
    for (var i3 = 0; i3 < es.length; i3++) {
        var e = es[i3], ep3 = e.getPosition();
        if (cf.type === "freeze") { try { e.lockPosition(ep3.x, ep3.y, ep3.z); var rot3 = e.getRotations(); e.lockRotation(rot3.y, rot3.x, rot3.z); } catch (er) {} }
        locked.push(e);
        for (var k = 0; k < pots.length; k++) e.applyPotion(pots[k], cf.dur || 80, 250, false);
    }
    var t = 0, DUR = cf.dur || 70;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        for (var i = 0; i < locked.length; i++) {
            var e2 = locked[i]; if (!e2) continue;
            var ep; try { ep = e2.getPosition(); } catch (er) { continue; }
```
