# INBT.copy

[← INBT](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
INBT copy()
```

Bağımsız kopya döndürür; kopyadaki değişiklik aslını etkilemez.

## Örnek

```javascript
function main(c)
{
    var asil = mappet.createCompound("{can:20}");
    var kopya = asil.copy();

    kopya.setInt("can", 5);
    print(asil.getInt("can")); // 20
}
```
