# poker.js — refreshTablePlayers() (satır 175)

[← poker.js](index.md) · [← Master](../../wiki.md)

```javascript
function refreshTablePlayers(c, tableId) {
  var lobby = getLobbyData(c);
  var table = getTableData(lobby, tableId);
  if (!table) return;
  for (var j = 0; j < table.players.length; j++) {
    var targetName = table.players[j].name;
    var targetPlayer = c.getServer().getPlayer(targetName);
    if (targetPlayer) {
      openPokerUI(c, targetPlayer, tableId);
    }
  }
}
```
