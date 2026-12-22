# zumrutpazariv2amasyali.js — buyCard() (satır 745)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function buyCard(col, l, v, me, have, now, admin, mk)
{
    var stack = mappet.createItemNBT(l.i);
    var bg = tone(l, now);
    var row = col.row(5);

    row.getCurrent().h(26);
    row.item(stack).wh(24, 24).enabled(false);

    var info = row.column(0);

    info.getCurrent().w(196);
    info.label(namePrefix(l, now) + l.n + (l.q > 1 ? "  x" + l.q : "")).h(13).color(nameColor(l, now)).background(bg);
    info.label("Sat\u0131c\u0131: " + l.sn + "  \u2022  " + ago(l.t)).h(13).color(0x90a4ae).background(bg);

    var pc = row.column(0);
    var dv = deviation(mk, l);
    var second = "", secondColor = 0x80cbc4;

    if (dv !== null)
    {
        var dl = devLabel(dv);

        second = (l.q > 1 ? "\u2248 " + fmt(l.p / l.q) + "/adet  " : "") + dl.t;
        secondColor = dl.c;
    }
    else if (l.q > 1)
    {
        second = "\u2248 " + fmt(l.p / l.q) + " /adet";
    }

    pc.getCurrent().w(86);
    pc.label(l.p + " " + Z).h(13).color(0x69f0ae).background(bg).labelAnchor(0.5, 0.5);
    pc.label(second).h(13).color(secondColor).background(bg).labelAnchor(0.5, 0.5);

    if (String(l.sid) === me)
    {
        row.label("Senin ilan\u0131n").w(100).h(26).color(0x78909c).background(bg).labelAnchor(0.5, 0.5);
    }
    else if (v.confirm === l.id)
    {
        var act = row.row(3);

        act.getCurrent().w(100);
        act.button("Onayla").id("ok." + l.id).h(26).background(0x00c853);
        act.button("X").id("no").w(24).h(26).background(0xc62828);
    }
    else
    {
        var ar = row.row(2);

        ar.getCurrent().w(100);
        ar.button("Sat\u0131n Al").id("buy." + l.id).h(26).background(have >= l.p ? 0x00a152 : 0x6d4c41);

        if (admin) ar.button("\u2716").id("adm." + l.id).w(20).h(26).background(0x8e0000).tooltip("Y\u00f6netici: ilan\u0131 kald\u0131r");
    }
}
```
