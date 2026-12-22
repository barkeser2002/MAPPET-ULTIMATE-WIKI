# KaranlikPortalPolat.js — portalBaslat() (satır 392)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Portalı oyuncunun kafasının üstünde açar. komut verilirse portala değince çalışır.
// sure ve ust verilmezse normal değerler (PORTAL_SURE / DURATION ve KAFA_USTU) kullanılır.
function portalBaslat(c, p, komut, sure, ust)
{
    var pos = p.getPosition();
    var yukseklik = (ust === undefined || ust === null) ? KAFA_USTU : ust;
    var x = Math.floor(pos.x) + 0.5;
    var y = pos.y + KAFA_UZUNLUK + yukseklik;
    var z = Math.floor(pos.z) + 0.5;
    var toplamSure = sure ? sure : (komut ? PORTAL_SURE : DURATION);

    // Portal, oyuncunun şu an bulunduğu dünyada (boyutta) açılır
    var dunya = null;

    try { dunya = p.getWorld(); } catch (err) {}

    if (DEBUG) p.send("§e[portal] basladi -> " + x + " " + y + " " + z);

    spinFrame(c, String(p.getName()), x, y, z, 0, komut, toplamSure, dunya, resimUrl(p));
}
```
