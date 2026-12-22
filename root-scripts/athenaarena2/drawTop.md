# athenaarena2.js — drawTop() (satır 775)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
// kalpler, secim cercevesi ve bildirim (kucuk, sik guncellenen katman)
function drawTop(g, st, favs)
{
    g.removeAll();

    var ids = list(st.cat, favs);

    if (st.view === "grid")
    {
        for (var i = 0; i < ids.length && i < 8; i++)
        {
            var hr = heartRect(i);

            R(g, hr[0], hr[1], hr[2], hr[3], C(0xb8, 0x05070d));
            border(g, hr[0], hr[1], hr[2], hr[3], 1, C(favs[ids[i]] ? 0xc0 : 0x60, favs[ids[i]] ? 0xff5252 : 0x8c9bd6));
            drawHeart(g, hr[0] + 4, hr[1] + 4, favs[ids[i]], 1);
        }

        if (st.sel >= 0 && st.sel < ids.length)
        {
            var p = cardPos(st.sel);

            border(g, p[0] - 2, p[1] - 2, CARD_W + 4, CARD_H + 4, 2, C(0xff, 0xffe9a8));
            brackets(g, p[0] - 4, p[1] - 4, CARD_W + 8, CARD_H + 8, 6, C(0xff, 0xffffff));
        }
    }
    else
    {
        var on = favs[st.item];

        GR(g, D_HEART[0], D_HEART[1], D_HEART[2], D_HEART[3], C(0xff, on ? 0x5a1a22 : 0x2f3a6c), C(0xff, 0x151c36));
        border(g, D_HEART[0], D_HEART[1], D_HEART[2], D_HEART[3], 1, C(0xff, on ? 0xff5252 : 0x8c9bd6));
        drawHeart(g, D_HEART[0] + 6, D_HEART[1] + 6, on, 1);
    }

    if (st.toast && st.toast.length > 0)
    {
        R(g, 119, 283, 352, 14, C(0xff, 0x05070d));
        border(g, 119, 283, 352, 14, 1, C(0xff, st.toastCol || 0xe8c35a));
        TX(g, st.toast, 295, 286, st.toastCol || 0xe8c35a, 0.5, 0);
    }
}
```
