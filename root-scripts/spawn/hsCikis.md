# spawn.js — hsCikis() (satır 1016)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
function hsCikis(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p !== null) temizOyuncu(c, p);
    }
    catch (err) { hataGoster(c, "cikis", err); }
}
```
