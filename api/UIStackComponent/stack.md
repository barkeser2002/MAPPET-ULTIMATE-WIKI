# UIStackComponent.stack

[← UIStackComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIStackComponent stack(IScriptItemStack stack)
UIStackComponent stack(ItemStack stack)
```

Yuvadaki eşyayı değiştirir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.item().id("yuva").rxy(0.5, 0.5).wh(24, 24).anchor(0.5);
    ui.button("Elimdeki").id("el").rx(0.5).ry(0.5, 30).wh(80, 20).anchorX(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "el") ctx.get("yuva").stack(c.getSubject().getMainItem());
}
```

Ayrıca bak: [IScriptItemStack](../IScriptItemStack/index.md)
