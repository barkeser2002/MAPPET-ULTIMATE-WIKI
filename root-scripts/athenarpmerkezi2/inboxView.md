# athenarpmerkezi2.js — inboxView() (satır 1654)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- bildirimler
function inboxView(col, v, st, name)
{
    var list = inboxOf(st, name);
    var pg = page(list, v);
    var i;

    head(col, "Bildirimler", "Taleplerinle ilgili geli\u015fmeler");

    var tr = col.row(4);

    tr.getCurrent().h(16);
    tr.button("T\u00fcm\u00fcn\u00fc Okundu Yap").id("n.readall").h(16).background(0x0f766e);
    tr.button("Temizle").id("n.clear").w(60).h(16).background(0x8a3a2a);

    if (list.length === 0) emptyNote(col, "Bildirim kutun bo\u015f.");

    for (i = pg.from; i < pg.to; i++)
    {
        var n = list[i];
        var row = col.row(5);

        row.getCurrent().h(24);
        row.label((n.s ? "" : "\u2022 ") + clip(safe(n.x), 44)).h(12).color(n.s ? TH.mute : TH.gold).labelAnchor(0, 0.5);
        row.label(ago(n.t)).w(40).h(24).color(TH.dim).labelAnchor(0.5, 0.5);

        if (n.r) row.button("A\u00e7").id("n.open." + n.d).w(34).h(24).background(0x1d4ed8);
        else row.button("Oku").id("n.read." + n.d).w(34).h(24).background(0x37474f);
    }

    pager(col, v.page, pg.pages, list.length);
}
```
