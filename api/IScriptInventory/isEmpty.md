# IScriptInventory.isEmpty

[← IScriptInventory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isEmpty()
```

Envanter tümüyle boş mu, söyler.

## Örnek

```javascript
function main(c)
{
    if (!c.getSubject().getInventory().isEmpty()) c.getSubject().send("Arenaya girmek için envanterini boşalt.");
}
```
