# UILayoutComponent.scrollToEnd

[← UILayoutComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UILayoutComponent scrollToEnd()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Kutuyu sona kaydırır. Sohbet ve günlük gibi büyüyen listelerde yeni satırı göstermek için kullanılır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    var kutu = ui.column(4, 8);

    kutu.getCurrent().id("kutu").scroll().rxy(0.5, 0.5).wh(160, 100).anchor(0.5);

    for (var i = 1; i <= 20; i++) kutu.label("Satır " + i).h(12);
    ui.button("Sona git").id("son").rx(0.5).ry(0.5, 60).wh(80, 20).anchorX(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "son") ctx.get("kutu").scrollToEnd();
}
```

Ayrıca bak: [Yeni sürüm: kaydırma](../../yenilikler/script/ui-bildirim-kaydirma-2.md)
