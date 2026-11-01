# klon_siluet.js — menuHandler() (satır 289)

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](menuHandler-2.md)

```javascript
    if (last === "part")
    {
        st.setNumber(ST_PART, (clampIdx(st.getNumber(ST_PART), PARTS.length) + 1) % PARTS.length);

        var pb = ctx.get("part");
        if (pb) pb.label(partLabel(st));
        push(ctx);
        click(p, 1.5);
        return;
    }
}
```
