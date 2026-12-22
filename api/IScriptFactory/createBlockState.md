# IScriptFactory.createBlockState

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptBlockState createBlockState(String blockId, int meta)
IScriptBlockState createBlockState(String blockId)
```

Dünyaya koymak ya da karşılaştırmak için blok durumu oluşturur. `meta` verilmezse 0 kabul edilir.

Kimlik yanlışsa hata vermez, **hava** döner; `setBlock` ile kullanılırsa oradaki blok silinir.

## Örnek

```javascript
function main(c)
{
    var pos = c.getSubject().getPosition();
    var blok = mappet.createBlockState("minecraft:wool", 11); // mavi yün

    c.getWorld().setBlock(blok, Math.floor(pos.x), Math.floor(pos.y) - 1, Math.floor(pos.z));
}
```

Ayrıca bak: [Blok okuma ve koyma](../../rehberler/bloklar/blok-okuma-ve-koyma.md) · [IScriptBlockState](../IScriptBlockState/index.md)
