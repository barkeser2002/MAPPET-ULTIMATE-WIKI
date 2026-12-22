# INBTCompound.setInt

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setInt(String key, int value)
```

Anahtara tam sayı yazar; anahtar yoksa ekler, varsa değiştirir.

## Örnek

```javascript
function main(c)
{
    var veri = mappet.createCompound();

    veri.setInt("deger", 42);
    c.getSubject().send(veri.stringify());
}
```
