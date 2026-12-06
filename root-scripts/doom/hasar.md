# doom.js — hasar() (satır 1245)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// entity_damaged: kalkan acikken vurani geri iter (hasar azaltma direnc iksiriyle yapilir)
function hasar(c)
{
    var k = c.getSubject();

    if (!k || !k.isPlayer()) return;

    var r = RT[kimlik(k)];

    if (!r || !r.kalkan) return;

    try
    {
        var s = c.getValue("attacker");

        if (!s || s.isSame(k)) return;

        var a = govde(k), b = govde(s);
        var dx = b.x - a.x, dz = b.z - a.z;
        var u = Math.sqrt(dx * dx + dz * dz);

        if (u < 0.01 || u > 8) return;

        s.addMotion(dx / u * CFG.kalkanItme, 0.3, dz / u * CFG.kalkanItme);

        var w = k.getWorld();
        var yr = CFG.kalkanYaricap;

        kure(w, RENK.beyaz, nokta(a.x + dx / u * yr, a.y, a.z + dz / u * yr), 0.5, 10);
        ses(w, "block.glass.hit", a, 0.7, 1.6);
    }
    catch (err) { hataYaz("hasar", err); }
}
```
