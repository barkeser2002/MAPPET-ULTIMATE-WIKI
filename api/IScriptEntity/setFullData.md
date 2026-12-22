# IScriptEntity.setFullData

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setFullData(INBTCompound data)
```

Varlığın NBT verisinin üstüne yazar. Yanlış veri varlığı bozabilir; önce `getFullData` ile al, yalnızca gereken alanı değiştir ve oyuncuda kullanmaktan kaçın.

## Örnek

```javascript
function main(c)
{
    var e = c.getSubject().rayTrace(16).getEntity();

    if (!e || e.isPlayer()) return;

    var nbt = e.getFullData();

    nbt.setBoolean("Glowing", true);
    e.setFullData(nbt);
}
```

Ayrıca bak: [INBTCompound](../INBTCompound/index.md)
