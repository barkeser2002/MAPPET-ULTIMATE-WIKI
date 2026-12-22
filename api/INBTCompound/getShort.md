# INBTCompound.getShort

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
short getShort(String key)
```

Anahtardaki değeri 16 bit tam sayı olarak döndürür; anahtar yoksa 0.

## Örnek

```javascript
function main(c)
{
    var veri = mappet.createCompound();

    veri.setShort("deger", 300);
    print(veri.getShort("deger"));
}
```
