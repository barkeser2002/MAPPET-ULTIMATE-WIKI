# IScriptWorld.spawnEntity

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptEntity spawnEntity(String id, double x, double y, double z)
IScriptEntity spawnEntity(String id, double x, double y, double z, INBTCompound compound)
```

Kimliği verilen varlığı doğurur ve döndürür; alan yüklü değilse ya da kimlik yanlışsa `null`. `compound` ile ek NBT verilebilir.

## Örnek

```javascript
function main(c)
{
    var pos = c.getSubject().getPosition();
    var nbt = mappet.createCompound('{CustomName:"Muhafız",IsBaby:0b}');
    var zombi = c.getWorld().spawnEntity("minecraft:zombie", pos.x + 2, pos.y, pos.z, nbt);

    if (zombi) zombi.setHp(10);
}
```

Ayrıca bak: [IScriptEntity](../IScriptEntity/index.md) · [INBTCompound](../INBTCompound/index.md)
