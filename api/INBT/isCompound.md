# INBT.isCompound

[← INBT](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isCompound()
```

Veri bir bileşik (`{...}`) mi, söyler.

## Örnek

```javascript
function main(c)
{
    var veri = mappet.createCompound("{a:1}");

    print(veri.isCompound()); // true
}
```
