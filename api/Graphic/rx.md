# Graphic.rx

[← Graphic](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Graphic rx(float value)
Graphic rx(float value, int offset)
```

X konumunu çizim yüzeyinin genişliğine oranla ayarlar: 0 sol, 0.5 orta, 1 sağ. `offset` piksel olarak eklenir, eksi olabilir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var g = ui.graphics();

    g.rxy(0.5, 0.5).wh(200, 100).anchor(0.5);
    g.rect(0, 0, 200, 100, 0x88000000);
    g.rect(0xffff5555).rx(1, -90).y(10).wh(80, 20);
    c.getSubject().openUI(ui);
}
```
