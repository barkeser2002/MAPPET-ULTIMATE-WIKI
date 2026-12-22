# IAthenaUIBuilder.button

[← IAthenaUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IAthenaUIElement button(String id, String text, int x, int y, int w, int h)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Düğme ekler. Basılınca handler çağrılır; `c.getValue("id")` düğmenin kimliğidir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI(c, "handler");

    ui.button("al", "Satın al", 110, 80, 100, 18).primary();
    c.getSubject().openAthenaUI(ui);
}

function handler(c)
{
    if (String(c.getValue("id")) === "al") c.getSubject().send("Alındı.");
}
```

Ayrıca bak: [İlk Athena menüsü](../../rehberler/athena-arayuz/ilk-menu.md) · [IAthenaUIElement](../IAthenaUIElement/index.md)
