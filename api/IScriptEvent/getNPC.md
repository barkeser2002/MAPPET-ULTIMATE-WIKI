# IScriptEvent.getNPC

[← IScriptEvent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptNpc getNPC()
```

Olaydaki Mappet NPC'sini döndürür: özne NPC ise özneyi, değilse nesneyi. İkisi de NPC değilse `null`.

**Not:** Mappet 1.3.21'den eski sürümlerde yalnızca özne NPC ise güvenilirdir: NPC olayın nesnesiyse `null` gelir, nesne oyuncuysa çağrı hata verebilir. Orada `c.getObject()` al ve `isNPC()` ile kendin denetle.

## Örnek

```javascript
function main(c)
{
    var npc = c.getNPC();

    if (npc) c.send("NPC: " + npc.getNpcId());
}
```

Ayrıca bak: [IScriptNpc](../IScriptNpc/index.md)
