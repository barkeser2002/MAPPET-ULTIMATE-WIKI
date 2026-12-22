# IMappetUIBuilder.button

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIButtonComponent button(String label)
```

Yazılı düğme ekler ([UIButtonComponent](../UIButtonComponent/index.md)). Basılmayı yakalamak için `id` ver.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.button("Başla").id("basla").rxy(0.5, 0.5).wh(100, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "basla") c.getSubject().send("Başladı!");
}
```
