# IScriptEntity.getOffItem

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptItemStack getOffItem()
```

Yan eldeki eşya yığınını döndürür; boşsa boş yığın gelir.

## Örnek (özgün Javadoc)

```javascript
var subject = c.getSubject();
var item = subject.getOffItem();

// Lightning bolt admin stick (but in off hand) idk I didn't play on servers
if (item.getItem().getId() === "minecraft:stick")
{
    c.executeCommand("/summon lightning_bolt ~ ~ ~");
}
```

Ayrıca bak: [IScriptItemStack](../IScriptItemStack/index.md)
