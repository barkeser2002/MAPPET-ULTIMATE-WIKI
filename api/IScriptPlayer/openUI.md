# IScriptPlayer.openUI

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void openUI(IMappetUIBuilder builder)
boolean openUI(IMappetUIBuilder builder, boolean defaultData)
```

`mappet.createUI` ile kurulan arayüzü oyuncuya açar. `defaultData` doğruysa bileşenlerin başlangıç değerleri `ctx.getData()` içine baştan yazılır; aksi hâlde veri, oyuncu bir şeyi değiştirene kadar boştur.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.textbox("Ali").id("ad").rxy(0.5, 0.4).wh(120, 20).anchor(0.5);
    ui.button("Kaydet").id("kaydet").rxy(0.5, 0.5).wh(120, 20).anchor(0.5);
    c.getSubject().openUI(ui, true);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (ctx.getLast() === "kaydet") c.getSubject().send("Ad: " + ctx.getData().getString("ad"));
}
```

Ayrıca bak: [Rehber: arayüz](../../rehberler/arayuz/index.md) · [IMappetUIBuilder](../IMappetUIBuilder/index.md)
