# npcherobrinewhitegoku.js — setOrder() (satır 343)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function setOrder(player, data, mode, anchor, target, playerTarget) {
    data.playerTarget = !!playerTarget;
    data.mode = mode;
    data.anchor = anchor;
    data.target = target;
    data.pick = "";
    for (var i = 0; i < data.units.length; i++) {
        if (data.units[i]) data.units[i].nextHit = 0;
    }
    saveSquad(player, data);
}
```
