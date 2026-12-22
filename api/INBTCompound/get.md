# INBTCompound.get

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Object get(String key)
```

Değeri kendi türünde döndürür: sayı, metin, `INBTCompound`, `INBTList` ya da yoksa `null`. Türünü önceden bilmediğin veride kullan. Bayt ve tam sayı dizilerinde de `null` gelir.

## Örnek

```javascript
function main(c)
{
    var veri = mappet.createCompound('{ad:"Kule",kat:3}');

    print(veri.get("ad") + " " + veri.get("kat") + " " + veri.get("olmayan")); // Kule 3 null
}
```
