# Rehber: Işınlanma

[← Hareket ve konum](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](isinlanma-2.md)

`setPosition(x, y, z)` varlığı anında taşır. Oyuncuda istemci de aynı anda güncellenir.

Hedefin arkasına geçip ona dönme (`arkayatp.js`):

```javascript
var MESAFE = 1.5;

function arkasinaGec(p, hedef)
{
    var yaw = hedef.getRotations().y * Math.PI / 180;
    var fx = -Math.sin(yaw), fz = Math.cos(yaw);     // hedefin baktığı yön
    var hp = hedef.getPosition();

    var x = hp.x - fx * MESAFE;
    var z = hp.z - fz * MESAFE;

    var bakYaw = Math.atan2(-(hp.x - x), hp.z - z) * 180 / Math.PI;

    p.setPosition(x, hp.y, z);
    p.setRotations(0, bakYaw, bakYaw);
}
```

Hedef seçimi için bkz. [bakılan varlık](../hedefleme/bakilan-varlik.md).

Güvenli nokta: hesapladığın yer bir bloğun içi olabilir. Işınlamadan önce ayak ve baş hizasının boş olduğuna bak:

```javascript
function bosMu(world, x, y, z)
{
    var fx = Math.floor(x), fy = Math.floor(y), fz = Math.floor(z);

    return world.getBlock(fx, fy, fz).isAir()
        && world.getBlock(fx, fy + 1, fz).isAir();
}
```

Boş değilse mesafeyi kısaltarak yeniden dene ya da ışınlamayı iptal et. Bakılan noktaya ışınlanırken isabet noktasını değil, bloğun önündeki boşluğu kullan, bkz. [bakılan blok](../hedefleme/bakilan-blok.md).

Kayıtlı konuma dönme ([`codemandeath.js`](../../root-scripts/codemandeath/index.md)): konumu state'e yaz, dönerken hızı ve düşme mesafesini sıfırla.
