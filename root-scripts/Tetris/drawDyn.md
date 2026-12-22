# Tetris.js — drawDyn() (satır 564)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
// Katman 3: aktif parca + hayalet + satir silme flasi (her dongude, kucuk)
function drawDyn(g, s)
{
    g.removeAll();

    if (s.ph === "clear")
    {
        var on = (s.ca % 2 === 0);

        for (var i = 0; i < s.cl.length; i++)
        {
            var ry = s.cl[i] - HID;

            if (ry >= 0) g.rect(BX, BY + ry * CS, NC * CS, CS - 1, C(on ? 0xe0 : 0x70, 0xffffff));
        }

        return;
    }

    if (!s.pc || s.ph === "over") return;

    var p = s.pc;
    var cells = SHAPES[p.t][p.r];
    var gy = ghostY(s);
    var k, cx, cy;

    // hayalet
    if (gy !== p.y)
    {
        for (k = 0; k < 4; k++)
        {
            cx = p.x + cells[k][0];
            cy = gy + cells[k][1] - HID;

            if (cy >= 0) g.rect(BX + cx * CS, BY + cy * CS, CS - 1, CS - 1, C(0x40, COL[p.t]));
        }
    }

    // aktif parca
    for (k = 0; k < 4; k++)
    {
        cx = p.x + cells[k][0];
        cy = p.y + cells[k][1] - HID;

        if (cy >= 0) cell(g, BX + cx * CS, BY + cy * CS, COL[p.t], CS);
    }
}
```
