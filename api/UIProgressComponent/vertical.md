# UIProgressComponent.vertical

[← UIProgressComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIProgressComponent vertical(boolean vertical)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Çubuğu alttan yukarı doldurur.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.progress(0.7).vertical(true).rxy(0.5, 0.5).wh(12, 80).anchor(0.5);
    c.getSubject().openUI(ui);
}
```
