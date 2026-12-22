# IScriptFactory.createItemNBT

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptItemStack createItemNBT(String nbt)
```

NBT metninden eşya yığını oluşturur. Büyü, isim, açıklama gibi ayrıntılı eşyaları tek satırda kurmak için uygundur. Metin geçersizse boş yığın döner.

## Örnek

```javascript
function main(c)
{
    var kilic = mappet.createItemNBT('{id:"minecraft:iron_sword",Count:1b,Damage:0s,tag:{display:{Name:"§bBuz Kılıcı"},ench:[{id:16s,lvl:5s}]}}');

    c.getSubject().giveItem(kilic);
}
```

Ayrıca bak: [IScriptItemStack](../IScriptItemStack/index.md)
