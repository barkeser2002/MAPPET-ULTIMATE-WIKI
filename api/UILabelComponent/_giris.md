# UILabelComponent — giriş

[← UILabelComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

Tek satırlık yazı. Renk kodu için `§` yerine `[` de yazılabilir.

Nasıl alınır: `ui.label("Yazı")`

```javascript
function main(c)
{
    var ui = mappet.createUI().background();
    var label = ui.label("Welcome, [l" + c.getSubject().getName() + "[r!");

    label.rxy(0.5, 0.5).wh(100, 20).anchor(0.5);
    label.color(0x00ee22).background(0x88000000).labelAnchor(0.5);

    c.getSubject().openUI(ui);
}
```
