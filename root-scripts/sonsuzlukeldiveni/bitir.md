# sonsuzlukeldiveni.js — bitir() (satır 992)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function bitir(c, ps, ws, seq)
{
    if (seq.pro)
    {
        ddel(c, "ts.seq");
        ST(c).setNumber("ts.hb", 0);

        return;
    }

    // g\u00f6ky\u00fcz\u00fn\u00fc eski haline getir
    for (var dim in ws)
    {
        if (!ws.hasOwnProperty(dim)) continue;

        try
        {
            if (seq.sky)
            {
                ws[dim].setGameRule("doDaylightCycle", seq.dlc0 !== "false");
                ws[dim].setTime(seq.time0);
                ws[dim].setRaining(seq.rain0 === 1);
            }
        }
        catch (err) { }
    }

    var etk = 0;

    for (var i = 0; i < seq.kur.length; i++) etk++;

    var mobSayi = 0;

    for (var j = 0; j < seq.mobs.length; j++) mobSayi++;

    dset(c, "ts.last", { o: seq.o, ts: simdi(), k: etk, m: mobSayi, mod: seq.mod });
    ddel(c, "ts.seq");
    ST(c).setNumber("ts.hb", 0);

    for (var q = 0; q < ps.length; q++) efektAl(ps[q], "blindness");

    if (seq.auto > 0 && seq.mod === 0)
    {
        try { c.scheduleScript("tozOto", seq.auto * 60 * 20); } catch (e2) { }
    }
}
```
