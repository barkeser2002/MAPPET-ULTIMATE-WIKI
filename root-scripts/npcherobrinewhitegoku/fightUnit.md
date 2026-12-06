# npcherobrinewhitegoku.js — fightUnit() (satır 559)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function fightUnit(world, npc, target, unit, now, speed, damage, recentHits) {
    var p = position(npc);
    var to = position(target);
    var yaw = -Math.atan2(to.x - p.x, to.z - p.z) * 180 / Math.PI;
    npc.setRotations(0, yaw, yaw);

    var playerTarget = target.isPlayer();
    var reach = playerTarget ? CFG.oyuncuVurusMesafesi : 2.5;
    var canHit = gap(p, to) <= reach * reach;
    if (canHit && (playerTarget ? playerMeleeVisible(world, npc, target) : visible(world, npc, target))) {
        stopPath(npc);
        var targetId = String(target.getUniqueId());
        if (now >= (unit.nextHit || 0) && now >= (recentHits[targetId] || 0)) {
            recentHits[targetId] = now + CFG.hedefVurusAraligi;
            unit.nextHit = now + CFG.saldiriAraligi;
            npc.swingArm();
            if (playerTarget) {
                target.damage(damage);
            } else {
                target.damageAs(npc, damage);
            }
        }
    } else {
        if (!walk(npc, to, speed)) stopPath(npc);
    }
}
```
