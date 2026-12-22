# IAthenaUIContext.color

[← IAthenaUIContext](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean color(String id, String color)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Kimliği verilen öğenin rengini değiştirir. Renk biçimi [IAthenaUIElement.color](../IAthenaUIElement/color.md) ile aynıdır.

## Örnek

```javascript
function handler(c)
{
    c.getSubject().getAthenaUI().color("durum", "green");
}
```
