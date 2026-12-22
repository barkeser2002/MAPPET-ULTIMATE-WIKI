# IScriptEntity.getChestplate

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptItemStack getChestplate()
```

Göğüslük yuvasındaki eşya yığınını döndürür.

Dönen yığın kopyadır; değişikliği uygulamak için `setChestplate` ile geri koy. Canlı olmayan varlıkta `null` gelir.

## Örnek (özgün Javadoc)

```javascript
c.send( c.getSubject().getChestplate().serialize() )
```

Ayrıca bak: [IScriptItemStack](../IScriptItemStack/index.md)
