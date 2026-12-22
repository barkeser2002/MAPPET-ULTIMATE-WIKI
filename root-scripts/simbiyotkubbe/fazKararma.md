# simbiyotkubbe.js — fazKararma() (satır 416)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
function fazKararma(c, st, ps, ws, ayar, gecen)
{
    var toplam = AYAR.kararmaSn;
    var kapama = toplam * 0.6;               // ilk %60: g\u00fcne\u015f kaplan\u0131r, kalan: g\u00f6k kararÄ±r
    var hedef = AYAR.karanlikZaman[ayar.dark];
    var i, dim;

    // sahne 1: g\u00fcne\u015f kaplan\u0131yor
    var ilerleme = clamp(gecen / kapama, 0, 1);

    for (i = 0; i < ps.length; i++) gunesKaplama(ps[i], ws, ilerleme, ayar.fx);

    // sahne 2: zaman gece yar\u0131s\u0131na s\u00fcp\u00fcr\u00fcl\u00fcr, f\u0131rt\u0131na ba\u015flar
    if (gecen >= kapama)
    {
        if (num(st, "kb.rampa", 0) === 0)
        {
            st.setNumber("kb.rampa", 1);

            for (dim in ws)
            {
                if (!ws.hasOwnProperty(dim)) continue;

                try
                {
                    st.setNumber("kb.tf", Number(ws[dim].getTime()));
                    ws[dim].setGameRule("doDaylightCycle", false);
                }
                catch (err) { }
            }

            hava(c, ayar);

            for (i = 0; i < ps.length; i++) ses(ps[i], "minecraft:entity.lightning.thunder", 1.0, 0.5);
        }

        zamanKaydir(ws, num(st, "kb.tf", 6000), hedef, (gecen - kapama) / (toplam - kapama));
    }

    for (i = 0; i < ps.length; i++) kubbeZari(ps[i], ws, ayar.fx, 0.5 + 0.5 * ilerleme);

    if (gecen >= toplam)
    {
        st.setNumber("kb.faz", 2);
        st.setNumber("kb.ft", simdi());
        st.setNumber("kb.t_dmg", simdi());

        if (ayar.sure > 0) st.setNumber("kb.bitis", simdi() + ayar.sure * 60000);

        for (i = 0; i < ps.length; i++) ses(ps[i], "minecraft:entity.enderdragon.growl", 0.8, 0.5);

        return 4;
    }

    return 2;
}
```
