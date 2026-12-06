# npcherobrinewhitegoku.js — squadMenu() (satır 182)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function squadMenu(c) {
    var p = c.getPlayer();
    if (!p) return;
    var ui = p.getUIContext();
    if (!ui || ui.isClosed()) return;

    var id = String(ui.getLast());
    if (id === "close") {
        p.closeUI();
        return;
    }

    var data = readSquad(p);
    if (id === "stats") return statsPanel(c, p, data, "hp");
    if (id === "quick_settings") return quickPanel(c, p, data);
    if (/^quick_[0-2]$/.test(id)) id = quickSlots(data)[Number(id.substring(6))];
    if (id === "targets") return targetPanel(c, p, 0, "");
    if (id === "speed") {
        data.speed = (data.speed + 1) % SPEED_NAMES.length;
        saveSquad(p, data);
    } else if (id === "call") {
        if (!data.units.length) spawnSquad(c, p, data);
        else p.sendActionBar("§eBirlik zaten sahada.");
        startSquad(c, p, data);
    } else if (MODES[id]) {
        if (!data.units.length || (data.mode === "recall" && id !== "recall")) {
            p.sendActionBar("§eÖnce birliği çağır veya geri çağırmanın bitmesini bekle.");
            return;
        }
        if (Number(p.getDimension()) !== data.dim && id !== "recall") {
            p.sendActionBar("§eBirliğin bulunduğu boyuta dön.");
            return;
        }
        if (id === "move" || id === "attack" || id === "patrol") {
            data.pick = id;
            saveSquad(p, data);
            p.closeUI();
            p.sendActionBar(id === "attack" ? "§fDüşmana bakıp sağ tıkla." :
                "§fZemine bakıp sağ tıkla.");
            return;
        }
        setOrder(p, data, id, (id === "guard" || id === "rally") ? position(p) : null, "");
        if (id === "hold") haltSquad(c.getServer(), data);
        startSquad(c, p, data);
    }

    updateSquadUI(c.getServer(), p, data);
}
```
