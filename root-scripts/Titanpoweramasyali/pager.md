# Titanpoweramasyali.js — pager() (satır 452)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function pager(col, key, r)
{
    if (r.pages <= 1) return;

    var pg = col.row(4);

    pg.getCurrent().h(16);
    pg.button("<").id("pg." + key + ".p").w(30).h(16).background(BTN.neu);
    pg.label("Sayfa " + (r.cur + 1) + " / " + r.pages + "   \u2022   " + r.total + " kay\u0131t").h(16).color(0x90a4ae).labelAnchor(0.5, 0.5);
    pg.button(">").id("pg." + key + ".n").w(30).h(16).background(BTN.neu);
}
```
