# yedekenvanterwhitegoku.js — bagHandler() (satır 146)

[← yedekenvanterwhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function bagHandler(c) {
    var player = c.getPlayer();
    if (!bagPlayer(player)) return;
    var ui = player.getUIContext();
    if (!ui || ui.isClosed()) return;

    var key = viewKey(player);
    var raw = mappet.get(key);
    if (!raw) return;

    var action = String(ui.getLast());
    if (action === "bag_close") {
        mappet.set(key, "");
        player.closeUI();
        return;
    }

    var view = JSON.parse(String(raw));
    try {
        if (action === "bag_grid") {
            var slot = clickedSlot(ui);
            if (!slot) return;
            handleBagSlot(player, view, slot);
        } else if (action === "bag_all" || action === "bag_half" || action === "bag_one") {
            view.amount = action.substring(4);
        } else if (action === "bag_clear") {
            view.source = null;
            view.fingerprint = "";
            view.message = "Seçim kaldırıldı.";
        } else {
            return;
        }

        openBag(c, player, view);
    } catch (error) {
        player.send("§cÇanta aktarımı durdu. " + error);
        main(c);
    }
}
```
