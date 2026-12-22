# athenaarena2.js — keyAct() (satır 1076)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
function keyAct(st, key, favs)
{
    var ids = list(st.cat, favs);

    if (key === "c0") return { a: "cat", i: 0 };
    if (key === "c1") return { a: "cat", i: 1 };
    if (key === "c2") return { a: "cat", i: 2 };
    if (key === "c3") return { a: "cat", i: 3 };
    if (key === "tab") return { a: "cat", i: (st.cat + 1) % CATS.length };

    if (st.view === "grid")
    {
        var s = st.sel;

        if (key === "fav") return ids.length > 0 ? { a: "fav", item: ids[st.sel] } : null;
        if (key === "left") s = Math.max(0, s - 1);
        else if (key === "right") s = Math.min(ids.length - 1, s + 1);
        else if (key === "up") s = s >= 4 ? s - 4 : s;
        else if (key === "down") s = s + 4 < ids.length ? s + 4 : s;
        else if (key === "ok") return ids.length > 0 ? { a: "card", i: st.sel } : null;
        else return null;

        return ids.length > 0 ? { a: "move", i: s } : null;
    }

    if (key === "fav") return { a: "fav", item: st.item };
    if (key === "vw") return { a: "view", v: -1 };
    if (key === "left") return { a: "prev" };
    if (key === "right") return { a: "next" };
    if (key === "back" || key === "up") return { a: "back" };
    if (key === "ok") return { a: "notify" };

    return null;
}
```
