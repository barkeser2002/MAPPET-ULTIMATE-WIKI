# arcade.js — Hub (satır 245)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](Hub-2.md) · [sonraki](Hub-4.md)

```javascript
        TX(g, "A R C A D E", PW / 2, 12, 0xffffff, 0.5, 0);
        TX(g, "Bir oyun se\u00e7 \u2022 1 2 3 4 tu\u015flar\u0131 veya butonlar", PW / 2, 28, 0x78909c, 0.5, 0);

        var st = p.getStates();

        for (var n = 0; n < GAMES.length; n++)
        {
            var gm = GAMES[n];
            var x = cardX(n);

            R(g, x - 1, CY - 1, CW + 2, CH + 2, C(0xb0, gm.color));
            R(g, x, CY, CW, CH, C(0xff, 0x0d121b));
            GR(g, x, CY, CW, 70, C(0x40, gm.color), C(0x00, gm.color));
            R(g, x, CY, CW, 3, C(0xff, gm.color));

            if (n === 0) previewBreakout(g, x + 7, CY + 12);
            else if (n === 1) previewTetris(g, x + 7, CY + 6);
            else if (n === 2) preview2048(g, x + 8, CY + 10);
            else previewChess(g, x + 0, CY + 8);

            TX(g, gm.name, x + CW / 2, CY + 80, gm.color, 0.5, 0);
            TX(g, gm.desc, x + CW / 2, CY + 93, 0x90a4ae, 0.5, 0);
            TX(g, gm.label, x + CW / 2, CY + 106, 0x607d8b, 0.5, 0);
            TX(g, gm.id === "ch" ? String(Math.floor(st.getNumber(gm.hi))) : pad(st.getNumber(gm.hi)), x + CW / 2, CY + 116, 0xffe082, 0.5, 0);
        }

        TX(g, "ESC = kapat", PW / 2, PH - 12, 0x455a64, 0.5, 0);
    }

    function open(c, p)
    {
        var ui = mappet.createUI(c, "handler").background();

        ui.paused(false);

        drawBg(layer(ui, "bg", PW, PH), p);

        for (var i = 0; i < GAMES.length; i++)
        {
            var btn = ui.button("\u00a7lOYNA").id(GAMES[i].key);

            btn.tooltip(GAMES[i].name + " oyununu ba\u015flat");
            btn.rx(0.5, cardX(i) + 8 - PW / 2).ry(0.5, CY + 130 - PH / 2).wh(CW - 16, 16);
        }
```
