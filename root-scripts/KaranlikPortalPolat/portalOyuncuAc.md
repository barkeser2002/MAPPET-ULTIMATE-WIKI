# KaranlikPortalPolat.js — portalOyuncuAc() (satır 775)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncuya ışınlanma portalını açar
function portalOyuncuAc(c, p, hedefAd)
{
    portalBaslat(c, p, { tp: String(hedefAd) });
    p.send("§a[Portal] " + hedefAd + " oyuncusuna portal açıldı. Portala değince ışınlanacaksın.");
}
```
