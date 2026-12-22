# YeniTanriGazabi.js — sokDalgasi() (satır 136)

[← YeniTanriGazabi.js](index.md) · [← Master](../../wiki.md)

```javascript
function sokDalgasi(p, x, y, z)
{
    var i, a, r;

    for (r = 2; r <= 8; r += 3)
    {
        for (i = 0; i < 12; i++)
        {
            a = i * Math.PI / 6;
            nokta(p, x + Math.cos(a) * r, y + 0.3, z + Math.sin(a) * r, "1 1 0.6");
        }
    }

    parcacik(p, "crit", x, y + 1, z, 2, 1, 2, 0.3, 40);
    ses(p, "entity.lightning.impact", x, y, z, 3, 1.4);
}
```
