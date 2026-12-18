# doom.js — fxDalga() (satır 1595)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Genisleyen halka / sok dalgasi. duz: yere paralel (yoksa baktigi yone dik)
function fxDalga(r, w, q, dosya, renk, r0, r1, adim, duz, yaw)
{
    for (var i = 0; i <= adim; i++)
    {
        (function (i)
        {
            fxSira(r, i, function (ww)
            {
                var f = i / adim;
                var nbt = fxResim(dosya, renk, { bb: false, s: ara(r0, r1, f) * 2, r: duz ? [90, 0, 0] : [0, -Math.round(yaw || 0), 0], alfa: 1 - f * 0.85 });

                fxYer(ww || w, nbt, 2, q);
            });
        })(i);
    }
}
```
