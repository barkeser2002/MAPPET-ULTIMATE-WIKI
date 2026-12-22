# Graphic.ry

[← Graphic](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Graphic ry(float value)
Graphic ry(float value, int offset)
```

Y konumunu çizim yüzeyinin yüksekliğine oranla ayarlar: 0 üst, 0.5 orta, 1 alt. `offset` piksel olarak eklenir, eksi olabilir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var g = ui.graphics();

    g.rxy(0.5, 0.5).wh(200, 100).anchor(0.5);
    g.rect(0, 0, 200, 100, 0x88000000);
    g.rect(0xffff5555).x(10).ry(1, -30).wh(80, 20);
    c.getSubject().openUI(ui);
}
```
