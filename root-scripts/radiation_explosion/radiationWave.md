# radiation_explosion.js — radiationWave() (satır 226)

[← radiation_explosion.js](index.md) · [← Master](../../wiki.md)

```javascript
function radiationWave(c, world, cx, cy, cz, r)
{
    if (r <= RADIATION_RADIUS)
    {
        drawSphere(world, cx, cy, cz, r, r);   // ilerledikçe daha yoğun kabuk
        if (r % 6 === 0)
            world.playSound("minecraft:block.note.pling", cx, cy, cz, 1.5, 0.4);

        c.scheduleScript(1, function (ctx) {
            radiationWave(ctx, ctx.getWorld(), cx, cy, cz, r + 1);
        });
        return;
    }

    // Genişleme bitti — tam radyasyon küresini birkaç kez pulsla (kalıcı his)
    pulseSphere(c, world, cx, cy, cz, 0);
}
```
