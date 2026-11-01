# poker.js — isPlayerOP() (satır 85)

[← poker.js](index.md) · [← Master](../../wiki.md)

```javascript
function isPlayerOP(player) {
  if (player === null) return false;
  try {
    return player.getMinecraftPlayer().canUseCommand(4, "");
  } catch (e) {
    try {
      return player.isOP();
    } catch (err) {
      return false;
    }
  }
}
```
