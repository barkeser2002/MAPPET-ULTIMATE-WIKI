# IMappetLogger.error

[← IMappetLogger](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void error(String message)
```

Hata düzeyinde kayıt yazar. `catch` bloğunda nedeni kaydetmek için uygundur.

## Örnek

```javascript
function main(c)
{
    try
    {
        JSON.parse(c.getSubject().getStates().getString("ayar"));
    }
    catch (e)
    {
        mappet.getLogger().error("Ayar okunamadı: " + e);
    }
}
```
