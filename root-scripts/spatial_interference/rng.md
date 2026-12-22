# spatial_interference.js — rng() (satır 125)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function rng(tohum)
{
    var s = Math.floor(tohum) % 2147483647;

    if (s <= 0) s += 2147483646;

    return function ()
    {
        s = (s * 16807) % 2147483647;

        return (s - 1) / 2147483646;
    };
}
```
