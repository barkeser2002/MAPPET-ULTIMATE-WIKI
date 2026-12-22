# athenaarena2.js — drawSide() (satır 578)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- dinamik katmanlar
function drawSide(g, st, favs)
{
    g.removeAll();

    for (var i = 0; i < CATS.length; i++)
    {
        var r = catRect(i), on = (st.cat === i), col = CATS[i].color;
        var cnt = list(i, favs).length;

        R(g, r[0] - 1, r[1] - 1, r[2] + 2, r[3] + 2, C(on ? 0xff : 0x70, on ? col : 0x2a3358));
        GR(g, r[0], r[1], r[2], r[3], C(0xff, on ? mix(col, 0x000000, 0.5) : 0x151c36), C(0xff, on ? mix(col, 0x000000, 0.8) : 0x0c1122));

        if (on)
        {
            R(g, r[0], r[1], 3, r[3], C(0xff, col));
            GR(g, r[0] + 3, r[1], r[2] - 3, 6, C(0x30, 0xffffff), C(0x00, 0xffffff));
        }

        drawIcon(g, CATS[i].icon, r[0] + 9, r[1] + 8, 1, C(0xff, on ? col : 0x6b78a8));
        TX(g, CATS[i].short, r[0] + 22, r[1] + 8, on ? 0xffffff : 0xaab4d8);

        R(g, r[0] + r[2] - 21, r[1] + 5, 16, 14, C(0xff, on ? col : 0x1e2745));
        TX(g, cnt, r[0] + r[2] - 13, r[1] + 8, on ? 0x101018 : 0x8c9bd6, 0.5, 0);
    }
}
```
