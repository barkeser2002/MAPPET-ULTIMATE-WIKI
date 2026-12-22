# zamankontrol.js — hizDurdur() (satır 1352)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function hizDurdur(c, sahip)
{
    var D = depo();
    var ks = anahtarlar(D.get("hiz"));

    for (var i = 0; i < ks.length; i++)
    {
        var e = varlikBul(c, ks[i]);

        if (e) hizSifirlaVarlik(e);
    }

    D.get("hiz").clear();

    if (ctlGet("hiz_mod", 0) !== 0)
    {
        try
        {
            var w = sahip ? sahip.getWorld() : c.getWorld();
            var orj = ctlGet("rts_orj", 3);

            w.setGameRule("randomTickSpeed", orj);
        }
        catch (err) {}
    }

    ctlSet("hiz_mod", 0);
    ctlSet("hiz_aktif", false);
}
```
