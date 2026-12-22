# IAthenaUIContext.isClosed

[← IAthenaUIContext](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isClosed()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Ekran kapandı mı (oyuncu ya da script tarafından), söyler. Gecikmeli güncellemeden önce denetle.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI();

    ui.label("sayac", "3", 160, 60).align("center").scale(3);
    c.getSubject().openAthenaUI(ui);

    c.scheduleScript(20, function (c)
    {
        var ctx = c.getSubject().getAthenaUI();

        if (ctx && !ctx.isClosed()) ctx.text("sayac", "2");
    });
}
```
