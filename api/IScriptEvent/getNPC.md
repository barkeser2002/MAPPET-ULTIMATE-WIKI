# IScriptEvent.getNPC

[← IScriptEvent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptNpc getNPC()
```

Olaydaki Mappet NPC'sini döndürür; yoksa `null`.

Yalnızca özne NPC ise güvenilirdir. NPC olayın nesnesiyse `null` gelir; özne NPC değilken nesne oyuncuysa (örneğin oyuncunun bir yaratığa vurması) çağrı hata verir. Bu yüzden `c.getObject()` al ve `isNPC()` ile kendin denetle.

## Örnek

```javascript
function main(c)
{
    var o = c.getObject();
    var npc = c.getSubject().isNPC() ? c.getSubject() : (o && o.isNPC() ? o : null);

    if (npc) c.send("NPC: " + npc.getNpcId());
}
```

Ayrıca bak: [IScriptNpc](../IScriptNpc/index.md)
