# IMappetLogger.warning

[← IMappetLogger](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void warning(String message)
```

Uyarı düzeyinde kayıt yazar: script çalışıyor ama beklenmeyen bir durum var.

## Örnek

```javascript
function main(c)
{
    if (!c.getSubject()) mappet.getLogger().warning("Script öznesiz çağrıldı.");
}
```
