# spawn.js — patlama() (satır 366)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  GUC GIRISLERI
// ---------------------------------------------------------------------
function patlama(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p !== null) patlamaAt(c, p);
    }
    catch (err) { hataGoster(c, "patlama", err); }
}
```
