# IScriptEntity.setArmor

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setArmor(IScriptItemStack helmet, IScriptItemStack chestplate, IScriptItemStack leggings, IScriptItemStack boots)
```

Bütün zırhı tek çağrıda giydirir. Sıra: başlık, göğüslük, pantolon, bot.

Boş kalacak yuva için `null` değil `mappet.createItem("minecraft:air")` ver.

## Örnek

```javascript
function main(c)
{
    c.getSubject().setArmor(
        mappet.createItem("minecraft:diamond_helmet"),
        mappet.createItem("minecraft:diamond_chestplate"),
        mappet.createItem("minecraft:diamond_leggings"),
        mappet.createItem("minecraft:diamond_boots")
    );
}
```

Ayrıca bak: [IScriptItemStack](../IScriptItemStack/index.md)
