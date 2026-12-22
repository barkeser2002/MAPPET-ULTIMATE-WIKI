# INBTCompound.getInt

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int getInt(String key)
```

Anahtardaki değeri tam sayı olarak döndürür; anahtar yoksa 0. Anahtar başka bir sayı türündeyse çevrilir.

## Örnek

```javascript
function main(c)
{
    var veri = mappet.createCompound();

    veri.setInt("deger", 42);
    print(veri.getInt("deger"));
}
```
