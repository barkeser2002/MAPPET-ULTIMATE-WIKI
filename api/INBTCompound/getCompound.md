# INBTCompound.getCompound

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
INBTCompound getCompound(String key)
```

Anahtardaki iç bileşiği döndürür; yoksa boş bileşik gelir. Boş gelen bileşiğe yazılanlar ana veriye işlemez; `setCompound` ile geri koy.

## Örnek

```javascript
function main(c)
{
    var veri = c.getSubject().getMainItem().getData();
    var gorunum = veri.getCompound("display");

    c.getSubject().send("Özel ad: " + gorunum.getString("Name"));
}
```
