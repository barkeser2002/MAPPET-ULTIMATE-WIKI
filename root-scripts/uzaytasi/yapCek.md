# uzaytasi.js — yapCek() (satır 633)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function yapCek(c, p)
{
    var e = bakisVarlik(c, p, 40);

    if (e === null) return { ok: false, mesaj: "Çekmek için bir canlıya bak." };
    if (korumaliMi(c, e)) return { ok: false, mesaj: e.getName() + " korumalı." };
    if (Number(e.getDimension()) !== Number(p.getDimension())) return { ok: false, mesaj: "Hedef başka boyutta." };

    var w = p.getWorld();
    var pos = p.getPosition();
    var look = p.getLook();
    var hx = pos.x + look.x * 2.2, hz = pos.z + look.z * 2.2;
    var g = guvenliYer(w, hx, pos.y, hz);

    if (g === null) g = { x: pos.x, y: pos.y, z: pos.z };

    var ep = e.getPosition();

    sahneEfekti(c, w, p, ep.x, ep.y, ep.z, 1);

    for (var i = 1; i <= 8; i++)
    {
        var f = i / 9;

        parcacik(w, efektStili(p).p.length > 0 ? efektStili(p).p[0] : "portal", ep.x + (g.x - ep.x) * f, ep.y + 1 + (g.y - ep.y) * f, ep.z + (g.z - ep.z) * f, 1, 0.05, 0.05, 0.05, 0);
    }

    e.setPosition(g.x, g.y, g.z);
    efektVer(e, "slowness", 30, 3);
    sahneEfekti(c, w, p, g.x, g.y, g.z, 1);
    sesCal(w, p, "minecraft:entity.shulker.teleport", g.x, g.y, g.z, 1.0, 0.7);

    return { ok: true, mesaj: e.getName() + " önüne çekildi" };
}
```
