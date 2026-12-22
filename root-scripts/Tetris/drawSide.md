# Tetris.js — drawSide() (satır 634)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
// Katman 4: tut + siradaki parcalar (sadece parca degisince guncellenir)
function drawSide(g, s)
{
    g.removeAll();

    preview(g, s.hd, 13, 51, 68, 52, 10, s.ch ? 0xff : 0x70);

    for (var n = 0; n < 3; n++) preview(g, s.nx[n] || 0, 220, 51 + n * 46, 68, 40, 8);
}
```
