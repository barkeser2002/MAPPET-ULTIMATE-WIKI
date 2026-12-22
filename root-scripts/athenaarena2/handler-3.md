# athenaarena2.js — handler() (satır 1156)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](handler-2.md)

```javascript
        if (cnt > 1)
        {
            st.v = act.v < 0 ? ((st.v || 0) + 1) % cnt : act.v;
            drawDetail(ctx.get("as_detail"), st, favs);
            kick(name);
            sfx(p, "minecraft:ui.button.click", 0.6, 1.3);
        }
    }
    else if (act.a === "fav")
    {
        var it = ITEMS[act.item];
        var now = !favs[act.item];

        p.getStates().setNumber("as.fav." + it.id, now ? 1 : 0);
        favs[act.item] = now;

        setToast(c, p, st, now ? it.name.join(" ") + " favorilere eklendi" : it.name.join(" ") + " favorilerden \u00e7\u0131kar\u0131ld\u0131", now ? 0xff8a80 : 0x8c9bd6);
        sfx(p, "minecraft:entity.experience_orb.pickup", 0.5, now ? 1.6 : 0.9);

        drawSide(ctx.get("as_side"), st, favs);

        if (st.cat === 3)
        {
            var nl = list(3, favs);

            if (nl.length === 0) st.view = "grid";

            st.sel = Math.min(st.sel, Math.max(0, nl.length - 1));
            st.item = nl.length > 0 ? nl[st.sel] : st.item;

            drawGrid(ctx.get("as_grid"), st, favs);
            showView(ctx, st);

            if (st.view === "detail") drawDetail(ctx.get("as_detail"), st, favs);
        }
    }
    else if (act.a === "notify")
    {
        notifyContact(c, p, st);
    }
    else changed = false;

    if (changed)
    {
        st.ids = list(st.cat, favs);
        save(name, st);
        drawTop(ctx.get("as_top"), st, favs);
    }
}
```
