# IScriptEntity.getLeggings

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptItemStack getLeggings()
```

Pantolon yuvasındaki eşya yığınını döndürür.

Dönen yığın kopyadır; değişikliği uygulamak için `setLeggings` ile geri koy. Canlı olmayan varlıkta `null` gelir.

## Örnek (özgün Javadoc)

```javascript
c.send( c.getSubject().getLeggings().serialize() )
```

Ayrıca bak: [IScriptItemStack](../IScriptItemStack/index.md)
