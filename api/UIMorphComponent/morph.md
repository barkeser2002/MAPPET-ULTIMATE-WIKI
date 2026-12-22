# UIMorphComponent.morph

[← UIMorphComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIMorphComponent morph(AbstractMorph morph)
```

Gösterilen morph'u değiştirir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.morph(mappet.createMorph('{Name:"blockbuster.fred"}')).id("model").rxy(0.5, 0.5).wh(120, 160).anchor(0.5);
    ui.button("Blok göster").id("blok").xy(10, 10).wh(80, 20);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "blok")
    {
        ctx.get("model").morph(mappet.createMorph('{Name:"block",Block:"minecraft:tnt"}'));
    }
}
```
