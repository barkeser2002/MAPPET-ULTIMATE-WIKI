# IMappetUIBuilder.toggle

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIToggleComponent toggle(String label)
UIToggleComponent toggle(String label, boolean state)
```

Açma kapama kutusu ekler ([UIToggleComponent](../UIToggleComponent/index.md)). `state` ilk durumdur.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.toggle("Müzik", true).id("muzik").xy(20, 20).wh(100, 14);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "muzik") c.getSubject().send("Müzik: " + (ctx.getData().getBoolean("muzik") ? "açık" : "kapalı"));
}
```
