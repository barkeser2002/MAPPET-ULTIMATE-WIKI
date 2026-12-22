# eldrixkorku.js — parcacikAt() (satır 986)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// Hedefe özel parçacık patlaması (hata verirse sessiz geçer)
function parcacikAt(h, ad, x, y, z, adet, dx, dy, dz, hiz)
{
    try
    {
        var tip = parcacikTipi(ad);

        if (tip !== null && tip !== undefined) h.getWorld().spawnParticles(h, tip, true, x, y, z, adet, dx, dy, dz, hiz);
    }
    catch (err) {}
}
```
