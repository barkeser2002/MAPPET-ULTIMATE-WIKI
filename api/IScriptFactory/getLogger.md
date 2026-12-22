# IScriptFactory.getLogger

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetLogger getLogger()
```

Mappet günlüğüne yazan nesneyi ([IMappetLogger](../IMappetLogger/index.md)) döndürür.

## Örnek

```javascript
function main(c)
{
    mappet.getLogger().info("Script çalıştı: " + c.getScript());
}
```
