# soldierboy.js — plAdim() (satır 780)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](plAdim-2.md)

```javascript
    while (rec.asama < esik.length && k2 >= esik[rec.asama] - 0.0001)
    {
        var r0 = rec.asama === 0 ? 0 : Math.round(R * (1 - Math.pow(1 - esik[rec.asama - 1], 2.2)));
        var r1 = Math.round(R * (1 - Math.pow(1 - esik[rec.asama], 2.2)));

        if (rec.yikim && yikimIzni(rec)) yikimKuyrugu(rec, r0, r1);

        rec.asama++;

        if (rec.asama === esik.length && rec.yikim && yikimIzni(rec)) kraterKuyrugu(rec);
    }

    // kuyruktaki /fill komutlarini dagit
    yikimIsle(c, rec);

    // ---- mantar bulutu
    if (t >= 2 && t < 210) mantar(w, rec, t, tt);

    // ---- sessizlik + serpinti
    if (t >= T && !rec.sess)
    {
        rec.sess = 1;

        for (var z = 0; z < ps.length; z++) { try { ps[z].playSound("minecraft:ambient.cave", ps[z].getPosition().x, ps[z].getPosition().y, ps[z].getPosition().z, 0.8, 0.5); } catch (e1) { } }

        if (rec.cv && rec.cvn > 0)
        {
            baslikYakin(ps, rec.x, rec.z, R * 3 + 60, SS + "9" + SS + "lB\u0130LE\u015e\u0130K V YANDI", SS + "7" + rec.cvn + " s\u00fcper s\u0131radan insana d\u00f6n\u00fc\u015ft\u00fc.", 10, 80, 30);
        }

        mesaj(p, "N\u00fckleer sal\u0131n\u0131m tamamland\u0131. " + (rec.cv ? rec.cvn + " s\u00fcper g\u00fcc\u00fcn\u00fc kaybetti." : ""));
    }

    if (t >= T) serpinti(c, p, w, rec, tt, ayar, st, t - T);

    return t < T + AYAR.fallout || rec.yq.length > 0;
}
```
