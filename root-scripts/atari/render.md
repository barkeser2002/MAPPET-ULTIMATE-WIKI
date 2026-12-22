# atari.js — render() (satır 605)

[← atari.js](index.md) · [← Master](../../wiki.md)

```javascript
function render(c, p, s)
{
    var name = String(p.getName());
    var ui = mappet.createUI(c, "handler").background();

    // tek oyunculu modda GUI oyunu durdurmasin
    ui.paused(false);

    drawBg(layer(ui, "bg"));

    var bricks = layer(ui, "bricks");
    var dyn = layer(ui, "dyn");
    var ovl = layer(ui, "ovl");
    var hud = layer(ui, "hud");

    drawBricks(bricks, s);
    drawDyn(dyn, s);
    drawOvl(ovl, s);
    drawHud(hud, s);
    drawCrt(layer(ui, "crt"));

    var root = ui.getCurrent();

    root.keybind(203, "left", "Sola");
    root.keybind(30, "left", "Sola");
    root.keybind(205, "right", "Saga");
    root.keybind(32, "right", "Saga");
    root.keybind(31, "stop", "Dur");
    root.keybind(208, "stop", "Dur");
    root.keybind(57, "space", "Firlat / devam");
    root.keybind(25, "pause", "Duraklat");
    root.keybind(19, "restart", "Yeniden");
    root.keybind(50, "menu", "Arcade menusu");

    save(name, s);
    p.openUI(ui);
}
```
