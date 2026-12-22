# sonsuzlukeldiveni.js — dunyalar() (satır 366)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function dunyalar(ps)
{
    var m = {};

    for (var i = 0; i < ps.length; i++)
    {
        try
        {
            var w = ps[i].getWorld();

            m[String(w.getDimensionId())] = w;
        }
        catch (err) { }
    }

    return m;
}
```
