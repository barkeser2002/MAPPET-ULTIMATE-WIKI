# doom.js — yawAl() (satır 1872)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yatay yon vektorunden Minecraft yaw acisi (derece)
function yawAl(x, z)
{
    return Math.atan2(-x, z) * 180 / Math.PI;
}
```
