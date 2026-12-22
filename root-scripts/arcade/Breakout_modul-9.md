# arcade.js — Breakout (satır 399)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 9/13 · [önceki](Breakout_modul-8.md) · [sonraki](Breakout_modul-10.md)

```javascript
        if (s.ph === "menu")
        {
            title = "B R E A K O U T"; color = 0xffd740;
            lines = ["ATAR\u0130 KLAS\u0130\u011e\u0130", "", "A D / \u2190 \u2192 hareket    S fren", "G geni\u015f \u2022 Y yava\u015f \u2022 C can", "", "SPACE ile ba\u015fla", "Rekor: " + pad(hi)];
        }
        else if (s.ph === "pause")
        {
            title = "DURAKLATILDI"; color = 0x80d8ff;
            lines = ["", "SPACE ile devam et"];
        }
        else if (s.ph === "over")
        {
            title = "OYUN B\u0130TT\u0130"; color = 0xff5252;
            lines = ["Skor: " + pad(s.sc), "Rekor: " + pad(hi), (s.sc >= hi && s.sc > 0) ? "Yeni rekor!" : "", "", "SPACE ile tekrar oyna"];
        }
        else if (s.ph === "win")
        {
            title = "SEV\u0130YE TAMAMLANDI"; color = 0x69f0ae;
            lines = ["Skor: " + pad(s.sc), "", "SPACE ile sonraki seviye"];
        }

        if (title === null) return;

        var w = 226;
        var h = 30 + lines.length * 12;
        var x = FX + Math.floor((FW - w) / 2);
        var y = FY + Math.floor((FH - h) / 2);

        drawBox(g, x, y, w, h, color, 0xee);
        TX(g, title, FX + FW / 2, y + 9, color, 0.5, 0);

        for (var i = 0; i < lines.length; i++) TX(g, lines[i], FX + FW / 2, y + 26 + i * 12, 0xcfd8dc, 0.5, 0);
    }

    function drawCrt(g)
    {
        for (var y = 0; y < FH; y += 4) R(g, FX, FY + y, FW, 1, C(0x1c, 0x000000));
```
