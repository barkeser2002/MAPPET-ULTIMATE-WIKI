# simbiyotkubbe.js — dunyalar() (satır 229)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  AÇ / KAPAT
// ---------------------------------------------------------------------
function dunyalar(ps)
{
    var m = {}, k = 0;

    for (var i = 0; i < ps.length; i++)
    {
        try
        {
            var w = ps[i].getWorld();

            m[String(w.getDimensionId())] = w;
            k++;
        }
        catch (err) { }
    }

    return m;
}
```
