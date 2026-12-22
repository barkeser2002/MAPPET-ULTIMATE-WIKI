# zumrutpazariv2amasyali.js — mineTab() (satır 923)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](mineTab-2.md)

```javascript
// ----- ILANLARIM
function mineTab(col, all, v, me, now)
{
    var mine = [];
    var value = 0;

    for (var i = 0; i < all.length; i++)
    {
        if (String(all[i].sid) === me)
        {
            mine.push(all[i]);
            value += all[i].p;
        }
    }

    mine.sort(function (a, b) { return b.id - a.id; });

    var head = col.row(4);

    head.getCurrent().h(12);
    head.label("Aktif ilanlar\u0131n (" + mine.length + " / " + CFG.maxListings + ")").h(12).color(0x69f0ae);
    head.label("Toplam de\u011fer: " + value + " " + Z).h(12).color(0xffe082).labelAnchor(1, 0.5);

    if (mine.length === 0)
    {
        col.label("Aktif ilan\u0131n yok. Sat\u0131\u015f Yap sekmesinden ilan ver.").h(40).color(0x78909c).labelAnchor(0.5, 0.5);
    }

    for (var j = 0; j < mine.length; j++)
    {
        var l = mine[j];
        var bg = tone(l, now);
        var row = col.row(5);
        var left = l.x ? l.x - now : 0;

        row.getCurrent().h(26);
        row.item(mappet.createItemNBT(l.i)).wh(24, 24).enabled(false);

        var info = row.column(0);

        info.getCurrent().w(170);
        info.label(namePrefix(l, now) + l.n + (l.q > 1 ? "  x" + l.q : "")).h(13).color(nameColor(l, now)).background(bg);
        info.label("Kalan s\u00fcre: " + (l.x ? timeLeft(left) : "s\u00fcresiz") + "  \u2022  " + ago(l.t))
            .h(13).color(l.x && left < DAY ? 0xffab40 : 0x90a4ae).background(bg);

        row.label(l.p + " " + Z).w(70).h(26).color(0x69f0ae).background(bg).labelAnchor(0.5, 0.5);
```
