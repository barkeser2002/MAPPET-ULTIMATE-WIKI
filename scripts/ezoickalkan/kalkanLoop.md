# ezoickalkan.js — kalkanLoop() (satır 55)

[← ezoickalkan.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](kalkanLoop-2.md)

```javascript
function kalkanLoop(c) {
    var p = c.getPlayer();
    if (!p || p.getStates().getNumber("kalkan_aktif") <= 0) return;

    var w = c.getWorld();
    var pos = p.getPosition();
    var R = CONFIG.kalkan_yaricap;
    
    var pt = mappet.getParticleType("happyVillager");
    if (pt) {
        for (var i = 0; i < 20; i++) {
            var u = Math.random();
            var v = Math.random();
            var theta = 2 * Math.PI * u;
            var phi = Math.acos(2 * v - 1);
            var x = pos.x + R * Math.sin(phi) * Math.cos(theta);
            var y = pos.y + (p.getEyeHeight() / 2) + R * Math.sin(phi) * Math.sin(theta);
            var z = pos.z + R * Math.cos(phi);
            w.spawnParticles(pt, true, x, y, z, 1, 0, 0, 0, 0);
        }
    }

    var maxCheck = Math.max(R, CONFIG.kalkan_mermi_algilama);
    var ents = w.getEntities(pos.x, pos.y + p.getEyeHeight() / 2, pos.z, maxCheck);
    
    for (var i = 0; i < ents.size(); i++) {
        var e = ents.get(i);
        if (e.isSame(p)) continue;
        
        var ep = e.getPosition();
        var dx = ep.x - pos.x;
        var dy = ep.y - (pos.y + p.getEyeHeight() / 2);
        var dz = ep.z - pos.z;
        var dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
        if (dist < 0.1) continue;

        var eid = e.getEntityId();
        var isProjectile = (eid === "minecraft:arrow" || eid === "minecraft:potion" || eid === "minecraft:snowball" || eid === "minecraft:llama_spit" || eid === "minecraft:fireball");

        if (isProjectile) {
            if (dist < CONFIG.kalkan_mermi_algilama) {
                var f = CONFIG.kalkan_mermi_itme_gucu;
```
