# spatial_interference.js — vakit() (satır 695)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
// Zamanı gelmişse true döner ve bir sonraki zamanı kurar
function vakit(ad, tur, simdiMs, aralik)
{
    var k = "si_t_" + ad + "_" + tur;
    var n = Number(mappet.get(k));
    var sonraki = simdiMs + (aralik[0] + Math.random() * (aralik[1] - aralik[0])) * 1000;

    if (isNaN(n) || n === 0)
    {
        mappet.set(k, String(sonraki));

        return false;
    }

    if (simdiMs < n) return false;

    mappet.set(k, String(sonraki));

    return true;
}
```
