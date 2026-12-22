# UIProgressComponent.value

[← UIProgressComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIProgressComponent value(float value)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Doluluğu ayarlar: 0 boş, 1 dolu. Aralık dışı değer kırpılır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.progress(0.5).id("bar").rxy(0.5, 0.5).wh(160, 14).anchor(0.5);
    ui.button("Doldur").id("doldur").rx(0.5).ry(0.5, 20).wh(80, 20).anchorX(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "doldur") ctx.get("bar").value(1).label("%100");
}
```
