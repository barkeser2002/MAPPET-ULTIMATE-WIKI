# amasyalilokasyon.js — main() (satır 112)

[← amasyalilokasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  GUI
// ---------------------------------------------------------------------
function main(c)
{
    var p = c.getSubject();
    if (!p.isPlayer()) return;

    var ui = mappet.createUI(c, "handler").background();

    var title = ui.label("[l" + TXT.title + "[r");
    title.rxy(0.5, 0.5).ry(0.5, -70).wh(240, 20).anchor(0.5);
    title.labelAnchor(0.5);

    var ask = ui.label(TXT.ask);
    ask.rxy(0.5, 0.5).ry(0.5, -45).wh(240, 14).anchor(0.5);
    ask.labelAnchor(0.5);

    var box = ui.textbox("10", 3).id("sayi").tooltip("1 - " + MAX_RADIUS);
    box.rxy(0.5, 0.5).ry(0.5, -22).wh(200, 20).anchor(0.5);

    var copy = ui.button(TXT.copy).id("kopyala");
    copy.rxy(0.5, 0.5).ry(0.5, 4).wh(200, 20).anchor(0.5);

    var paste = ui.button(TXT.paste).id("yapistir");
    paste.rxy(0.5, 0.5).ry(0.5, 28).wh(200, 20).anchor(0.5);

    var status = ui.label(clipText(p.getName())).id("durum");
    status.rxy(0.5, 0.5).ry(0.5, 56).wh(300, 14).anchor(0.5);
    status.labelAnchor(0.5);

    var close = ui.button(TXT.close).id("kapat");
    close.rxy(0.5, 0.5).ry(0.5, 80).wh(200, 20).anchor(0.5);

    p.openUI(ui);
}
```
