# UIComponent.visible

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent visible(boolean visible)
```

Bileşeni gösterir ya da gizler. Gizli bileşen tıklama da almaz.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.button("Göster").id("goster").xy(20, 20).wh(80, 20);
    ui.label("Gizli yazı").id("gizli").xy(20, 50).wh(100, 20).visible(false);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "goster") ctx.get("gizli").visible(true);
}
```
