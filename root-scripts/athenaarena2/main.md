# athenaarena2.js — main() (satır 1002)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p) return;

    var name = nm(p);
    var favs = favMap(p);
    var st = load(name);

    if (!st || st.cat === undefined) st = { cat: 0, sel: 0, item: 0, view: "grid", toast: "", ts: 0, v: 0 };

    st.view = "grid";
    st.toast = "";
    st.v = 0;

    var ids = list(st.cat, favs);

    if (ids.length === 0) { st.cat = 0; ids = list(0, favs); }
    if (st.sel >= ids.length) st.sel = 0;

    st.item = ids[st.sel];

    render(c, p, st, favs);
    startFx(c, p);
    sfx(p, "minecraft:block.enchantment_table.use", 0.6, 1.3);
}
```
