# UIButtonComponent.background

[← UIButtonComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIButtonComponent background(int background)
```

Düğmenin arka plan rengini değiştirir (`0xRRGGBB`). Verilmezse oyuncunun McLib rengi kullanılır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.button("Sil").id("sil").background(0xc62828).rxy(0.5, 0.5).wh(80, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}
```
