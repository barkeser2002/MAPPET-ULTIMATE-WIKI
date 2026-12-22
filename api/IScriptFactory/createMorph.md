# IScriptFactory.createMorph

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
AbstractMorph createMorph(String nbt)
AbstractMorph createMorph(INBTCompound compound)
```

NBT'den ya da NBT metninden morph oluşturur. Metin geçersizse ya da morph adı bilinmiyorsa `null` dönebilir; `setMorph(null)` oyuncuyu normal görünüme döndürdüğü için sonucu denetle.

## Örnek

```javascript
function main(c)
{
    var morph = mappet.createMorph('{Name:"blockbuster.fred"}');

    if (morph) c.getSubject().setMorph(morph);
}
```

Ayrıca bak: [Morph ve görünüm](../../rehberler/morph/index.md) · [INBTCompound](../INBTCompound/index.md)
