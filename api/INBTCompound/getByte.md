# INBTCompound.getByte

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
byte getByte(String key)
```

Anahtardaki değeri 8 bit tam sayı (-128..127) olarak döndürür; anahtar yoksa 0.

## Örnek

```javascript
function main(c)
{
    var veri = mappet.createCompound();

    veri.setByte("deger", 1);
    print(veri.getByte("deger"));
}
```
