# zihingucu.js — readStep() (satır 810)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](readStep-2.md)

```javascript
    // yuzey dusunceleri (derin okumadan itibaren)
    if (pcfg(p, "thoughts") > 0 && depth >= 2 && !Z.partial && L.age % 60 === 0 && L.age > Z.start)
    {
        Z.tn = (Z.tn || 0) + 1;
        p.send(CHAT + "\u00a78\u00a7o" + Z.name + " d\u00fc\u015f\u00fcn\u00fcyor: \u00a77\u00a7o\"" + thoughtFor(a, hpFrac, Z.tn) + "\"");
    }

    // tehlike uyarisi
    if (a.danger && a.conf >= 0.75 && L.age - (Z.lastAlert || -999) > 30)
    {
        Z.lastAlert = L.age;
        p.sendTitle("\u00a7c\u26a0 " + a.short);
        p.sendSubtitle("\u00a77" + Z.name + (eta >= 0 && eta < 3 ? " \u2022 vuru\u015fa " + eta.toFixed(1) + " sn" : " hamlesini yapmadan \u00f6nce okundu"));

        if (pcfg(p, "snd") > 0) snd(world, "minecraft:block.note.bass", pp.x, pp.y, pp.z, 0.7, 0.7);
    }

    // tahmin yolu (herkese gorunur parcaciklar; varsayilan kapali)
    if (pcfg(p, "path") > 0 && L.age % 6 === 0)
    {
        var hv = Math.sqrt(Z.vx * Z.vx + Z.vz * Z.vz);
        var sp = Math.min(0.6, hv);
        var hx = hv > 0.001 ? Z.vx / hv : 0;
        var hz = hv > 0.001 ? Z.vz / hv : 0;

        for (var k = 1; k <= 4; k++)
        {
            part(world, T.dust, tp.x + hx * sp * 10 * k * 0.5, tp.y + 0.2, tp.z + hz * sp * 10 * k * 0.5, 0.7, 0.3, 1.0);
        }

        part(world, T.dust, tp.x, tp.y + t.getHeight() + 0.25, tp.z, 0.8, 0.4, 1.0);
    }

    return true;
}
```
