# eldrixkorku.js — parcacikTipi() (satır 979)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// Parçacık tipi önbelleği (bir çağrı içinde)
function parcacikTipi(ad)
{
    try { return mappet.getParticleType(ad); }
    catch (err) { return null; }
}
```
