# zincirkanca.js — validHookPlayer() (satır 187)

[← zincirkanca.js](index.md) · [← Master](../../wiki.md)

```javascript
function validHookPlayer(player, id, dimension) {
    return player && String(player.getUniqueId()) === id &&
        Number(player.getDimension()) === dimension &&
        player.getHp() > 0 && !player.getMount();
}
```
