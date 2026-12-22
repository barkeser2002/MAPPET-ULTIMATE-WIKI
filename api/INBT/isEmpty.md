# INBT.isEmpty

[← INBT](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isEmpty()
```

Hiç öğe yok mu, söyler. Geçersiz metinden oluşturulan veri de boştur.

## Örnek

```javascript
function main(c)
{
    if (mappet.createCompound("bozuk metin").isEmpty()) print("NBT okunamadı.");
}
```
