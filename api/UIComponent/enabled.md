# UIComponent.enabled

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent enabled(boolean enabled)
```

Bileşenin girdi almasını açar ya da kapatır. Görünmeye devam eder ama tıklanamaz, yazılamaz.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.button("Bir kez basılır").id("tek").rxy(0.5, 0.5).wh(120, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "tek") ctx.get("tek").enabled(false);
}
```
