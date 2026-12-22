# UIGraphicsComponent.text

[← UIGraphicsComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Graphic text(String text, int x, int y, int color)
Graphic text(String text, int x, int y, int color, float anchorX, float anchorY)
Graphic text(String text, int x, int y, int w, int h, int color, float anchorX, float anchorY)
```

Yazı çizer. `anchorX` ve `anchorY` hizalama noktasıdır (0.5 orta); `w`, `h` verilirse yazı o kutunun içinde hizalanır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var g = ui.graphics();

    g.rxy(0.5, 0.5).wh(200, 100).anchor(0.5);
    g.rect(0, 0, 200, 100, 0xcc101018);
    g.text("Başlık", 100, 8, 0xffffffff, 0.5, 0);
    g.text("Ortada", 0, 0, 200, 100, 0xffffcc00, 0.5, 0.5);
    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [Graphic](../Graphic/index.md)
