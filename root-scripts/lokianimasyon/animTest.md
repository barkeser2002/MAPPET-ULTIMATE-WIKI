# lokianimasyon.js — animTest() (satır 1598)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
function animTest(c)
{
    var p = c.getSubject();

    if (!sahipMi(p))
    {
        if (p !== null && p !== undefined && p.isPlayer()) p.send("\u00a7c[Loki] Bu animasyon paketini kullanma yetkin yok. (Ad\u0131n: " + p.getName() + ")");

        return;
    }

    if (calisiyorMu(p)) paketiDurdur(c, p);
    else paketiBaslat(c, p, true);
}
```
