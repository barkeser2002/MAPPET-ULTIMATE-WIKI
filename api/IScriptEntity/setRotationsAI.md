# IScriptEntity.setRotationsAI

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setRotationsAI(float yaw, float pitch, float yawHead)
```

Yaratığın ya da NPC'nin yapay zekâsını verilen yöne baktırır; açı sürekli korunur. Sıra **yaw, pitch, baş yaw**'dır.

## Örnek

```javascript
function main(c)
{
    var npc = c.getObject();

    if (npc) npc.setRotationsAI(90, 0, 90); // batıya bak
}
```
