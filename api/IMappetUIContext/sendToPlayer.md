# IMappetUIContext.sendToPlayer

[← IMappetUIContext](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void sendToPlayer()
```

Bileşen değişikliklerini hemen oyuncuya gönderir. Handler dışında (örneğin `scheduleScript` içinde) değişiklik yaptıysan gerekir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.label("Bekleniyor...").id("yazi").rxy(0.5, 0.5).wh(120, 20).anchor(0.5);
    c.getSubject().openUI(ui);

    c.scheduleScript(40, function (c)
    {
        var ctx = c.getSubject().getUIContext();

        if (!ctx) return;

        ctx.get("yazi").label("Hazır!");
        ctx.sendToPlayer();
    });
}
```
