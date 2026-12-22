# athenarpmerkezi2.js — adminLog() (satır 1769)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function adminLog(col, v, st)
{
    var log = readJson(st, "athena.log", []);
    var per = 12;
    var pages = Math.max(1, Math.ceil(log.length / per));

    v.apage = clamp(v.apage, 0, pages - 1);

    col.label("Denetim g\u00fcnl\u00fc\u011f\u00fc (" + log.length + " kay\u0131t)").h(12).color(TH.gold);

    if (log.length === 0) emptyNote(col, "G\u00fcnl\u00fck bo\u015f.");

    for (var i = v.apage * per; i < Math.min(log.length, v.apage * per + per); i++)
    {
        col.label(clip(ago(log[i].t) + " \u2022 " + safe(log[i].a) + " \u2022 " + safe(log[i].x), 60)).h(11).color(TH.mute);
    }

    var pg = col.row(4);

    pg.getCurrent().h(16);
    pg.button("<").id("a.prev").w(30).h(16).background(0x37474f);
    pg.label("Sayfa " + (v.apage + 1) + " / " + pages).h(16).color(TH.mute).labelAnchor(0.5, 0.5);
    pg.button(">").id("a.next").w(30).h(16).background(0x37474f);
}
```
