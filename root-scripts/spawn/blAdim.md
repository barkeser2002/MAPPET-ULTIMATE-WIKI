# spawn.js — blAdim() (satır 692)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  KUYRUK ADIMLARI: PATLAMA KURESI
// ---------------------------------------------------------------------
function blAdim(p, w, rec, tt, ayar, st, yeni)
{
    var adim = 2.0;
    var s;

    for (s = 0; s < 2; s++)
    {
        rec.x += rec.dx * adim / 2;
        rec.y += rec.dy * adim / 2;
        rec.z += rec.dz * adim / 2;
        rec.kal -= adim / 2;

        // k\u00fcre: ye\u015fil \u00e7ekirdek + beyaz kalp + s\u0131zan alevler
        var yog = [0, 8, 12, 18][ayar.fx];
        var br = 0.2 + rec.boy * 0.12;

        for (var i = 0; i < yog; i++)
        {
            var a = rnd(0, Math.PI * 2), ph = Math.acos(rnd(-1, 1));

            toz(w, rec.x + Math.sin(ph) * Math.cos(a) * br, rec.y + Math.cos(ph) * br, rec.z + Math.sin(ph) * Math.sin(a) * br, i % 3 === 0 ? BEYAZ : YESIL);
        }

        toz(w, rec.x, rec.y, rec.z, BEYAZ);

        // iz
        for (var k = 1; k <= 4; k++) toz(w, rec.x - rec.dx * k * 0.5 + rnd(-0.1, 0.1), rec.y - rec.dy * k * 0.5 + rnd(-0.1, 0.1), rec.z - rec.dz * k * 0.5 + rnd(-0.1, 0.1), k % 2 ? KOYUYESIL : KARA);

        par(w, "smoke", rec.x, rec.y, rec.z, 1, 0.08, 0.08, 0.08, 0.0);

        var carp = !acikMi(w, rec.x, rec.y, rec.z);

        if (!carp)
        {
            var ents = liste(w.getEntities(rec.x, rec.y, rec.z, 1.3));

            for (var e = 0; e < ents.length; e++) if (gecerli(p, ents[e])) { carp = true; break; }
        }

        if (carp || rec.kal <= 0)
        {
            patlat(p, w, rec, ayar, st, yeni);

            return false;
        }
    }

    return true;
}
```
