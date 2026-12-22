# IMappetLogger.debug

[← IMappetLogger](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void debug(String message)
```

Hata ayıklama düzeyinde kayıt yazar. Geliştirme sırasında ara değerleri görmek içindir.

## Örnek

```javascript
function main(c)
{
    mappet.getLogger().debug("Değerler: " + c.getValues());
}
```
