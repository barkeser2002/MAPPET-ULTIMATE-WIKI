# Tetris.js — drawHud() (satır 644)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
// Katman 5: skor paneli (sadece degisince guncellenir)
function drawHud(g, s)
{
    g.removeAll();

    var hi = Math.max(s.hi, s.sc);

    g.text("SKOR", 12, 116, 0x80d8ff);
    g.text(pad(s.sc, 7), 12, 127, 0xffe082);
    g.text("SEV\u0130YE", 12, 144, 0x80d8ff);
    g.text(String(s.lv), 12, 155, 0xffffff);
    g.text("SATIR", 12, 172, 0x80d8ff);
    g.text(String(s.ln), 12, 183, 0xffffff);

    if (s.cmb >= 2) g.text("KOMB\u0130 x" + s.cmb, 12, 200, 0xffd740);
    if (s.b2b) g.text("B2B", 12, 212, 0xff7043);

    g.text("REKOR", 219, 192, 0x80d8ff);
    g.text(pad(hi, 7), 219, 203, 0xffe082);

    g.text("\u2190 \u2192 hareket \u2022 \u2191 d\u00f6nd\u00fcr \u2022 \u2193 yava\u015f \u2022 SPACE h\u0131zl\u0131 \u2022 C tut \u2022 P ara \u2022 M men\u00fc", PW / 2, PH - 13, 0x607d8b, 0.5, 0);
}
```
