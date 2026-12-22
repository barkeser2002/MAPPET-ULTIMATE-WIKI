# simbiyort.js — burst() (satır 112)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
// dışa doğru genişleyen halka
function burst(e, speed, n, col)
{
    for (var i = 0; i < n; i++)
    {
        var a = i / n * 6.2832;
        fx(e, "largesmoke", 0, 0.2, 0, Math.cos(a), 0.05, Math.sin(a), speed * 0.3, 0);
        fx(e, "witchMagic", 0, 0.6, 0, Math.cos(a), 0.1, Math.sin(a), speed * 0.25, 0);
    }
}
```
