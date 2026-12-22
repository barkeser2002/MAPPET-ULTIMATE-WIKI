# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 27/31 · [önceki](Chess-26.md) · [sonraki](Chess-28.md)

```javascript
        for (i = 0; i < 64; i++) drawSq(layer(ui, "p" + i, PW, PH), s, i);

        drawTop(layer(ui, "top", PW, PH), s);
        drawHud(layer(ui, "hud", PW, PH), s);
        drawOvl(layer(ui, "ovl", PW, PH), s);

        // fare alani (tahta)
        ui.click().id("board").rx(0.5, BX - PW / 2).ry(0.5, BY - PH / 2).wh(CS * 8, CS * 8);

        var root = ui.getCurrent();

        root.keybind(203, "left", "Sola");
        root.keybind(30, "left", "Sola");
        root.keybind(205, "right", "Saga");
        root.keybind(32, "right", "Saga");
        root.keybind(200, "up", "Yukari");
        root.keybind(17, "up", "Yukari");
        root.keybind(208, "down", "Asagi");
        root.keybind(31, "down", "Asagi");
        root.keybind(28, "ok", "Sec / oyna");
        root.keybind(57, "ok", "Sec / oyna");
        root.keybind(22, "undo", "Geri al");
        root.keybind(19, "restart", "Yeni oyun");
        root.keybind(33, "flip", "Tahtayi cevir");
        root.keybind(20, "theme", "Tema");
        root.keybind(35, "hint", "Ipucu");
        root.keybind(15, "opts", "Ayarlar");
        root.keybind(50, "menu", "Arcade menusu");
        root.keybind(2, "d1", "1");
        root.keybind(3, "d2", "2");
        root.keybind(4, "d3", "3");
        root.keybind(5, "d4", "4");
        root.keybind(16, "d1", "Vezir");
        root.keybind(48, "d3", "Fil");
        root.keybind(49, "d4", "At");

        save(name, s);
        p.openUI(ui);
    }

    function load(name) { return jget("ch.s." + name); }
    function save(name, s) { jset("ch.s." + name, s); }

    function scheduleAi(c, p)
    {
        c.setValue("arcName", nm(p));
        c.scheduleScript("chessAi", 10);
    }
```
