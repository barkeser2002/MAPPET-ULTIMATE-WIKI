# IScriptFactory.createUI

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetUIBuilder createUI()
IMappetUIBuilder createUI(IScriptEvent event, String function)
IMappetUIBuilder createUI(String script, String function)
```

Yeni bir arayüz kurucusu ([IMappetUIBuilder](../IMappetUIBuilder/index.md)) döndürür. Oyuncuya `openUI` ile gösterilir.

- `createUI()`: yalnızca gösterir, girdi dinlemez
- `createUI(c, "handler")`: girdiler aynı scriptteki `handler` fonksiyonuna gelir
- `createUI("script", "fonksiyon")`: girdiler başka scriptteki fonksiyona gelir

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.button("Selam ver").id("selam").rxy(0.5, 0.5).wh(100, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (ctx.getLast() === "selam") c.send(c.getSubject().getName() + " selam verdi!");
}
```

Ayrıca bak: [İlk menü](../../rehberler/arayuz/ilk-menu.md) · [IScriptEvent](../IScriptEvent/index.md)
