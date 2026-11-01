# poker.js — getPlayerTableId() (satır 31)

[← poker.js](index.md) · [← Master](../../wiki.md)

```javascript
function getPlayerTableId(lobby, playerName) {
  for (var i = 0; i < lobby.tables.length; i++) {
    var table = lobby.tables[i];
    for (var j = 0; j < table.players.length; j++) {
      if (table.players[j].name === playerName) {
        return table.id;
      }
    }
  }
  return null;
}
```
