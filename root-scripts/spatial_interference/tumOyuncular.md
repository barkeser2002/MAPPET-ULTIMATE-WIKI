# spatial_interference.js — tumOyuncular() (satır 162)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function tumOyuncular(c)
{
    var sonuc = [];

    try
    {
        var l = c.getServer().getAllPlayers();

        for (var i = 0; i < l.size(); i++) sonuc.push(l.get(i));
    }
    catch (err) {}

    return sonuc;
}
```
