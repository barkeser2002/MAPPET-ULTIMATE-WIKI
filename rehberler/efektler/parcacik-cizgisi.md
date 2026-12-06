# Rehber: Parçacık çizgisi ve zincir

[← Efektler: parçacık, ses, iksir](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](parcacik-cizgisi-2.md)

İki nokta arasını eşit adımlara böl ve her adıma bir parçacık koy:

```javascript
function cizgi(world, tur, a, b, adim)
{
    var dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
    var uz = Math.sqrt(dx * dx + dy * dy + dz * dz);
    var n = Math.max(1, Math.ceil(uz / adim));

    for (var i = 0; i <= n; i++)
    {
        var t = i / n;

        world.spawnParticles(tur, true, a.x + dx * t, a.y + dy * t, a.z + dz * t, 1, 0, 0, 0, 0);
    }
}
```

Adım 0.25 ile 0.5 blok arası düzgün bir çizgi verir. Nokta sayısını adetle değil adımla belirlemek, kısa çizgide az, uzun çizgide çok parçacık çıkmasını sağlar.

Bakış ışını: gözden bakılan noktaya çizgi.

```javascript
var goz = p.getPosition().add(mappet.vector(0, p.getEyeHeight(), 0));
var iz = p.rayTrace(30);
var uc = iz && !iz.isMissed() ? iz.getHitPosition() : goz.add(p.getLook().multiply(30));

cizgi(c.getWorld(), mappet.getParticleType("endRod"), goz, uc, 0.4);
```

Köşeli şekiller çizgilerden oluşur. `pentagram.js` yıldızı beş köşeyi birer atlayarak birleştirir:

```javascript
function yildiz(world, tur, cx, cy, cz, r, donus)
{
    var k = [];

    for (var i = 0; i < 5; i++)
    {
        var a = donus + i * Math.PI * 2 / 5;

        k.push({ x: cx + Math.cos(a) * r, y: cy, z: cz + Math.sin(a) * r });
    }

    var sira = [0, 2, 4, 1, 3, 0];

    for (var j = 0; j < 5; j++) cizgi(world, tur, k[sira[j]], k[sira[j + 1]], 0.3);
}
```

`donus` değerini her tick biraz artırırsan (`tick * 0.025`) şekil yerde döner. Çevresindeki halkalar için bkz. [parçacık şekilleri](../../teknikler/parcacik-sekilleri.md).
