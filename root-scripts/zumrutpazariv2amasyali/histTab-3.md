# zumrutpazariv2amasyali.js — histTab() (satır 1001)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](histTab-2.md)

```javascript
    // --- sat\u0131rlar
    var from = v.hp * CFG.histPerPage;

    for (var k = from; k < Math.min(list.length, from + CFG.histPerPage); k++)
    {
        var h = list[k];
        var sold = h.y === "s";
        var zebra = ((k - from) % 2 === 0);
        var bg = sold ? C(zebra ? 0x50 : 0x34, 0x0b3d2b) : C(zebra ? 0x50 : 0x34, 0x3a1414);
        var row = col.row(2);

        row.getCurrent().h(18);
        row.label(sold ? "\u25b2" : "\u25bc").w(16).h(18).color(sold ? 0x69f0ae : 0xff8a80).background(bg).labelAnchor(0.5, 0.5);

        if (h.d) row.item(mappet.createItem(String(h.d))).wh(20, 18).enabled(false);
        else row.label("").w(20).h(18).background(bg);

        row.label("  " + cut(h.n, 24) + (h.q > 1 ? "  x" + h.q : "")).h(18).color(0xeceff1).background(bg).labelAnchor(0, 0.5);
        row.label(cut(h.w, 13)).w(92).h(18).color(0x90a4ae).background(bg).labelAnchor(0, 0.5);
        row.label((sold ? "+" : "-") + h.p + " " + Z).w(84).h(18).color(sold ? 0x69f0ae : 0xff8a80).background(bg).labelAnchor(1, 0.5);
        row.label(ago(h.t)).w(66).h(18).color(0x78909c).background(bg).labelAnchor(1, 0.5);
    }

    pager(col, "hprev", "hnext", v.hp, pages, list.length + " kay\u0131t");
}
```
