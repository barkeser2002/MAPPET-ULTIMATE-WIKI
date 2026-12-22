# sonsuzlukeldiveni.js — sesHerkese() (satır 185)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function sesHerkese(ps, olay, v, ton)
{
    for (var i = 0; i < ps.length; i++)
    {
        try
        {
            var pos = ps[i].getPosition();

            ps[i].playSound(olay, pos.x, pos.y, pos.z, v, ton);
        }
        catch (err) { }
    }
}
```
