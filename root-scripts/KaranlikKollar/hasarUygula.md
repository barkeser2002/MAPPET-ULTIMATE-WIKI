# KaranlikKollar.js — hasarUygula() (satır 616)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
// UUID'ye göre hasar uygular; görsel / ses efekti ekler; algılayıcının canı "yeni vuruş" sanmaması için kaydı günceller
function hasarUygula(c, p, uuid, durum)
{
    var server = c.getServer();

    if (!server.entityExists(uuid)) return;

    var e = server.getEntity(uuid);

    if (!e || Number(e.getHp()) <= 0) return;

    var world = e.getWorld();
    var pos = e.getPosition();

    if (ekHasar(p, e, SAVURMA_HASAR))
    {
        karaPatlama(world, pos.x, pos.y + 1, pos.z);
        kpar(world, "crit", pos.x, pos.y + 1, pos.z, 12, 0.4, 0.5, 0.4, 0.3);
        sesCal(world, "entity.player.attack.crit", pos.x, pos.y + 1, pos.z, 1.0, 0.8);
    }

    try { durum.hp[uuid] = Number(e.getHp()); } catch (err) {}
}
```
