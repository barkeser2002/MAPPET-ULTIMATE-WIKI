# itaatamasyali.js — itaatAcil() (satır 697)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yonetici acil durum: herkesi hemen kaldirir
function itaatAcil(c)
{
    try
    {
        var ps = c.getServer().getAllPlayers();
        var n = 0;

        for (var i = 0; i < ps.size(); i++)
        {
            var p = ps.get(i);

            if (Number(p.getStates().getNumber(K_AKTIF)) === 1) { temizOyuncu(c, p); n++; }
        }

        kayitYaz(c, {});
        srv(c).setNumber("itaat.hb", 0);
        c.getSubject().send(SS + "a[Itaat] " + n + " oyuncu an\u0131nda serbest b\u0131rak\u0131ld\u0131.");
    }
    catch (err) {}
}
```
