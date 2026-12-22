# lokipaket.js — animTest() (satır 1317)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
function animTest(c)
{
    var p = c.getSubject();

    if (!sahipMi(p))
    {
        if (p !== null && p !== undefined && p.isPlayer() && SAHIP !== "") p.send("§c[Loki] Bu animasyon paketi sadece " + SAHIP + " icindir.");

        return;
    }

    if (calisiyorMu(p)) paketiDurdur(c, p);
    else paketiBaslat(c, p, true);
}
```
