# UIGraphicsComponent.rect

[← UIGraphicsComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Graphic rect(int color)
Graphic rect(int x, int y, int w, int h, int color)
```

Düz renkli dikdörtgen çizer. Yalnızca renk verilirse boyut 0 olur ve bir şey görünmez; dönen `Graphic` ile boyut ver: `g.rect(renk).rwh(1, 1)` bütün yüzeyi kaplar.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var g = ui.graphics();

    g.rxy(0.5, 0.5).wh(200, 100).anchor(0.5);
    g.rect(0, 0, 200, 100, 0xcc101018);
    g.rect(10, 10, 60, 20, 0xffff5555);
    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [Graphic](../Graphic/index.md)
