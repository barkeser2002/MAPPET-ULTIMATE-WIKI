# INBTCompound.getFloat

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
float getFloat(String key)
```

Anahtardaki değeri ondalık sayı (32 bit) olarak döndürür; anahtar yoksa 0.

## Örnek

```javascript
function main(c)
{
    var veri = mappet.createCompound();

    veri.setFloat("deger", 0.5);
    print(veri.getFloat("deger"));
}
```
