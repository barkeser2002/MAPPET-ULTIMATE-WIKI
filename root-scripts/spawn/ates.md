# spawn.js — ates() (satır 377)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
function ates(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p !== null) atesAt(c, p);
    }
    catch (err) { hataGoster(c, "ates", err); }
}
```
