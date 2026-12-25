# IScriptEntity.getCombinedLight

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int getCombinedLight()
```

Durduğu yerin gök ışığı ile blok ışığını tek sayıda döndürür. İki değeri ayırmak için bit işlemi gerekir.

**Not:** Mappet 1.3.22'den eski sürümlerde adanmış (dedicated) sunucuda hata verir.

## Örnek

```javascript
function main(c)
{
    var isik = c.getSubject().getCombinedLight();
    var blok = (isik >> 4) & 15;  // meşale
    var gok = (isik >> 20) & 15;  // gökyüzü

    c.getSubject().send("Blok " + blok + ", gök " + gok);
}
```
