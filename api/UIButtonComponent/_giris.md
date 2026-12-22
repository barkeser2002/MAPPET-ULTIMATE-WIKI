# UIButtonComponent — giriş

[← UIButtonComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

Düz renkli, yazılı düğme. Değeri her basışta 1 artan bir sayıdır; ilk basışta 2 gelebilir, bu yüzden basılmayı değerle değil `ctx.getLast()` ile yakala.

Nasıl alınır: `ui.button("Yazı")`

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();
    var button = ui.button("Start...").id("button");

    button.rxy(0.5, 0.5).wh(160, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var uiContext = c.getSubject().getUIContext();

    if (uiContext.getLast() === "button")
    {
        var data = uiContext.getData();
        var pressed = data.getInt("button");

        if (pressed >= 100)
        {
            c.send("We have a winner!");
        }

        uiContext.get("button").label("You pressed: " + pressed);
    }
}
```
