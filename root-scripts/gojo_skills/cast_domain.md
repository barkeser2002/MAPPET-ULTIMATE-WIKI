# gojo_skills.js — cast_domain() (satır 948)

[← gojo_skills.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](cast_domain-2.md)

```javascript
function cast_domain(c) {
    var p = c.getPlayer();
    if (!p) return;
    if (onCooldown(p, "domain")) return;
    setCooldown(p, "domain");

    var world = c.getWorld();
    var pPos  = p.getPosition();

    // Alan sabit bir noktaya kurulur (oyuncu hareket etse de alan kalır)
    var cx = pPos.x;
    var cz = pPos.z;
    var cy = pPos.y + 1.2;     // küre merkezi

    var maxR      = 9.0;
    var expandDur = 18;        // açılış (tick)
    var sustain   = 120;       // 6 saniye sabit
    var killR     = maxR;      // etki yarıçapı

    // Potion efektleri (sadece living base'lere uygulanır)
    var slow    = mappet.getPotion("slowness");
    var blind   = mappet.getPotion("blindness");
    var nausea  = mappet.getPotion("nausea");
    var weak    = mappet.getPotion("weakness");
    var fatigue = mappet.getPotion("mining_fatigue");

    // Domain morphu (kapanış şok halkası için)
    var lanM  = mappet.createMorph('{Name:"block",Block:"minecraft:sea_lantern"}');
    var basis = lookBasis({ x: 0, y: 1, z: 0 }); // yatay halkalar için

    p.sendTitleDurations(8, 40, 20);
    p.sendTitle("§5§lDOMAIN EXPANSION");
    p.sendSubtitle("§d§l無量空処  §8Unlimited Void");

    world.playSound("minecraft:entity.wither.spawn",          cx, cy, cz, 4.0, 0.4);
    world.playSound("minecraft:block.portal.trigger",         cx, cy, cz, 3.0, 0.5);
    world.playSound("minecraft:entity.elder_guardian.curse",  cx, cy, cz, 1.2, 0.6);

    var t = 0;
    function domainLoop(ctx) {
        var w      = ctx.getWorld();
        var caster = ctx.getPlayer();

        // ---- Açılış fazı: küre büyür ----
```
