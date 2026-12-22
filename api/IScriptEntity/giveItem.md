# IScriptEntity.giveItem

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void giveItem(IScriptItemStack stack)
void giveItem(IScriptItemStack stack, boolean playSound, boolean dropIfInventoryFull)
```

Eşya verir. Üç parametreli biçimde `playSound` alma sesini, `dropIfInventoryFull` envanter doluysa yere düşürmeyi belirler; tek parametrelide ikisi de açıktır.

NPC ve yaratıkta eşya boş ele konur.

## Örnek

```javascript
function main(c)
{
    c.getSubject().giveItem(mappet.createItem("minecraft:golden_apple", 2), true, true);
}
```

Ayrıca bak: [Eşya ve envanter](../../rehberler/envanter/index.md) · [IScriptItemStack](../IScriptItemStack/index.md)
