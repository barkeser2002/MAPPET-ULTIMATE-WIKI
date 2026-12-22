# INBTCompound.getBoolean

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean getBoolean(String key)
```

Anahtardaki değeri doğru/yanlış değer olarak döndürür; anahtar yoksa `false`. NBT'de 0b ya da 1b olarak saklanır.

## Örnek

```javascript
function main(c)
{
    var veri = mappet.createCompound();

    veri.setBoolean("deger", true);
    print(veri.getBoolean("deger"));
}
```
