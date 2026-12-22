# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 26/31 · [önceki](Chess-25.md) · [sonraki](Chess-27.md)

```javascript
            for (k = 0; k < 4; k++)
            {
                var kind = [5, 4, 3, 2][k];
                var px = BX + 22 + k * 52, py = BY + 104;

                GR(g, px, py, 44, 40, C(0xff, 0x2a3442), C(0xff, 0x131b27));
                border(g, px, py, 44, 40, 1, C(0xff, 0x607d8b));
                GR(g, px + 4, py + 3, 36, 34, C(0xff, mix(THEMES[s.th].l, 0xffffff, 0.1)), C(0xff, THEMES[s.th].d));
                Sprites.draw(g, side * kind, px + 8, py + 5, 2);
                TX(g, String(k + 1), px + 4, py + 3, 0x37474f);
            }

            return;
        }

        if (s.ph === "over")
        {
            y = BY + 88;

            drawBox(g, BX + 14, y, 212, 64, 0xffd740, 0xf0);
            TX(g, s.res2 || "", BX + 120, y + 9, 0xff5252, 0.5, 0);
            TX(g, s.res, BX + 120, y + 23, 0xffd740, 0.5, 0);
            TX(g, "R yeni oyun \u2022 U geri al \u2022 Tab ayar", BX + 120, y + 43, 0x90a4ae, 0.5, 0);

            return;
        }

        if (s.think)
        {
            R(g, BX + 40, BY + 6, 160, 16, C(0xe8, 0x04090a));
            border(g, BX + 40, BY + 6, 160, 16, 1, C(0xff, 0xffa726));
            TX(g, "Bilgisayar d\u00fc\u015f\u00fcn\u00fcyor...", BX + 120, BY + 11, 0xffa726, 0.5, 0);
        }
    }

    // ================================================================ ARAYUZ
    function render(c, p, s)
    {
        var name = nm(p);
        var ui = mappet.createUI(c, "handler").background();
        var i;

        ui.paused(false);

        drawBgPanel(layer(ui, "bg", PW, PH));
        drawSquares(layer(ui, "sq", PW, PH), s);
        drawHl(layer(ui, "hl", PW, PH), s);
```
