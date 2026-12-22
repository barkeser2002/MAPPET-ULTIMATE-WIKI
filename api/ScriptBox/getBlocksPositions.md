# ScriptBox.getBlocksPositions

[← ScriptBox](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
List<ScriptVector> getBlocksPositions(ScriptWorld scriptWorld, ScriptBlockState state)
```

Kutudaki, verilen blok durumuyla aynı olan bütün blokların konumlarını liste olarak döndürür. Kutudaki her blok tek tek okunur; büyük kutuda sunucu takılır.

Blok durumunu `mappet.createBlockState` ile oluştur; `getBlock` sonucu çit gibi bloklarda eşleşmeyebilir.

## Örnek

```javascript
function main(c)
{
    var kutu = mappet.box(0, 60, 0, 15, 70, 15);
    var liste = kutu.getBlocksPositions(c.getWorld(), mappet.createBlockState("minecraft:diamond_ore", 0));

    c.getSubject().send("Elmas cevheri: " + liste.size());
}
```

Ayrıca bak: [ScriptVector](../ScriptVector/index.md)
