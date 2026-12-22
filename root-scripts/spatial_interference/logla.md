# spatial_interference.js — logla() (satır 141)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function logla(metin)
{
    if (!LOG) return;

    try { mappet.getLogger().info("[SpatialInterference] " + metin); }
    catch (err) {}
}
```
