# UIStringListComponent.scrollTo

[← UIStringListComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIStringListComponent scrollTo(int index)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Listeyi, verilen sıradaki öğe en üstte olacak şekilde kaydırır. Öğeyi seçmez; seçmek için `selected` kullan.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.stringList(["Elma", "Armut", "Kiraz"]).id("liste").xy(20, 20).wh(100, 32);
    ui.button("Başa dön").id("d").xy(20, 110).wh(100, 20);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "d") ctx.get("liste").scrollTo(0);
}
```

Ayrıca bak: [Yeni sürüm: kaydırma](../../yenilikler/script/ui-bildirim-kaydirma-3.md)
