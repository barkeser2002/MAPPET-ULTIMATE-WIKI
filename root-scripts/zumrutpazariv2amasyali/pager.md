# zumrutpazariv2amasyali.js — pager() (satır 735)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ortak sayfa cubugu
function pager(col, prevId, nextId2, page, pages, info)
{
    var pg = col.row(4);

    pg.getCurrent().h(16);
    pg.button("<").id(prevId).w(30).h(16).background(0x37474f);
    pg.label("Sayfa " + (page + 1) + " / " + pages + "   \u2022   " + info).h(16).color(0x90a4ae).labelAnchor(0.5, 0.5);
    pg.button(">").id(nextId2).w(30).h(16).background(0x37474f);
}
```
