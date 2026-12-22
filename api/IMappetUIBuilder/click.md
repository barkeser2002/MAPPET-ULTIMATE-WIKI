# IMappetUIBuilder.click

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIClickComponent click()
```

Görünmez tıklama alanı ekler ([UIClickComponent](../UIClickComponent/index.md)). Tıklanan noktanın koordinatını verir. Tam ekran alanı düğmelerden önce ekle; sonra eklenirse düğmelerin tıklamasını alır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.click().id("alan").xy(0, 0).rwh(1, 1);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "alan")
    {
        var nokta = ctx.getData().getList("alan");
        c.getSubject().send("Tıklandı: " + Math.floor(nokta.getFloat(0)) + ", " + Math.floor(nokta.getFloat(1)));
    }
}
```

Ayrıca bak: [Tıklama alanı](../../rehberler/grafik/tiklama-alani.md)
