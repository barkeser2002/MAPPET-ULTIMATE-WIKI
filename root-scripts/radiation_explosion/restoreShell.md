# radiation_explosion.js — restoreShell() (satır 285)

[← radiation_explosion.js](index.md) · [← Master](../../wiki.md)

```javascript
function restoreShell(c, world, saved, r)
{
    if (r < 0) return;

    var recs = saved[r];
    for (var i = 0; i < recs.length; i++)
    {
        var rec = recs[i];
        if (rec.tile !== null)
        {
            world.setTileEntity(rec.x, rec.y, rec.z,
                mappet.createBlockState(rec.id, rec.meta),
                mappet.createCompound(rec.tile));
        }
        else
        {
            world.setBlock(mappet.createBlockState(rec.id, rec.meta), rec.x, rec.y, rec.z);
        }
    }

    // hafif geri-gelme efekti
    if (recs.length > 0)
        world.spawnParticles(PT_RAD, true, recs[0].x + 0.5, recs[0].y + 0.5, recs[0].z + 0.5, 3, 0.5, 0.5, 0.5, 0.05);

    c.scheduleScript(1, function (ctx) {
        restoreShell(ctx, ctx.getWorld(), saved, r - 1);
    });
}
```
