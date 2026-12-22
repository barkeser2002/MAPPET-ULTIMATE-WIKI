# IScriptServer.entityExists

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean entityExists(String uuid)
```

Verilen UUID'li varlık şu anda var mı, söyler. Döngülerde hedefin yok olduğunu anlamak için kullanılır. Metin geçerli bir UUID değilse `false` dönmez, hata oluşur.

## Örnek

```javascript
function main(c)
{
    var id = c.getSubject().getStates().getString("hedef");

    if (!id || !c.getServer().entityExists(id)) c.getSubject().send("Hedef artık yok.");
}
```
