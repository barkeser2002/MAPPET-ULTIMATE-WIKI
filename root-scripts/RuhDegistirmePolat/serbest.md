# RuhDegistirmePolat.js — serbest() (satır 343)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Süreç biterken (başarı ya da iptal) oyuncuları serbest bırakır
function serbest(c, d, metin)
{
    var sg = c.getServer().getStates();

    sg.reset("tk_mesgul_" + d.u1);
    sg.reset("tk_mesgul_" + d.u2);

    var liste = [c.getServer().getEntity(d.u1), c.getServer().getEntity(d.u2)];

    for (var i = 0; i < liste.length; i++)
    {
        if (!oyuncuMu(liste[i])) continue;   // çevrimdışı olan, girişte (takasGiris) serbest kalır

        kilitAc(c, liste[i]);

        if (metin !== "") mesaj(liste[i], metin);
    }

    if (metin !== "")
    {
        var op = c.getServer().getPlayer(d.op);

        if (op !== null && op !== undefined) mesaj(op, metin);
    }
}
```
