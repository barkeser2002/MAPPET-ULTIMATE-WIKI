# IScriptWorld.summonFallingBlock

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptEntity summonFallingBlock(double x, double y, double z, String blockId, int meta)
```

Verilen noktada düşen blok varlığı oluşturur ve döndürür. Dünyadaki bloklara dokunmaz.

## Örnek

```javascript
function main(c)
{
    var pos = c.getSubject().getPosition();

    c.getWorld().summonFallingBlock(pos.x, pos.y + 20, pos.z, "minecraft:anvil", 0);
}
```

Ayrıca bak: [IScriptEntity](../IScriptEntity/index.md)
