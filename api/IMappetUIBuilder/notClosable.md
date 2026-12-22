# IMappetUIBuilder.notClosable

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetUIBuilder notClosable()
```

Ekranın Esc ile kapatılmasını engeller; `closable(false)` ile aynıdır.

Oyuncunun takılıp kalmaması için ekranı `closeUI()` ile kapatan bir düğme koy.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.notClosable();
    ui.button("Kabul ediyorum").id("kabul").rxy(0.5, 0.5).wh(120, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "kabul") c.getSubject().closeUI();
}
```
