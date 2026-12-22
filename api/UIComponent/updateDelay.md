# UIComponent.updateDelay

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent updateDelay(int updateDelay)
```

Değerin handler'a gönderilmesini verilen milisaniye kadar bekletir. Yazı kutusunda her tuşta istek gitmesini önler.

Süre dolmadan ekran kapanırsa son değişiklik handler'a ulaşmaz.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.textbox().id("ara").updateDelay(400).xy(20, 20).wh(140, 20);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "ara") c.getSubject().send("Aranan: " + ctx.getData().getString("ara"));
}
```
