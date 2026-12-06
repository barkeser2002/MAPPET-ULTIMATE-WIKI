# zincirkanca.js — hookPoint() (satır 193)

[← zincirkanca.js](index.md) · [← Master](../../wiki.md)

```javascript
function hookPoint(player) {
    var p = player.getPosition();

    return {
        x: p.x,
        y: p.y + Math.min(1.4, Number(player.getEyeHeight()) * 0.85),
        z: p.z
    };
}
```
