# Örnek: Kelepçe

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](kelepce-2.md) · [sonraki](kelepce-4.md)

## Kod (devam)

```javascript
// Saniyede iki kez: uzaklaşanı polisin yanına getir, polis çıktıysa ya da öldüyse çöz
function cek(c)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        var h = hepsi.get(i), id = String(h.getStates().getString("rp_kelepce"));

        if (!id || h.getHp() <= 0) continue;                       // ölü oyuncuyu taşıma, doğunca sürer

        var p = c.getServer().getEntity(id), boyut = p ? p.getDimension() : 0;

        // setDimension yalnız -1, 0 ve 1'i kabul eder: polis özel boyuttaysa da çöz
        if (!p || p.getHp() <= 0 || (boyut !== h.getDimension() && Math.abs(boyut) > 1)) { serbest(h); continue; }

        h.applyPotion(mappet.getPotion("slowness"), 40, YAVASLIK, false);     // sürekli yenilenir, süt içse de geri gelir

        if (boyut !== h.getDimension() || uzak(p.getPosition(), h.getPosition())) getir(h, p, boyut);
    }
}

function uzak(a, b)
{
    var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;

    return dx * dx + dy * dy + dz * dz > IP * IP;
}

function getir(h, p, boyut)
{
    var a = p.getPosition();

    h.dismount();                                                  // at ya da araçla kaçamasın

    if (h.getDimension() !== boyut) h.setDimension(boyut);

    h.setPosition(a.x, a.y, a.z);
    h.setFallDistance(0);
    h.sendActionBar("§7Kelepçelisin.");
}
```
