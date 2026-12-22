# knullarmy.js — fx() (satır 125)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

```javascript
function fx(e, name, dx, dy, dz, vx, vy, vz, speed, count)
{
    e.executeCommand("particle " + name + " " + rel(dx) + " " + rel(dy) + " " + rel(dz)
        + " " + vx + " " + vy + " " + vz + " " + speed + " " + count);
}
```
