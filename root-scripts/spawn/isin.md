# spawn.js — isin() (satır 388)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
function isin(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p !== null) isinAt(c, p);
    }
    catch (err) { hataGoster(c, "isin", err); }
}
```
