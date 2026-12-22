# INBT.stringify

[← INBT](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String stringify()
```

Veriyi NBT metnine çevirir. State'te saklamak ve sonra `mappet.createCompound` ile geri okumak için kullanılır.

## Örnek

```javascript
function main(c)
{
    var nbt = mappet.createCompound();

    nbt.setInt("puan", 5);
    c.getSubject().getStates().setString("kayit", nbt.stringify()); // {puan:5}
}
```
