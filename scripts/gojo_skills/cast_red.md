# gojo_skills.js — cast_red() (satır 338)

[← gojo_skills.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](cast_red-2.md)

```javascript
function cast_red(c) {
    var p = c.getPlayer();
    if (!p) return;
    if (onCooldown(p, "red")) return;
    setCooldown(p, "red");

    var world = c.getWorld();
    var pPos = p.getPosition();
    var eyeH = p.getEyeHeight();
    var look = p.getLook();
    var basis = lookBasis(look);

    var startX = pPos.x + look.x * 2;
    var startY = pPos.y + eyeH + look.y * 2;
    var startZ = pPos.z + look.z * 2;

    // Blockbuster image morph — URL teksturu billboard olarak
    var redCore  = orbMorph("https://share.bariskeser.com/gojo/limitless_red.png");
    var redGlow  = mappet.createMorph('{Name:"block",Block:"minecraft:magma"}');
    var ringM    = mappet.createMorph('{Name:"block",Block:"minecraft:nether_wart_block"}');

    p.sendTitleDurations(1, 20, 6);
    p.sendTitle("§c§lAKA");

    world.playSound("minecraft:entity.blaze.shoot",          startX, startY, startZ, 1.6, 0.6);
    world.playSound("minecraft:entity.generic.explode",      startX, startY, startZ, 1.2, 0.5);
    world.playSound("minecraft:entity.lightning.thunder",    startX, startY, startZ, 0.8, 1.8);

    spawnFx(world, "largeexplode", startX, startY, startZ, 2, 0.3, 0.3, 0.3, 0);
    spawnFx(world, "lava",         startX, startY, startZ, 30, 0.4, 0.4, 0.4, 0);

    var speed   = 1.5;
    var maxDist = 20;
    var killR   = 5.0;
    var coreR   = 1.6;
    var rt      = 0;
    var hitMap  = {}; // ayni varlığa iki kez vurma

    function loop(ctx) {
        var w = ctx.getWorld();
        var caster = ctx.getPlayer();
        var dist = rt * speed;
        if (dist >= maxDist) {
            // Menzil sonunda küçük şok
```
