# Graphic.rh

[← Graphic](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Graphic rh(float value)
Graphic rh(float value, int offset)
```

Yüksekliği çizim yüzeyinin yüksekliğine oranla ayarlar (1 tamamı). `offset` piksel olarak eklenir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var g = ui.graphics();

    g.rxy(0.5, 0.5).wh(200, 100).anchor(0.5);
    g.rect(0, 0, 200, 100, 0x88000000);
    g.rect(0xffff5555).x(10).y(10).w(80).rh(1, -20);
    c.getSubject().openUI(ui);
}
```
