# IScriptNpc.canPickUpLoot

[← IScriptNpc](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void canPickUpLoot(boolean canPickUpLoot)
```

Bu sürümde etkisizdir: NPC yalnızca paneldeki eşya toplama seçeneğine bakar. Scriptle değiştirmek için örnekteki gibi `State` bileşiğine yaz. Toplama için `mobGriefing` oyun kuralı da açık olmalıdır.

## Örnek

```javascript
function main(c)
{
    var npc = c.getObject();

    if (!npc || !npc.isNPC()) return;

    var nbt = npc.getFullData();

    nbt.getCompound("State").setBoolean("CanPickUpLoot", true);
    npc.setFullData(nbt);
}

// Etkisiz biçim: npc.canPickUpLoot(true)
```
