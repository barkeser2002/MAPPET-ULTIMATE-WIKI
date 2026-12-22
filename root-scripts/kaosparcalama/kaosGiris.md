# kaosparcalama.js — kaosGiris() (satır 1104)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
function kaosGiris(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var hs = p.getStates();

        if (num(hs, "zk_on", 0) === 1) temizle(p, null, false);

        hs.setNumber("zk_hb", 0);

        if (kayitOku(p).length > 0) loopBaslat(c, p);
    }
    catch (err) { hataGoster(c, "giris", err); }
}
```
