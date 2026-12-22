# athenarpmerkezi2.js — ticketRow() (satır 1144)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
// Talep satiri (liste)
function ticketRow(col, t, mode)
{
    var ty = TYPES[t.ty];
    var row = col.row(5);

    row.getCurrent().h(30);

    var c1 = row.column(2);

    c1.getCurrent().w(50);
    chip(c1, ty.short, ty.color);
    chip(c1, PRIO_INFO[t.pr].name, PRIO_INFO[t.pr].color);

    var info = row.column(1);
    var sub = "#" + t.id + " \u2022 " + (mode === "queue" ? t.by + " \u2022 " : "") + ago(t.u) + (t.as ? " \u2022 " + t.as : "");

    info.label(clip(safe(ticketTitle(t)), 34)).h(12).color(0xffffff);
    info.label(clip(safe(sub), 34)).h(10).color(isOverdue(t) ? TH.bad : TH.mute);

    chip(row, STATUS[t.st].name, STATUS[t.st].color, 66);
    row.button("A\u00e7").id("open." + t.id).w(30).h(30).background(0x1d4ed8);
}
```
