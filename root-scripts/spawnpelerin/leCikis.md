# spawnpelerin.js — leCikis() (satır 1187)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
function leCikis(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p !== null) temizOyuncu(c, p);
    }
    catch (err) { hataGoster(c, "cikis", err); }
}
```
