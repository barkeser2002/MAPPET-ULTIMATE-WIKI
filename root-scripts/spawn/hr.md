# spawn.js — hr() (satır 76)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
// seed'e bagli tekrarlanabilir rastgele
function hr(seed, i, j)
{
    var x = Math.sin(seed * 12.9898 + i * 78.233 + j * 37.719) * 43758.5453;

    return x - Math.floor(x);
}
```
