# UITextareaComponent — giriş

[← UITextareaComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

Çok satırlı yazı kutusu. Değeri kutudaki metindir. Tek satır için [UITextboxComponent](../UITextboxComponent/index.md).

Nasıl alınır: `ui.textarea("İlk değer")`

```javascript
function main(c)
{
    var s = c.getSubject();
    var story = s.getStates().getString("story");
    var ui = mappet.createUI(c, "handler").background();
    var textarea = ui.textarea(story).id("textarea").tooltip("Tell us your story...");

    // Don't send updates too often, only half a second after the player
    // stopped typing into a text area
    textarea.updateDelay(500);
    textarea.rxy(0.5, 0.5).wh(300, 200).anchor(0.5);
    s.openUI(ui);
}

function handler(c)
{
    var uiContext = c.getSubject().getUIContext();
    var data = uiContext.getData();

    if (uiContext.getLast() === "textarea")
    {
        // Write down the input
        c.getSubject().getStates().setString("story", data.getString("textarea"));
    }

}
```
