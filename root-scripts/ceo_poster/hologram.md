# ceo_poster.js — hologram() (satır 127)

[← ceo_poster.js](index.md) · [← Master](../../wiki.md)

```javascript
function hologram(pl)
{
    try
    {
        var q = pl.getPosition();
        var m = mappet.createMorph('{Billboard:1b,Lighting:0b,Shaded:0b,Pose:{S:[3.5f,3.5f,3.5f]},Texture:"' + POSTER_URL + '",Name:"blockbuster.image"}');
        pl.getWorld().displayMorph(m, HOLOGRAM_TICK, q.x, q.y + 3.2, q.z, 0, 0, 64, pl);
    }
    catch (e) {}
}
```
