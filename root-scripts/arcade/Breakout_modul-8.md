# arcade.js — Breakout (satır 399)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 8/13 · [önceki](Breakout_modul-7.md) · [sonraki](Breakout_modul-9.md)

```javascript
            R(g, FX + Math.round(q.x), FY + Math.round(q.y), 2, 2, C(Math.min(0xff, q.life * 22), q.c));
        }

        for (var j = 0; j < s.pu.length; j++)
        {
            var u = s.pu[j];
            var ux = FX + Math.round(u.x) - 7, uy = FY + Math.round(u.y) - 4;

            R(g, ux, uy, 14, 8, C(0xff, PU_COL[u.t]));
            R(g, ux, uy, 14, 1, C(0x80, 0xffffff));
            TX(g, u.t, ux + 7, uy + 1, 0xffffff, 0.5, 0);
        }
    }

    function drawHud(g, s)
    {
        g.removeAll();

        var hi = Math.max(s.hi, s.sc);

        TX(g, "SKOR " + pad(s.sc), 14, 10, 0xffe082);
        TX(g, "SEV\u0130YE " + s.lv + "  \u2022  REKOR " + pad(hi), PW / 2, 10, 0x80d8ff, 0.5, 0);

        var hearts = "";

        for (var h = 0; h < s.li; h++) hearts += "\u2665 ";

        TX(g, hearts, PW - 12, 10, 0xff5252, 1, 0);
        TX(g, "A D hareket \u2022 S dur \u2022 SPACE f\u0131rlat \u2022 P ara \u2022 M men\u00fc", 14, FY + FH + 9, 0x607d8b);

        var fx = "";

        if (s.we > 0) fx += "GEN\u0130\u015e " + Math.ceil(s.we / 20) + "s  ";
        if (s.se > 0) fx += "YAVA\u015e " + Math.ceil(s.se / 20) + "s  ";
        if (s.cb >= 4) fx += "KOMB\u0130 x" + (1 + Math.floor(s.cb / 4));

        if (fx !== "") TX(g, fx, PW - 12, FY + FH + 9, 0xffd740, 1, 0);
    }

    function drawOvl(g, s)
    {
        g.removeAll();

        var hi = Math.max(s.hi, s.sc);

        if (s.ph === "ready")
        {
            TX(g, "SPACE ile f\u0131rlat", FX + FW / 2, FY + FH - 52, 0xffffff, 0.5, 0);
            return;
        }

        var title = null, color = 0xffffff, lines = [];
```
