# Graphic.rw

[← Graphic](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Graphic rw(float value)
Graphic rw(float value, int offset)
```

Genişliği çizim yüzeyinin genişliğine oranla ayarlar (1 tamamı). `offset` piksel olarak eklenir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var g = ui.graphics();

    g.rxy(0.5, 0.5).wh(200, 100).anchor(0.5);
    g.rect(0, 0, 200, 100, 0x88000000);
    g.rect(0xffff5555).x(10).y(10).rw(1, -20).h(20);
    c.getSubject().openUI(ui);
}
```
