# uzaytasi.js — yapYer() (satır 668)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function yapYer(c, p)
{
    var e = bakisVarlik(c, p, 40);

    if (e === null) return { ok: false, mesaj: "Yer değiştirmek için bir canlıya bak." };
    if (korumaliMi(c, e)) return { ok: false, mesaj: e.getName() + " korumalı." };
    if (Number(e.getDimension()) !== Number(p.getDimension())) return { ok: false, mesaj: "Hedef başka boyutta." };

    var w = p.getWorld();
    var a = p.getPosition();
    var b = e.getPosition();
    var ax = a.x, ay = a.y, az = a.z, bx = b.x, by = b.y, bz = b.z;

    gecmisEkle(p);
    sahneEfekti(c, w, p, ax, ay, az, 1);
    sahneEfekti(c, w, p, bx, by, bz, 1);
    p.setPosition(bx, by, bz);
    e.setPosition(ax, ay, az);
    efektVer(p, "resistance", 40, 4);
    efektVer(e, "resistance", 40, 4);
    sesCal(w, p, "minecraft:entity.shulker.teleport", bx, by, bz, 1.0, 1.2);

    return { ok: true, mesaj: e.getName() + " ile yer değiştirdin" };
}
```
