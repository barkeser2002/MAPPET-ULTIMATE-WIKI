# animasyonamasyali.js — animTest() (satır 1507)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function animTest(c)
{
    var p = c.getSubject();

    if (!sahipMi(p))
    {
        if (p !== null && p !== undefined && p.isPlayer()) p.send("§c[Animasyon] Bu animasyon paketi sadece " + SAHIP + " içindir.");

        return;
    }

    if (calisiyorMu(p)) paketiDurdur(c, p);
    else paketiBaslat(c, p, true);
}
```
