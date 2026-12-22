# IMappetUIContext.getContext

[← IMappetUIContext](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getContext()
```

Son seçilen sağ tık menüsü öğesinin `action` değerini döndürür; seçilmediyse boş metin. Menü `context` ile tanımlanır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.label("Bana sağ tıkla").rxy(0.5, 0.5).wh(120, 20).anchor(0.5).context("remove", "sil", "Sil");
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getContext()) === "sil") c.getSubject().send("Silindi.");
}
```
