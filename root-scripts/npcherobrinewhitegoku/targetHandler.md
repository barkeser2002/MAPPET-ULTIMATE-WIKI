# npcherobrinewhitegoku.js — targetHandler() (satır 848)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function targetHandler(c) {
    var p = c.getPlayer();
    if (!p) return;
    var ui = p.getUIContext();
    if (!ui || ui.isClosed()) return;
    var raw = mappet.get(sessionKey(p) + ".targets");
    if (!raw) return;
    var view = JSON.parse(String(raw));
    var id = String(ui.getLast());
    if (id === "back") return openSquad(c, p, readSquad(p));
    if (id === "strike") {
        if (!view.selected) return p.sendActionBar("§eÖnce listeden bir oyuncu seç.");
        if (playerAttack(c, p, c.getServer().getEntity(view.selected))) {
            return openSquad(c, p, readSquad(p));
        }
    } else if (/^pick_[0-4]$/.test(id)) {
        var row = view.rows[Number(id.substring(5))];
        if (row) view.selected = row.id;
    } else if (id === "prev") view.page--;
    else if (id === "next") view.page++;
    else if (id !== "refresh") return;
    targetPanel(c, p, view.page, view.selected);
}
```
