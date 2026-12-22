# soldierboy.js — plAdim() (satır 780)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](plAdim-2.md)

```javascript
// ---------------------------------------------------------------------
//  PATLAMA SEKANSI
// ---------------------------------------------------------------------
function plAdim(c, p, w, rec, tt, ayar, st)
{
    var age = tt - rec.tt0;
    var T = rec.T;
    var R = rec.R;
    var ps = oyuncular(c);
    var cy = rec.y + 1.25;
    var i;

    // ---- 1) implozyon (0..20 tick): her sey gogse cekilir
    if (age < 20)
    {
        var k = age / 20;
        var n = [0, 18, 30, 44][rec.fx];

        for (i = 0; i < n; i++)
        {
            var a = rnd(0, Math.PI * 2), ph = Math.acos(rnd(-1, 1));
            var d = lerp(9, 0.6, k) * rnd(0.7, 1.0);

            toz(w, rec.x + Math.sin(ph) * Math.cos(a) * d, cy + Math.cos(ph) * d * 0.8, rec.z + Math.sin(ph) * Math.sin(a) * d, i % 3 === 0 ? BEYAZ : (i % 2 ? SARI : YESIL));
        }

        toz(w, rec.x, cy, rec.z, BEYAZ);

        if (age % 2 === 0) ses(w, "minecraft:block.note.hat", rec.x, rec.y, rec.z, 1.0, 1.5 + k);

        efektVer(p, "slowness", 30, 5);

        return true;
    }

    // ---- 2) flas
    if (!rec.f)
    {
        rec.f = 1;

        baslikYakin(ps, rec.x, rec.z, R * 1.8 + 30, SS + "f" + SS + "l\u2622", SS + "f", 0, 30, 30);

        for (var q = 0; q < ps.length; q++)
        {
            var pp = ps[q].getPosition();
            var dist = Math.sqrt(Math.pow(pp.x - rec.x, 2) + Math.pow(pp.z - rec.z, 2));

            if (dist <= R * 1.8 + 20 && ps[q] !== p) efektVer(ps[q], "blindness", clamp(Math.round(120 - dist), 40, 120), 0);
        }
```
