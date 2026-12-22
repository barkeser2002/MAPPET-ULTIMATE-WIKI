# zamankontrol.js — ileriAtBaslat() (satır 1193)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// o: { mesafe (blok), hiz (blok/tick), carp (bool), hedef: 0 herkes | 1 sadece ben }
function ileriAtBaslat(c, sahip, o)
{
    var D = depo();
    var dunya = sahip.getWorld();
    var pos = sahip.getPosition();
    var aday = o.hedef === 1 ? [sahip] : etraftakiler(c, dunya, pos, yaricapOku(sahip), String(sahip.getName()), kendimiEtkile(sahip), true);
    var DA = Java.type("double[]");
    var sayac = 0;

    ctlSet("ileri_sahip", String(sahip.getName()));

    for (var i = 0; i < aday.length; i++)
    {
        var e = aday[i];

        if (!e.isPlayer() && !e.isNpc()) continue;

        var uuid = String(e.getUniqueId());

        if (D.get("ileri").containsKey(uuid) || D.get("geri").containsKey(uuid)) continue;

        var rad = e.getYaw() * (Math.PI / 180);
        var job = new DA(7);

        job[0] = -Math.sin(rad);
        job[1] = Math.cos(rad);
        job[2] = o.mesafe;
        job[3] = 0;
        job[4] = o.hiz;
        job[5] = 0;
        job[6] = o.carp ? 1 : 0;

        D.get("ileri").put(uuid, job);
        sayac++;
    }

    if (sayac > 0)
    {
        sureliSesCal(c, dunya, "minecraft:entity.enderdragon.flap", pos.x, pos.y, pos.z, 1.0, 1.4);
        baslikGoster(c, sahip, dunya, pos, yaricapOku(sahip), "m_ileri");
        motorBaslat(c);
    }

    return sayac;
}
```
