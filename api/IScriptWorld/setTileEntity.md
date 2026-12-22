# IScriptWorld.setTileEntity

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setTileEntity(int x, int y, int z, IScriptBlockState blockState, INBTCompound tileData)
```

Bloğu ve tile entity verisini birlikte koyar. Blok türü tile entity taşımıyorsa hata oluşur.

## Örnek

```javascript
function main(c)
{
    var tabela = mappet.createBlockState("minecraft:standing_sign", 0);
    var veri = mappet.createCompound('{id:"minecraft:sign",Text1:"{\\"text\\":\\"Hoş geldin\\"}"}');

    c.getWorld().setTileEntity(100, 64, 200, tabela, veri);
}
```

Ayrıca bak: [IScriptBlockState](../IScriptBlockState/index.md) · [INBTCompound](../INBTCompound/index.md)
