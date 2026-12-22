# athenarpmerkezi2.js — adminView() (satır 1687)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- yonetim
function adminView(col, c, v, all, st, name)
{
    head(col, "Y\u00f6netim", "Roller, g\u00fcnl\u00fck ve istatistikler");

    var tabs = col.row(3);

    tabs.getCurrent().h(16);

    var keys = ["roles", "log", "stats"];
    var names = ["Roller", "G\u00fcnl\u00fck", "\u0130statistik"];

    for (var i = 0; i < keys.length; i++)
    {
        tabs.button(names[i]).id("a.tab." + keys[i]).h(16).background(v.atab === keys[i] ? TH.goldDark : 0x1a2447);
    }

    if (v.atab === "log") adminLog(col, v, st);
    else if (v.atab === "stats") adminStats(col, all);
    else adminRoles(col, v, st);
}
```
