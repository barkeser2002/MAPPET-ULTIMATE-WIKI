# IScriptWorld.setBlock

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setBlock(IScriptBlockState state, int x, int y, int z)
```

Verilen noktaya blok koyar. Sıra dikkat: önce blok durumu, sonra koordinat. Alan yüklü değilse bir şey olmaz.

## Örnek

```javascript
function main(c)
{
    var tas = mappet.createBlockState("minecraft:stone", 0);

    c.getWorld().setBlock(tas, 100, 64, 200);
}
```

Ayrıca bak: [Blok okuma ve koyma](../../rehberler/bloklar/blok-okuma-ve-koyma.md) · [IScriptBlockState](../IScriptBlockState/index.md)
