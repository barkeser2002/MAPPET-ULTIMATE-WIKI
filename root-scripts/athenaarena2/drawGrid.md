# athenaarena2.js — drawGrid() (satır 630)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawGrid(g, st, favs)
{
    g.removeAll();

    var ids = list(st.cat, favs);

    TX(g, CATS[st.cat].name.toUpperCase() + "  \u2022  " + ids.length + " \u00dcR\u00dcN", GX0, 52, 0x8c9bd6);
    GR(g, GX0, 61, 350, 1, C(0xa0, 0x8c9bd6), C(0x00, 0x8c9bd6), true);

    if (ids.length === 0)
    {
        drawIcon(g, "fav", 285, 120, 6, C(0xc0, 0x3b4778));
        TX(g, "Hen\u00fcz favorin yok", 295, 176, 0xaab4d8, 0.5, 0);
        TX(g, "Bir \u00fcr\u00fcn\u00fcn kalbine t\u0131kla ya da F tu\u015funa bas", 295, 190, 0x607098, 0.5, 0);

        return;
    }

    for (var i = 0; i < ids.length && i < 8; i++)
    {
        var p = cardPos(i);

        drawCard(g, ITEMS[ids[i]], p[0], p[1]);
    }
}
```
