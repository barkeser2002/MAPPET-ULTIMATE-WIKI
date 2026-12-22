# animasyonamasyali.js — main() (satır 1492)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!sahipMi(p))
    {
        if (p !== null && p !== undefined && p.isPlayer()) p.send("§c[Animasyon] Bu animasyon paketi sadece " + SAHIP + " içindir.");

        return;
    }

    if (calisiyorMu(p)) paketiDurdur(c, p);
    else paketiBaslat(c, p, false);
}
```
