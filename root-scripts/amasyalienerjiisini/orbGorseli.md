# amasyalienerjiisini.js — orbGorseli() (satır 635)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function orbGorseli(w, p, pos, ayar, tt)
{
    var col = RENKLER[ayar.col].c;

    for (var i = 0; i < 4; i++)
    {
        var o = orbKonum(pos, i, 4, tt);

        toz(w, o.x, o.y, o.z, col);
        toz(w, o.x + rnd(-0.08, 0.08), o.y + rnd(-0.08, 0.08), o.z + rnd(-0.08, 0.08), [1, 1, 1]);

        if (ayar.fx >= 2 && tt % 6 === 0) par(w, "endRod", o.x, o.y, o.z, 1, 0, 0, 0, 0.0);
    }
}
```
