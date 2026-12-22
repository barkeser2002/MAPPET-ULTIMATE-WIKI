# simbiyort.js — fx() (satır 69)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
// normal parçacık (e'nin konumuna göre)
function fx(e, name, dx, dy, dz, vx, vy, vz, speed, count)
{
    e.executeCommand("particle " + name + " " + rel(dx) + " " + rel(dy) + " " + rel(dz)
        + " " + vx + " " + vy + " " + vz + " " + speed + " " + count);
}
```
