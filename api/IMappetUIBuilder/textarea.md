# IMappetUIBuilder.textarea

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UITextareaComponent textarea()
UITextareaComponent textarea(String text)
```

Çok satırlı yazı kutusu ekler ([UITextareaComponent](../UITextareaComponent/index.md)). `text` ilk değerdir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.textarea("Hikâyen...").id("hikaye").updateDelay(500).rxy(0.5, 0.5).wh(240, 120).anchor(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "hikaye") c.getSubject().getStates().setString("hikaye", ctx.getData().getString("hikaye"));
}
```
