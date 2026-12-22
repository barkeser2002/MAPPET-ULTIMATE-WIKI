# IScriptItemStack.getItem

[← IScriptItemStack](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptItem getItem()
```

Eşya türünü ([IScriptItem](../IScriptItem/index.md)) döndürür; kimlik için `getItem().getId()`.

## Örnek

```javascript
function main(c)
{
    c.getSubject().send("Tür: " + c.getSubject().getMainItem().getItem().getId());
}
```
