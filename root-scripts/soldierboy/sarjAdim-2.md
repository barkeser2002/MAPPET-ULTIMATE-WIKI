# soldierboy.js — sarjAdim() (satır 698)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](sarjAdim.md)

```javascript
        for (var k = 0; k < 4; k++) toz(w, lerp(sx, pos.x, k / 4), lerp(sy, gy, k / 4), lerp(sz, pos.z, k / 4), k % 2 ? YESIL : SARI);
    }

    // yerde parlayan catlaklar
    var cat = Math.round(f * 5);

    for (i = 0; i < cat; i++)
    {
        var ca = hr2(i, tt) * Math.PI * 2;
        var cl = 0.5 + f * 4.5 * hr2(i + 7, 3);

        for (var m = 0; m <= cl * 3; m++) toz(w, pos.x + Math.cos(ca) * m / 3 + rnd(-0.06, 0.06), pos.y + 0.08, pos.z + Math.sin(ca) * m / 3 + rnd(-0.06, 0.06), m % 2 ? TURUNCU : SARI);
    }

    // elektrik arklari (yuksek dolulukta)
    if (f > 0.7 && tt % 4 === 0)
    {
        for (i = 0; i < 2; i++)
        {
            var ea = rnd(0, Math.PI * 2);

            for (var q2 = 0; q2 < 8; q2++) toz(w, pos.x + Math.cos(ea) * q2 * 0.25 + rnd(-0.12, 0.12), gy + rnd(-0.6, 0.6), pos.z + Math.sin(ea) * q2 * 0.25 + rnd(-0.12, 0.12), q2 % 2 ? CYAN : BEYAZ);
        }
    }

    // Geiger sayaci: dolulukla hizlanan tikirti
    if (Math.random() < 0.08 + f * 0.8) ses(w, "minecraft:block.note.hat", pos.x, pos.y, pos.z, 0.7, 1.7 + Math.random() * 0.6);

    if (tt % 20 === 0) ses(w, "minecraft:block.beacon.ambient", pos.x, pos.y, pos.z, 0.8, 0.5 + f * 1.2);
}
```
