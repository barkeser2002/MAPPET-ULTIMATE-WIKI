# PolatCiftPortal.js — yakalamaKare() (satır 314)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](yakalamaKare-2.md)

```javascript
// YAKALANMA SARMALI: oyuncunun etrafında daralan 3 kollu spiral (her tick bir kare)
function yakalamaKare(c, ad, kimlik, S, t, dunya)
{
    var q = c.getServer().getPlayer(ad);

    if (!q) return;

    var st = q.getStates();

    if (sayi(st, K_AKTIF) !== 1 || sayi(st, K_LOOP) !== kimlik) return;

    var world = dunya ? dunya : c.getWorld();
    var pos = q.getPosition();

    if (t === 0)
    {
        // Havaya çıkış noktasında varış parlaması
        par(world, "endRod", pos.x, pos.y + 1.0, pos.z, 40, 0.5, 0.8, 0.5, 0.3);
        par(world, "fireworksSpark", pos.x, pos.y + 1.0, pos.z, 30, 0.2, 0.3, 0.2, 0.3);
        sesCal(world, "entity.firework.twinkle", pos.x, pos.y, pos.z, 1.0, 0.8);
    }

    if (t >= YAKALA_SURE)
    {
        // Büyük final: parlama + dışa dalga
        par(world, "fireworksSpark", pos.x, pos.y + 1.0, pos.z, 80, 0.2, 0.4, 0.2, 0.5);
        par(world, "totem", pos.x, pos.y + 1.0, pos.z, 40, 0.4, 0.7, 0.4, 0.5);
        halka(world, "endRod", null, pos.x, pos.y + 0.8, pos.z, 0.8, 24, 0, true, 0.35);
        halka(world, "dragonbreath", null, pos.x, pos.y + 0.8, pos.z, 0.5, 18, 0.2, true, 0.18);
        sesCal(world, "entity.generic.explode", pos.x, pos.y, pos.z, 0.5, 1.5);

        return;
    }

    var p = t / YAKALA_SURE;
    var r = 3.0 * (1 - p) + 0.6;

    for (var k = 0; k < 3; k++)
    {
        var a = t * 0.6 + k * 2.0944;
        var h = ((t * 0.14) + k * 0.7) % 2.2;
        var px = pos.x + Math.cos(a) * r;
        var pz = pos.z + Math.sin(a) * r;
        var py = pos.y + 0.1 + h;
```
