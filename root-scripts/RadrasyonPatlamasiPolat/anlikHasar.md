# RadrasyonPatlamasiPolat.js — anlikHasar() (satır 337)

[← RadrasyonPatlamasiPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Patlama anında alandaki oyunculara bir kez hasar + zehir (MUAF olanlara hiçbir şey yok)
function anlikHasar(c, r, cx, cy, cz)
{
    var hasar = hasarHesapla(r);
    var sahipAd = String(c.getValue("ad")).toLowerCase();
    var zehir = null;

    try { zehir = mappet.getPotion("poison"); } catch (e0) {}

    for each (var o in c.getServer().getAllPlayers())
    {
        try
        {
            var pos = o.getPosition();
            var dx = pos.x - cx;
            var dy = pos.y - cy;
            var dz = pos.z - cz;

            if (dx * dx + dz * dz > r * r) continue;
            if (dy < -8 || dy > PARCACIK_YUKSEK + 6) continue;

            if (muafMi(o.getName())) continue;   // muaf oyuncuya hasar/zehir yok

            if (!SAHIBE_HASAR && String(o.getName()).toLowerCase() === sahipAd) continue;

            o.damage(hasar);

            if (zehir !== null) o.applyPotion(zehir, 45, ZEHIR_SEVIYE, true);
        }
        catch (e1) {}
    }
}
```
