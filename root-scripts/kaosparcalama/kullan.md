# kaosparcalama.js — kullan() (satır 415)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
function kullan(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        baslat(c, p);
    }
    catch (err) { hataGoster(c, "kullan", err); }
}
```
