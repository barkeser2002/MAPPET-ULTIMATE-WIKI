# arcade.js — Tetris (satır 1109)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 9/13 · [önceki](Tetris_modul-8.md) · [sonraki](Tetris_modul-10.md)

```javascript
        var hi = Math.max(s.hi, s.sc);
        var title = null, color = 0xffffff, lines = [];

        if (s.ph === "menu")
        {
            title = "T E T R \u0130 S"; color = 0x26c6da;
            lines = ["\u2190 \u2192 hareket  \u2191 d\u00f6nd\u00fcr", "\u2193 yava\u015f  SPACE h\u0131zl\u0131 d\u00fc\u015f", "C par\u00e7a sakla", "", "SPACE ile ba\u015fla", "Rekor: " + pad(hi, 7)];
        }
        else if (s.ph === "pause")
        {
            title = "DURAKLATILDI"; color = 0x80d8ff;
            lines = ["", "SPACE ile devam et"];
        }
        else if (s.ph === "over")
        {
            title = "OYUN B\u0130TT\u0130"; color = 0xff5252;
            lines = ["Skor: " + pad(s.sc, 7), "Rekor: " + pad(hi, 7), (s.sc >= hi && s.sc > 0) ? "Yeni rekor!" : "", "", "SPACE ile tekrar oyna"];
        }

        if (title === null) return;

        var w = 196;
        var h = 30 + lines.length * 12;
        var x = Math.floor((PW - w) / 2);
        var y = BY + Math.floor(((NR - HID) * CS - h) / 2);

        drawBox(g, x, y, w, h, color, 0xf2);
        TX(g, title, PW / 2, y + 9, color, 0.5, 0);

        for (var i = 0; i < lines.length; i++) TX(g, lines[i], PW / 2, y + 26 + i * 12, 0xcfd8dc, 0.5, 0);
    }

    // ------------------------------------------------------------ arayuz
    function render(c, p, s)
    {
        var name = nm(p);
        var ui = mappet.createUI(c, "handler").background();

        ui.paused(false);
```
