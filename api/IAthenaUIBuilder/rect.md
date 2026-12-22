# IAthenaUIBuilder.rect

[← IAthenaUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IAthenaUIElement rect(int x, int y, int w, int h)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Dolu dikdörtgen ekler. Renk verilmezse panel rengi kullanılır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI().background(false);

    ui.rect(4, 4, 90, 14).color("#99000000");
    ui.text("Can: 20", 8, 7);
    c.getSubject().openAthenaUI(ui);
}
```

Ayrıca bak: [IAthenaUIElement](../IAthenaUIElement/index.md)
