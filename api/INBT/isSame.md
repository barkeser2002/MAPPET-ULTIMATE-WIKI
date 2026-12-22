# INBT.isSame

[← INBT](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isSame(INBT nbt)
```

İki NBT verisi aynı mı, söyler.

## Örnek

```javascript
function main(c)
{
    var a = mappet.createCompound("{x:1,y:2}");
    var b = mappet.createCompound("{y:2,x:1}");

    print(a.isSame(b)); // true: sıra önemsiz
}
```
