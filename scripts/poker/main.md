# poker.js — main() (satır 190)

[← poker.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
  var player = c.getSubject();
  if (player === null || !player.isPlayer()) return;

  openLobbyUI(c, player);
}
```
