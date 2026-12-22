# athenarpmerkezi2.js — render() (satır 1168)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](render.md) · [sonraki](render-3.md)

```javascript
    g.shadow(4, 4, PW - 8, PH - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 10);
    g.rect(0, 0, PW, PH, C(0xf6, TH.bg));
    g.gradient(0, 0, PW, 30, C(0xff, 0x1b2a5e), C(0xf6, TH.bg));
    g.rect(0, 30, PW, 1, C(0xff, TH.gold));
    g.rect(0, 0, 3, PH, C(0xff, TH.gold));
    g.rect(6, 36, 116, PH - 60, C(0x88, 0x000000));
    g.rect(6, 36, 116, 1, C(0x99, TH.gold));
    g.rect(126, 36, PW - 132, PH - 60, C(0x55, 0x000000));
    g.rect(126, 36, PW - 132, 1, C(0x99, TH.gold));
    g.rect(8, PH - 20, PW - 16, 1, C(0x44, TH.gold));
    g.text("ATHENA", 14, 11, TH.gold);
    g.text("RP MERKEZ\u0130", 58, 11, 0xffffff);

    var tags = roleTags(st, name);
    var tagText = "";

    for (i = 0; i < tags.length; i++) tagText += (i > 0 ? " \u2022 " : "") + ROLE_INFO[tags[i]].name;

    g.text(name, PW - 12, 5, 0xffffff, 1, 0);
    g.text(tagText.length > 0 ? tagText : "Oyuncu", PW - 12, 16, tagText.length > 0 ? TH.gold : TH.dim, 1, 0);
    g.text("Athena Roleplay  \u2022  Code-Man RP", 14, PH - 14, TH.dim);
    g.text("A\u015fama 1", PW - 12, PH - 14, TH.dim, 1, 0);

    // --- kenar cubugu
    var side = ui.column(3);

    side.getCurrent().rx(0.5, -PW / 2 + 10).ry(0.5, -PH / 2 + 42).wh(112, PH - 94);

    for (i = 0; i < nav.length; i++)
    {
        side.button(nav[i].n).id("nav." + nav[i].id).h(22).background(v.nav === nav[i].id ? TH.goldDark : 0x1a2447);
    }

    ui.button("Kapat").id("close").rx(0.5, -PW / 2 + 10).ry(0.5, PH / 2 - 44).wh(112, 20).background(0x3a3a4a);

    // --- icerik
    var col = ui.column(4, 6);

    col.getCurrent().scroll().rx(0.5, 59).ry(0.5, -PH / 2 + 40).wh(PW - 134, PH - 64).anchor(0.5, 0);
```
