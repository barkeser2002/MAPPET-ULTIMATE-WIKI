# UIGraphicsComponent.shadow

[← UIGraphicsComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Graphic shadow(int primary, int secondary, int offset)
Graphic shadow(int x, int y, int w, int h, int primary, int secondary, int offset)
```

Kenarları solan gölge çizer. `primary` iç, `secondary` dış renk, `offset` solma genişliğidir (piksel).

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var g = ui.graphics();

    g.rxy(0.5, 0.5).wh(200, 100).anchor(0.5);
    g.shadow(20, 20, 160, 60, 0x88000000, 0x00000000, 16);
    g.rect(20, 20, 160, 60, 0xff202030);
    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [Graphic](../Graphic/index.md)
