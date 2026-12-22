# athenaarena2.js — hit() (satır 1111)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
function hit(st, x, y, favs)
{
    var i;

    for (i = 0; i < CATS.length; i++) if (inRect(x, y, catRect(i))) return { a: "cat", i: i };

    var ids = list(st.cat, favs);

    if (st.view === "grid")
    {
        for (i = 0; i < ids.length && i < 8; i++)
        {
            if (inRect(x, y, heartRect(i))) return { a: "fav", item: ids[i] };

            var p = cardPos(i);

            if (inRect(x, y, [p[0], p[1], CARD_W, CARD_H])) return { a: "card", i: i };
        }

        return null;
    }

    if (inRect(x, y, D_BACK)) return { a: "back" };
    if (inRect(x, y, D_HEART)) return { a: "fav", item: st.item };
    if (ids.length > 1 && inRect(x, y, D_ARL)) return { a: "prev" };
    if (ids.length > 1 && inRect(x, y, D_ARR)) return { a: "next" };

    var it = ITEMS[st.item];

    if (it.views.length > 1)
    {
        for (i = 0; i < it.views.length; i++) if (inRect(x, y, tabRect(i))) return { a: "view", v: i };
    }

    if (inRect(x, y, D_NOTIFY)) return { a: "notify" };

    return null;
}
```
