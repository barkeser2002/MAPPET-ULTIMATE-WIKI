# npc.js — explodeGuards() (satır 292)

[← npc.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](explodeGuards-2.md)

```javascript
function explodeGuards(c)
{
    var world = c.getWorld();
    var guards = c.getServer().getEntities("@e[type=minecraft:armor_stand,name=" + GUARD_NAME + "]");
    if (guards.size() === 0) return 0;

    mappet.set("hector_exploding", false); // geri sayım bitti, patlama başlıyor

    var R = EXPLODE_RADIUS;
    var air = mappet.createBlockState("minecraft:air");
    var saved = {};   // "x,y,z" -> {x,y,z,id,meta,nbt}
    var booms = 0;

    for (var i = 0; i < guards.size(); i++)
    {
        var g = guards.get(i);
        if (!g) continue;

        var pos = g.getPosition();
        var cx = Math.floor(pos.x), cy = Math.floor(pos.y), cz = Math.floor(pos.z);

        // görsel patlama (blok kırmadan): destroyTerrain=false -> drop/dupe yok
        world.explode(pos.x, pos.y + 1, pos.z, R, false, false);
        booms++;

        // küre içindeki blokları kaydet + havaya çevir
        for (var dx = -R; dx <= R; dx++)
        for (var dy = -R; dy <= R; dy++)
        for (var dz = -R; dz <= R; dz++)
        {
            if (dx * dx + dy * dy + dz * dz > R * R) continue;

            var bx = cx + dx, by = cy + dy, bz = cz + dz;
            var key = bx + "," + by + "," + bz;
            if (saved[key]) continue;

            var bs = world.getBlock(bx, by, bz);
            if (!bs) continue;

            var id = bs.getBlockId();
            if (id === "minecraft:air" || id === "minecraft:bedrock") continue;

            // sandık/fırın gibi tile-entity'lerin içeriğini de sakla
            var nbt = null;
            if (world.hasTileEntity(bx, by, bz))
            {
                var te = world.getTileEntity(bx, by, bz);
```
