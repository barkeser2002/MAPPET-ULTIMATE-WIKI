# IAthenaUIContext.getValue

[← IAthenaUIContext](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
double getValue()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Son olayın kaydırıcı değerini döndürür; başka olaylarda 0.

## Örnek

```javascript
function handler(c)
{
    var ctx = c.getSubject().getAthenaUI();

    if (String(ctx.getLast()) === "ses") ctx.text("yazi", "Ses: " + Math.round(ctx.getValue()));
}
```
