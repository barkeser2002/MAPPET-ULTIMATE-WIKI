# UIStringListComponent.setValues

[← UIStringListComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIStringListComponent setValues(List<String> values)
```

Listedeki bütün öğeleri değiştirir; `values(liste)` ile aynı işi yapar.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.stringList(["Elma", "Armut", "Kiraz"]).id("liste").background().xy(20, 20).wh(100, 80);
    ui.button("Yenile").id("d").xy(20, 110).wh(100, 20);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "d") ctx.get("liste").setValues(["Karpuz", "Kavun"]);
}
```
