# thanosay.js — render() (satır 1059)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](render-2.md)

```javascript
// ---------------------------------------------------------------- cizim
function render(c, p)
{
    var X = makeX(c, p);
    var v = X.v;
    var PW = 500, PH = 296;
    var M = moonGet(X.uid);
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.5).wh(PW, PH).anchor(0.5);

    g.shadow(4, 4, PW - 8, PH - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 12);
    g.rect(0, 0, PW, PH, C(0xf6, 0x0a0817));
    g.gradient(0, 0, PW, 34, C(0xff, 0x2d1a63), C(0xf6, 0x0a0817));
    g.rect(0, 34, PW, 1, C(0xff, 0xffc857));
    g.rect(0, 35, PW, 1, C(0x40, 0xffc857));
    g.rect(0, 0, 3, PH, C(0xff, 0x8e6bff));
    g.rect(PW - 3, 0, 3, PH, C(0x70, 0x8e6bff));
    drawMoonArt(g, PW - 200, 80, 12, 0x13);
    drawMoonArt(g, 12, 6, 2, 0xff);
    g.text("AY FIRLATMA", 46, 8, 0xffffff);
    g.text("Thanos'un G\u00fcc\u00fc  \u2022  g\u00f6kten ay\u0131 \u00e7ek, f\u0131rlat", 46, 20, 0xb8a6ff);
    g.text(M ? PHASE[M.ph] : "haz\u0131r", PW - 14, 14, M ? 0xffc857 : 0x69f0ae, 1, 0);
    g.rect(12, PH - 24, PW - 24, 1, C(0x30, 0xffffff));
    g.text("Evrenin yar\u0131s\u0131 ... bir ay\u0131n alt\u0131nda kal\u0131r.", PW / 2, PH - 15, 0x4a4466, 0.5, 0);

    var tabs = ui.row(3);

    tabs.getCurrent().rx(0.5).ry(0.5, -PH / 2 + 40).wh(PW - 24, 18).anchor(0.5, 0);

    for (var i = 0; i < TABS.length; i++)
    {
        tabs.button(TABS[i].n).id("nav." + TABS[i].id).h(18).background(v.pg === TABS[i].id ? BTN.blue : 0x211c36);
    }

    var col = ui.column(3, 4);

    col.getCurrent().scroll().rx(0.5).ry(0.5, -PH / 2 + 64).wh(PW - 24, PH - 92).anchor(0.5, 0);
```
