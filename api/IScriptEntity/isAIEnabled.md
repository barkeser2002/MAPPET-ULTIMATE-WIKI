# IScriptEntity.isAIEnabled

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isAIEnabled()
```

Yapay zekâ açık mı, söyler. Oyuncuda ve zırh askısında `false` döner.

**Not:** Mappet 1.3.21'den eski sürümlerde oyuncuda ve zırh askısında çağırınca hata verir; örnekteki denetim bunun içindir.

## Örnek

```javascript
function main(c)
{
    var e = c.getSubject().rayTrace(16).getEntity();
    var yaratik = e && e.isLivingBase() && !e.isPlayer() && String(e.getEntityId()) !== "minecraft:armor_stand";

    if (yaratik) c.getSubject().send("AI açık: " + e.isAIEnabled());
}
```
