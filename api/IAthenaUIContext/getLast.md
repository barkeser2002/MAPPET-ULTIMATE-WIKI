# IAthenaUIContext.getLast

[← IAthenaUIContext](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getLast()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Son olayı gönderen öğenin kimliğini döndürür; kapanışta boş metindir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI(c, "handler");

    ui.button("evet", "Evet", 60, 100, 90, 18);
    ui.button("hayir", "Hayır", 170, 100, 90, 18);
    c.getSubject().openAthenaUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getAthenaUI();

    if (String(ctx.getLast()) === "evet") c.getSubject().send("Onaylandı.");
    if (!ctx.isClosed()) ctx.close();
}
```
