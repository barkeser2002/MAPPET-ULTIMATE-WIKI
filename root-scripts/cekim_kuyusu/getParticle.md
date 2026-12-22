# cekim_kuyusu.js — getParticle() (satır 58)

[← cekim_kuyusu.js](index.md) · [← Master](../../wiki.md)

```javascript
/*
 * Mappet'in particle isimleri sürüme göre büyük/küçük harf
 * farkı gösterebiliyor; üç varyasyonu da dener.
 */
function getParticle(name)
{
    var type = mappet.getParticleType(name);

    if (!type)
    {
        type = mappet.getParticleType(name.toUpperCase());
    }

    if (!type)
    {
        type = mappet.getParticleType(name.toLowerCase());
    }

    return type;
}
```
