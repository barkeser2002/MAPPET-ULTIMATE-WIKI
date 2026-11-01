# poker.js — saveLobbyData() (satır 16)

[← poker.js](index.md) · [← Master](../../wiki.md)

```javascript
function saveLobbyData(c, data) {
  c.getServer().getStates().setString("poker_lobby", JSON.stringify(data));
}
```
