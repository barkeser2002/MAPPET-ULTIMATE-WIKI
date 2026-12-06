# npcherobrinewhitegoku.js — statsHandler() (satır 996)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function statsHandler(c) {
    var p = c.getPlayer();
    if (!p) return;
    var ui = p.getUIContext();
    if (!ui || ui.isClosed()) return;
    var action = String(ui.getLast());
    var data = readSquad(p);
    if (action === "stats_back") return openSquad(c, p, data);
    if (action === "stat_hp" || action === "stat_damage") {
        return statsPanel(c, p, data, action.substring(5));
    }

    var match = /^adjust_(hp|damage)_([0-3])$/.exec(action);
    if (!match) return;
    var field = match[1];
    var step = [-10, -1, 1, 10][Number(match[2])];
    var value = squadStat(data, field) + step;
    if (!data.stats) data.stats = {};
    data.stats[field] = Math.max(1, Math.min(field === "hp" ? 200 : 40, value));
    saveSquad(p, data);
    startSquad(c, p, data);
    statsPanel(c, p, data, field);
}
```
