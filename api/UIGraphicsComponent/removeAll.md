# UIGraphicsComponent.removeAll

[← UIGraphicsComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIGraphicsComponent removeAll()
```

Yüzeydeki bütün çizimleri siler. Handler içinde yüzeyi baştan çizmeden önce çağrılır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    var g = ui.graphics().id("yuzey");

    g.rxy(0.5, 0.5).wh(200, 100).anchor(0.5);
    g.rect(0, 0, 40, 100, 0xff55ff55);
    ui.button("Artır").id("artir").rx(0.5).ry(0.5, 60).wh(60, 20).anchorX(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "artir")
    {
        var yuzey = ctx.get("yuzey");

        yuzey.removeAll();
        yuzey.rect(0, 0, Math.min(200, 40 + ctx.getData().getInt("artir") * 20), 100, 0xff55ff55);
    }
}
```
