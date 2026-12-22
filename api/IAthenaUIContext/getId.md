# IAthenaUIContext.getId

[← IAthenaUIContext](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getId()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Ekranın kimliğini döndürür. Birden çok ekran aynı handler'ı kullanıyorsa ayırmaya yarar.

## Örnek

```javascript
function handler(c)
{
    if (String(c.getSubject().getAthenaUI().getId()) === "dukkan") c.getSubject().send("Dükkân ekranı.");
}
```
