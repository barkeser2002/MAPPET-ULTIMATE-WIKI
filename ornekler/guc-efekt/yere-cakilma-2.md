# Örnek: Yere çakılma

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](yere-cakilma.md) · [sonraki](yere-cakilma-3.md)

```javascript
function main(c)
{
    var p = oyuncu(c);

    if (!p || !hazirMi(p, "cakilma_bekleme", AYAR.bekleme)) return;

    var ad = String(p.getName()), gecikme = 1;

    if (p.isOnGround())
    {
        var yon = p.getLook();

        p.setMotion(yon.x * 0.5, AYAR.sicrama, yon.z * 0.5);
        fx(p.getWorld(), "cloud", p.getPosition(), 20, 0.4, 0.1);
        gecikme = 14;
    }

    c.scheduleScript(gecikme, function (ctx)
    {
        var o = ctx.getServer().getPlayer(ad);

        if (!o) return;

        ses(o.getWorld(), "entity.enderdragon.flap", o.getPosition(), 1, 0.6);
        cakil(ctx, ad, o.getPosition().y, 0);
    });
}

function cakil(c, ad, basY, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || tick > 80 || p.isFlying()) return;

    var pos = p.getPosition();

    p.setFallDistance(0);

    if (tick > 2 && (p.isOnGround() || p.isInWater()))
    {
        carp(c, p, Math.min(1, Math.max(0, basY - pos.y) / AYAR.tamGuc));
        return;
    }

    p.setMotion(0, -AYAR.inis, 0);
    fx(p.getWorld(), "crit", { x: pos.x, y: pos.y + 2, z: pos.z }, 6, 0.3, 0.1);

    c.scheduleScript(0, function (ctx) { cakil(ctx, ad, basY, tick + 1); });
}
```
