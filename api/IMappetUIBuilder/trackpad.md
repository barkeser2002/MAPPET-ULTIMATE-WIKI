# IMappetUIBuilder.trackpad

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UITrackpadComponent trackpad()
UITrackpadComponent trackpad(double value)
```

Sayı kutusu ekler ([UITrackpadComponent](../UITrackpadComponent/index.md)): fareyle sürükleyerek ya da yazarak değiştirilir. `value` ilk değerdir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.trackpad(5).id("hiz").limit(1, 10).xy(20, 20).wh(100, 20);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "hiz") c.getSubject().send("Hız: " + ctx.getData().getDouble("hiz"));
}
```
