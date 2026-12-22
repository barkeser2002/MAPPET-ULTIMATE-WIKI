# UITrackpadComponent.limit

[← UITrackpadComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UITrackpadComponent limit(double min, double max)
UITrackpadComponent limit(double min, double max, boolean integer)
```

En küçük ve en büyük sayıyı birlikte ayarlar; `integer` doğruysa yalnızca tam sayı kabul edilir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.trackpad(5).id("n").limit(1, 64, true).rxy(0.5, 0.5).wh(100, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "n") c.getSubject().send("Adet: " + ctx.getData().getInt("n"));
}
```
