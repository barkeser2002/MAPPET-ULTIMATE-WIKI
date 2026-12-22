# UITrackpadComponent.integer

[← UITrackpadComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UITrackpadComponent integer()
UITrackpadComponent integer(boolean integer)
```

Yalnızca tam sayı kabul edilmesini sağlar; `integer(false)` ondalığa döner. Açıkken değer `getInt` ile okunur.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.trackpad(5).id("n").integer().rxy(0.5, 0.5).wh(100, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "n") c.getSubject().send("Sayı: " + ctx.getData().getInt("n"));
}
```
