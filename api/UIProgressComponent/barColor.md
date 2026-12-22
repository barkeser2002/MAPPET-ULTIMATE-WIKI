# UIProgressComponent.barColor

[← UIProgressComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIProgressComponent barColor(int color)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Dolu kısmın rengini ayarlar (`0xRRGGBB` ya da `0xAARRGGBB`). Verilmezse oyuncunun McLib rengi kullanılır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.progress(0.5).id("bar").barColor(0x44cc44).rxy(0.5, 0.5).wh(160, 14).anchor(0.5);
    c.getSubject().openUI(ui);
}
```
