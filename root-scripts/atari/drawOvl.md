# atari.js — drawOvl() (satır 534)

[← atari.js](index.md) · [← Master](../../wiki.md)

```javascript
// Katman 5: yazilar / ekranlar (sadece faz degisince guncellenir)
function drawOvl(g, s)
{
    g.removeAll();

    var hi = Math.max(s.hi, s.sc);

    if (s.ph === "ready")
    {
        g.text("SPACE ile f\u0131rlat", FX + FW / 2, FY + FH - 52, 0xffffff, 0.5, 0);
        return;
    }

    var title = null, color = 0xffffff, lines = [];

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

    g.rect(x - 1, y - 1, w + 2, h + 2, C(0x80, color));
    g.rect(x, y, w, h, C(0xee, 0x04090a));
    g.rect(x, y, w, 2, C(0xff, color));
    g.rect(x, y + h - 2, w, 2, C(0xff, color));
    g.text(title, FX + FW / 2, y + 9, color, 0.5, 0);

    for (var i = 0; i < lines.length; i++)
    {
        g.text(lines[i], FX + FW / 2, y + 26 + i * 12, 0xcfd8dc, 0.5, 0);
    }
}
```
