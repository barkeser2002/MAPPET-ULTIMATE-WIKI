# Ortak yardımcılar

[← Güç ve efekt örnekleri](index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](ortak-yardimcilar.md) · [sonraki](ortak-yardimcilar-3.md)

```javascript
// Döngünün her turunda: güç hâlâ açıksa oyuncuyu, değilse null verir
function acikOyuncu(c, ad, no)
{
    if (ACIK[ad] !== no) return null;       // kapatıldı ya da yeni döngü başladı

    var p = c.getServer().getPlayer(ad);

    if (!p) delete ACIK[ad];                // oyundan çıktı

    return p;
}
```

## Konum

```javascript
// Oyuncunun göz noktası
function goz(p)
{
    var pos = p.getPosition();

    return { x: pos.x, y: pos.y + p.getEyeHeight(), z: pos.z };
}

// Varlığın gövde ortası
function govde(e)
{
    var pos = e.getPosition();

    return { x: pos.x, y: pos.y + e.getHeight() / 2, z: pos.z };
}

// a noktasından yon yönünde d blok ilerisi
function ileri(a, yon, d)
{
    return { x: a.x + yon.x * d, y: a.y + yon.y * d, z: a.z + yon.z * d };
}

function uzaklik(a, b)
{
    var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;

    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

// Verilen noktada içinden geçilemeyen bir blok var mı
function doluMu(w, x, y, z)
{
    var bx = Math.floor(x), by = Math.floor(y), bz = Math.floor(z);
    var blok = w.getBlock(bx, by, bz);

    return !blok.isAir() && blok.hasCollision(w, bx, by, bz);
}

// a'dan b'ye giden yolda bir blok varsa ondan önceki son boş nokta, yol açıksa null
function engel(w, a, b)
{
    var n = Math.max(1, Math.ceil(uzaklik(a, b) / 0.25)), once = a;

    for (var i = 1; i <= n; i++)
    {
        var m = ileri(a, { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z }, i / n);

        if (doluMu(w, m.x, m.y, m.z)) return once;

        once = m;
    }

    return null;
}
```
