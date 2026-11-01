# poker.js — schedulePokerRefresh() (satır 153)

[← poker.js](index.md) · [← Master](../../wiki.md)

```javascript
function schedulePokerRefresh(c, playerName, tableId) {
  c.scheduleScript(40, function (context) {
    var p = context.getServer().getPlayer(playerName);
    if (p !== null) {
      var uiContext = p.getUIContext();
      if (uiContext !== null && !uiContext.isClosed()) {
        var lobby = getLobbyData(context);
        var activeTable = getTableData(lobby, tableId);
        if (activeTable !== null) {
          var pStates = p.getStates();
          pStates.setNumber("refresh_active", Date.now());
          openPokerUI(context, p, tableId);
          schedulePokerRefresh(context, playerName, tableId);
        }
      } else {
        p.getStates().reset("refresh_active");
      }
    }
  });
}
```
