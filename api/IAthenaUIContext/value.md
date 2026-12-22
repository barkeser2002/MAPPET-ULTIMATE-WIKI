# IAthenaUIContext.value

[← IAthenaUIContext](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean value(String id, double value)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Kaydırıcının değerini değiştirir ya da tuşu yakar (0'dan büyük) ve söndürür (0).

## Örnek

```javascript
function handler(c)
{
    if (String(c.getValue("id")) === "sifirla") c.getSubject().getAthenaUI().value("hiz", 5);
}
```

Ayrıca bak: [Tuş rehberi](../../rehberler/athena-arayuz/tus-rehberi.md)
