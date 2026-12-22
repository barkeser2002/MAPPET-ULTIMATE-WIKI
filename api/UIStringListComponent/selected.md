# UIStringListComponent.selected

[← UIStringListComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIStringListComponent selected(int selected)
```

Seçili öğeyi sırasıyla ayarlar (0 ilk öğe).

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.stringList(["Elma", "Armut", "Kiraz"]).id("liste").background().selected(1).xy(20, 20).wh(100, 80);
    ui.button("İlkini seç").id("d").xy(20, 110).wh(100, 20);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "d") ctx.get("liste").selected(0);
}
```
