# soldierboy.js — sesYakin() (satır 214)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function sesYakin(ps, x, z, menzil, olay, v, ton)
{
    for (var i = 0; i < ps.length; i++)
    {
        try
        {
            var pos = ps[i].getPosition();

            if (Math.sqrt(Math.pow(pos.x - x, 2) + Math.pow(pos.z - z, 2)) <= menzil) ps[i].playSound(olay, pos.x, pos.y, pos.z, v, ton);
        }
        catch (err) { }
    }
}
```
