# UIStringListComponent.scrollToEnd

[← UIStringListComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIStringListComponent scrollToEnd()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Listeyi son öğeye kaydırır. `values` ile sona öğe ekledikten sonra kullanılır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.stringList(["Elma", "Armut", "Kiraz"]).id("liste").xy(20, 20).wh(100, 32);
    ui.button("Sona git").id("d").xy(20, 110).wh(100, 20);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "d") ctx.get("liste").scrollToEnd();
}
```

Ayrıca bak: [Yeni sürüm: kaydırma](../../yenilikler/script/ui-bildirim-kaydirma-3.md)
