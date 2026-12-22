# Graphic.hoverOnly

[← Graphic](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Graphic hoverOnly()
```

Şekli yalnızca fare üzerindeyken gösterir. Vurgu ve ayrıntı kutusu için kullanılır. `w` ve `h` verilmeyen yazıda alan 0 olduğu için hiç görünmez.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var g = ui.graphics();

    g.rxy(0.5, 0.5).wh(200, 100).anchor(0.5);
    g.rect(0, 0, 200, 100, 0x88000000);
    g.rect(0, 0, 200, 100, 0x44ffffff).hoverOnly();
    c.getSubject().openUI(ui);
}
```
