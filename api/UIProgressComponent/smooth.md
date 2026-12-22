# UIProgressComponent.smooth

[← UIProgressComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIProgressComponent smooth(boolean smooth)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Yeni değere kayarak mı (olağan), hemen mi geçileceğini seçer.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.progress(0.5).id("bar").smooth(false).rxy(0.5, 0.5).wh(160, 14).anchor(0.5);
    c.getSubject().openUI(ui);
}
```
