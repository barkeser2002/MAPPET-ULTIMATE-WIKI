# athenaarena2.js — drawCard() (satır 604)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawCard(g, item, x, y)
{
    var col = item.col;

    R(g, x - 1, y - 1, CARD_W + 2, CARD_H + 2, C(0xa0, col));
    GR(g, x, y, CARD_W, CARD_H, C(0xff, 0x1b2348), C(0xff, 0x0a0e1c));
    R(g, x, y, CARD_W, 2, C(0xff, col));

    R(g, x + 3, y + 4, 74, 74, C(0xff, 0x04060c));
    drawArt(g, item, 0, x + 4, y + 5, 72, false);
    GR(g, x + 4, y + 5, 72, 14, C(0x28, 0xffffff), C(0x00, 0xffffff));
    border(g, x + 3, y + 4, 74, 74, 1, C(0xa0, col));

    if (item.cat === 2)
    {
        R(g, x + 5, y + 6, 31, 11, C(0xe8, 0xab47bc));
        TX(g, "B\u00dcY\u00dcK", x + 20, y + 8, 0xffffff, 0.5, 0);
    }

    var n = item.name.length;

    for (var i = 0; i < n; i++) TX(g, item.name[i], x + CARD_W / 2, y + (n === 1 ? 81 : 79 + i * 9), 0xffffff, 0.5, 0);

    TX(g, item.cat === 2 ? "MODEL" : "AKSESUAR", x + CARD_W / 2, y + (n === 1 ? 94 : 97), col, 0.5, 0);
}
```
