# phaseherobrinewhitegoku.js — main() (satır 46)

[← phaseherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    var player = c.getPlayer();
    if (!player) return;

    var states = player.getStates();
    if (states.has(ACTIVE_STATE) && !mappet.get(sessionKey(player))) {
        deactivate(player);
    }

    var active = states.has(ACTIVE_STATE);
    var accent = active ? 0xff56e6b7 : 0xffb69aff;
    var ui = mappet.createUI(c, "onPhaseMenu").background();
    var panel = ui.graphics();

    panel.rxy(0.5, 0.5).wh(220, 108).anchor(0.5);
    panel.rect(0, 0, 220, 108, 0xff191724 | 0);
    panel.rect(0, 0, 220, 2, accent | 0);
    panel.text("Phase Mod", 14, 15, 0xfffaf7ff | 0);
    panel.text(active ? "AKTİF" : "DEAKTİF", 149, 15, accent | 0);
    panel.text("Duvara bak ve Shift'e bas.", 14, 37, 0xffd3cbe0 | 0);

    var toggle = ui.button(active ? "Deaktif Et" : "Aktif Et");
    toggle.background(0xff392d54 | 0);
    toggle.id("phase_toggle").rx(0.5).ry(0.5, 5).wh(192, 22).anchor(0.5, 0);

    var close = ui.button("Kapat");
    close.background(0xff252032 | 0);
    close.id("phase_close").rx(0.5).ry(0.5, 30).wh(192, 18).anchor(0.5, 0);
    player.openUI(ui);
}
```
