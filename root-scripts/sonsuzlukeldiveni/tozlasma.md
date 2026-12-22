# sonsuzlukeldiveni.js — tozlasma() (satır 822)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](tozlasma-2.md)

```javascript
function tozlasma(c, ps, seq, el, DS)
{
    var i;
    var dur = DUR * seq.f;

    for (i = 0; i < seq.kur.length; i++)
    {
        var k = seq.kur[i];

        if (k.st === 2) continue;

        var h = null;

        try { h = c.getServer().getPlayer(k.n); } catch (err) { h = null; }

        if (h === null || h === undefined) { k.st = 2; continue; }

        var bas = DS + k.at;

        if (k.st === 0 && el >= bas)
        {
            k.st = 1;
            efektVer(h, "slowness", 60, 4);

            var soz = SOZ[Math.floor(Math.random() * SOZ.length)];

            try
            {
                h.sendTitleDurations(5, 40, 15);
                h.sendTitle(SS + "7" + SS + "lTOZ OLUYORSUN");
                h.sendSubtitle(SS + "8" + soz);
                h.send(SS + "7" + soz);
            }
            catch (e2) { }

            try { h.playSound("minecraft:entity.wither.ambient", h.getPosition().x, h.getPosition().y, h.getPosition().z, 0.8, 0.6); } catch (e3) { }
        }

        if (k.st === 1)
        {
            var prog = clamp((el - bas) / dur, 0, 1);

            kulGorseli(h, prog);

            if (prog >= 1) { k.st = 2; kurbanBitir(c, h, k, seq); }
        }
    }

    for (i = 0; i < seq.mobs.length; i++)
    {
        var m = seq.mobs[i];

        if (m.st === 2) continue;

        var e = null;

        try { e = c.getServer().getEntity(m.u); } catch (e4) { e = null; }

        if (e === null || e === undefined) { m.st = 2; continue; }

        var mb = DS + m.at;

        if (el >= mb)
        {
            m.st = 1;

            var prm = clamp((el - mb) / (1.4 * seq.f), 0, 1);
```
