# UITrackpadComponent — giriş

[← UITrackpadComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

Sayı kutusu: sürüklenerek, yazılarak ya da yandaki oklarla değiştirilir. Değeri `integer()` verildiyse `getInt`, verilmediyse `getDouble` ile okunur.

Nasıl alınır: `ui.trackpad(5)`

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();
    var trackpad = ui.trackpad(5).id("number").limit(0, 25, true);

    trackpad.rxy(0.5, 0.5).wh(160, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var uiContext = c.getSubject().getUIContext();
    var data = uiContext.getData();

    if (uiContext.getLast() === "number")
    {
        // If integer wasn't enabled, you would use:
        // data.getDouble("number")
        if (data.getInt("number") === 19)
        {
            c.getSubject().send("21");
        }
    }
}
```
