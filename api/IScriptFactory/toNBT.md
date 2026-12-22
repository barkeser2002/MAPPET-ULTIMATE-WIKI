# IScriptFactory.toNBT

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
INBTCompound toNBT(Object object)
```

Morph'u ya da oyunun NBT nesnesini `INBTCompound` yapar. Bilinmeyen türde `null` döner. En sık, oyuncunun o anki morph'unu metin olarak saklamak için kullanılır.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();
    var morph = s.getMorph();

    if (morph) s.getStates().setString("yedek_morph", mappet.toNBT(morph).stringify());
}
```

Ayrıca bak: [Morph ve görünüm](../../rehberler/morph/index.md) · [INBTCompound](../INBTCompound/index.md)
