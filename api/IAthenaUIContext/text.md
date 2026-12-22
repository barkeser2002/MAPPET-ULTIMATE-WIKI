# IAthenaUIContext.text

[← IAthenaUIContext](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean text(String id, String text)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Kimliği verilen öğenin yazısını değiştirir.

## Örnek

```javascript
function handler(c)
{
    c.getSubject().getAthenaUI().text("durum", "Kaydedildi");
}
```
