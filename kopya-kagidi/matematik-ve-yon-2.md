# Kopya kâğıdı: Matematik ve yön

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 2/4 · [önceki](matematik-ve-yon.md) · [sonraki](matematik-ve-yon-3.md)

## Yaw ve pitch

| Yaw | Yön | Pitch | Bakış |
| --- | --- | --- | --- |
| 0 | güney (+Z) | -90 | tam yukarı |
| 90 | batı (-X) | 0 | ufuk |
| 180, -180 | kuzey (-Z) | 90 | tam aşağı |
| -90, 270 | doğu (+X) | | |

Yaw 180'i geçebilir; karşılaştırmadan önce `aciFarki` kullan.

```javascript
var RAD = Math.PI / 180;

// Açıdan yön. Oyuncunun kendi bakışı için p.getLook() aynı sonucu hazır verir.
function yon(yaw, pitch)
{
    var c = Math.cos(pitch * RAD);

    return { x: -Math.sin(yaw * RAD) * c, y: -Math.sin(pitch * RAD), z: Math.cos(yaw * RAD) * c };
}

// a noktasından b noktasına bakan açı
function bakis(a, b)
{
    var dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;

    return {
        yaw: Math.atan2(-dx, dz) / RAD,
        pitch: -Math.atan2(dy, Math.sqrt(dx * dx + dz * dz)) / RAD
    };
}

// İki yaw arasındaki en kısa dönüş, -180 ile 180 arasında
function aciFarki(a, b)
{
    return mod(b - a + 180, 360) - 180;
}

// Oyuncunun önüne, sağına ve yukarısına göre nokta; pitch'e bakmaz
function yanNokta(p, ileri, sag, yukari)
{
    var s = p.getPosition(), a = p.getYaw() * RAD;

    return {
        x: s.x - Math.sin(a) * ileri - Math.cos(a) * sag,
        y: s.y + yukari,
        z: s.z + Math.cos(a) * ileri - Math.sin(a) * sag
    };
}
```

Arkası: `yanNokta(p, -2, 0, 0)`. Solu: `yanNokta(p, 0, -1, 0)`. Çağrılarda sıra farklıdır: `setRotations(pitch, yaw, kafaYaw)` ama `lockRotation(yaw, pitch, kafaYaw)`.

## Şekiller

Hepsi nokta dizisi döndürür; her noktada parçacık çiz ya da blok koy.
