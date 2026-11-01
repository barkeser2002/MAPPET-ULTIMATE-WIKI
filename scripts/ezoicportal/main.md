# ezoicportal.js — main() (satır 1)

[← ezoicportal.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](main-2.md)

```javascript
function main(c) {
    var subject = c.getSubject();
    if (!subject) {
        c.getServer().sendTitleToAll("", "Subject bulunamadi!", 10, 40, 10);
        return;
    }

    var hitX, hitY, hitZ;
    var rayTrace = subject.rayTrace(32);
    
    // Eğer oyuncu havaya bakıyorsa veya raytrace bir yere çarpmadıysa
    // portalı oyuncunun 4 blok önüne koy.
    if (!rayTrace || rayTrace.isMissed()) {
        var pos = subject.getPosition();
        var look = subject.getLook();
        hitX = pos.x + look.x * 4;
        hitY = pos.y + look.y * 4;
        hitZ = pos.z + look.z * 4;
    } else {
        var hitPos = rayTrace.getHitPosition();
        hitX = hitPos.x;
        hitY = hitPos.y;
        hitZ = hitPos.z;
    }

    var yaw = subject.getYaw();
    var yawRad = yaw * Math.PI / 180;
    
    var radiusX = 0.65; // Oyuncu genişliğine uygun (toplam 0.9 genişlik)
    var radiusY = 1.1;  // Oyuncu boyuna uygun (toplam 1.8 yükseklik)
    var maxTicks = 600; // 30 saniye = 30 * 20 = 600 tick
    
    // Değişkenleri obje içerisine alıyoruz ki closure ile güncellenmesi garanti olsun
    var data = {
        tick: 0,
        state: "opening" // opening, open, closing
    };
    
    // Açılış sesi
    c.getWorld().playSound("entity.enderman.teleport", hitX, hitY, hitZ, 1.0, 1.0);
    
    var particleType = mappet.getParticleType("happyVillager");
    if (!particleType) {
        // Eğer happyVillager bulunamazsa portal partikülünü yedek olarak kullansın
        particleType = mappet.getParticleType("portal");
    }

    function loop(context) {
        // 30 saniye dolduysa ve portal hala açıksa, kapatmaya başla
```
