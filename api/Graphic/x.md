# Graphic.x

[← Graphic](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Graphic x(int value)
```

Sol kenarın çizim yüzeyine göre yerini piksel olarak ayarlar.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var g = ui.graphics();

    g.rxy(0.5, 0.5).wh(200, 100).anchor(0.5);
    g.rect(0, 0, 200, 100, 0x88000000);
    g.rect(0xffff5555).x(20).y(10).wh(80, 20);
    c.getSubject().openUI(ui);
}
```
