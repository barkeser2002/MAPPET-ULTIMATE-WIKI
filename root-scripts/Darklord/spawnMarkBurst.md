# Darklord.js — spawnMarkBurst() (satır 3473)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function spawnMarkBurst(world, x, y, z)
{
    for (var i = 0; i < 26; i++)
    {
        var a = i * Math.PI * 2 / 26;
        spawnRedDust(world, x + Math.cos(a) * 0.55, y + Math.sin(i) * 0.22, z + Math.sin(a) * 0.55, 0.90, 0.0, 0.0, 1.05);
    }
}
```
