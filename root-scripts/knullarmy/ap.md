# knullarmy.js — ap() (satır 138)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

```javascript
// mutlak koordinatlı parçacıklar (sunucu üzerinden)
function ap(c, name, x, y, z, vx, vy, vz, speed, count)
{
    c.executeCommand("particle " + name + " " + x.toFixed(2) + " " + y.toFixed(2) + " " + z.toFixed(2)
        + " " + vx + " " + vy + " " + vz + " " + speed + " " + count);
}
```
