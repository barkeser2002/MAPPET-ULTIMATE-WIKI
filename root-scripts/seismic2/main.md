# seismic2.js — main() (satır 51)

[← seismic2.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](main-2.md)

```javascript
function main(c)
{
    var subject = c.getSubject();
    var world = c.getWorld();

    if (!subject || !world)
    {
        return;
    }

    var pos = subject.getPosition();
    var cx = Math.floor(pos.x);
    var cy = Math.floor(pos.y);
    var cz = Math.floor(pos.z);

    // ---------- 1) Anında hasar + fırlatma ----------
    var victims = world.getEntities(
        cx - RADIUS_H, cy - RADIUS_V, cz - RADIUS_H,
        cx + RADIUS_H + 1, cy + RADIUS_V + 1, cz + RADIUS_H + 1
    );

    if (victims)
    {
        for (var v = 0; v < victims.length; v++)
        {
            var victim = victims[v];
            if (!victim) continue;

            var vp = victim.getPosition();
            var ex = vp.x - (cx + 0.5);
            var ey = vp.y - (cy + 0.5);
            var ez = vp.z - (cz + 0.5);

            // gerçekten elips/küre alanının içinde mi kontrolü
            var inside = (ex * ex) / (RADIUS_H * RADIUS_H)
                       + (ey * ey) / (RADIUS_V * RADIUS_V)
                       + (ez * ez) / (RADIUS_H * RADIUS_H) <= 1;

            if (!inside) continue;

            var hlen = Math.sqrt(ex * ex + ez * ez);
            if (hlen < 0.001) { ex = 1; ez = 0; hlen = 1; }

            victim.setMotion((ex / hlen) * LAUNCH_SIDE, LAUNCH_UP, (ez / hlen) * LAUNCH_SIDE);
            victim.damage(DAMAGE);
        }
    }

    // ---------- 2) Güçlü patlama sesleri (üst üste bindirilmiş) ----------
    world.playSound(cx + 0.5, cy + 0.5, cz + 0.5, "entity.generic.explode", 6.0, 0.7);
    world.playSound(cx + 0.5, cy + 0.5, cz + 0.5, "entity.wither.death", 4.0, 0.6);
```
