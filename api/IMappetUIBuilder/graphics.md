# IMappetUIBuilder.graphics

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIGraphicsComponent graphics()
```

Çizim yüzeyi ekler ([UIGraphicsComponent](../UIGraphicsComponent/index.md)): dikdörtgen, renk geçişi, resim, yazı ve simge çizilir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var g = ui.graphics();

    g.rxy(0.5, 0.5).wh(120, 60).anchor(0.5);
    g.rect(0, 0, 120, 60, 0xaa000000);
    g.text("Merhaba", 60, 26, 0xffffffff, 0.5, 0);
    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [Grafik](../../rehberler/grafik/index.md)
