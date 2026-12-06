# Rehber: Parçacık çizgisi ve zincir

[← Efektler: parçacık, ses, iksir](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](parcacik-cizgisi.md)

Hareketli zincir ([`zincirkanca.js`](../../root-scripts/zincirkanca/index.md)): iki ucu da hareket eden bir çizgiyi her tick yeniden çizmek pahalıdır. Script üç tick'te bir çizer ve noktaları kare sayısına göre kaydırır, böylece zincir akıyormuş gibi görünür:

```javascript
function zincir(world, tur, a, b, kare)
{
    var dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
    var uz = Math.sqrt(dx * dx + dy * dy + dz * dz);
    var n = Math.max(2, Math.floor(uz / 0.6));
    var kayma = (kare % 3) / 3;

    for (var i = 0; i < n; i++)
    {
        var t = (i + kayma) / n;

        world.spawnParticles(tur, true, a.x + dx * t, a.y + dy * t, a.z + dz * t, 1, 0, 0, 0, 0);
    }
}
```

Dikkat edilecekler:

- Uçları oyuncunun ayağına değil gövdesine al (`pos.y + 1`), yoksa çizgi yerde sürünür.
- Çok uzun çizgilerde nokta sayısına üst sınır koy (`Math.min(n, 120)`).
- Çizginin bir duvardan geçip geçmediğini anlamak için bkz. [çekme ve kanca](../hareket/cekme-ve-kanca.md).

Kaynak scriptler: [`zincirkanca.js`](../../root-scripts/zincirkanca/index.md), `pentagram.js`, `DwayneItem.js`, `itemcal.js`
