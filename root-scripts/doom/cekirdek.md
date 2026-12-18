# doom.js — cekirdek() (satır 1212)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function cekirdek(c, p, id, jeton)
{
    var r = RT[id];

    if (!r || r.jeton !== jeton) return;

    // Oyuncu nesnesini tazele: olup dogunca ya da cikinca eski nesne gecersizdir
    if (r.t % 10 === 0)
    {
        var yeni = null;

        try { yeni = c.getServer().getPlayer(r.ad); } catch (err) { yeni = null; }

        if (!yeni)
        {
            herSeyiBirak(p, r, true);
            r.jeton = 0;        // state 1 kalir: "giris" baglanmissa girince surer

            return;
        }

        p = yeni;

        if (!modAcik(p))
        {
            herSeyiBirak(p, r, true);
            r.jeton = 0;
            tusBypass(p, false);
            morphCikar(p);
            hudKapat(p, r);
            cubukKapat(p, r);

            return;
        }

        // Baska bir kopya yeni dongu baslattiysa (ornegin Unique kapaliysa) bu dongu cekilir
        var sj = jeton;

        try { sj = Number(p.getStates().getNumber("doom_jeton")); } catch (e0) { sj = jeton; }

        if (sj !== jeton)
        {
            herSeyiBirak(p, r, true);
            r.jeton = 0;

            return;
        }
    }

    try
    {
        adim(c, p, r);
        r.hata = 0;
    }
    catch (err2)
    {
        r.hata++;
        hataYaz("dongu", err2);

        if (r.hata > 40)
        {
            try { p.send(CFG.onek + "\u00a7cDongu hata verdi ve durduruldu. Log'a bak."); } catch (e3) {}

            try { durdur(c, p, r); } catch (e4) { r.jeton = 0; }

            return;
        }
    }

    c.scheduleScript(1, function (ctx) { cekirdek(ctx, p, id, jeton); });
}
```
