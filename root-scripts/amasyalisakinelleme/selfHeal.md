# amasyalisakinelleme.js — selfHeal() (satır 682)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sahipsiz donuk oyuncuları çöz (çıkış/giriş, çökme, restart sonrası)
function selfHeal(c, players, owners) {
    var known = {};

    for (var i = 0; i < owners.length; i++) {
        var ids = getTargets(c, owners[i]);

        for (var k = 0; k < ids.length; k++) {
            known[ids[k]] = true;
        }
    }

    for (var j = 0; j < players.size(); j++) {
        var pl = players.get(j);

        if (pl === null || pl === undefined) {
            continue;
        }

        if (isFrozenFlag(pl) && known[String(pl.getUniqueId())] !== true) {
            releaseEntity(c, pl, true);
        }
    }
}
```
