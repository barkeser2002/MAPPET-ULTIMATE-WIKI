# uzaytasi.js — isinlaKonuma() (satır 534)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kalıcı (kayıtlı) bir konuma ışınlar; boyut farkında önce boyut değiştirir
function isinlaKonuma(c, p, k)
{
    var w = p.getWorld();
    var pos = p.getPosition();

    sahneEfekti(c, w, p, pos.x, pos.y, pos.z, 1);
    sesCal(w, p, "minecraft:entity.endermen.teleport", pos.x, pos.y, pos.z, 0.8, 0.8);

    if (Number(p.getDimension()) !== Number(k.d)) p.setDimension(Number(k.d));

    p.setPosition(Number(k.x), Number(k.y), Number(k.z));

    if (k.yaw !== undefined) { try { p.setRotations(Number(p.getPitch()), Number(k.yaw), Number(k.yaw)); } catch (err) {} }

    efektVer(p, "resistance", 60, 4);

    var w2 = p.getWorld();

    sahneEfekti(c, w2, p, k.x, k.y, k.z, 1);
    sesCal(w2, p, "minecraft:entity.endermen.teleport", k.x, k.y, k.z, 0.8, 1.2);
}
```
