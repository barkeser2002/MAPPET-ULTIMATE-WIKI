# INBTCompound.getString

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getString(String key)
```

Anahtardaki değeri metin olarak döndürür; anahtar yoksa boş metin. Java metni döner; `===` ile karşılaştırmadan önce `String(...)` ile sar.

## Örnek

```javascript
function main(c)
{
    var veri = mappet.createCompound();

    veri.setString("deger", "kule");
    print(veri.getString("deger"));
}
```
