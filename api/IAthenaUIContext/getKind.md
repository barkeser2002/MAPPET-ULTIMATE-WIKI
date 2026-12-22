# IAthenaUIContext.getKind

[← IAthenaUIContext](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getKind()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Son olayın türünü döndürür: `button`, `slider`, `link` ya da `close`. İlk olaydan önce boş metindir.

## Örnek

```javascript
function handler(c)
{
    var ctx = c.getSubject().getAthenaUI();

    if (String(ctx.getKind()) === "close") c.getSubject().send("Ekran kapandı.");
}
```
