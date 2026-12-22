# UIComponent.id

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent id(String id)
```

Bileşene kimlik verir. Kimliği olmayan bileşenin değeri handler'a gelmez ve `ctx.get` ile bulunamaz. Aynı kimliği iki bileşene verme.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.button("Tamam").id("tamam").rxy(0.5, 0.5).wh(80, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "tamam") c.getSubject().closeUI();
}
```
