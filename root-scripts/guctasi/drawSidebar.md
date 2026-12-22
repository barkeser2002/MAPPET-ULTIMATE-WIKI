# guctasi.js — drawSidebar() (satır 1205)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawSidebar(g, ui, X, P)
{
    var i;

    for (i = 0; i < TABS.length; i++)
    {
        var y = 52 + i * 34;
        var act = X.v.pg === TABS[i].id;

        if (act) g.shadow(6, y - 1, 112, 32, C(0x70, ACC), C(0x00, ACC), 6);

        g.gradient(8, y, 108, 30, C(0xff, act ? 0x7b2a9c : 0x24183a), C(0xff, act ? 0x3e1456 : 0x120b1e));
        edge(g, 8, y, 108, 30, act ? lite(ACC) : 0x4a3466, act ? 0xc0 : 0x80);

        if (act) g.rect(8, y, 3, 30, C(0xff, GOLD));

        drawIcon(g, TABS[i].ic, 18, y + 7, 2, act ? 0xf3d9fb : 0xb070cc);
        T(g, TABS[i].n, 42, y + 11, act ? 0xffffff : 0xcdbfe3, 0);

        var b = ui.button("").id("nav." + TABS[i].id).noBackground();

        A(b, 8, y, 108, 30);
    }

    var y0 = 52 + TABS.length * 34 + 4;
    var hh = PH - 36 - y0;

    g.gradient(8, y0, 108, hh, C(0xd0, 0x1a1030), C(0xd0, 0x0a0613));
    edge(g, 8, y0, 108, hh, 0x3a2a55, 0x90);
    T(g, "DURUM", 14, y0 + 5, 0x8a6a9a, 0);
    g.rect(14, y0 + 14, 96, 1, C(0x40, 0xffffff));

    var rows = [["I\u015f\u0131n", P.bm > 0, P.bm > 0 ? (Math.ceil(P.bm / 20) + " sn") : "kapal\u0131"], ["A\u015f\u0131r\u0131 Y\u00fck.", !!P.ov, P.ov ? "A\u00c7IK" : "kapal\u0131"], ["Nova", !!P.nv, P.nv ? "\u015farj" : "haz\u0131r"]];

    for (i = 0; i < rows.length; i++)
    {
        g.rect(14, y0 + 20 + i * 12, 6, 6, C(0xff, rows[i][1] ? 0xce93d8 : 0x4a3a5a));
        T(g, rows[i][0], 24, y0 + 19 + i * 12, rows[i][1] ? 0xffffff : 0x8a7a9a, 0);
        T(g, rows[i][2], 110, y0 + 19 + i * 12, rows[i][1] ? GOLD : 0x6a5a7a, 1);
    }
}
```
