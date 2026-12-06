# portalgunwhiteezoic.js — portalMenu() (satır 182)

[← portalgunwhiteezoic.js](index.md) · [← Master](../../wiki.md)

```javascript
function portalMenu(c) {
    var player = c.getPlayer();
    if (!player) return;

    var ui = player.getUIContext();
    if (!ui || ui.isClosed()) return;

    var data = portalData(player);
    var action = String(ui.getLast());

    if (action === "portal_close") {
        player.closeUI();
        return;
    }

    if (action === "portal_place") {
        data.step = 1;
        data.pending = null;
        savePortalData(player, data);
        player.closeUI();
        player.sendActionBar("§dA portalı için bir zemin bloğuna sağ tıkla.");
        return;
    }

    if (action === "portal_owner" || action === "portal_everyone") {
        player.getStates().setNumber(PORTAL_ACCESS, action === "portal_everyone" ? 1 : 0);
    } else if (action === "portal_unlink") {
        data.a = null;
        data.b = null;
        data.pending = null;
        data.step = 0;
        data.token = "";
        savePortalData(player, data);
    } else {
        return;
    }

    openPortalMenu(c, player, data);
}
```
