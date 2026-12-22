# IScriptEntity.getFullData

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
INBTCompound getFullData()
```

Varlığın bütün NBT verisinin **kopyasını** döndürür. Kopyayı değiştirmek varlığı değiştirmez; geri yazmak için `setFullData` gerekir.

## Örnek

```javascript
function main(c)
{
    var nbt = c.getSubject().getFullData();

    c.getSubject().send("Açlık: " + nbt.getInt("foodLevel"));
}
```

Ayrıca bak: [INBTCompound](../INBTCompound/index.md)
