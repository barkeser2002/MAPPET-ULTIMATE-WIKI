# athenaarena2.js — drawFx() (satır 832)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](drawFx-2.md)

```javascript
// canli efektler
function drawFx(g, st, L, n)
{
    g.removeAll();

    var ph = L.ph || 0, k;

    // baslik isiltisi
    var bx = ((ph * 12) % 760) - 70;

    glyphRuns(TITLE, titleX(), TITLE_Y, 3, function (rx, ry, rw, rh, row)
    {
        if (row < 2) return;

        var lo = Math.max(rx, bx - 11), hi = Math.min(rx + rw, bx + 11);

        if (hi > lo)
        {
            var a = Math.round(0xd8 * (1 - Math.abs((lo + hi) / 2 - bx) / 11));

            if (a > 4) R(g, lo, ry, hi - lo, rh, C(a, 0xffffff));
        }
    });

    // yildizlar
    for (k = 0; k < 3; k++)
    {
        var s = STARS[(Math.floor(ph / 5) * 3 + k * 4) % STARS.length];

        sparkle(g, s[0], s[1], 3, 0xffe9a8, Math.round(0xff * Math.abs(Math.sin(ph * 0.45 + k * 2.1))));
    }

    if (st.view === "grid")
    {
        if (st.sel >= 0 && st.sel < n)
        {
            var p = cardPos(st.sel);
            var pulse = Math.round(0x50 + 0x90 * (0.5 + 0.5 * Math.sin(ph * 0.7)));

            border(g, p[0] - 6, p[1] - 6, CARD_W + 12, CARD_H + 12, 1, C(pulse, 0xffe9a8));
            sheen(g, p[0] + 4, p[1] + 5, 72, ((ph * 5) % 170) - 40, 12, 0x30);
        }

        // buyuk model kartinda renk degistiren cerceve
        var ids = st.ids || [];

        for (k = 0; k < ids.length && k < 8; k++)
        {
            if (ITEMS[ids[k]].cat === 2)
            {
                var mp = cardPos(k);

                border(g, mp[0] - 1, mp[1] - 1, CARD_W + 2, CARD_H + 2, 1, C(0xff, hsv(((ph * 0.02) % 1), 0.55, 1)));
            }
        }
    }
    else
    {
        var item = ITEMS[st.item], col = item.col;

        sheen(g, 122, 70, 176, ((ph * 6) % 330) - 60, 18, 0x2c);
```
