# knullarmy.js — burst() (satır 173)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

```javascript
function burst(e, speed, n, col)
{
    for (var i = 0; i < n; i++)
    {
        var a = i / n * 6.2832;

        fx(e, "largesmoke", 0, 0.2, 0, Math.cos(a), 0.05, Math.sin(a), speed * 0.3, 0);
        cfx(e, Math.cos(a) * 0.6, 0.7, Math.sin(a) * 0.6, col);
    }
}
```
