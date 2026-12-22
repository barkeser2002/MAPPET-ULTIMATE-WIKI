# INBTCompound.getLong

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
long getLong(String key)
```

Anahtardaki değeri 64 bit tam sayı olarak döndürür; anahtar yoksa 0.

## Örnek

```javascript
function main(c)
{
    var veri = mappet.createCompound();

    veri.setLong("deger", 1700000);
    print(veri.getLong("deger"));
}
```
