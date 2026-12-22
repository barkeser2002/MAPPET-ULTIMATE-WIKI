# atari.js — drawHud() (satır 508)

[← atari.js](index.md) · [← Master](../../wiki.md)

```javascript
// Katman 4: skor paneli (sadece degisince guncellenir)
function drawHud(g, s)
{
    g.removeAll();

    var hi = Math.max(s.hi, s.sc);

    g.text("SKOR " + pad(s.sc), 14, 10, 0xffe082);
    g.text("SEV\u0130YE " + s.lv + "  \u2022  REKOR " + pad(hi), PW / 2, 10, 0x80d8ff, 0.5, 0);

    var hearts = "";

    for (var h = 0; h < s.li; h++) hearts += "\u2665 ";

    g.text(hearts, PW - 12, 10, 0xff5252, 1, 0);
    g.text("A D hareket \u2022 S dur \u2022 SPACE f\u0131rlat \u2022 P ara \u2022 M men\u00fc", 14, FY + FH + 9, 0x607d8b);

    var fx = "";

    if (s.we > 0) fx += "GEN\u0130\u015e " + Math.ceil(s.we / 20) + "s  ";
    if (s.se > 0) fx += "YAVA\u015e " + Math.ceil(s.se / 20) + "s  ";
    if (s.cb >= 4) fx += "KOMB\u0130 x" + (1 + Math.floor(s.cb / 4));

    if (fx !== "") g.text(fx, PW - 12, FY + FH + 9, 0xffd740, 1, 0);
}
```
