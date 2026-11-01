# Hector_Tudors.js — eng_domain() (satır 2582)

[← Hector_Tudors.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](eng_domain-2.md)

```javascript
function eng_domain(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, w = c.getWorld(), pos = p.getPosition(), cx = pos.x, cz = pos.z, cy = pos.y + 1.2, R = cf.radius || 9;
    p.sendTitleDurations(8, 40, 20); p.sendTitle(sk.col + "§l" + sk.f); p.sendSubtitle("§d§lBARIŞ KESER");
    w.playSound("minecraft:entity.wither.spawn", cx, cy, cz, 4, 0.4);
    var pots = [];
    if (cf.potions) for (var i = 0; i < cf.potions.length; i++) { var pp = mappet.getPotion(cf.potions[i]); if (pp) pots.push(pp); }
    var t = 0, EXP = 18, SUS = cf.dur || 120;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        if (cf.avatar) showAvatar(ww, cx, pos.y, cz, (t * 6) % 360, 2);
        if (t < EXP) { domeHeadShell(ww, cx, cy, cz, R * (t / EXP), t * 0.2); t++; ctx.scheduleScript(1, loop); return; }
        var stp = t - EXP;
        if (stp >= SUS) { ww.playSound("minecraft:entity.enderdragon.growl", cx, cy, cz, 4, 0.6); boom(ww, cx, cy, cz, 6); return; }
        domeHeadShell(ww, cx, cy, cz, R, stp * 0.12);
        fx(ww, "endRod", cx, cy, cz, 6, R * 0.6, R * 0.5, R * 0.6, 0);
        var es = enemies(ww, cx, cy, cz, R, caster);
        for (var k = 0; k < es.length; k++) {
            var e = es[k], ep = e.getPosition();
            e.setMotion(0, -0.04, 0); e.setFallDistance(0);
            for (var j = 0; j < pots.length; j++) e.applyPotion(pots[j], 30, (cf.amp != null ? cf.amp : 200), false);
            showHead(ww, ep.x, ep.y + e.getHeight() + 0.4, ep.z, 1.2, 2);
            fx(ww, "enchantmenttable", ep.x, ep.y + 1, ep.z, 10, 0.6, 0.9, 0.6, 1.0);
```
