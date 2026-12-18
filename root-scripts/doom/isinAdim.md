# doom.js — isinAdim() (satır 5270)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function isinAdim(c, p, r, w)
{
    if (!r.isin) return;

    if (!yeter(r, "TM", CFG.isinBedel))
    {
        isinBitir(p, r);
        bildir(p, "\u00a7cEnerji bitti: isin kesildi");

        return;
    }

    harca(r, "TM", CFG.isinBedel);

    var gecen = r.t - r.isinT;
    var bas = elKonum(p, 0);
    var yon = nisanYon(p, r, w, bas);
    var iz = izSur(p, r, w, bas, yon, CFG.menzil, true, 0.6);

    for (var i = 0; i < iz.parcalar.length; i++)
    {
        var a = iz.parcalar[i][0], b = iz.parcalar[i][1];

        cizgi(w, RENK.yesil, a, b, 0.9, 48);

        if (gecen % 2 === 0) cizgi(w, RENK.beyaz, a, b, 1.8, 24);
    }

    if (gecen % 2 === 0) fxIsin(p, r, w, bas, iz.son, iz.parcalar, gecen);

    // Cikis noktasinda buyu cemberi
    if (gecen % 3 === 0)
    {
        var s = sagVek(yon);

        buyuCemberi(w, nokta(bas.x + yon.x * 0.5, bas.y + yon.y * 0.5, bas.z + yon.z * 0.5), s, ustVek(yon, s), 0.7, gecen * 0.12, 0.5);
    }

    if (gecen % 5 === 0)
    {
        for (var j = 0; j < iz.vurulan.length; j++)
        {
            var q = govde(iz.vurulan[j]);

            vur(p, r, iz.vurulan[j], CFG.isinHasar, true);
            par(w, "magicCrit", q.x, q.y, q.z, 6, 0.2, 0.4, 0.2, 0.2);
        }
    }

    if (iz.neden === "blok")
    {
        var kirildi = iz.blok ? blokKir(r, w, iz.blok) : false;

        if (!kirildi) par(w, "fireworksSpark", iz.son.x, iz.son.y, iz.son.z, 2, 0.1, 0.1, 0.1, 0.08);
        if (kirildi && gecen % 4 === 0) ses(w, "block.lava.extinguish", iz.son, 0.5, 1.3);
    }

    if (gecen > 0 && gecen % 40 === 0 && !donguVar(r, "isin_dongu")) ses(w, "entity.guardian.attack", bas, 1.0, 0.6);
}
```
