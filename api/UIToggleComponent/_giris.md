# UIToggleComponent — giriş

[← UIToggleComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

Açma kapama kutusu. Değeri `true` ya da `false` olur (`getBoolean`).

Nasıl alınır: `ui.toggle("Yazı", true)`

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();
    var trackpad = ui.toggle("Show", false).id("toggle");
    var label = ui.label("You can see this label").id("label");

    trackpad.rxy(0.5, 0.5).wh(160, 20).anchor(0.5);
    label.rx(0.5).ry(0.5, 25).wh(160, 20).anchor(0.5).labelAnchor(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var uiContext = c.getSubject().getUIContext();
    var data = uiContext.getData();

    if (uiContext.getLast() === "toggle")
    {
        uiContext.get("label").visible(uiContext.getData().getBoolean("toggle"));
    }
}
```
