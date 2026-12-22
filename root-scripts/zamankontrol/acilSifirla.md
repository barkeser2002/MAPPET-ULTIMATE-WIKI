# zamankontrol.js — acilSifirla() (satır 1526)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   ACİL SIFIRLAMA
// =====================================================================
function acilSifirla(c, sahip)
{
    var D = depo();

    hizDurdur(c, sahip);
    zamaniAc(c, sahip, true);
    D.get("geri").clear();
    D.get("ileri").clear();

    var ps = liste(c.getServer().getAllPlayers());

    for (var i = 0; i < ps.length; i++)
    {
        try
        {
            ps[i].resetWalkSpeed();
            ps[i].resetFlySpeed();
            ps[i].unlockPosition();
            ps[i].unlockRotation();
            paralizAl(c, ps[i]);
            efektAl(ps[i], "slowness");
            efektAl(ps[i], "speed");
            efektAl(ps[i], "mining_fatigue");
            efektAl(ps[i], "haste");
            efektAl(ps[i], "weakness");
        }
        catch (err) {}
    }

    return ps.length;
}
```
