# Tetris.js — drawBg() (satır 508)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
// Katman 1 (statik): arka plan, cerceveler
function drawBg(g)
{
    g.shadow(4, 4, PW - 8, PH - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 12);
    g.rect(0, 0, PW, PH, C(0xf8, 0x0a0d14));
    g.gradient(0, 0, PW, 28, C(0xff, 0x1a2433), C(0xf8, 0x0a0d14));

    var stripes = [0x26c6da, 0xffd740, 0xab47bc, 0x66bb6a, 0xef5350];

    for (var i = 0; i < stripes.length; i++) g.rect(0, 28 + i, PW, 1, C(0xff, stripes[i]));

    g.text("T E T R \u0130 S", PW / 2, 10, 0xffffff, 0.5, 0);

    // tahta cercevesi
    var bw = NC * CS, bh = (NR - HID) * CS;

    g.rect(BX - 3, BY - 3, bw + 6, bh + 6, C(0xff, 0x546e7a));
    g.rect(BX - 3, BY - 3, bw + 6, 2, C(0xff, 0xcfd8dc));
    g.gradient(BX, BY, bw, bh, C(0xff, 0x05080f), C(0xff, 0x0b1322));

    for (var x = 1; x < NC; x++) g.rect(BX + x * CS - 1, BY, 1, bh, C(0x12, 0x80d8ff));
    for (var y = 1; y < NR - HID; y++) g.rect(BX, BY + y * CS - 1, bw, 1, C(0x12, 0x80d8ff));

    // sol: HOLD kutusu
    g.text("TUT", 47, 38, 0x80d8ff, 0.5, 0);
    g.rect(12, 50, 70, 54, C(0xff, 0x37474f));
    g.rect(13, 51, 68, 52, C(0xff, 0x0b1019));

    // sag: SIRADAKI kutulari
    g.text("SIRADAK\u0130", 253, 38, 0x80d8ff, 0.5, 0);

    for (var n = 0; n < 3; n++)
    {
        g.rect(219, 50 + n * 46, 70, 42, C(0xff, 0x37474f));
        g.rect(220, 51 + n * 46, 68, 40, C(0xff, 0x0b1019));
    }
}
```
