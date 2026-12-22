# spatial_interference.js — sesCal() (satır 448)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function sesCal(p, id, vol, pitch, yaricap)
{
    try
    {
        var n = yakinNokta(p, yaricap === undefined ? 1.5 : yaricap);

        p.playSound(id, n.x, n.y, n.z, vol, pitch);
    }
    catch (err) {}
}
```
