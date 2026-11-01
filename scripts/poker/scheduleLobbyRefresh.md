# poker.js — scheduleLobbyRefresh() (satır 131)

[← poker.js](index.md) · [← Master](../../wiki.md)

```javascript
function scheduleLobbyRefresh(c, playerName) {
  c.scheduleScript(40, function (context) {
    var p = context.getServer().getPlayer(playerName);
    if (p !== null) {
      var uiContext = p.getUIContext();
      if (uiContext !== null && !uiContext.isClosed()) {
        var lobby = getLobbyData(context);
        var activeTableId = getPlayerTableId(lobby, playerName);
        if (activeTableId === null) {
          var pStates = p.getStates();
          pStates.setNumber("refresh_active", Date.now());
          openLobbyUI(context, p);
          scheduleLobbyRefresh(context, playerName);
        }
      } else {
        p.getStates().reset("refresh_active");
      }
    }
  });
}
```
