# simbiyotkubbe.js — fazAktif() (satır 479)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](fazAktif-2.md)

```javascript
function fazAktif(c, st, ps, ws, ayar, now)
{
    var i, dim;
    var gecen = (now - num(st, "kb.ft", now)) / 1000;
    var hedef = AYAR.karanlikZaman[ayar.dark];

    // zaman ve g\u00fcn d\u00f6ng\u00fcs\u00fc kilidi (saniyede bir)
    if (now - num(st, "kb.t_sabit", 0) > 1000)
    {
        st.setNumber("kb.t_sabit", now);

        for (dim in ws)
        {
            if (!ws.hasOwnProperty(dim)) continue;

            try
            {
                ws[dim].setGameRule("doDaylightCycle", false);

                var cur = ((Number(ws[dim].getTime()) % 24000) + 24000) % 24000;

                if (Math.abs(cur - (hedef % 24000)) > 60) ws[dim].setTime(hedef);
            }
            catch (err) { }
        }
    }

    // hava tazeleme (dakikada bir)
    if (now - num(st, "kb.t_hava", 0) > 60000)
    {
        st.setNumber("kb.t_hava", now);
        hava(c, ayar);
    }

    // s\u00fcre doldu mu?
    var bitis = num(st, "kb.bitis", 0);

    if (bitis > 0 && now >= bitis)
    {
        kubbeKapat(c, null);

        return 2;
    }

    // do\u011fal etkiler + g\u00f6rsel
    var etkilenen = 0;

    for (i = 0; i < ps.length; i++)
    {
        var p = ps[i];
        var muaf = muafMi(p, st);

        kubbeZari(p, ws, ayar.fx, 1.0);
        sogukGorseli(p, ayar.fx);

        if (muaf) continue;

        etkilenen++;
        efektler(p, ayar);
    }

    st.setNumber("kb.etk", etkilenen);

    // so\u011fuk hasar\u0131
    var plan = AYAR.hasarPlani[ayar.cold];
    var carpan = AYAR.hasarArtisi ? Math.min(3, 1 + Math.floor(gecen / 60) * 0.2) : 1;
```
