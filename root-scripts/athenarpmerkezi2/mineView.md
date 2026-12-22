# athenarpmerkezi2.js — mineView() (satır 1414)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- taleplerim
function mineView(col, c, v, all, name)
{
    if (v.tid) { detailView(col, c, v, all, name); return; }

    head(col, "Taleplerim", "A\u00e7t\u0131\u011f\u0131n t\u00fcm talepler ve durumlar\u0131");
    chipRow(col, "fq.", ["act", "closed", "all"], ["Aktif", "Biten", "Hepsi"], v.fq, TH.goldDark);

    var list = queryTickets(all, { by: name, fq: v.fq, sort: "new" });
    var pg = page(list, v);

    if (list.length === 0) emptyNote(col, "G\u00f6sterilecek talep yok.");

    for (var i = pg.from; i < pg.to; i++) ticketRow(col, list[i], "mine");

    pager(col, v.page, pg.pages, list.length);
}
```
