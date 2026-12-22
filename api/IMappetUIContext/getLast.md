# IMappetUIContext.getLast

[← IMappetUIContext](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getLast()
```

Son değişen bileşenin `id` değerini döndürür. Handler'da hangi düğmeye basıldığını bununla ayır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.button("Al").id("al").xy(20, 20).wh(60, 20);
    ui.button("Sat").id("sat").xy(90, 20).wh(60, 20);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    var son = String(ctx.getLast());

    if (son === "al") c.getSubject().send("Aldın.");
    else if (son === "sat") c.getSubject().send("Sattın.");
}
```
