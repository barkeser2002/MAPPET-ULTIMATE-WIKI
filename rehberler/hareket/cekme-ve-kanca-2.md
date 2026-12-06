# Rehber: Çekme ve kanca

[← Hareket ve konum](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](cekme-ve-kanca.md) · [sonraki](cekme-ve-kanca-3.md)

```javascript
function kancaAdimi(cekilen, ceken)
{
    var a = ceken.getPosition(), b = cekilen.getPosition();
    var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;
    var yatay = Math.sqrt(dx * dx + dz * dz);

    if (yatay <= 1.8 && Math.abs(dy) <= 0.95)
    {
        cekilen.setMotion(0, 0, 0);
        return false;                       // vardı, döngüyü bitir
    }

    // uzaktayken hızlı, yaklaşınca yavaş
    var hiz = Math.min(0.95, Math.max(0.25, (yatay - 1.2) * 0.2));
    var vy = Math.max(-0.35, Math.min(0.72, dy * 0.26 + 0.08));

    if (cekilen.isOnGround()) vy = Math.max(0.15, vy);    // yerden kaldır, sürtünme yutmasın

    cekilen.setMotion(dx / yatay * hiz, vy, dz / yatay * hiz);
    cekilen.setFallDistance(0);

    return true;
}
```

Görüş hattı: zincirin ya da çekimin duvardan geçmemesi için iki nokta arasına blok ışını at. Bu biçim dünyadan çağrılır ve altı koordinat alır:

```javascript
function chainBlocked(world, a, b)
{
    var iz = world.rayTraceBlock(a.x, a.y, a.z, b.x, b.y, b.z);

    return !!(iz && iz.isBlock());
}
```

Kanca başlamadan önce ve her tick `chainBlocked(world, cekenNokta, cekilenNokta)` sorar; araya blok girdiyse zincir bırakılır. Aynı işlev [bakış konisi](../hedefleme/bakis-konisi.md) ile seçilen hedefin duvar arkasında olup olmadığını anlamak için de kullanılır.

Scriptin döngüyü bitirdiği diğer durumlar iyi bir kontrol listesidir:

- İki oyuncudan biri çıktı, öldü ya da başka boyuta geçti.
- Çekilen oyuncu eğildi (kurtulma yolu olarak bırakılmış).
- Mesafe menzili aştı ya da süre doldu (40 tick).
- Çekilen 6 tick boyunca neredeyse hiç ilerlemedi (bir yere takıldı).
