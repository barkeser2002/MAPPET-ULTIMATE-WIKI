# IAthenaUIBuilder.label

[← IAthenaUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IAthenaUIElement label(String id, String text, int x, int y)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Kimlikli yazı ekler; metni sonradan `IAthenaUIContext.text(id, metin)` ile değişir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI(c, "handler");

    ui.label("durum", "Bekliyor", 160, 40).align("center");
    ui.button("basla", "Başlat", 110, 80, 100, 18);
    c.getSubject().openAthenaUI(ui);
}

function handler(c)
{
    if (String(c.getValue("id")) === "basla") c.getSubject().getAthenaUI().text("durum", "Başladı!");
}
```

Ayrıca bak: [IAthenaUIElement](../IAthenaUIElement/index.md)
