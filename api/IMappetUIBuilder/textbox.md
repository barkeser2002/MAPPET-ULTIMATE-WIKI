# IMappetUIBuilder.textbox

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UITextboxComponent textbox()
UITextboxComponent textbox(String text)
UITextboxComponent textbox(String text, int maxLength)
```

Tek satırlık yazı kutusu ekler ([UITextboxComponent](../UITextboxComponent/index.md)). `text` ilk değer, `maxLength` en çok karakter sayısıdır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.textbox("", 16).id("ad").rxy(0.5, 0.5).wh(140, 20).anchor(0.5).tooltip("Adın");
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "ad") c.getSubject().getStates().setString("ad", ctx.getData().getString("ad"));
}
```
