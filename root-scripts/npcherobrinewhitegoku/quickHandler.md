# npcherobrinewhitegoku.js — quickHandler() (satır 921)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function quickHandler(c) {
    var p = c.getPlayer();
    if (!p) return;
    var ui = p.getUIContext();
    if (!ui || ui.isClosed()) return;
    var data = readSquad(p);
    var action = String(ui.getLast());
    if (action === "quick_back") return openSquad(c, p, data);
    if (!/^slot_[0-2]$/.test(action)) return;
    var index = Number(action.substring(5));
    data.quick = quickSlots(data);
    data.quick[index] = QUICK[(QUICK.indexOf(data.quick[index]) + 1) % QUICK.length];
    saveSquad(p, data);
    quickPanel(c, p, data);
}
```
