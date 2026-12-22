# UIGraphicsComponent.icon

[← UIGraphicsComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Graphic icon(String icon, int x, int y, int color)
Graphic icon(String icon, int x, int y, int color, float anchorX, float anchorY)
```

McLib simgesi çizer. Simgelerin çoğu 16x16 pikseldir. Verilen nokta simgenin ortasıdır; `anchorX` ve `anchorY` 16x16 simgelerde sonucu değiştirmez.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var g = ui.graphics();

    g.rxy(0.5, 0.5).wh(200, 100).anchor(0.5);
    g.icon("gear", 100, 50, 0xffffffff, 0.5, 0.5);
    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [Graphic](../Graphic/index.md)
