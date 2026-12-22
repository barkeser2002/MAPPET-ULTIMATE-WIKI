# Ortak yardımcılar

[← Güç ve efekt örnekleri](index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](ortak-yardimcilar-3.md) · [sonraki](ortak-yardimcilar-5.md)

```javascript
// a'dan b'ye giden yolun üstündeki hedefler, yakından uzağa
function yoldakiler(w, a, b, kalinlik, p)
{
    var dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
    var kare = dx * dx + dy * dy + dz * dz || 0.0001;
    var aday = canlilar(w, ileri(a, { x: dx, y: dy, z: dz }, 0.5), Math.sqrt(kare) / 2 + 2, p);
    var sonuc = [];

    for (var i = 0; i < aday.length; i++)
    {
        var e = aday[i], m = govde(e);
        var t = ((m.x - a.x) * dx + (m.y - a.y) * dy + (m.z - a.z) * dz) / kare;

        t = Math.max(0, Math.min(1, t));

        var ux = a.x + dx * t - m.x, uy = a.y + dy * t - m.y, uz = a.z + dz * t - m.z;

        if (Math.sqrt(ux * ux + uz * uz) > kalinlik + e.getWidth() / 2) continue;
        if (Math.abs(uy) > kalinlik + e.getHeight() / 2) continue;

        sonuc.push({ e: e, t: t });
    }

    sonuc.sort(function (x, y) { return x.t - y.t; });

    return sonuc.map(function (k) { return k.e; });
}
```

## Hız ve itme

```javascript
// Hızı verilen değere getirir. Oyuncuda setMotion istemciye gider;
// diğer varlıklarda aynı işi addMotion görür, o yüzden aradaki fark eklenir
function hizVer(e, x, y, z)
{
    if (e.isPlayer())
    {
        e.setMotion(x, y, z);
        return;
    }

    var m = e.getMotion();

    e.addMotion(x - m.x, y - m.y, z - m.z);
}

// Varlığı m noktasından uzağa iter
function savur(e, m, guc, yukari)
{
    var pos = e.getPosition();
    var dx = pos.x - m.x, dz = pos.z - m.z;
    var uz = Math.sqrt(dx * dx + dz * dz) || 1;

    e.addMotion(dx / uz * guc, yukari, dz / uz * guc);
}
```
