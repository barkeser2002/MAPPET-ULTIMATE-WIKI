# KaranlikKollar.js — kare() (satır 840)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](kare-2.md)

```javascript
        if (devam) kalanSavur.push(s);
        else savurBitir(c, p, s, durum, tick);
    }

    durum.savur = kalanSavur;

    // 4) Kolları çiz (KARE_TICK'te bir)
    if (tick % KARE_TICK !== 0) return;

    var rot = p.getRotations();
    var y = yonler(rot);

    for (var side = 0; side < 2; side++)
    {
        var sg = side === 0 ? 1 : -1;
        var S = omuz(pos, y, sg);
        var bosta = bostaKol(S, y, sg, tick);
        var vur = vurusYuzu[String(sg)];

        // Omuz dikenleri her zaman çizilir
        omuzSus(world, S, y, sg, tick);

        if (vur === null)
        {
            kolEgrisiCiz(world, bosta.px, bosta.py, bosta.pz, tick, KOL_NOKTA, sg < 0 ? 3.1416 : 0, true);
        }
        else
        {
            var g = vurusOrani(vur.yas - 1);
            var atak = vurusKol(S, y, sg, { x: vur.hx, y: vur.hy, z: vur.hz });
            var egri = karistir(bosta, atak, g);

            kolEgrisiCiz(world, egri.px, egri.py, egri.pz, tick, Math.round(KOL_NOKTA + (KOL_NOKTA_VURUS - KOL_NOKTA) * g), sg < 0 ? 3.1416 : 0, true);
        }
    }
}
```
