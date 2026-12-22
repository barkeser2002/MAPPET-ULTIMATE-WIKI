# Tetris.js — render() (satır 718)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
function render(c, p, s)
{
    var name = String(p.getName());
    var ui = mappet.createUI(c, "handler").background();

    // tek oyunculu modda GUI oyunu durdurmasin
    ui.paused(false);

    drawBg(layer(ui, "bg"));
    drawBoard(layer(ui, "board"), s);
    drawDyn(layer(ui, "dyn"), s);
    drawSide(layer(ui, "side"), s);
    drawHud(layer(ui, "hud"), s);
    drawOvl(layer(ui, "ovl"), s);

    var root = ui.getCurrent();

    root.keybind(203, "left", "Sola");
    root.keybind(30, "left", "Sola");
    root.keybind(205, "right", "Saga");
    root.keybind(32, "right", "Saga");
    root.keybind(208, "down", "Yavas dus");
    root.keybind(31, "down", "Yavas dus");
    root.keybind(200, "rot", "Dondur");
    root.keybind(17, "rot", "Dondur");
    root.keybind(45, "rot", "Dondur");
    root.keybind(44, "rotl", "Ters dondur");
    root.keybind(57, "space", "Hizli dus / basla");
    root.keybind(46, "hold", "Parca sakla");
    root.keybind(25, "pause", "Duraklat");
    root.keybind(19, "restart", "Yeniden");
    root.keybind(50, "menu", "Arcade menusu");

    save(name, s);
    p.openUI(ui);
}
```
