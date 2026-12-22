# IScriptPlayer.openAthenaUI

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean openAthenaUI(IAthenaUIBuilder builder)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

`mappet.createAthenaUI` ile kurulan tuvali açar; açık olan tuvalin yerini alır. Açılamadıysa `false` döner.

## Örnek

```javascript
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createAthenaUI().title("Bilgi");

    ui.text("Merhaba!", 160, 100).align("center").scale(2);

    if (!p.openAthenaUI(ui)) p.send("Tuval açılamadı.");
}
```

Ayrıca bak: [İlk Athena menüsü](../../rehberler/athena-arayuz/ilk-menu.md) · [IAthenaUIBuilder](../IAthenaUIBuilder/index.md)
