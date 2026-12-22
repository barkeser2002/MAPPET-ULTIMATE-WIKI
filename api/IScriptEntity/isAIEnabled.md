# IScriptEntity.isAIEnabled

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isAIEnabled()
```

Yapay zekâ açık mı, söyler. Oyuncuda ve zırh askısında çağırma: hata oluşur.

## Örnek

```javascript
function main(c)
{
    var e = c.getSubject().rayTrace(16).getEntity();
    var yaratik = e && e.isLivingBase() && !e.isPlayer() && String(e.getEntityId()) !== "minecraft:armor_stand";

    if (yaratik) c.getSubject().send("AI açık: " + e.isAIEnabled());
}
```
