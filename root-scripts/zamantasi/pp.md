# zamantasi.js — pp() (satır 178)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function pp(ex, name, x, y, z, vx, vy, vz, speed, count)
{
    ex.executeCommand("particle " + name + " " + x.toFixed(2) + " " + y.toFixed(2) + " " + z.toFixed(2)
        + " " + vx + " " + vy + " " + vz + " " + speed + " " + count);
}
```
