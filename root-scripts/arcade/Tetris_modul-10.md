# arcade.js — Tetris (satır 1109)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 10/13 · [önceki](Tetris_modul-9.md) · [sonraki](Tetris_modul-11.md)

```javascript
        drawBg(layer(ui, "bg", PW, PH));
        drawBoard(layer(ui, "board", PW, PH), s);
        drawDyn(layer(ui, "dyn", PW, PH), s);
        drawSide(layer(ui, "side", PW, PH), s);
        drawHud(layer(ui, "hud", PW, PH), s);
        drawOvl(layer(ui, "ovl", PW, PH), s);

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

    function refresh(ctx, s, ev, ovl)
    {
        if (ev.board) drawBoard(ctx.get("board"), s);
        if (ev.side) drawSide(ctx.get("side"), s);
        if (ev.hud) drawHud(ctx.get("hud"), s);
        if (ovl) drawOvl(ctx.get("ovl"), s);

        drawDyn(ctx.get("dyn"), s);
    }

    function afterEvents(p, s, ev)
    {
        if (ev.locked && !ev.clear) sfx(p, "minecraft:block.note.hat", 0.6, 0.8);

        if (ev.clear) sfx(p, ev.lines === 4 ? "minecraft:entity.generic.explode" : "minecraft:block.note.pling", 0.7, 1.4);

        if (ev.lines) sfx(p, "minecraft:entity.experience_orb.pickup", 0.8, 0.8 + ev.lines * 0.2);
```
