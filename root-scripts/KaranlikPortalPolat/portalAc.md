# KaranlikPortalPolat.js — portalAc() (satır 1479)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Seçilen butonun portalını açar (menü butonu ve chat komutu ortak kullanır)
function portalAc(c, p, h)
{
    portalBaslat(c, p, h.kisisel ? { cmd: h.komut } : h.komut);
    p.send("§a[Portal] " + h.ad + " portalı açıldı. Portala değince ışınlanacaksın.");
}
```
