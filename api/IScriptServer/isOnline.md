# IScriptServer.isOnline

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isOnline(String username)
```

Bu addaki oyuncu çevrim içi mi, söyler.

## Örnek

```javascript
function main(c)
{
    if (!c.getServer().isOnline("Notch")) c.getSubject().send("Oyuncu çevrim dışı.");
}
```
