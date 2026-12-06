# zincirkanca.js — applyHookMotion() (satır 208)

[← zincirkanca.js](index.md) · [← Master](../../wiki.md)

```javascript
function applyHookMotion(player, x, y, z) {
    player.setMotion(x, y, z);
    player.getMinecraftPlayer().field_70133_I = true;
}
```
