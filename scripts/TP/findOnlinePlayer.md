# TP.js — findOnlinePlayer() (satır 96)

[← TP.js](index.md) · [← Master](../../wiki.md)

```javascript
function findOnlinePlayer(c, name) {
    var server = c.getServer();
    var all = server.getAllPlayers();
    for (var i = 0; i < all.length; i++) {
        if (("" + all[i].getName()).toLowerCase() === name.toLowerCase()) {
            return all[i];
        }
    }
    return null;
}
```
