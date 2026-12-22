# INBTCompound.has

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean has(String key)
```

Bu anahtar var mı, söyler. Olmayan anahtar okunurken hata çıkmaz, 0 ya da boş metin gelir; "yok" ile "0" ayrımı için denetle.

## Örnek

```javascript
function main(c)
{
    var veri = c.getSubject().getMainItem().getData();

    if (veri.has("ench")) c.getSubject().send("Eşya büyülü.");
}
```
