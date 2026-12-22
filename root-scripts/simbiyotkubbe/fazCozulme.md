# simbiyotkubbe.js — fazCozulme() (satır 619)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
function fazCozulme(c, st, ps, ws, ayar, gecen)
{
    var toplam = AYAR.cozulmeSn;
    var i;

    if (num(st, "kb.rampa", 0) === 0)
    {
        st.setNumber("kb.rampa", 1);

        for (var dim in ws)
        {
            if (ws.hasOwnProperty(dim)) { try { st.setNumber("kb.tf", Number(ws[dim].getTime())); } catch (err) { } }
        }

        try { c.executeCommand("/weather clear 1000000"); } catch (e2) { }

        for (i = 0; i < ps.length; i++) { etkiTemizle(ps[i]); ses(ps[i], "minecraft:block.beacon.power_select", 1.0, 0.6); }
    }

    zamanKaydir(ws, num(st, "kb.tf", 18000), num(st, "kb.time0", 6000), gecen / toplam);

    var k = clamp(gecen / toplam, 0, 1);

    for (i = 0; i < ps.length; i++) kubbeZari(ps[i], ws, ayar.fx, 1.0 - k);

    for (i = 0; i < ps.length; i++) gunIsigi(ps[i], k);

    if (gecen >= toplam)
    {
        tamTemizlik(c, st);

        herkeseBaslik(c, SS + "e" + SS + "l\u2600 G\u00dcNE\u015e", SS + "7Evren yeniden \u0131\u015f\u0131\u011fa kavu\u015ftu", SS + "e[Kubbe] " + SS + "fSimbiyot kubbe tamamen \u00e7\u00f6z\u00fcld\u00fc.", "minecraft:entity.player.levelup", 0.6);

        return 0;
    }

    return 2;
}
```
