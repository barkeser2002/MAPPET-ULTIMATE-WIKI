# IAthenaUIBuilder.text

[← IAthenaUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IAthenaUIElement text(String text, int x, int y)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Yazı ekler. Sonradan değişecekse `label` kullan ya da `.id(...)` ver.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI();

    ui.text("Hoş geldin", 160, 40).align("center").scale(2).color("accent");
    c.getSubject().openAthenaUI(ui);
}
```

Ayrıca bak: [IAthenaUIElement](../IAthenaUIElement/index.md)
