# phaseherobrinewhitegoku.js — onPhaseMenu() (satır 81)

[← phaseherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function onPhaseMenu(c) {
    var player = c.getPlayer();
    if (!player) return;

    var ui = player.getUIContext();
    if (!ui || ui.isClosed()) return;

    var action = String(ui.getLast());
    if (action === "phase_close") {
        player.closeUI();
    } else if (action === "phase_toggle") {
        if (player.getStates().has(ACTIVE_STATE)) {
            deactivate(player);
        } else {
            activate(c, player);
        }
        main(c);
    }
}
```
