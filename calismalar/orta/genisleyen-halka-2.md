# Çalışma O6: Genişleyen şok dalgası

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](genisleyen-halka.md) · [sonraki](genisleyen-halka-3.md)

## Çözüm

```javascript
var EN_COK = 8, ADIM = 0.5, KALINLIK = 0.6, HASAR = 4, ITME = 0.9;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var pos = p.getPosition();
    var S = { ad: String(p.getName()), x: pos.x, y: pos.y, z: pos.z, r: 0.5, vurulan: {} };

    c.getWorld().playSound("minecraft:entity.generic.explode", pos.x, pos.y, pos.z, 1, 0.7);
    dalga(c, S);
}

function dalga(c, S)
{
    if (S.r > EN_COK) return;

    var w = c.getWorld();
    var tip = mappet.getParticleType("crit");
    var adet = Math.max(8, Math.floor(S.r * 8));

    for (var i = 0; i < adet; i++)
    {
        var aci = i / adet * Math.PI * 2;

        w.spawnParticles(tip, true, S.x + Math.cos(aci) * S.r, S.y + 0.2, S.z + Math.sin(aci) * S.r, 1, 0, 0, 0, 0);
    }

    vur(c, S);

    S.r += ADIM;
    c.scheduleScript(0, function (ctx) { dalga(ctx, S); });      // içeriden 0 + 1: her tick
}
```
