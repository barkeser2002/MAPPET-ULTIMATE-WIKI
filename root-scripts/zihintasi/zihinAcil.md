# zihintasi.js — zihinAcil() (satır 1690)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function zihinAcil(c)
{
    try
    {
        var ps = liste(c.getServer().getAllPlayers());
        var n = 0;

        for (var i = 0; i < ps.length; i++)
        {
            n += hepsiniBirak(c, ps[i], false);
            ps[i].getStates().setNumber("zt_sk", 0);
            ps[i].getStates().setNumber("zt_hb", 0);

            try { ps[i].unlockPosition(); ps[i].unlockRotation(); } catch (err) { }

            efektAl(ps[i], "nausea");
            efektAl(ps[i], "blindness");
        }

        c.getSubject().send(SS + "a[Zihin Ta\u015f\u0131] " + n + " zihin serbest b\u0131rak\u0131ld\u0131, t\u00fcm etkiler temizlendi.");
    }
    catch (err) { hataGoster(c, "acil", err); }
}
```
