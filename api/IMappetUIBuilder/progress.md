# IMappetUIBuilder.progress

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIProgressComponent progress()
UIProgressComponent progress(float value)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

İlerleme çubuğu ekler ([UIProgressComponent](../UIProgressComponent/index.md)). `value` 0 (boş) ile 1 (dolu) arasıdır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.progress(0.6).id("can").rxy(0.5, 0.5).wh(160, 14).anchor(0.5);
    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [Yeni sürüm: ilerleme çubuğu](../../yenilikler/script/ui-ilerleme.md)
