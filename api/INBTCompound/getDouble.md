# INBTCompound.getDouble

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
double getDouble(String key)
```

Anahtardaki değeri ondalık sayı (64 bit) olarak döndürür; anahtar yoksa 0.

## Örnek

```javascript
function main(c)
{
    var veri = mappet.createCompound();

    veri.setDouble("deger", 3.75);
    print(veri.getDouble("deger"));
}
```
