# INBTCompound.keys

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Set<String> keys()
```

Bütün anahtarları Java `Set` olarak döndürür.

## Örnek

```javascript
function main(c)
{
    var veri = mappet.createCompound("{can:20,hiz:2}");
    var it = veri.keys().iterator();

    while (it.hasNext())
    {
        var ad = it.next();
        print(ad + " = " + veri.get(ad));
    }
}
```
