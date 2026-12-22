# eldrixkorku.js — yap_blok() (satır 1386)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](yap_blok.md)

```javascript
    var hucreler = sekilHucreleri(sekil, gen, yuk, dir[0], dir[1]);
    var adet = Math.min(hucreler.length, MAKS_BLOK);
    var yEk = (sekil === SK_ZEMIN) ? 0.015 : 0;

    for (var i = 0; i < adet; i++)
    {
        var q = hucreler[i];

        morfGoster(h, morf, sureTick, bx + q[0] + BLOK_OFS_X, by + q[1] + BLOK_OFS_Y + yEk, bz + q[2] + BLOK_OFS_Z, 0, 0);
    }

    if (p.ses !== false)
    {
        try { h.playSound("block.stone.place", bx + 0.5, by + 0.5, bz + 0.5, 1, 0.9); } catch (err) {}
    }

    return "Sahte blok (" + adet + ") → " + ad;
}
```
