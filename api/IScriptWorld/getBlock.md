# IScriptWorld.getBlock

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptBlockState getBlock(int x, int y, int z)
IScriptBlockState getBlock(ScriptVector pos)
```

Verilen noktadaki blok durumunu ([IScriptBlockState](../IScriptBlockState/index.md)) döndürür. Koordinatlar tam sayı olmalıdır; konumdan geliyorsa `Math.floor` ile sar.

Alan yüklü değilse Javadoc `null`, güncel sürüm hava (`isAir()`) döndürür; ikisine de hazır ol. `getBlock(vektör)` eksi koordinatlarda sıfıra doğru yuvarladığı için yanlış bloğu verebilir.

## Örnek

```javascript
function main(c)
{
    var pos = c.getSubject().getPosition();
    var alt = c.getWorld().getBlock(Math.floor(pos.x), Math.floor(pos.y) - 1, Math.floor(pos.z));

    if (alt && !alt.isAir()) c.getSubject().send("Bastığın blok: " + alt.getBlockId());
}
```

Ayrıca bak: [Blok okuma ve koyma](../../rehberler/bloklar/blok-okuma-ve-koyma.md) · [ScriptVector](../ScriptVector/index.md)
