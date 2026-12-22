# IScriptEntity.getBoots

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptItemStack getBoots()
```

Bot yuvasındaki eşya yığınını döndürür.

Dönen yığın kopyadır; değişikliği uygulamak için `setBoots` ile geri koy. Canlı olmayan varlıkta `null` gelir.

## Örnek (özgün Javadoc)

```javascript
c.send( c.getSubject().getBoots().serialize() )
```

Ayrıca bak: [IScriptItemStack](../IScriptItemStack/index.md)
