# IScriptEntity.getEntityData

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
INBTCompound getEntityData()
```

Varlığın serbest veri bileşiğini döndürür. Dönen nesne canlıdır: yazdığın değer hemen varlığa kaydedilir, ayrıca geri yazmak gerekmez. State'i olmayan yaratıklara işaret koymak için uygundur.

## Örnek

```javascript
function main(c)
{
    var e = c.getSubject().rayTrace(16).getEntity();

    if (e) e.getEntityData().setBoolean("isaretli", true);
}
```

Ayrıca bak: [INBTCompound](../INBTCompound/index.md)
