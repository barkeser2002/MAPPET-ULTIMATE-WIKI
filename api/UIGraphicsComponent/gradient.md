# UIGraphicsComponent.gradient

[← UIGraphicsComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Graphic gradient(int primary, int secondary)
Graphic gradient(int primary, int secondary, boolean horizontal)
Graphic gradient(int x, int y, int w, int h, int primary, int secondary)
Graphic gradient(int x, int y, int w, int h, int primary, int secondary, boolean horizontal)
```

İki renk arasında geçişli dikdörtgen çizer. `horizontal` doğruysa soldan sağa, değilse yukarıdan aşağıya.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var g = ui.graphics();

    g.rxy(0.5, 0.5).wh(200, 100).anchor(0.5);
    g.gradient(0, 0, 200, 40, 0xff3949ab, 0xff101018);
    g.gradient(0, 50, 200, 20, 0xffff0000, 0xff00ff00, true);
    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [Graphic](../Graphic/index.md)
