# UIComponent.context

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent context(String icon, String action, String label)
UIComponent context(String icon, String action, String label, int color)
```

Bileşene sağ tık menüsü öğesi ekler; birden çok kez çağrılabilir. Seçilince `ctx.getContext()` `action` değerini verir.

- `icon`: McLib simge adı
- `label`: menüde görünen yazı
- `color`: arka plan vurgusu, `0xRRGGBB`

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    var oge = ui.label("Sağ tıkla").rxy(0.5, 0.5).wh(120, 20).anchor(0.5);

    oge.context("edit", "duzenle", "Düzenle");
    oge.context("remove", "sil", "Sil", 0xff0000);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getContext()) === "sil") c.getSubject().send("Silindi.");
}
```
