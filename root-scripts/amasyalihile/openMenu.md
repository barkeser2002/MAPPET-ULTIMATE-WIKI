# amasyalihile.js — openMenu() (satır 79)

[← amasyalihile.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](openMenu-2.md)

```javascript
// ---------------------------------------------------------------- GUI
function openMenu(c, p)
{
    var st = p.getStates();
    var PW = 410, PH = 240;
    var ui = mappet.createUI(c, "handler").background();

    // --- arka plan paneli (graphics = ilkel canvas)
    var g = ui.graphics().rxy(0.5, 0.5).wh(PW, PH).anchor(0.5);

    g.shadow(4, 4, PW - 8, PH - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 10);
    g.rect(0, 0, PW, PH, C(0xf2, 0x101018));
    g.gradient(0, 0, PW, 28, C(0xff, 0x3b1f8f), C(0xf2, 0x101018));
    g.rect(0, 28, PW, 1, C(0xff, 0x7c4dff));
    g.rect(0, 0, 3, PH, C(0xff, 0x7c4dff));
    g.rect(PW / 2, 38, 1, 156, C(0x30, 0xffffff));
    g.text("NOVA CLIENT", 14, 10, 0xffffff);
    g.text("v1.0  \u2022  ESC = kapat", PW - 112, 10, 0x9e9e9e);

    // --- icerik (iki sutun)
    var outer = ui.column(4, 8);

    outer.getCurrent().scroll().rx(0.5).ry(0.5, 14).wh(PW - 24, PH - 44).anchor(0.5);

    var cols = outer.row(12);

    cols.getCurrent().h(158);

    var left = cols.column(3);
    var right = cols.column(3);
```
