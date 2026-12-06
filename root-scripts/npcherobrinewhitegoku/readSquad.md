# npcherobrinewhitegoku.js — readSquad() (satır 67)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function readSquad(player) {
    var raw = String(player.getStates().getString(KEY));
    if (raw) {
        var saved = JSON.parse(raw);
        if (saved.speed !== 0 && saved.speed !== 1 && saved.speed !== 2) saved.speed = 1;
        return saved;
    }
    return {units: [], mode: "follow", pick: "", dim: 0, anchor: null, target: "", speed: 1};
}
```
