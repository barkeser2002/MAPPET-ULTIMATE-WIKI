# IScriptNpc.getNpcId

[← IScriptNpc](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getNpcId()
```

NPC'nin Mappet panelindeki kimliğini döndürür.

## Örnek

```javascript
function main(c)
{
    var npc = c.getObject();

    if (npc && npc.isNPC() && String(npc.getNpcId()) === "demirci") c.getSubject().send("Demirciyle konuştun.");
}
```
