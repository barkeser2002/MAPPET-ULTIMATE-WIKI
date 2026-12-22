# arcade.js — Breakout (satır 399)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 10/13 · [önceki](Breakout_modul-9.md) · [sonraki](Breakout_modul-11.md)

```javascript
        GR(g, FX, FY, FW, 18, C(0x55, 0x000000), C(0x00, 0x000000));
        GR(g, FX, FY + FH - 18, FW, 18, C(0x00, 0x000000), C(0x55, 0x000000));
        GR(g, FX, FY, 18, FH, C(0x55, 0x000000), C(0x00, 0x000000), true);
        GR(g, FX + FW - 18, FY, 18, FH, C(0x00, 0x000000), C(0x55, 0x000000), true);
    }

    function render(c, p, s)
    {
        var name = nm(p);
        var ui = mappet.createUI(c, "handler").background();

        ui.paused(false);

        drawBg(layer(ui, "bg", PW, PH));
        drawBricks(layer(ui, "bricks", PW, PH), s);
        drawDyn(layer(ui, "dyn", PW, PH), s);
        drawOvl(layer(ui, "ovl", PW, PH), s);
        drawHud(layer(ui, "hud", PW, PH), s);
        drawCrt(layer(ui, "crt", PW, PH));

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

    function open(c, p)
    {
        var name = nm(p);
        var hi = hiGet(p, "br.hi");
        var s = load(name);

        if (!s || s.ph === "over" || s.ph === "win" || s.ph === "menu")
        {
            s = newGame(hi, 1, 0, 3, "menu");
        }
        else
        {
            if (s.ph === "play" || s.ph === "ready") s.pp = s.ph;

            s.ph = "pause";
            s.hi = Math.max(s.hi, hi);
        }
```
