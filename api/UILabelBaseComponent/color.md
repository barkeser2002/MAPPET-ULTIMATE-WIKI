# UILabelBaseComponent.color

[← UILabelBaseComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UILabelBaseComponent color(int color)
UILabelBaseComponent color(int color, boolean shadow)
```

Yazı rengini ayarlar (`0xRRGGBB`). `shadow` yazı gölgesini açar ya da kapatır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.label("Uyarı").color(0xff5555, true).xy(20, 20).wh(100, 20);
    c.getSubject().openUI(ui);
}
```
