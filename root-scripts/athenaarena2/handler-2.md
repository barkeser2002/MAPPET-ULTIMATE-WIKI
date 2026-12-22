# athenaarena2.js — handler() (satır 1156)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](handler.md) · [sonraki](handler-3.md)

```javascript
        drawSide(ctx.get("as_side"), st, favs);
        drawGrid(ctx.get("as_grid"), st, favs);
        showView(ctx, st);
        kick(name);
        sfx(p, "minecraft:ui.button.click", 0.7, 1.2);
    }
    else if (act.a === "move")
    {
        st.sel = act.i;
        st.item = ids[st.sel];
        sfx(p, "minecraft:ui.button.click", 0.4, 1.6);
    }
    else if (act.a === "card")
    {
        st.sel = act.i;
        st.item = ids[st.sel];
        st.view = "detail";
        st.v = 0;
        drawDetail(ctx.get("as_detail"), st, favs);
        showView(ctx, st);
        kick(name);
        sfx(p, "minecraft:block.enchantment_table.use", 0.5, 1.6);
    }
    else if (act.a === "back")
    {
        st.view = "grid";
        showView(ctx, st);
        kick(name);
        sfx(p, "minecraft:ui.button.click", 0.7, 0.9);
    }
    else if (act.a === "prev" || act.a === "next")
    {
        if (ids.length > 1)
        {
            st.sel = (st.sel + (act.a === "next" ? 1 : ids.length - 1)) % ids.length;
            st.item = ids[st.sel];
            st.v = 0;
            drawDetail(ctx.get("as_detail"), st, favs);
            kick(name);
            sfx(p, "minecraft:ui.button.click", 0.6, act.a === "next" ? 1.4 : 1.0);
        }
    }
    else if (act.a === "view")
    {
        var cnt = ITEMS[st.item].views.length;
```
