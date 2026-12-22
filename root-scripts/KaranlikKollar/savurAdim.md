# KaranlikKollar.js — savurAdim() (satır 657)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bir savurma adımı. Devam edecekse true döner.
function savurAdim(c, s)
{
    var server = c.getServer();

    if (!server.entityExists(s.uuid)) return false;

    var e = server.getEntity(s.uuid);

    if (!e || e.getHp() <= 0) return false;

    var pos = e.getPosition();
    var adimBoyu = SAVURMA_MESAFE / SAVURMA_TICK;
    var f = (s.adim + 1) / SAVURMA_TICK;
    var nx = pos.x + s.dx * adimBoyu;
    var nz = pos.z + s.dz * adimBoyu;
    var ny = s.baseY + SAVURMA_YAY * Math.sin(Math.PI * f);
    var world = e.getWorld();

    if (!bosMu(world, nx, ny, nz))
    {
        // Bir blokluk engeli aşmayı dene; olmazsa duvara çarptı, savurma biter
        if (bosMu(world, nx, ny + 1, nz))
        {
            s.baseY += 1;
            ny += 1;
        }
        else
        {
            kpar(world, "smoke", pos.x, pos.y + 1, pos.z, 6, 0.3, 0.3, 0.3, 0.02);

            return false;
        }
    }

    e.setPosition(nx, ny, nz);
    e.setMotion(0, 0, 0);

    // Arkasında siyah iz
    kpar(world, "smoke", pos.x, pos.y + 1, pos.z, 2, 0.2, 0.3, 0.2, 0.01);
    karaToz(world, pos.x, pos.y + 1, pos.z);

    s.adim++;

    return s.adim < SAVURMA_TICK;
}
```
