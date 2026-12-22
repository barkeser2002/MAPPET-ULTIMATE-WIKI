# knullarmy.js — dragonStep() (satır 636)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](dragonStep.md)

```javascript
    // abis yağmuru: yere inen kızıl lekeler
    if (t > 20 && t % 6 === 0)
    {
        var ra = Math.random() * 6.2832;
        var rr = 4 + Math.random() * 10;
        var gx = mp.x + Math.cos(ra) * rr;
        var gz = mp.z + Math.sin(ra) * rr;

        for (var y = H; y >= 0; y -= 1.5)
        {
            acfx(c, gx, mp.y + y, gz, C_RED);
        }

        ap(c, "largesmoke", gx, mp.y + 0.2, gz, 0.2, 0.1, 0.2, 0.1, 8);
        asnd(c, "entity.generic.explode", gx, mp.y, gz, 0.5, 0.5);
    }

    if (t >= DRAGON_STEPS) return false;

    return true;
}
```
