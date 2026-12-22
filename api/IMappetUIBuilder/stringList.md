# IMappetUIBuilder.stringList

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIStringListComponent stringList(List<String> values)
UIStringListComponent stringList(List<String> values, int selected)
```

Seçilebilir metin listesi ekler ([UIStringListComponent](../UIStringListComponent/index.md)). JavaScript dizisi verilebilir; `selected` ilk seçili sıradır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.stringList(["Ateş", "Su", "Toprak"], 0).id("element").background().xy(20, 20).wh(100, 80);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "element") c.getSubject().send("Seçim: " + ctx.getData().getString("element"));
}
```
