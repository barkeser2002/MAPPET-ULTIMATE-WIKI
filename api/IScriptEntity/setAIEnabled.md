# IScriptEntity.setAIEnabled

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setAIEnabled(boolean enabled)
```

Yapay zekâyı açar ya da kapatır; kapalıyken varlık yürümez ve saldırmaz. Oyuncuda ve zırh askısında etkisizdir.

**Not:** Mappet 1.3.21'den eski sürümlerde oyuncuda ve zırh askısında çağırınca hata verir; örnekteki denetim bunun içindir.

## Örnek

```javascript
function main(c)
{
    var e = c.getSubject().rayTrace(16).getEntity();
    var yaratik = e && e.isLivingBase() && !e.isPlayer() && String(e.getEntityId()) !== "minecraft:armor_stand";

    if (yaratik) e.setAIEnabled(false);
}
```
