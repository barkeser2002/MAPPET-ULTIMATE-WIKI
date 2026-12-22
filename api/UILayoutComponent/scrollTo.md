# UILayoutComponent.scrollTo

[← UILayoutComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UILayoutComponent scrollTo(int offset)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Kutuyu verilen piksele kaydırır (0 başı). `scroll()` açık olmalıdır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    var kutu = ui.column(4, 8);

    kutu.getCurrent().id("kutu").scroll().rxy(0.5, 0.5).wh(160, 100).anchor(0.5);

    for (var i = 1; i <= 20; i++) kutu.label("Satır " + i).h(12);
    ui.button("Başa dön").id("bas").rx(0.5).ry(0.5, 60).wh(80, 20).anchorX(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "bas") ctx.get("kutu").scrollTo(0);
}
```

Ayrıca bak: [Yeni sürüm: kaydırma](../../yenilikler/script/ui-bildirim-kaydirma-2.md)
