# UITextboxComponent — giriş

[← UITextboxComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

Tek satırlık yazı kutusu. Değeri kutudaki metindir.

Nasıl alınır: `ui.textbox()`

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();
    var textbox = ui.textbox().id("textbox").tooltip("Enter your name:");

    textbox.rxy(0.5, 0.5).wh(160, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var uiContext = c.getSubject().getUIContext();
    var data = uiContext.getData();

    if (uiContext.getLast() === "textbox")
    {
        c.getSubject().send("Your name is: " + data.getString("textbox"));
    }
}
```
