# amasyalisakinelleme.js — yeReset() (satır 445)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
// Acil durum: herkesi çöz, tüm güçleri kapat
function yeReset(c) {
    try {
        var players = c.getServer().getAllPlayers();
        var owners = getOwners(c);

        for (var i = 0; i < owners.length; i++) {
            releaseAll(c, owners[i], false);
        }
        setOwners(c, []);

        for (var j = 0; j < players.size(); j++) {
            var pl = players.get(j);

            pl.getStates().setNumber(K_ON, 0);

            if (isFrozenFlag(pl)) {
                releaseEntity(c, pl, true);
            }
        }
    } catch (err) {
        report(c, "reset", err);
    }
}
```
