# athenarpmerkezi2.js — pager() (satır 1097)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function pager(col, page, pages, total)
{
    var pg = col.row(4);

    pg.getCurrent().h(16);
    pg.button("<").id("prev").w(30).h(16).background(0x37474f);
    pg.label("Sayfa " + (page + 1) + " / " + pages + "   \u2022   " + total + " kay\u0131t").h(16).color(TH.mute).labelAnchor(0.5, 0.5);
    pg.button(">").id("next").w(30).h(16).background(0x37474f);
}
```
