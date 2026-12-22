# UIMorphComponent.editing

[← UIMorphComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIMorphComponent editing()
UIMorphComponent editing(boolean editing)
```

Oyuncunun morph seçmesine ve düzenlemesine izin verir. Seçilen morph, `id` verildiyse handler'da okunur.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.morph(mappet.createMorph('{Name:"blockbuster.fred"}')).id("secim").editing(true).rxy(0.5, 0.5).wh(120, 160).anchor(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "secim")
    {
        c.getSubject().setMorph(mappet.createMorph(ctx.getData().getCompound("secim")));
    }
}
```
