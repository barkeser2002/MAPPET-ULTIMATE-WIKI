# TelekineziByPolat2.js — hedefEfekti() (satır 139)

[← TelekineziByPolat2.js](index.md) · [← Master](../../wiki.md)

```javascript
// Hedefin govdesinde donen halka: noktalar iki renk
function hedefEfekti(world, renkler, cx, cy, cz, adim)
{
    for (var k = 0; k < 6; k++)
    {
        var a = adim * 0.4 + k * 1.0472;

        toz(world, renkler[k % 2], cx + Math.cos(a) * 0.8, cy, cz + Math.sin(a) * 0.8);
    }
}
```
