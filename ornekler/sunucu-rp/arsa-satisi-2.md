# Örnek: Arsa satışı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](arsa-satisi.md) · [sonraki](arsa-satisi-3.md)

## Kod (devam)

```javascript
// Arsalar: x ve z sınırları (dahil), yükseklik sınırsız
var ARSALAR = {
    a1: { ad: "Çarşı 1", fiyat: 5000, boyut: 0, x1: 100, z1: 100, x2: 115, z2: 115 },
    a2: { ad: "Çarşı 2", fiyat: 5000, boyut: 0, x1: 120, z1: 100, x2: 135, z2: 115 },
    b1: { ad: "Sahil",   fiyat: 12000, boyut: 0, x1: 100, z1: 140, x2: 130, z2: 170 }
};

// { a1: { sahip: uuid, ad: "Ali", odenen: 5000, ortak: ["veli"] } }
function oku(c)
{
    try { return JSON.parse(String(c.getServer().getStates().getString(KAYIT)) || "{}"); }
    catch (e) { return {}; }
}

function yaz(c, k)
{
    c.getServer().getStates().setString(KAYIT, JSON.stringify(k));
}

function arsaBul(boyut, x, z)
{
    for (var id in ARSALAR)
    {
        var a = ARSALAR[id];

        if (a.boyut === boyut && x >= a.x1 && x <= a.x2 && z >= a.z1 && z <= a.z2) return id;
    }

    return null;
}

function koru(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || p.getStates().getNumber("rp_yetkili") === 1) return;

    var id = arsaBul(p.getDimension(), Number(c.getValue("x")), Number(c.getValue("z")));

    if (!id) return;

    var k = oku(c)[id];

    if (k && (k.sahip === String(p.getUniqueId()) || k.ortak.indexOf(String(p.getName()).toLowerCase()) >= 0)) return;

    c.cancel();
    p.sendActionBar(k ? "§cBu arsa " + k.ad + " adlı oyuncunun." : "§eSatılık arsa: §f!arsa");
}
```
