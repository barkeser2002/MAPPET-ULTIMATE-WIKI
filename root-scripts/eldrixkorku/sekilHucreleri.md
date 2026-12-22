# eldrixkorku.js — sekilHucreleri() (satır 1323)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function sekilHucreleri(sekil, gen, yuk, dirx, dirz)
{
    var liste = [];
    var yar = Math.floor(gen / 2);
    var lx = -dirz, lz = dirx;
    var i, j, k, o;

    if (sekil === SK_TEK)
    {
        liste.push([0, 0, 0]);
    }
    else if (sekil === SK_DUVAR)
    {
        for (i = 0; i < gen; i++)
        {
            o = i - yar;

            for (j = 0; j < yuk; j++) liste.push([lx * o, j, lz * o]);
        }
    }
    else if (sekil === SK_ZEMIN)
    {
        for (i = -yar; i <= yar; i++)
        {
            for (k = -yar; k <= yar; k++) liste.push([i, -1, k]);
        }
    }
    else if (sekil === SK_ODA)
    {
        for (i = -yar; i <= yar; i++)
        {
            for (k = -yar; k <= yar; k++)
            {
                for (j = -1; j <= yuk; j++)
                {
                    var kenar = (Math.abs(i) === yar || Math.abs(k) === yar);

                    if (kenar || j === -1 || j === yuk) liste.push([i, j, k]);
                }
            }
        }
    }
    else if (sekil === SK_SUTUN)
    {
        for (j = 0; j < yuk; j++) liste.push([0, j, 0]);
    }
    else
    {
        for (i = -yar; i <= yar; i++)
        {
            for (k = -yar; k <= yar; k++)
            {
                if (Math.abs(i) === yar || Math.abs(k) === yar)
                {
                    for (j = 0; j < yuk; j++) liste.push([i, j, k]);
                }
            }
        }
    }

    return liste;
}
```
