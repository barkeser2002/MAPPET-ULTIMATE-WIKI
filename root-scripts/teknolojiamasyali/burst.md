# teknolojiamasyali.js — burst() (satır 186)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function burst(ex, x, y, z, speed, n)
{
    for (var i = 0; i < n; i++)
    {
        var a = i / n * 6.2832;

        pp(ex, "fireworksSpark", x, y, z, Math.cos(a), 0.1, Math.sin(a), speed * 0.3, 0);
        pc(ex, x + Math.cos(a) * 0.6, y + 0.3, z + Math.sin(a) * 0.6, i % 2 === 0 ? C_CYAN : C_MAG);
    }
}
```
