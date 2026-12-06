# sessizbotgokuwhite.js — saveSquad() (satır 77)

[← sessizbotgokuwhite.js](index.md) · [← Master](../../wiki.md)

```javascript
function saveSquad(player, data) {
    player.getStates().setString(KEY, JSON.stringify(data));
}
```
