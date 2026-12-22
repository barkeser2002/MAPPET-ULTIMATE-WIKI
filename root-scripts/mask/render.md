# mask.js — render() (satır 764)

[← mask.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](render-2.md)

```javascript
// ---------------------------------------------------------------- cizim
function render(c, p)
{
    var X = makeX(c, p);
    var v = X.v;

    if (!v.pg || !tabOk(X, v.pg)) v.pg = X.forger ? "forge" : "power";

    var PW = 520, PH = 300;
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.5).wh(PW, PH).anchor(0.5);

    g.shadow(4, 4, PW - 8, PH - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 12);
    g.rect(0, 0, PW, PH, C(0xf6, 0x0b0713));
    g.gradient(0, 0, PW, 34, C(0xff, 0x3a1a63), C(0xf6, 0x0b0713));
    g.rect(0, 34, PW, 1, C(0xff, 0xffc857));
    g.rect(0, 35, PW, 1, C(0x40, 0xffc857));
    g.rect(0, 0, 3, PH, C(0xff, 0x8e44ff));
    g.rect(PW - 3, 0, 3, PH, C(0x70, 0x8e44ff));
    drawMask(g, PW - 200, 74, 14, 0x14);
    drawMask(g, 12, 7, 2, 0xff);
    g.text("GRAND MASTER'IN MASKES\u0130", 44, 8, 0xffffff);
    g.text("Hi\u00e7bir Y\u00fcz  \u2022  Efsane G\u00fc\u00e7", 44, 20, 0xb388ff);
    g.text(X.name + (X.admin ? "  \u2022  Y\u00f6netici" : (X.forger ? "  \u2022  M\u00fch\u00fcrc\u00fc" : "")), PW - 14, 14, 0xffc857, 1, 0);
    g.rect(12, PH - 24, PW - 24, 1, C(0x30, 0xffffff));
    g.text("Kaleyi korur, y\u00fcceli\u011fi korur.", PW / 2, PH - 15, 0x4a3f62, 0.5, 0);

    var tabs = ui.row(3);

    tabs.getCurrent().rx(0.5).ry(0.5, -PH / 2 + 40).wh(PW - 24, 18).anchor(0.5, 0);

    for (var i = 0; i < TABS.length; i++)
    {
        if (!tabOk(X, TABS[i].id)) continue;

        tabs.button(TABS[i].n).id("nav." + TABS[i].id).h(18).background(v.pg === TABS[i].id ? BTN.blue : 0x241a36);
    }

    var col = ui.column(3, 4);

    col.getCurrent().scroll().rx(0.5).ry(0.5, -PH / 2 + 64).wh(PW - 24, PH - 92).anchor(0.5, 0);
```
