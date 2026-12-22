# sylox.js — unfreeze() (satır 42)

[← sylox.js](index.md) · [← Master](../../wiki.md)

```javascript
function unfreeze(c) {
    var all = c.getServer().getAllPlayers();
    for (var i = 0; i < all.length; i++) {
        var p = all[i];
        if (p.getStates().getString("alan_freeze") === "1") {
            p.unlockPosition();
            p.unlockRotation();   // kafa kilidini de aç
            p.getStates().setString("alan_freeze", "0");
        }
    }
}
```
