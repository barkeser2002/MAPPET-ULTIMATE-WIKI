# RadrasyonPatlamasiPolat.js — etki() (satır 583)

[← RadrasyonPatlamasiPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](etki.md)

```javascript
    for each (var o in c.getServer().getAllPlayers())
    {
        var pos = o.getPosition();
        var dx = pos.x - cx;
        var dy = pos.y - cy;
        var dz = pos.z - cz;

        if (dx * dx + dz * dz > r * r) continue;
        if (dy < -8 || dy > PARCACIK_YUKSEK + 6) continue;

        if (muafMi(o.getName())) continue; // muaf oyuncuya hasar/zehir/yazı yok

        if (!SAHIBE_HASAR && String(o.getName()).toLowerCase() === sahipAd) continue;

        if (tekrarHasar) o.damage(hasarHesapla(r));

        if (saniyeMi)
        {
            // Zehir: her saniye yenilenir, süre bitince kendiliğinden söner
            if (zehir !== null) o.applyPotion(zehir, 45, ZEHIR_SEVIYE, true);

            try
            {
                c.executeCommand("title " + o.getName() + " actionbar {\"text\":\"Zehirli alan! Kalan: " + kalan + " sn\",\"color\":\"green\"}");
            }
            catch (e2) {}
        }
    }
}
```
