# IMappetLogger.info

[← IMappetLogger](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void info(String message)
```

Bilgi düzeyinde kayıt yazar.

## Örnek

```javascript
function main(c)
{
    mappet.getLogger().info(c.getSubject().getName() + " kasayı açtı.");
}
```
