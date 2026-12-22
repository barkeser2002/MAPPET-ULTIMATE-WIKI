# Titanpoweramasyali.js — render() (satır 595)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](render-2.md)

```javascript
// ---------------------------------------------------------------- cizim
function render(c, p)
{
    var X = makeX(c, p);
    var v = X.v;
    var on = isOn(X.st);
    var PW = 480, PH = 292;
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.5).wh(PW, PH).anchor(0.5);
    var accent = on ? 0xff7a1a : 0x6a5a54;

    g.shadow(4, 4, PW - 8, PH - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 12);
    g.rect(0, 0, PW, PH, C(0xf6, 0x0f0a08));
    g.gradient(0, 0, PW, 34, C(0xff, on ? 0x6a2308 : 0x2a2320), C(0xf6, 0x0f0a08));
    g.rect(0, 34, PW, 1, C(0xff, accent));
    g.rect(0, 35, PW, 1, C(0x40, accent));
    g.rect(0, 0, 3, PH, C(0xff, accent));
    g.rect(PW - 3, 0, 3, PH, C(0x70, accent));
    drawFist(g, PW - 190, 84, 12, on ? 0x16 : 0x0c, on);
    drawFist(g, 12, 7, 2, 0xff, on);
    g.text("TITAN POWER", 42, 8, 0xffffff);
    g.text("Se\u00e7ilmi\u015f olan\u0131n yumru\u011fu", 42, 20, on ? 0xffb347 : 0x8a7a70);
    g.text(on ? "\u25CF A\u00c7IK" : "\u25CF KAPALI", PW - 14, 14, on ? 0x69f0ae : 0xff8a80, 1, 0);
    g.rect(12, PH - 24, PW - 24, 1, C(0x30, 0xffffff));
    g.text("Yumruk atan Titan'd\u0131r.", PW / 2, PH - 15, 0x5a4a44, 0.5, 0);

    var tabs = ui.row(3);

    tabs.getCurrent().rx(0.5).ry(0.5, -PH / 2 + 40).wh(PW - 24, 18).anchor(0.5, 0);

    for (var i = 0; i < TABS.length; i++)
    {
        tabs.button(TABS[i].n).id("nav." + TABS[i].id).h(18).background(v.pg === TABS[i].id ? BTN.blue : 0x2a201c);
    }

    var col = ui.column(3, 4);

    col.getCurrent().scroll().rx(0.5).ry(0.5, -PH / 2 + 64).wh(PW - 24, PH - 92).anchor(0.5, 0);
```
