# IScriptFactory.createAthenaUI

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IAthenaUIBuilder createAthenaUI()
IAthenaUIBuilder createAthenaUI(IScriptEvent event, String function)
IAthenaUIBuilder createAthenaUI(String script, String function)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

AthenaRP istemcisinin çizdiği tuval ekranı için kurucu ([IAthenaUIBuilder](../IAthenaUIBuilder/index.md)) döndürür. Parametreleri `createUI` ile aynı mantıktadır; parametresiz sürümde olay gelmez.

Önce `p.hasAthenaUI()` ile oyuncunun istemcisini denetle.

## Örnek

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI()) return p.send("Athena UI 1.6.0 gerekli.");

    var ui = mappet.createAthenaUI(c, "handler").id("menu").title("Menü");

    ui.button("tamam", "Tamam", 110, 100, 100, 18).primary();
    p.openAthenaUI(ui);
}

function handler(c)
{
    if (c.getValue("id") == "tamam") c.getSubject().closeAthenaUI();
}
```

Ayrıca bak: [İlk Athena menüsü](../../rehberler/athena-arayuz/ilk-menu.md) · [IScriptEvent](../IScriptEvent/index.md)
