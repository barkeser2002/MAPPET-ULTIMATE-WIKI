# RadrasyonPatlamasiPolat.js — muafCikar() (satır 146)

[← RadrasyonPatlamasiPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bloklar geri gelirken MUAF bir oyuncu bloğun içinde kalırsa, üstündeki ilk boş yere çıkarır
function muafCikar(c, w, r, cx, cz)
{
    for each (var o in c.getServer().getAllPlayers())
    {
        try
        {
            if (!muafMi(o.getName())) continue;

            var pos = o.getPosition();
            var dx = pos.x - cx;
            var dz = pos.z - cz;

            if (dx * dx + dz * dz > (r + 1) * (r + 1)) continue;

            var bx = Math.floor(pos.x);
            var bz = Math.floor(pos.z);
            var by = Math.floor(pos.y);

            // Ayağı ve kafası boşsa sorun yok
            if (w.getBlock(bx, by, bz).isAir() && w.getBlock(bx, by + 1, bz).isAir()) continue;

            for (var k = 1; k <= 40; k++)
            {
                var yy = by + k;

                if (yy > 250) break;

                if (w.getBlock(bx, yy, bz).isAir() && w.getBlock(bx, yy + 1, bz).isAir())
                {
                    o.setPosition(pos.x, yy, pos.z);

                    break;
                }
            }
        }
        catch (e) {}
    }
}
```
