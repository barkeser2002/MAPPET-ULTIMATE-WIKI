# athenaarena.js — render() (satır 1050)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](render.md) · [sonraki](render-3.md)

```javascript
    g.shadow(4, 4, PW - 8, PH - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 12);
    g.rect(0, 0, PW, PH, C(0xf6, 0x0d0a10));
    g.gradient(0, 0, PW, 32, C(0xff, 0x4a1a12), C(0xf6, 0x0d0a10));
    g.rect(0, 32, PW, 1, C(0xff, 0xff5a36));
    g.rect(0, 33, PW, 1, C(0x40, 0xff5a36));
    g.rect(0, 0, 3, PH, C(0xff, 0xff5a36));
    g.rect(PW - 3, 0, 3, PH, C(0x60, 0xff5a36));
    g.rect(6, 40, 120, PH - 66, C(0x50, 0x000000));
    g.rect(130, 40, 1, PH - 66, C(0x30, 0xffffff));
    g.rect(12, PH - 24, PW - 24, 1, C(0x30, 0xffffff));
    g.text("\u2694 ATHENA", 14, 12, 0xff7a4d);
    g.text("ARENA  \u2022  D\u00dcELLO & ZAR", 82, 12, 0xffffff);
    g.text(X.name + "  \u2022  Reyting " + s.r, PW - 14, 12, 0xffc857, 1, 0);
    g.text("Adil zar, net sonu\u00e7, kay\u0131tl\u0131 sava\u015flar.", PW / 2, PH - 15, 0x5a4a50, 0.5, 0);

    var nav = ui.column(2, 3);

    nav.getCurrent().scroll().rx(0.5, -PW / 2 + 8).ry(0.5, -PH / 2 + 41).wh(116, PH - 68);

    var lastGroup = "";
    var myLive = liveBattle(X.st, X.uid);

    for (i = 0; i < PAGES.length; i++)
    {
        var pg = PAGES[i];

        if (!pageVisible(X, pg.id)) continue;

        if (pg.group && pg.group !== lastGroup)
        {
            lastGroup = pg.group;
            nav.label(pg.group).h(11).color(0x806a70);
        }

        var tag = "";

        if (pg.id === "arena" && (incoming > 0 || myLive)) tag = " (!)";

        nav.button(pg.n + tag).id("nav." + pg.id).h(16).background(v.pg === pg.id ? BTN.blue : 0x261c22);
    }

    if (myLive) nav.button("\u25B6 Ma\u00e7a D\u00f6n").id("go.battle").h(18).background(BTN.bad);

    var col = ui.column(3, 4);
```
