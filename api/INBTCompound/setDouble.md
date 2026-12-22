# INBTCompound.setDouble

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setDouble(String key, double value)
```

Anahtara ondalık sayı (64 bit) yazar; anahtar yoksa ekler, varsa değiştirir.

## Örnek

```javascript
function main(c)
{
    var veri = mappet.createCompound();

    veri.setDouble("deger", 3.75);
    c.getSubject().send(veri.stringify());
}
```
