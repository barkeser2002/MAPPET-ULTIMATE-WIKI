# athenarpmerkezi2.js — queueView() (satır 1435)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function queueView(col, c, v, all, st, name, types)
{
    if (v.tid) { detailView(col, c, v, all, name); return; }

    head(col, "Talep Kuyru\u011fu", "Sorumlu oldu\u011fun departmanlar\u0131n talepleri");
    chipRow(col, "fq.", ["act", "open", "mine", "wait", "closed", "all"], ["Aktif", "A\u00e7\u0131k", "Bende", "Bekleyen", "Biten", "Hepsi"], v.fq, TH.goldDark);

    var tk = ["all"];
    var tn = ["Hepsi"];
    var i;

    for (i = 0; i < types.length; i++)
    {
        tk.push(types[i]);
        tn.push(TYPES[types[i]].short);
    }

    chipRow(col, "ft.", tk, tn, v.ft, 0x0f766e);

    var bar = col.row(4);

    bar.getCurrent().h(16);
    bar.textbox(v.search).id("search").h(16).tooltip("Talep no, ba\u015fl\u0131k veya oyuncu ad\u0131");
    bar.button("Ara").id("do_search").w(36).h(16).background(0x00796b);
    bar.button("S\u0131f\u0131rla").id("clear").w(48).h(16).background(0x455a64);
    bar.button("S\u0131ra: " + SORT_NAMES[v.sort]).id("sort").w(82).h(16).background(0x37474f);

    var filtTypes = v.ft === "all" ? types : [v.ft];
    var list = queryTickets(all, { types: filtTypes, fq: v.fq, search: v.search, sort: v.sort, me: name });
    var pg = page(list, v);

    if (list.length === 0) emptyNote(col, "Bu filtrede talep yok.");

    for (i = pg.from; i < pg.to; i++) ticketRow(col, list[i], "queue");

    pager(col, v.page, pg.pages, list.length);
}
```
