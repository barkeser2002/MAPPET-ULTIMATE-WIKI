# athenaarena2.js — drawDetail() (satır 656)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](drawDetail-2.md)

```javascript
function drawDetail(g, st, favs)
{
    g.removeAll();

    var ids = list(st.cat, favs), item = ITEMS[st.item], col = item.col, v = st.v || 0;
    var many = ids.length > 1;

    // ust cubuk
    GR(g, D_BACK[0], D_BACK[1], D_BACK[2], D_BACK[3], C(0xff, 0x2f3a6c), C(0xff, 0x151c36));
    border(g, D_BACK[0], D_BACK[1], D_BACK[2], D_BACK[3], 1, C(0xff, 0x8c9bd6));
    TX(g, "\u2039 Geri", D_BACK[0] + D_BACK[2] / 2, D_BACK[1] + 4, 0xffffff, 0.5, 0);
    TX(g, CATS[st.cat].name + "  /  " + item.name.join(" "), 190, 54, 0x8c9bd6);

    // buyuk resim
    R(g, 119, 67, 182, 182, C(0x34, col));
    R(g, 120, 68, 180, 180, C(0xff, 0x04060c));
    drawArt(g, item, v, 122, 70, 176, true);
    GR(g, 122, 70, 176, 34, C(0x30, 0xffffff), C(0x00, 0xffffff));
    border(g, 120, 68, 180, 180, 1, C(0xe0, col));
    R(g, 120, 68, 180, 2, C(0xff, col));
    brackets(g, 116, 64, 188, 188, 9, C(0xff, mix(col, 0xffffff, 0.35)));

    // yan oklar
    if (many)
    {
        var ar = [D_ARL, D_ARR], d;

        for (d = 0; d < 2; d++)
        {
            R(g, ar[d][0], ar[d][1], ar[d][2], ar[d][3], C(0x98, 0x05070d));
            border(g, ar[d][0], ar[d][1], ar[d][2], ar[d][3], 1, C(0xc0, 0xffe9a8));
            drawArrow(g, ar[d][0] + 6, ar[d][1] + 13, d === 0 ? -1 : 1, C(0xff, 0xffe9a8));
        }
    }

    // sayfa noktalari
    var dw = ids.length * 8 - 3, dx = 210 - dw / 2;

    for (var k = 0; k < ids.length; k++) R(g, dx + k * 8, 253, 5, 5, C(0xff, k === st.sel ? col : 0x2a3358));

    // gorunum sekmeleri veya sayac
    if (item.views.length > 1)
    {
        for (var t = 0; t < item.views.length; t++)
        {
            var tr = tabRect(t), on = (t === v);
```
