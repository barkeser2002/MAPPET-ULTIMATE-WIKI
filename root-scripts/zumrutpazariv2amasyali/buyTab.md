# zumrutpazariv2amasyali.js — buyTab() (satır 694)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ----- SATIN AL
function buyTab(col, all, v, me, have, now, admin, mk)
{
    var sortNames = {"new": "Yeni", cheap: "Ucuz", exp: "Pahal\u0131", unit: "Birim"};
    var bar = col.row(4);

    bar.getCurrent().h(18);
    bar.textbox(v.search).id("search").h(18).tooltip("E\u015fya ad\u0131 ya da sat\u0131c\u0131 ad\u0131 yaz, sonra Ara'ya bas");
    bar.button("Ara").id("do_search").w(44).h(18).background(0x00796b);
    bar.button("S\u0131f\u0131rla").id("clear").w(52).h(18).background(0x455a64);
    bar.button("S\u0131ra: " + sortNames[v.sort]).id("sort").w(88).h(18).background(0x37474f);

    var chips = col.row(2);

    chips.getCurrent().h(14);

    for (var i = 0; i < CATS.length; i++)
    {
        chips.button(CATS[i][1]).id("cat." + CATS[i][0]).h(14).background(v.cat === CATS[i][0] ? 0x00a152 : 0x23332c);
    }

    var list = browse(all, v, now);
    var pages = Math.max(1, Math.ceil(list.length / CFG.perPage));

    v.page = Math.max(0, Math.min(v.page, pages - 1));

    if (list.length === 0)
    {
        col.label("G\u00f6sterilecek ilan yok.").h(40).color(0x78909c).labelAnchor(0.5, 0.5);
    }

    var from = v.page * CFG.perPage;

    for (var j = from; j < Math.min(list.length, from + CFG.perPage); j++)
    {
        buyCard(col, list[j], v, me, have, now, admin, mk);
    }

    pager(col, "prev", "next", v.page, pages, list.length + " ilan");
}
```
