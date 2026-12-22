# UIProgressComponent.trackColor

[← UIProgressComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIProgressComponent trackColor(int color)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Boş kısmın rengini ayarlar; olağan değer yarı saydam siyahtır. Boş kısmı tümüyle gizlemek için `hasBackground(false)`.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.progress(0.5).id("bar").trackColor(0x333333).rxy(0.5, 0.5).wh(160, 14).anchor(0.5);
    c.getSubject().openUI(ui);
}
```
