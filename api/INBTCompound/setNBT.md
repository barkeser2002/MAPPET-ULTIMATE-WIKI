# INBTCompound.setNBT

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean setNBT(String key, String nbt)
```

Anahtara NBT metninden çözülen veriyi koyar. Metin geçersizse `false` döner ve veri değişmez.

## Örnek

```javascript
function main(c)
{
    var veri = mappet.createCompound();

    if (!veri.setNBT("ench", "[{id:16s,lvl:5s}]")) print("NBT metni hatalı.");
}
```
