# zamankontrol.js — motorAdimi() (satır 1287)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function motorAdimi(c)
{
    var D = depo();
    var geri = D.get("geri");
    var ileri = D.get("ileri");
    var ks = anahtarlar(geri);
    var i, e, job;

    ctlSet("motor_son", simdi());

    for (i = 0; i < ks.length; i++)
    {
        job = geri.get(ks[i]);
        e = varlikBul(c, ks[i]);

        if (job === null || job === undefined) continue;

        if (!e || e.getHp() <= 0) { geri.remove(ks[i]); continue; }

        try { geriAdim(c, e, ks[i], job); }
        catch (err) { geri.remove(ks[i]); hataGoster(c, "geri", err); }
    }

    ks = anahtarlar(ileri);

    for (i = 0; i < ks.length; i++)
    {
        job = ileri.get(ks[i]);
        e = varlikBul(c, ks[i]);

        if (job === null || job === undefined) continue;

        if (!e || e.getHp() <= 0) { ileri.remove(ks[i]); continue; }

        try { ileriAdim(c, e, ks[i], job); }
        catch (err2) { ileri.remove(ks[i]); hataGoster(c, "ileri", err2); }
    }

    if (geri.size() === 0 && ileri.size() === 0) { ctlSet("motor", false); return; }

    c.scheduleScript("zsMotor", 1);
}
```
